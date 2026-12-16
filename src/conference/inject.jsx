import React from 'react';
import { createRoot } from 'react-dom/client';
import { ConfApp } from './conf.jsx';
import { getNav, navSub, navActions } from './stores.js';

// Adds a "Conferences" tab to the existing bottom navigation and mounts the conference module over the page.
const INACTIVE = 'flex flex-col items-center gap-0.5 rounded-full py-2 text-[11px] tracking-tight font-bold transition text-white/60';
const ACTIVE = 'flex flex-col items-center gap-0.5 rounded-full py-2 text-[11px] tracking-tight font-bold transition bg-brand text-black';
const ICON = '<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" height="1em" width="1em" aria-hidden="true"><path d="M2 3h20"></path><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"></path><path d="m7 21 5-5 5 5"></path></svg>Conferences';

let saved = null;
function paint(grid) {
  const btn = grid.querySelector('[data-conf-tab]'); if (!btn) return;
  const open = getNav().open;
  if (open) {
    const cur = grid.querySelector('button[aria-current="page"]:not([data-conf-tab])');
    if (cur) { saved = { el: cur, cls: cur.className }; cur.className = INACTIVE; cur.removeAttribute('aria-current'); }
    btn.className = ACTIVE; btn.setAttribute('aria-current', 'page');
  } else {
    btn.className = INACTIVE; btn.removeAttribute('aria-current');
    if (saved && saved.el.isConnected) { saved.el.className = saved.cls; saved.el.setAttribute('aria-current', 'page'); }
    saved = null;
  }
}

function inject(grid) {
  grid.classList.remove('grid-cols-4'); grid.classList.add('grid-cols-5');
  const btn = document.createElement('button');
  btn.setAttribute('data-conf-tab', '1'); btn.className = INACTIVE; btn.innerHTML = ICON;
  const kids = Array.from(grid.children);
  grid.insertBefore(btn, kids[kids.length - 1] || null);
  btn.addEventListener('click', (e) => { e.stopPropagation(); navActions.toggle(); });
  grid.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button'); if (b && !b.hasAttribute('data-conf-tab') && getNav().open) navActions.setOpen(false); }, true);
  const off = navSub(() => { if (!grid.isConnected) { off(); return; } paint(grid); });
  paint(grid);
}

function sync() {
  const nav = document.querySelector('nav[aria-label="Main"]');
  const grid = nav && nav.firstElementChild;
  if (!grid) { if (getNav().open || getNav().conf) navActions.setOpen(false); return; }
  if (!grid.querySelector('[data-conf-tab]')) inject(grid);
}

const host = document.createElement('div');
host.id = 'conf-root';
document.body.appendChild(host);
createRoot(host).render(<ConfApp />);
new MutationObserver(sync).observe(document.body, { childList: true, subtree: true });
sync();
