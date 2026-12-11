# Grorock Static Website — Final Testing Report

**Build Target:** `d:\GROROCK\dist\` (Astro static output)  
**Test Date:** 2026-12-11  

## 1. Automated Build & Static Verification Results
| Check | Scope | Result | Notes |
| --- | --- | --- | --- |
| Static Site Compilation (`npm run build`) | 77 static HTML pages + sitemap | **Passed** | Built in `2.85s` after final CSS refinement (`ASTRO_TELEMETRY_DISABLED=1`) |
| Page Title & Meta Description Uniqueness | All 77 HTML pages | **Passed** | 77 unique `<title>` tags, 77 unique `<meta name="description">` tags |
| Heading & Canonical Structure | All 77 HTML pages | **Passed** | Exactly 1 `<h1>` per page; canonical URL present on all pages |
| JSON-LD Structured Data | Organization, WebSite, BreadcrumbList, Product, Article, FAQPage | **Passed** | Valid JSON parsed across all 77 pages |
| Internal Link & Asset Integrity | All `href="/..."` and `src="/..."` targets | **Passed** | 0 broken internal links, 0 missing images/favicons/PDFs |
| XML Sitemap & `robots.txt` | `sitemap-index.xml`, `sitemap-0.xml`, `robots.txt` | **Passed** | Present in `dist/` |
| Brand & Compliance Audit | All 77 HTML pages | **Passed** | 0 occurrences of `®` / `&reg;` and 0 occurrences of `GrowRock` / `Grow Rock` |

## 2. Downloadable PDF Deliverables
- `public/downloads/grorock-product-catalogue.pdf`: **13 A4 pages**, **1,664 KB**, clickable `mailto:info.grorock@gmail.com` footer links, page numbers `Page 1 of 13` through `Page 13 of 13`, original brand logo without `®`, and product photography.
- `public/downloads/grorock-technical-data-sheet.pdf`: **1 A4 page**, **184 KB**, clearly marked owner-editable specification placeholders.

## 3. Visual & Responsive Verification (Headless Microsoft Edge)
- **Desktop (`1440×900`):** Verified `/` (`home-desktop.png`), `/products/rockwool-starter-cubes/` (`product-cubes-desktop.png`), and `/hydroponic-systems/` (`systems-desktop.png`). Clean white/off-white aesthetic, crisp Grorock logo, readable typography, and balanced card grids.
- **Mobile (`500×844` & DOM overflow check at `496px` viewport):** Verified `/` (`home-mobile.png`) and `/request-a-quote/` (`quote-mobile.png`). `document.documentElement.scrollWidth (481) <= window.innerWidth (496)` — zero overflowing elements; hamburger menu toggle, buttons, and form fields fit cleanly.

## 4. Environment Notes & Next Live Checks After Domain Deployment
1. **Static Form Activation:** Forms use `https://formsubmit.co/info.grorock@gmail.com` with an instant pre-filled `mailto:info.grorock@gmail.com` fallback. Upon deploying to a live HTTPS domain, submit one test form and click the activation email sent to `info.grorock@gmail.com`.
2. **Domain Update:** Update `SITE_URL` in `astro.config.mjs`, `src/config/site.ts`, and `public/robots.txt` before final deployment so canonical URLs and sitemaps point to the final domain.
3. **Lighthouse / Core Web Vitals:** Run Google PageSpeed Insights against the live HTTPS URL after deployment to confirm live network LCP, INP, and CLS metrics.
