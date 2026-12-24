# Content strategy, calendar and implementation plan

## Positioning

Focus first on **Nepal's local governments**. It is where the site, app and company have the most to show. NGO and enterprise content waits until there is real material. Proposed split: eShasan covers platform, procurement and management topics; Digital Palika keeps product help for its own modules.

Publish in Nepali and English, each with its own URL. Nepali is where the search results looked thinnest.

## Topic clusters

| Pillar | Supporting articles | Links to |
|---|---|---|
| A. Digital governance for local governments | roadmap; LISA and digital services; citizen charter; digital divide and help desks | /solutions, /contact |
| B. Choosing palika software | requirements checklist; data ownership and security; SUTRA and existing systems; migrating paper records | /products, /contact |
| C. Digital ward services | sifaris; darta-chalani; tracking applications; QR verification of letters | /products |

Linking rules: each supporting article links to its pillar and two siblings; each pillar links to all its articles and one product or contact page; product and solution pages link back to pillars. Anchor text describes the destination.

## Three-month calendar (January to March 2027)

One article a week, so each can be fact-checked. A Nepali or English second version follows once the first is reviewed.

| Date | Title | Primary keyword | Secondary | Intent | Audience | Category | Priority | Links |
|---|---|---|---|---|---|---|---|---|
| 5 Jan | How to Choose Municipality Software in Nepal: A Checklist | municipality software Nepal | palika software | C | CAO, IT officer | Buying guide (pillar B) | 1 | /products, /contact |
| 12 Jan | डिजिटल सिफारिस प्रणाली: वडा कार्यालयका लागि मार्गदर्शन | डिजिटल सिफारिस प्रणाली | digital sifaris | I/C | Ward secretary | Ward services (pillar C) | 1 | /products |
| 19 Jan | E-Governance in Nepal's Local Governments: A Practical Guide | e-governance local government Nepal | digital palika | I | Mayor, CAO | Digital governance (pillar A) | 1 | /solutions |
| 26 Jan | दर्ता चलानी डिजिटल कसरी गर्ने | दर्ता चलानी प्रणाली | darta chalani software | I/C | Office staff | Ward services | 1 | /products |
| 2 Feb | Who Owns Your Palika's Data? Questions for Any Vendor | municipal data security | data ownership | C | CAO, IT officer | Buying guide | 1 | /contact |
| 9 Feb | Moving Ward Records from Paper to Digital | digitise ward records | data migration | I | Office staff | Buying guide | 2 | /solutions |
| 16 Feb | SUTRA and Other Palika Software: What to Check | SUTRA palika software | integration | I | Finance officer | Buying guide | 2 | /products |
| 23 Feb | नागरिक वडापत्रलाई डिजिटल सेवासँग जोड्ने | डिजिटल नागरिक वडापत्र | citizen charter | I | Elected officials | Digital governance | 2 | /solutions |
| 2 Mar | A Digital Roadmap for a Rural Municipality | palika digital roadmap | planning | I | Chairperson, CAO | Digital governance | 1 | /contact |
| 9 Mar | LISA and Digital Service Delivery | LISA e-governance | self-assessment | I | CAO | Digital governance | 2 | /solutions |
| 16 Mar | Verifying Official Letters with QR Codes | QR verification sifaris | fraud prevention | I | Ward office | Ward services | 3 | /products |
| 23 Mar | Digital Services Without Leaving Citizens Behind | digital divide local services | help desk | I | Elected officials | Digital governance | 3 | /solutions |

Initial batch: the first six, delivered as drafts. An article about a feature is written only after you confirm eShasan has it.

## Editorial standard

- A named author and a named reviewer with real experience.
- Government and legal statements cite the official source.
- No statistics without a source; no client names without permission.
- Real screenshots, examples from your deployments, FAQs that answer real questions.

## Technical implementation

1. **Fix the CMS certificate** (server work, outside this repository).
2. **Prerender at build time:** generate real HTML, with metadata, for every route and article. Keeps Vite, TanStack Router and the design. A PocketBase publish event triggers the GitLab pipeline, so publishing needs no code change (needs a short build delay and a trigger token).
3. **Routes:** `/blog`, `/blog/{slug}`, `/blog/category/{category}`, `/ne/blog/…`; redirect old `/blog?id=` links; real 404 page.
4. **CMS fields** to add to `eShasan_Blogs`: excerpt, category, tags, author, status, featured, language, translation link, meta title, meta description, image alt, FAQs.
5. **Metadata:** per-page title, description, canonical, Open Graph, Twitter Card, `hreflang`; JSON-LD for Organization, BlogPosting, BreadcrumbList, Person.
6. **Sitemap and robots.txt** generated from published content with the real domain.
7. **Blog pages:** featured and latest, categories, search, pagination, reading time, table of contents, related articles, sharing, call to action.
8. **Performance:** stop preloading three.js; size and lazy-load images.
9. **Measurement:** Search Console verification and GA4 with a demo-request event; update the privacy policy to match.
10. **Validation report:** build, links, structured data, sitemap, mobile layout, Lighthouse.

## Measures to watch

Indexed pages, impressions, clicks and queries (Search Console); organic sessions and demo requests (GA4). Review monthly. Rankings cannot be guaranteed.
