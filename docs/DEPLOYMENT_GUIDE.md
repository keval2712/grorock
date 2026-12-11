# Grorock Static Website — Deployment & Domain Connection Guide

This project is built with **Astro (`output: 'static'`)**, producing pure HTML, CSS, JS, WebP images, XML sitemaps, and downloadable PDFs in `dist/`. No backend server or database is required.

## 1. Local Build & Preview
```powershell
npm install
npm run build
npm run preview
```
The production-ready static bundle is output to `d:\GROROCK\dist\`.

## 2. Recommended Static Hosting Providers (Free / Low-Cost Global CDN + HTTPS)

### Option A: Cloudflare Pages (Recommended for Global Speed)
1. Push the `d:\GROROCK` repository to GitHub or GitLab.
2. Log in to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Configure build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Cloudflare automatically provisions SSL/HTTPS and a global edge CDN.

### Option B: Netlify
1. Connect the Git repository in **Netlify → Add new site → Import an existing project**.
2. Build command: `npm run build` | Publish directory: `dist`.
3. Optional: If switching from FormSubmit.co to Netlify Forms, add `data-netlify="true"` on the `<form>` in `src/components/EnquiryForm.astro`.

### Option C: Vercel / GitHub Pages / AWS S3 + CloudFront
- **Vercel:** Select Astro preset (`npm run build`, output `dist`).
- **Any cPanel / Apache / Nginx host:** Upload the entire contents of `dist/` to `public_html/` via SFTP/File Manager, ensuring `404.html` is mapped as the custom 404 error document.

## 3. Domain Connection Guide
Once your final domain (e.g., `grorock.com` or `grorock.in`) is purchased:
1. **Update Domain in Code:**
   - Edit `astro.config.mjs` (`SITE_URL = 'https://www.yourdomain.com'`).
   - Edit `src/config/site.ts` (`url: 'https://www.yourdomain.com'`).
   - Edit `public/robots.txt` (`Sitemap: https://www.yourdomain.com/sitemap-index.xml`).
   - Rebuild (`npm run build`) so canonical URLs, Open Graph tags, JSON-LD, and `sitemap-index.xml` all use the exact live domain.
2. **Configure DNS Records at Your Registrar:**
   - **Using Cloudflare Pages:** Update your domain nameservers to Cloudflare's assigned NS records, then add the custom domain inside Cloudflare Pages (`www.yourdomain.com` + apex `yourdomain.com` redirect).
   - **Using Netlify / Vercel:** Add a `CNAME` record for `www` pointing to your provider's hostname (e.g., `your-site.netlify.app`) and an `ALIAS` / `ANAME` or `A` record for the apex domain per provider instructions.
3. **Verify HTTPS:** Ensure "Always Use HTTPS" / automatic SSL certificate issuance is active (allow 5–30 minutes for DNS propagation).

## 4. Activating the Static Contact & Quote Forms
Forms in `src/components/EnquiryForm.astro` are wired to **FormSubmit.co** (`https://formsubmit.co/info.grorock@gmail.com`) with an instant pre-filled `mailto:info.grorock@gmail.com` fallback:
1. Open the live deployed `/contact/` or `/request-a-quote/` page.
2. Submit one real test enquiry.
3. Check `info.grorock@gmail.com` for an activation email from FormSubmit and click **Activate Form**.
4. Future form submissions from any static host will arrive directly in `info.grorock@gmail.com`.
