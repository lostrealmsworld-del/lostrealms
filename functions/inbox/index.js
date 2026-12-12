const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
function authed(request, env) {
  const h = request.headers.get('Authorization') || '';
  if (!env.INBOX_PASSWORD || !h.startsWith('Basic ')) return false;
  try { const s = atob(h.slice(6)); return same(s.slice(s.indexOf(':') + 1), env.INBOX_PASSWORD); } catch { return false; }
}
const deny = () => new Response('Login required', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Control room", charset="UTF-8"', 'X-Robots-Tag': 'noindex' } });

export async function onRequestGet({ request, env }) {
  if (!authed(request, env)) return deny();
  const { results } = await env.DB.prepare('SELECT id, name, email, message, created, read FROM messages ORDER BY read ASC, id DESC LIMIT 200').all();
  const unread = results.filter((m) => !m.read).length;
  const rows = results.map((m) => `<article class="${m.read ? 'old' : 'new'}"><p class="m">${esc(m.created.slice(0, 16).replace('T', ' '))} UTC &middot; <b>${esc(m.name || 'No name')}</b>${m.email ? ` &middot; <a href="mailto:${esc(m.email)}">${esc(m.email)}</a>` : ''}</p><p class="t">${esc(m.message)}</p><form method="post"><input type="hidden" name="id" value="${m.id}">${m.read ? '' : '<button name="action" value="read">Mark as read</button> '}<button name="action" value="delete">Delete</button></form></article>`).join('') || '<p>No messages yet.</p>';
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Control room</title><style>body{font:16px/1.5 system-ui;background:#0c1115;color:#dfe6ea;max-width:44rem;margin:0 auto;padding:1rem}nav{display:flex;flex-wrap:wrap;gap:.5rem}nav a{border:1px solid #8fb3c4;padding:.45rem .8rem;text-decoration:none}article{border:1px solid #233039;padding:1rem;margin:1rem 0}article.new{border-color:#8fb3c4}.m{color:#8d9aa3;margin:0 0 .5rem;font-size:.9rem}.t{white-space:pre-wrap;margin:0 0 .75rem}a{color:#8fb3c4}button{padding:.4rem .8rem}</style><h1>Control room</h1><nav><a href="/admin/">Articles and settings</a><a href="https://dash.cloudflare.com/?to=/:account/web-analytics">Visitors</a><a href="https://search.google.com/search-console?resource_id=https%3A%2F%2Fmyth-autopsy.pages.dev%2F">Google search data</a><a href="/">View site</a></nav><h2>Messages (${unread} unread)</h2>${rows}`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-store' } });
}

export async function onRequestPost({ request, env }) {
  if (!authed(request, env)) return deny();
  if (request.headers.get('Origin') !== new URL(request.url).origin) return new Response('Forbidden', { status: 403 });
  const fd = await request.formData();
  const id = Number(fd.get('id'));
  if (Number.isInteger(id)) {
    if (fd.get('action') === 'read') await env.DB.prepare('UPDATE messages SET read = 1 WHERE id = ?').bind(id).run();
    else if (fd.get('action') === 'delete') await env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(id).run();
  }
  return new Response(null, { status: 303, headers: { Location: '/inbox/' } });
}
