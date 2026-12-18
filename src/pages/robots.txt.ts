import { SITE } from '../site.config.mjs';

export const GET = () =>
  new Response(`User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /inbox/\nDisallow: /api/\n\nSitemap: ${SITE.url}/sitemap.xml\nSitemap: ${SITE.url}/sitemap-index.xml\n`);
