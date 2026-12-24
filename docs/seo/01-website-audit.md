# eShasan website and SEO audit

Date: 22 December 2026. Based on the repository (branch `main`), a local production build, and requests to the live site. No Search Console or Analytics data was available.

## 1. Business, as the site describes it

- **Product:** eShasan, "a unified ERP platform for governments, NGOs, and enterprises".
- **Company:** Ninja Infosys, Baneshwor-10, Kathmandu.
- **Modules:** governance automation, finance and HR, data and analytics, citizen engagement, compliance and security, infrastructure.
- **Audiences named:** local governments, federal agencies, INGOs/NGOs, private institutions.
- **Conversion goal:** demo request or sales enquiry through the contact form (posts to `crm.ninjainfosys.com`).
- **Related properties:** `app.eshasan.com` (application sign-in and downloads), an Android app, and `digitalpalika.com` (also names Ninja Infosys as owner).

## 2. Stack

React 19, Vite 7, TanStack Router, Tailwind 4, Zustand (English/Nepali toggle), PocketBase at `cms.ninjainfosys.com` as CMS. Client-rendered single-page app. GitLab CI deploys `dist/` to Cloudflare Pages. The live bundle filename matches the local build.

## 3. Findings

### Urgent

| # | Finding | Evidence | Effect |
|---|---|---|---|
| U1 | The CMS serves a self-signed certificate issued to `app.airfone.app` | `openssl s_client`; DNS `147.93.155.207` from the local resolver and 1.1.1.1 | Browsers will refuse the request, so "Insights" and blog pages cannot load. A blog cannot launch until fixed. Likely a server virtual-host or certificate configuration problem (not confirmed). |
| U2 | `robots.txt` and `sitemap.xml` point to `yourdomain.com` | Live files | Search engines get no usable sitemap |
| U3 | Placeholder-looking trust content is live | Testimonials from "Sarah Martinez, Metro City Council", "East Bay City", "Central Province"; on home and About | Damages credibility with Nepali buyers and undermines E-E-A-T. Please confirm or remove. |
| U4 | Claims that conflict or need proof | Uptime 99.8% (home stats) vs 99.9% (features); "200+ municipalities" vs "70+" on digitalpalika.com (may count different products); "35.0+ countries"; "up to 60%" cost reduction; "40% efficiency" case study that has no page | Articles must not repeat these until you supply evidence |

### Technical SEO

- One title and description for every route. No canonical, Open Graph or Twitter tags.
- Served HTML has an empty `<div id="root">`. Google can render JavaScript, but social previews and many other crawlers will not see the content.
- Unknown URLs return HTTP 200 (soft 404).
- Blog URL is `/blog?id=…`. The CMS `Slug` field is unused. No blog listing page.
- The JSON-LD in `src/routes/__root.tsx` sits outside any component and never renders. It also declares a price of 0.
- Nepali content has no URL of its own (language is stored in the browser), so it cannot be indexed separately. `<html lang>` stays `en`.
- `www.eshasan.com` does not resolve.
- `/solutions` has two `h1` elements.
- No analytics or Search Console verification found in the code.

### Performance (build output, not a field measurement)

- `three-vendor` is 489 kB (125 kB gzipped) and is preloaded from `index.html`, so every page pays for the home-page globe.
- `react-vendor` 193 kB (60 kB gzipped); CSS 47 kB.
- Not yet measured: Core Web Vitals, Lighthouse, mobile rendering.

### Content

- No published articles could be read (see U1).
- The four "Featured Resources" (case study, whitepaper, API guide, report) and the three "Get the Most" cards, including a community forum, link nowhere.
- Footer module names are plain text. There are no module or industry pages, so articles have few product pages to link to.
- The blog body is inserted as raw HTML (`dangerouslySetInnerHTML`) without sanitising.

### Indexing

A search limited to `eshasan.com` returned two URLs: the home page and `app.eshasan.com`. This is a rough signal only. Search Console will give the real figure.
