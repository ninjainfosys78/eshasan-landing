# Implementation Plan: SEO blog and technical SEO

**Spec**: `spec.md` | **Research**: `docs/seo/`

## Summary
An Astro 5 static site built on `@ninjainfosys/site-kit`. The kit provides layout, header, footer, CTA band, blog, SEO tags, share cards, RSS, sitemap and audits. Existing React page components are Astro islands.

## Technical Context
Astro 5, React 19, Tailwind 4; PocketBase CMS; Cloudflare Pages via GitLab CI. Checks: `pnpm check`, browser test.

## Constitution Check
I drafts only, no feature claims: pass. II site-kit: pass. III static HTML: pass. IV publish through CMS: needs CMS fields and trigger (open). V open items in `tasks.md`.

## Project Structure
- `src/config/{site,kit}.ts`, `src/data/links.ts`: what the kit reads
- `src/pages/`, `src/views/`: Astro pages and their React bodies
- `src/content/blog/`: articles
- `scripts/pull-cms.mjs`, `scripts/nepali-lang.mjs`

## Decisions
- Replaced an earlier React prerender version (kept in `git stash`) at the owner's request.
- The kit is English only. Nepali articles share /blog and get `lang="ne"` after the build; `pnpm check` reports those pages (A11Y-6).
- CMS records are written to Markdown before the build. If the CMS is unreachable the build warns; `BLOG_CMS_REQUIRED=1` makes it fail.
