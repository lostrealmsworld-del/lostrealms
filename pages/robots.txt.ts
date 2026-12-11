import { SITE } from '../site.config.mjs';

export const GET = () =>
  new Response(`User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${SITE.url}/sitemap-index.xml\n`);
