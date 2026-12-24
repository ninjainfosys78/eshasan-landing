// site-kit marks every page as English. Fix the language on Nepali articles.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const posts = 'src/content/blog';
for (const file of readdirSync(posts).filter((f) => f.endsWith('.md'))) {
  const front = readFileSync(`${posts}/${file}`, 'utf8').split('\n---')[0];
  const page = `dist/blog/${file.replace(/\.md$/, '')}.html`;
  if (!/^tags:.*\bnepali\b/m.test(front) || !existsSync(page)) continue;
  const html = readFileSync(page, 'utf8')
    .replace('<html lang="en">', '<html lang="ne">')
    .replace('"inLanguage":"en","keywords"', '"inLanguage":"ne","keywords"')
    .replace('content="en_US"', 'content="ne_NP"')
    .replaceAll('hreflang="en"', 'hreflang="ne"');
  writeFileSync(page, html);
}
