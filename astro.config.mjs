import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Owner configuration: Replace with the confirmed production domain before deployment
const SITE_URL = process.env.SITE_URL || 'https://www.grorock.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'weekly',
      priority: 0.7,
    }),
  ],
  build: {
    format: 'directory',
  },
});
