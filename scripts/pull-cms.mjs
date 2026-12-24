// Writes published PocketBase posts into src/content/blog before the build.
//   BLOG_CMS_REQUIRED=1 fails the build if the CMS cannot be read.
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import sanitizeHtml from 'sanitize-html';
import { stringify } from 'yaml';

const PB_URL = (process.env.PB_URL || 'https://cms.ninjainfosys.com').replace(/\/$/, '');
const DIR = 'src/content/blog';
const MANIFEST = '.cms-posts.json';

async function fetchRecords() {
  const records = [];
  for (let page = 1, total = 1; page <= total; page++) {
    const res = await fetch(`${PB_URL}/api/collections/eShasan_Blogs/records?page=${page}&perPage=200`, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = await res.json();
    total = body.totalPages;
    records.push(...body.items);
  }
  return records;
}

let records;
try {
  records = await fetchRecords();
} catch (error) {
  const reason = error.cause?.code || error.message;
  if (process.env.BLOG_CMS_REQUIRED) throw new Error(`CMS unreachable: ${reason}`);
  console.warn(`WARNING: CMS unreachable (${reason}). Building without CMS posts.`);
  process.exit(0);
}

const previous = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : [];
previous.forEach((file) => rmSync(file, { force: true }));

const slugify = (v) => String(v || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const clip = (v) => (v.length > 160 ? `${v.slice(0, 157).trimEnd()}...` : v);
const written = [];

for (const r of records) {
  if (r.Status && r.Status !== 'published') continue;
  const html = sanitizeHtml(r.Content || '', { allowedTags: sanitizeHtml.defaults.allowedTags, transformTags: { h1: 'h2' } });
  const text = sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, ' ').trim();
  const description = clip([r.Meta_Description, r.Excerpt, r.Kicker, text].find((v) => v && v.length >= 120) || '');
  const slug = slugify(r.Slug) || slugify(r.Title) || r.id;
  const file = `${DIR}/${slug}.md`;
  if (!description || (r.Title || '').length < 10 || r.Title.length > 90) {
    console.warn(`SKIPPED CMS record ${r.id}: needs a title of 10-90 characters and at least 120 characters of text.`);
    continue;
  }
  const tags = [r.Category || 'updates', ...String(r.Tags || '').split(',')].map(slugify).filter(Boolean);
  if (r.Language === 'ne') tags.push('nepali');
  const front = {
    title: r.Title,
    description,
    date: new Date(r.Published_Date || r.created).toISOString().slice(0, 10),
    updated: new Date(r.updated).toISOString().slice(0, 10),
    tags: [...new Set(tags)],
    ...(r.Language === 'ne' ? { image: '/og-default.png' } : {}),
    ...(Array.isArray(r.FAQs) ? { faq: r.FAQs } : {}),
  };
  writeFileSync(file, `---\n${stringify(front)}---\n\n${html}\n`);
  written.push(file);
}

writeFileSync(MANIFEST, JSON.stringify(written));
console.log(`CMS: ${written.length} posts written.`);
