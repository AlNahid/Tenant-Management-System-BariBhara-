// Reusable pieces: page header, empty state, sync chip, filter bar, payment list.
import { state, buildings, units } from '../models/store.js';
import { esc, fmt, icon, options } from './ui.js';
import { MONTHS } from '../config.js';

export const pageHead = (title, desc = '', actions = '') =>
  `<div class="phead"><div><h1>${title}</h1>${desc ? `<p class="mut">${desc}</p>` : ''}</div>${actions ? `<div class="pactions">${actions}</div>` : ''}</div>`;

export const empty = (ic, title, text, action = '') =>
  `<div class="empty"><span class="eicon">${icon(ic, 24)}</span><h3>${title}</h3><p class="mut">${text}</p>${action}</div>`;

// Honest status: offline and failed syncs never look "Synced".
export function syncStatus() {
  if (!state.online) return { cls: 'stale', label: 'Offline · cached' };
  if (state.error) return { cls: 'bad', label: 'Sync failed' };
  if (state.stale) return { cls: 'stale', label: 'Cached' };
  return { cls: '', label: 'Synced' };
}
export const syncChip = () => { const s = syncStatus(); return `<span class="chip ${s.cls}">${s.label}</span>`; };
export const lastSync = () => (state.syncedAt ? new Date(state.syncedAt).toLocaleString() : 'never');

export const periodLabel = () => `${state.f.month ? MONTHS[state.f.month - 1] : 'All months'} ${state.f.year || ''}`.trim();

export function periodBar(withBuildingUnit) {
  const f = state.f;
  const years = [...new Set([...state.data['Rent Payments'].map((p) => String(p['Date Received']).slice(0, 4)), String(new Date().getFullYear())])]
    .sort().reverse().map((y) => [y, y]);
  const unitList = f.building ? units().filter((u) => u['Building ID'] === f.building) : units();
  return `<div class="filters">
    ${withBuildingUnit ? `
      <select data-f="building" aria-label="Building">${options(buildings().map((b) => [b.id, b.name]), f.building, 'All buildings')}</select>
      <select data-f="unit" aria-label="Unit">${options(unitList.map((u) => [u['Unit ID'], `${u['Building Name']} · ${u['Unit Number']}`]), f.unit, 'All units')}</select>` : ''}
    <select data-f="month" aria-label="Month">${options(MONTHS.map((m, i) => [i + 1, m]), f.month, 'All months')}</select>
    <select data-f="year" aria-label="Year">${options(years, f.year, 'All years')}</select>
  </div>`;
}

export const searchBox = (label, placeholder) =>
  `<div class="searchbox">${icon('search', 18)}<input id="q" type="search" autocomplete="off" aria-label="${label}" placeholder="${placeholder}" value="${esc(state.q)}"></div>`;

// Table on wide screens, cards on narrow ones. actions=false hides edit/delete.
export function paymentTable(list, actions = true) {
  const note = (p) => (p.Archived ? ` <span class="pill warn">${esc(p.Archived)}</span>` : '');
  const btns = (p) => `<div class="iconrow">
    <button class="iconbtn" data-w data-act="editP" data-id="${esc(p['Payment ID'])}" aria-label="Edit payment" title="Edit">${icon('pencil', 16)}</button>
    <button class="iconbtn danger" data-w data-act="delP" data-id="${esc(p['Payment ID'])}" aria-label="Delete payment" title="Delete">${icon('trash', 16)}</button></div>`;
  return `<div class="tbl-wrap sw"><table class="tbl"><thead><tr><th>Building</th><th>Unit</th><th>Date received</th><th class="num">Amount</th>${actions ? '<th class="acts"><span class="sr">Actions</span></th>' : ''}</tr></thead><tbody>
    ${list.map((p) => `<tr><td><b>${esc(p['Building Name'])}</b></td><td>${esc(p['Unit Number'])}</td><td>${esc(p['Date Received'])}${note(p)}</td><td class="num pos"><b>+${fmt(p['Amount Received'])}</b></td>${actions ? `<td class="acts">${btns(p)}</td>` : ''}</tr>`).join('')}
  </tbody></table></div>
  <div class="cards">${list.map((p) => `<div class="pcard"><div class="grow"><b>${esc(p['Building Name'])}</b><p class="mut">Unit ${esc(p['Unit Number'])} · ${esc(p['Date Received'])}${note(p)}</p></div><b class="pos">+${fmt(p['Amount Received'])}</b>${actions ? btns(p) : ''}</div>`).join('')}</div>`;
}

export function unitRow(u) {
  const id = esc(u['Unit ID']);
  const occ = u['Occupancy Status'] === 'Occupied';
  return `<div class="urow">
    <div class="utile">${esc(u['Unit Number'])}</div>
    <div class="grow">
      <b>${occ ? esc(`${u['First Name']} ${u['Last Name']}`.trim()) : 'Vacant'}</b>
      <p class="mut"><span class="pill ${occ ? 'on' : ''}">${occ ? 'Occupied' : 'Empty'}</span>${occ ? ` · Meter ${esc(u['Electricity Meter ID'] || '—')}` : ''}</p>
    </div>
    <div class="uacts">
      ${occ ? `<button class="btn soft sm" data-w data-act="gen" data-id="${id}">${icon('receipt', 16)} Generate Rent</button>` : ''}
      <button class="iconbtn" data-w data-act="editU" data-id="${id}" aria-label="Edit unit ${esc(u['Unit Number'])}" title="Edit unit">${icon('pencil', 16)}</button>
      <button class="iconbtn danger" data-w data-act="remU" data-id="${id}" aria-label="Remove unit ${esc(u['Unit Number'])}" title="Remove unit">${icon('trash', 16)}</button>
    </div>
  </div>`;
}
