import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/site.config.mjs';

export default defineConfig({
  site: SITE.url,
  trailingSlash: 'always',
  // the bare root only redirects to /en/, so it stays out of the sitemap
  integrations: [sitemap({ filter: (page) => page !== `${SITE.url}/` })],
});
