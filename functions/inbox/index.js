const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
function authed(request, env) {
  const h = request.headers.get('Authorization') || '';
  if (!env.INBOX_PASSWORD || !h.startsWith('Basic ')) return false;
  try { const s = atob(h.slice(6)); return same(s.slice(s.indexOf(':') + 1), env.INBOX_PASSWORD); } catch { return false; }
}
const deny = () => new Response('Login required', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Inbox", charset="UTF-8"', 'X-Robots-Tag': 'noindex' } });

export async function onRequestGet({ request, env }) {
  if (!authed(request, env)) return deny();
  const { results } = await env.DB.prepare('SELECT id, name, email, message, created FROM messages ORDER BY id DESC LIMIT 200').all();
  const rows = results.map((m) => `<article><p class="m">${esc(m.created.slice(0, 16).replace('T', ' '))} UTC &middot; <b>${esc(m.name || 'No name')}</b>${m.email ? ` &middot; <a href="mailto:${esc(m.email)}">${esc(m.email)}</a>` : ''}</p><p class="t">${esc(m.message)}</p><form method="post"><input type="hidden" name="id" value="${m.id}"><button>Delete</button></form></article>`).join('') || '<p>No messages yet.</p>';
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Inbox</title><style>body{font:16px/1.5 system-ui;background:#0c1115;color:#dfe6ea;max-width:44rem;margin:0 auto;padding:1rem}article{border:1px solid #233039;padding:1rem;margin:1rem 0}.m{color:#8d9aa3;margin:0 0 .5rem;font-size:.9rem}.t{white-space:pre-wrap;margin:0 0 .75rem}a{color:#8fb3c4}button{padding:.4rem .8rem}</style><h1>Inbox</h1>${rows}`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-store' } });
}

export async function onRequestPost({ request, env }) {
  if (!authed(request, env)) return deny();
  if (request.headers.get('Origin') !== new URL(request.url).origin) return new Response('Forbidden', { status: 403 });
  const id = Number((await request.formData()).get('id'));
  if (Number.isInteger(id)) await env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(id).run();
  return new Response(null, { status: 303, headers: { Location: '/inbox/' } });
}
