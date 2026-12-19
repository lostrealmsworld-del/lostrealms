import { getCollection } from 'astro:content';
import { SITE, themesFor } from '../site.config.mjs';
import { slugOf } from '../lib/slug.js';

// A plain, single-file sitemap (in addition to the generated sitemap-index.xml).
const STATIC = ['', 'about', 'contact', 'privacy', 'annals', 'bestiary', 'play', 'play/daily-verdict', 'play/slavic-spirit-quiz'];

export async function GET() {
  const urls = [];
  for (const lang of SITE.langs) {
    for (const p of STATIC) urls.push({ loc: `${SITE.url}/${lang}/${p ? p + '/' : ''}` });
    if (lang === 'en') urls.push({ loc: `${SITE.url}/en/vikings/name-generator/` });
    for (const x of themesFor(lang).filter((x) => x.active)) urls.push({ loc: `${SITE.url}/${lang}/${x.id}/` });
  }
  const posts = await getCollection('articles', (a) => !a.data.draft && SITE.langs.includes(a.data.lang));
  for (const a of posts) urls.push({ loc: `${SITE.url}/${a.data.lang}/${a.data.theme}/${slugOf(a)}/`, lastmod: a.data.date.toISOString().slice(0, 10) });
  const body = urls.map((u) => `<url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
