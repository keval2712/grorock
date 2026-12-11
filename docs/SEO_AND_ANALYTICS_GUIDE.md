# Grorock — Google Search Console & Google Analytics 4 Guide

## 1. Google Search Console (GSC) Setup
1. Visit [Google Search Console](https://search.google.com/search-console) signed into the official Google account (`info.grorock@gmail.com` or company workspace account).
2. Click **Add Property** → choose **Domain** (recommended) and enter `yourdomain.com`.
3. Add the provided `TXT` DNS verification record at your domain registrar or Cloudflare DNS panel, then click **Verify**.
4. Once verified, open **Indexing → Sitemaps** and submit:
   `https://www.yourdomain.com/sitemap-index.xml`
5. Use **URL Inspection** to verify key URLs (`/`, `/products/rockwool-starter-cubes/`, `/products/rockwool-grow-slabs/`, `/crop-applications/tomato/`, `/resources/`).
6. Monitor **Core Web Vitals**, **Page Indexing**, and **Enhancements** (Breadcrumbs, FAQ, Product, Article rich results) regularly.

## 2. Google Analytics 4 (GA4) Setup
1. Visit [Google Analytics](https://analytics.google.com/) and create a **GA4 Property** for Grorock.
2. Create a **Web Data Stream** for your live HTTPS domain and copy your **Measurement ID** (`G-XXXXXXXXXX`).
3. Add the GA4 `<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>` snippet inside the `<head>` of `src/layouts/BaseLayout.astro`, then rebuild and redeploy.
4. Recommended Key Events (Conversions) to track in GA4:
   - Form submissions on `/request-a-quote/`, `/contact/`, and `/products/custom-rockwool-products/`
   - Clicks on `mailto:info.grorock@gmail.com`
   - PDF downloads of `/downloads/grorock-product-catalogue.pdf` and `/downloads/grorock-technical-data-sheet.pdf`

## 3. International Expansion (Future Languages)
When Gujarati, Hindi, Spanish, German, French, or Arabic translations are prepared:
- Publish each translation under a clean subdirectory (e.g., `/es/`, `/de/`, `/hi/`, `/gu/`, `/fr/`, `/ar/`).
- Add matching `<link rel="alternate" hreflang="..." href="..." />` tags in `src/layouts/BaseLayout.astro` pointing bidirectionally across all equivalent URLs.
