# Grorock — Backup & Content Editing Guide

## 1. How to Edit Content Safely
All website text and product data live in clean TypeScript modules—you do not need to touch HTML layouts for routine updates:
- **Brand email, pending owner details, form endpoints, navigation:** `src/config/site.ts`
- **Products A–E & Technical Specifications:** `src/data/products.ts`
- **Crop Applications (31 crops):** `src/data/crops.ts`
- **Hydroponic Systems:** `src/data/systems.ts`
- **FAQs:** `src/data/faqs.ts`
- **Educational Blog Articles (18 guides):** `src/data/articles.ts`

After updating any specifications in `src/data/products.ts`, run:
```powershell
python scripts/generate_pdfs.py
npm run build
```
This keeps both the website and downloadable PDFs synchronized.

## 2. Website Backup Procedures
Because Grorock is a static website with zero database, backing up the entire site is fast and self-contained:
1. **Source Code & Assets Backup (Recommended Primary):**
   - Maintain the repository in a private **GitHub / GitLab** remote so every edit has full version history.
   - Periodically archive the complete `d:\GROROCK` directory (excluding `node_modules/` and `.astro/`, keeping `src/`, `public/`, `assets-source/`, `scripts/`, `docs/`, `package.json`, and `astro.config.mjs`) into a dated ZIP file stored in cloud drive / external storage.
2. **Production Build Snapshot:**
   - Archive `d:\GROROCK\dist\` after every release build so you can restore the exact static HTML bundle immediately on any static host.
