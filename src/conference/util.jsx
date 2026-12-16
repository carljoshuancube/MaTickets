import React from 'react';

const DAY = 86400000;
const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
export const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const fromISO = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (n) => toISO(new Date(startOfToday().getTime() + n * DAY));
export const nextWeekday = (w) => { const t = startOfToday(); return toISO(new Date(t.getTime() + ((w - t.getDay() + 7) % 7) * DAY)); };
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const prettyDate = (iso) => { const d = fromISO(iso); return `${WD[d.getDay()]} ${d.getDate()} ${MO[d.getMonth()]}`; };
export const longDate = (iso) => `${prettyDate(iso)} ${fromISO(iso).getFullYear()}`;
export const daysUntil = (iso) => Math.round((fromISO(iso).getTime() - startOfToday().getTime()) / DAY);
export const fmtTime = (ts) => new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

export function QR({ value, size = 112, fg = '#000', bg = '#fff' }) {
  const N = 25;
  const r = rng(hash(String(value)));
  const finder = (x, y) => {
    const f = (ox, oy) => {
      const dx = x - ox, dy = y - oy;
      if (dx < -1 || dy < -1 || dx > 7 || dy > 7) return null;
      if (dx === -1 || dy === -1 || dx === 7 || dy === 7) return 0;
      const edge = dx === 0 || dy === 0 || dx === 6 || dy === 6;
      const core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
      return edge || core ? 1 : 0;
    };
    return f(0, 0) ?? f(N - 7, 0) ?? f(0, N - 7);
  };
  let d = '';
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const f = finder(x, y);
    const on = f !== null ? f === 1 : r() > 0.52;
    if (on) d += `M${x + 1} ${y + 1}h1v1h-1z`;
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${N + 2} ${N + 2}`} shapeRendering="crispEdges" role="img" aria-label="QR code">
      <rect width={N + 2} height={N + 2} fill={bg} />
      <path d={d} fill={fg} />
    </svg>
  );
}

export function Barcode({ value, height = 24, fg = '#000' }) {
  const r = rng(hash(String(value) + 'bar'));
  const bars = [];
  let x = 0;
  while (x < 118) { const w = 1 + Math.floor(r() * 3); if (r() > 0.28) bars.push(<rect key={x} x={x} y="0" width={w} height={height} fill={fg} />); x += w + 1 + Math.floor(r() * 2); }
  return <svg width="100%" height={height} viewBox={`0 0 120 ${height}`} preserveAspectRatio="none" aria-hidden="true">{bars}</svg>;
}
