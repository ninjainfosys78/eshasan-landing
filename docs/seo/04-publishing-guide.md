# Publishing guide

## CMS fields to add to `eShasan_Blogs`

Existing fields (`Title`, `Slug`, `Kicker`, `Published_Date`, `Image`, `Content`) keep working.

| Field | Type | Notes |
|---|---|---|
| Status | select: draft, published | Without this field every record is treated as published |
| Language | select: en, ne | Default en; ne adds the `nepali` topic |
| Category | select | `digital-governance`, `buying-guide`, `ward-services`, `updates` (these become blog topics) |
| Tags | text | Comma separated |
| Excerpt, Meta_Description | text | Fall back to the opening text |
| FAQs | json | `[{"q":"…","a":"…"}]` (question 5+ characters, answer 20+) |

The collection's list rule should expose only published records: `Status = "published"`.

## Publishing

1. Write the record with status draft and have it reviewed.
2. Set status to published. A future `Published_Date` holds it back until a build on or after that day.
3. A build makes it live. Create a GitLab pipeline trigger token and have PocketBase call it after a record changes:
   `POST https://<gitlab>/api/v4/projects/<id>/trigger/pipeline` with `token` and `ref=main`.
   Keep the token on the CMS server only. Add a daily scheduled pipeline for future-dated posts.

Editing the slug of a published article breaks its old URL.

## Markdown drafts

The six drafts are in `src/content/blog/`; the file name is the address. To publish one, remove `draft: true`, check the date and deploy. `pnpm dev` shows drafts; `pnpm build` leaves them out, and posts dated in the future.

Titles are 10 to 90 characters and descriptions 120 to 160. A CMS record needs a title in that range and at least 120 characters of text, or it is skipped with a warning. CMS images are not imported yet; CMS posts use a generated or default card.

## Settings (GitLab CI variables)

| Variable | Purpose |
|---|---|
| `PUBLIC_GA_ID` | GA4 measurement ID. Update the privacy policy before setting it |
| `PUBLIC_GSC_VERIFICATION` | Search Console HTML-tag token |
| `BLOG_CMS_REQUIRED=1` | Fail the build if the CMS is unreachable |

After the first deploy, submit `https://eshasan.com/sitemap.xml` in Search Console.
