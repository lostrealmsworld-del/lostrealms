const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json' } });

export async function onRequestPost({ request, env }) {
  let data;
  try { data = await request.json(); } catch { return json({ ok: false, error: 'Bad request.' }, 400); }
  if (data.website) return json({ ok: true }); // honeypot: bots fill this hidden field
  const name = String(data.name || '').trim().slice(0, 80);
  const email = String(data.email || '').trim().slice(0, 120);
  const message = String(data.message || '').trim().slice(0, 3000);
  if (message.length < 10) return json({ ok: false, error: 'Please write a little more.' }, 400);
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ ok: false, error: 'Please check the email address.' }, 400);
  const form = new FormData();
  form.append('secret', env.TURNSTILE_SECRET || '');
  form.append('response', String(data.token || ''));
  let ok = false;
  try { ok = (await (await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form })).json()).success; } catch {}
  if (!ok) return json({ ok: false, error: 'Spam check failed. Please try again.' }, 400);
  await env.DB.prepare('INSERT INTO messages (name, email, message, created) VALUES (?, ?, ?, ?)').bind(name, email, message, new Date().toISOString()).run();
  return json({ ok: true });
}
