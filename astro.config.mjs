// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cambiar por el dominio real cuando la página esté publicada
const SITE = 'https://misionerosluzdecristo.com';

export default defineConfig({
  site: SITE,
  integrations: [sitemap()],
});
