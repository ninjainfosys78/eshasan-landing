# Validation report (22 December 2026, site-kit version)

## Passed

| Check | Result |
|---|---|
| `pnpm build` then `pnpm check`, as built today (drafts left out) | 10 pages clean |
| Same, with all six articles published in a temporary copy | 20 pages, 2 findings, both below |
| Headless Chrome, 10 pages at 375 px and 1366 px, that copy | No sideways scroll, one h1, no console errors |
| Blog search and English/Nepali switch, including after reload | Work |

## Known findings

- `A11Y-6` on the two Nepali articles: the kit expects every page to be `lang="en"`. `ne` is correct for them, so it is left.

## Not checked

- The GitLab CI build (Node 20 with npm), and Cloudflare 404 and clean URLs.
- Lighthouse, `pnpm a11y`, Rich Results Test, social link previews.
- CMS posts: the CMS certificate is self-signed, so the pull script has not run against real records.
- Analytics, Search Console (no IDs) and a real contact form submission.

## Differences from the approved plan

- The stack is now Astro with site-kit.
- Nepali articles are at `/blog/...`, not `/ne/blog/...`.
- Header, footer and the CTA band are the kit's and in English only; page bodies still switch to Nepali.
- Blog topics replace categories. No Person schema.
- Old `/blog?id=` links are not redirected (no CMS posts could be read to map them).

## Still open from before

Unconfirmed testimonials and statistics; dead YouTube link and "Schedule a call" button; featured resource cards link nowhere; the contact form logs details to the browser console.
