const EPOCH = Date.UTC(2026, 11, 12); // Daily #1 = 2026-12-12

export function dayNumber(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return Math.floor((Date.UTC(y, m - 1, d) - EPOCH) / 86400000) + 1;
}

export function localDateStr(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function shuffled(total) {
  const a = Array.from({ length: total }, (_, i) => i);
  let s = 12345;
  for (let i = total - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Same claims for everyone on the same day; cycles through a fixed shuffled order.
export function pickIds(n, total, perDay = 3) {
  const order = shuffled(total);
  const start = ((((n - 1) * perDay) % total) + total) % total;
  return Array.from({ length: Math.min(perDay, total) }, (_, i) => order[(start + i) % total]);
}

export function nextStreak(prev, today) {
  if (!prev || !prev.last) return 1;
  const diff = dayNumber(today) - dayNumber(prev.last);
  if (diff === 1) return (prev.streak || 0) + 1;
  if (diff === 0) return prev.streak || 1;
  return 1;
}

export function shareText(n, results, url) {
  const sq = results.map((r) => (r ? '\u{1F7E9}' : '\u{1F7E5}')).join('');
  return `Myth Autopsy Daily #${n} ${sq} ${results.filter(Boolean).length}/${results.length}\n${url}`;
}
