import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { LuX } from 'react-icons/lu';

export const ThemeCtx = createContext(null);
export const useTh = () => useContext(ThemeCtx);

export const Band = ({ colors, h = 6 }) => (
  <div className="flex" style={{ height: h }} aria-hidden="true">{colors.map((c, i) => <span key={i} className="flex-1" style={{ background: c }} />)}</div>
);

export const headStyle = (th, extra) => ({ fontFamily: th.head, fontWeight: th.headWeight, letterSpacing: th.headTrack, textTransform: th.headCase || 'none', ...extra });
export const cardStyle = (th, extra) => ({ background: th.card, border: `1px solid ${th.line}`, borderRadius: th.radius, ...extra });
export const primaryBtn = (th, extra) => ({ background: th.acc, color: th.onAcc, borderRadius: th.pill, fontFamily: th.body, ...extra });
export const ghostBtn = (th, extra) => ({ border: `1px solid ${th.line}`, borderRadius: th.pill, color: th.fg, fontFamily: th.body, ...extra });

// themed bottom sheet that sits inside the conference container
export function ThemedSheet({ open, onClose, children, tall = false, label }) {
  const th = useTh();
  const [shown, setShown] = useState(open);
  const [anim, setAnim] = useState(false);
  useEffect(() => {
    if (open) { setShown(true); const r = requestAnimationFrame(() => setAnim(true)); return () => cancelAnimationFrame(r); }
    setAnim(false); const t = setTimeout(() => setShown(false), 260); return () => clearTimeout(t);
  }, [open]);
  if (!shown) return null;
  return (
    <div className="absolute inset-0 z-40 flex items-end" role="dialog" aria-modal="true" aria-label={label}>
      <div onClick={onClose} className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300" style={{ opacity: anim ? 1 : 0 }} />
      <div className="relative flex w-full flex-col overflow-hidden transition-transform duration-300 ease-out" style={{ maxHeight: '92%', height: tall ? '92%' : 'auto', transform: anim ? 'none' : 'translateY(100%)', background: `linear-gradient(180deg, ${th.bg2}, ${th.bg})`, color: th.fg, borderRadius: `${Math.max(th.radius, 12) + 10}px ${Math.max(th.radius, 12) + 10}px 0 0`, borderTop: `1px solid ${th.line}` }}>
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/35 backdrop-blur" style={{ border: `1px solid ${th.line}` }}><LuX className="h-5 w-5" /></button>
        {children}
      </div>
    </div>
  );
}

export const Field = ({ label, children }) => {
  const th = useTh();
  return <label className="block"><span className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest" style={{ color: th.muted }}>{label}</span>{children}</label>;
};
export const inputStyle = (th) => ({ background: 'rgba(0,0,0,.28)', border: `1px solid ${th.line}`, borderRadius: Math.min(th.radius, 14), color: th.fg, fontFamily: th.body });
export const inputCls = 'w-full px-4 py-3.5 text-[15px] outline-none placeholder:opacity-40 focus:ring-2';

export function Avatar({ photo, name, size = 44, rounded = 12 }) {
  const th = useTh();
  return photo
    ? <img src={photo} alt={name} width={size} height={size} className="shrink-0 object-cover" style={{ width: size, height: size, borderRadius: rounded }} />
    : <span className="grid shrink-0 place-items-center font-bold" style={{ width: size, height: size, borderRadius: rounded, background: th.acc, color: th.onAcc, fontSize: size * 0.38 }}>{(name || '?').split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()}</span>;
}

// center-crop to a 4:5 portrait, biased toward the top so faces stay in frame
export async function processPhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const W = 360, H = 450; const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    const s = Math.max(W / img.naturalWidth, H / img.naturalHeight); const w = img.naturalWidth * s, h = img.naturalHeight * s;
    g.drawImage(img, (W - w) / 2, (H - h) * 0.2, w, h);
    return c.toDataURL('image/jpeg', 0.82);
  } finally { URL.revokeObjectURL(url); }
}
