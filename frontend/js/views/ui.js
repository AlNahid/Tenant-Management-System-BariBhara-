// Shared UI helpers: escaping, money, Lucide-style icons, toasts, accessible modals, form builder.
import { state } from '../models/store.js';

export const $ = (s) => document.querySelector(s);
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const fmt = (n) => '৳' + Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });

const PATHS = {
  dash: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',
  building: 'M5 21V4h9v17M14 9h5v12M9 8h1M9 12h1M9 16h1M3 21h18',
  users: 'M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5a3 3 0 010 6M18 14c2 .7 3 2.7 3 6',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  wallet: 'M3 7h15a3 3 0 013 3v8a2 2 0 01-2 2H5a2 2 0 01-2-2zM3 7l11-3v3M16 14h2',
  gear: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 13a7.6 7.6 0 000-2l2-1.6-2-3.4-2.4 1a7.5 7.5 0 00-1.7-1L15 3h-4l-.4 2.9a7.5 7.5 0 00-1.7 1l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 000 2l-2 1.6 2 3.4 2.4-1c.5.4 1.1.7 1.7 1L11 21h4l.4-2.9c.6-.3 1.2-.6 1.7-1l2.4 1 2-3.4z',
  pencil: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6',
  plus: 'M12 5v14M5 12h14',
  chevron: 'M6 9l6 6 6-6',
  chevr: 'M9 6l6 6-6 6',
  search: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3',
  x: 'M18 6L6 18M6 6l12 12',
  refresh: 'M21 12a9 9 0 01-15.5 6.2L3 16M3 12a9 9 0 0115.5-6.2L21 8M21 3v5h-5M3 21v-5h5',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z',
  eyeoff: 'M3 3l18 18M10.6 5.1A9.7 9.7 0 0112 5c6.5 0 10 7 10 7a17 17 0 01-3.2 4.1M6.6 6.6C3.6 8.5 2 12 2 12s3.5 7 10 7a9.7 9.7 0 004.4-1.1M9.9 9.9a3 3 0 004.2 4.2',
  panel: 'M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zM9 3v18',
  download: 'M12 3v12M7 10l5 5 5-5M5 21h14',
  share: 'M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6',
  logout: 'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9',
  wifioff: 'M2 2l20 20M8.5 16.5a5 5 0 017 0M2 8.8a15 15 0 014.2-2.7M22 8.8a15 15 0 00-8-3.7M5 12.9a10 10 0 015.2-2.8M19 12.9a10 10 0 00-2.4-1.9M12 20h.01',
  check: 'M20 6L9 17l-5-5',
  alert: 'M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
  sheet: 'M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V8zM14 3v5h5M8 13h8M8 17h8',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  door: 'M4 21V4a1 1 0 011-1h10a1 1 0 011 1v17M2 21h20M12 12h.01',
  percent: 'M19 5L5 19M7 9a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z',
};
export const icon = (name, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${PATHS[name] || ''}"/></svg>`;

export function toast(message, isError) {
  const el = document.createElement('div');
  el.className = 'toast' + (isError ? ' err' : '');
  el.innerHTML = `${icon(isError ? 'alert' : 'check', 18)}<span></span>`;
  el.lastChild.textContent = message;
  $('#toasts').append(el);
  setTimeout(() => el.remove(), isError ? 5500 : 3400);
}

export const options = (pairs, selected, allLabel) =>
  (allLabel ? `<option value="">${allLabel}</option>` : '') +
  pairs.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(selected) ? 'selected' : ''}>${esc(l)}</option>`).join('');

// ---- Modals: centered dialog on desktop, bottom sheet on phones ------------
let lastFocus = null;
export const head = (title) =>
  `<header class="mh"><h2 id="mt">${esc(title)}</h2><button type="button" class="iconbtn" data-act="close" aria-label="Close dialog">${icon('x', 18)}</button></header>`;

export function modal(html, cls = '') {
  closeModal();
  lastFocus = document.activeElement;
  const el = document.createElement('div');
  el.className = 'mo';
  el.innerHTML = `<div class="md ${cls}" role="dialog" aria-modal="true" aria-labelledby="mt">${html}</div>`;
  el.onclick = (e) => { if (e.target === el) closeModal(); };
  el.onkeydown = (e) => { // keep Tab focus inside the dialog
    if (e.key !== 'Tab') return;
    const f = [...el.querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled)')];
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  document.body.append(el);
  document.body.classList.add('lock');
  el.querySelector('input,select,.primary')?.focus();
  return el;
}

export function closeModal() {
  const had = document.querySelector('.mo');
  had?.remove();
  document.body.classList.remove('lock');
  if (state.bill) { URL.revokeObjectURL(state.bill.url); state.bill = null; }
  if (had && lastFocus?.isConnected) lastFocus.focus();
}

// Confirmation dialog. onConfirm returns true to close. danger styles destructive actions.
export function ask(title, onConfirm, label = 'Confirm', danger = false) {
  const el = modal(`${head(danger ? 'Are you sure?' : 'Please confirm')}<p class="mdesc">${esc(title)}</p>
    <div class="acts"><button class="btn ghost" data-act="close">Cancel</button><button class="btn primary ${danger ? 'danger' : ''}" id="ok">${esc(label)}</button></div>`);
  const ok = el.querySelector('#ok');
  ok.onclick = async () => {
    ok.disabled = true; ok.classList.add('busy');
    if (await onConfirm()) closeModal(); else { ok.disabled = false; ok.classList.remove('busy'); }
  };
}

export const field = (label, name, value = '', attrs = '') =>
  `<label>${label}<input name="${name}" value="${esc(value)}" ${attrs}></label>`;

// Titled group of fields inside a form
export const section = (title, body) => `<section class="fsec"><h3>${title}</h3>${body}</section>`;

// Form modal. onSubmit(values) returns true to close. Blocks double submits.
export function form(title, body, onSubmit, button = 'Save') {
  const el = modal(`${head(title)}<form>${body}<div class="acts"><button type="button" class="btn ghost" data-act="close">Cancel</button><button class="btn primary">${esc(button)}</button></div></form>`);
  const f = el.querySelector('form');
  let busy = false;
  f.onsubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    busy = true;
    const submit = f.querySelector('.primary');
    submit.disabled = true; submit.classList.add('busy');
    const ok = await onSubmit(Object.fromEntries(new FormData(f)));
    busy = false;
    submit.disabled = false; submit.classList.remove('busy');
    if (ok) closeModal();
  };
  return el;
}
