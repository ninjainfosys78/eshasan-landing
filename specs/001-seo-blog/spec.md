# Feature Specification: SEO blog and technical SEO

**Created**: 2026-12-22 | **Status**: In progress

> The strategy in `docs/seo/` was approved and implementation began before Spec Kit was requested. This spec records that agreed scope; it was written partly after the code.

## User Scenarios & Testing

### User Story 1 - Visitor finds and reads an article (P1)
A palika official arrives from search, reads an article and requests a demo.
**Independent test**: open an article URL with JavaScript off; title, text and links to /contact are present.
1. **Given** a published article, **when** its URL is opened, **then** title, date, reading time, breadcrumbs, related articles, sharing and a call to action show.
2. **Given** the blog list, **when** the visitor searches or picks a category, **then** only matching articles show.

### User Story 2 - Editor publishes without a developer (P2)
**Independent test**: create a published CMS record; after the triggered build it appears in the list and sitemap.

### User Story 3 - Owner measures results (P3)
**Independent test**: with IDs configured, Search Console verifies and a sent contact form records a lead event.

### Edge Cases
CMS unreachable; draft or future-dated post; link to an unpublished article; old `/blog?id=` link; unknown URL; Nepali article without an English version.

## Requirements
- **FR-001**: Blog list MUST have a lead story, latest articles, topics, search, pagination, images, excerpts, dates and reading time.
- **FR-002**: Article pages MUST have image, author, publish and update dates, table of contents when long, FAQs, breadcrumbs, related posts and sharing.
- **FR-003**: Every page MUST have unique metadata, canonical, Open Graph and Twitter tags.
- **FR-004**: JSON-LD MUST cover Organization, BlogPosting and BreadcrumbList (site-kit credits the organization as author; no Person schema).
- **FR-005**: Sitemap and robots.txt MUST be generated from published content.
- **FR-006**: Unknown URLs MUST return 404.
- **FR-007**: Each article has its own URL under /blog; Nepali articles carry `lang="ne"` and the `nepali` topic.
- **FR-008**: Drafts MUST NOT appear in a production build.

### Key Entities
Post (title, slug, language, status, category, tags, author, dates, image, body, FAQs, translation key); Category.

## Success Criteria
- **SC-001**: The site validator reports no problems.
- **SC-002**: A new post goes live without a code change.
- **SC-003**: Indexed pages, impressions, clicks and demo requests are visible monthly. No ranking is promised.

## Assumptions
The CMS certificate is fixed by the server owner; a person reviews each article; the owner supplies CMS access, analytics IDs and confirmed product features.
