import { getCollection } from 'astro:content';
import { SITE } from '../site.config.mjs';
import { slugOf } from '../lib/slug.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const posts = (await getCollection('articles', (a) => !a.data.draft && SITE.langs.includes(a.data.lang))).sort((a, b) => +b.data.date - +a.data.date);
  const items = posts
    .map((a) => {
      const u = `${SITE.url}/${a.data.lang}/${a.data.theme}/${slugOf(a)}/`;
      return `<item><title>${esc(a.data.title)}</title><link>${u}</link><guid>${u}</guid><pubDate>${a.data.date.toUTCString()}</pubDate><description>${esc(a.data.description)}</description></item>`;
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(SITE.name)}</title><link>${SITE.url}</link><description>${esc(SITE.tagline)}</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
