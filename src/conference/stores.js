import { useSyncExternalStore } from 'react';

// ---------- delegate state (persisted) ----------
const KEY = 'matickets:conf:v1';
const blank = () => ({ sessions: {}, unlocked: {}, delegates: {}, photos: {} });
let state = blank();
try { const raw = window.localStorage.getItem(KEY); if (raw) state = { ...blank(), ...JSON.parse(raw) }; } catch (e) { /* ignore */ }
const subs = new Set();
const set = (fn) => {
  state = fn(state);
  try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  subs.forEach((f) => f());
};
const sub = (f) => { subs.add(f); return () => subs.delete(f); };
export const useConf = () => useSyncExternalStore(sub, () => state);
const patchRec = (s, c, u, fn) => ({ ...s, delegates: { ...s.delegates, [c]: { ...(s.delegates[c] || {}), [u]: fn((s.delegates[c] || {})[u] || {}) } } });

export const confActions = {
  unlock: (c) => set((s) => ({ ...s, unlocked: { ...s.unlocked, [c]: true } })),
  signIn: (c, d) => set((s) => patchRec({ ...s, unlocked: { ...s.unlocked, [c]: true }, sessions: { ...s.sessions, [c]: d.u } }, c, d.u,
    (r) => ({ redeemed: {}, agenda: [], registered: false, name: d.name, org: d.org, role: d.role, tier: d.tier, ...r, u: d.u }))),
  signOut: (c) => set((s) => { const n = { ...s.sessions }; delete n[c]; return { ...s, sessions: n }; }),
  register: (c, u, data) => set((s) => patchRec(s, c, u, (r) => ({ ...r, ...data, registered: true, at: r.at || Date.now() }))),
  update: (c, u, patch) => set((s) => patchRec(s, c, u, (r) => ({ ...r, ...patch }))),
  setPhoto: (u, photo) => set((s) => ({ ...s, photos: { ...s.photos, [u]: photo } })),
  redeem: (c, u, v) => set((s) => patchRec(s, c, u, (r) => ({ ...r, redeemed: { ...(r.redeemed || {}), [v]: Date.now() } }))),
  resetVouchers: (c, u) => set((s) => patchRec(s, c, u, (r) => ({ ...r, redeemed: {} }))),
  toggleAgenda: (c, u, sid) => set((s) => patchRec(s, c, u, (r) => { const a = r.agenda || []; return { ...r, agenda: a.includes(sid) ? a.filter((x) => x !== sid) : [...a, sid] }; })),
};

// ---------- navigation state (not persisted) ----------
let nav = { open: false, conf: null };
const navSubs = new Set();
const setNav = (p) => { nav = { ...nav, ...p }; navSubs.forEach((f) => f()); };
export const navSub = (f) => { navSubs.add(f); return () => navSubs.delete(f); };
export const getNav = () => nav;
export const useNav = () => useSyncExternalStore(navSub, () => nav);
export const navActions = {
  setOpen: (o) => { if (nav.open !== o || (!o && nav.conf)) setNav({ open: o, conf: o ? nav.conf : null }); },
  toggle: () => setNav({ open: !nav.open, conf: nav.open ? null : nav.conf }),
  openConf: (id) => setNav({ conf: id }),
  closeConf: () => setNav({ conf: null }),
};
