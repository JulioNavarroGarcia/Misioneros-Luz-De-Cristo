import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://misionerosluzdecristo.com';

export default defineConfig({
  site: SITE,
  build: { inlineStylesheets: 'always' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap({ changefreq: 'monthly', lastmod: new Date() })],
});
