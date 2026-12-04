import { state, occupied, tenantName } from '../models/store.js';
import { esc, fmt, icon } from './ui.js';
import { pageHead, empty, searchBox } from './parts.js';

const match = (u) => `${tenantName(u)} ${u['Unit Number']} ${u.Contact} ${u['Building Name']}`.toLowerCase().includes(state.q.toLowerCase());
const edit = (u) => `<button class="btn ghost sm" data-w data-act="editU" data-id="${esc(u['Unit ID'])}" aria-label="Edit ${esc(tenantName(u))}">${icon('pencil', 16)} Edit</button>`;
const occ = '<span class="pill on">Occupied</span>';

const row = (u) => `<tr>
  <td><b>${esc(tenantName(u))}</b><br>${occ}</td>
  <td>${esc(u['Building Name'])}<br><span class="tsub">Unit ${esc(u['Unit Number'])}</span></td>
  <td>${esc(u.Contact || '—')}</td><td>${esc(u['Joining Date'] || '—')}</td>
  <td class="num">${fmt(u['Base Rent'])}</td><td class="acts">${edit(u)}</td></tr>`;

const card = (u) => `<div class="tn">
  <div class="bhead"><div class="grow"><b>${esc(tenantName(u))}</b><p class="mut">${esc(u['Building Name'])} · Unit ${esc(u['Unit Number'])}</p></div>${occ}</div>
  <div class="facts"><div><span>Contact</span>${esc(u.Contact || '—')}</div><div><span>Joined</span>${esc(u['Joining Date'] || '—')}</div><div><span>Base rent</span>${fmt(u['Base Rent'])}</div></div>
  ${edit(u)}</div>`;

export const ten = {
  list() {
    const l = occupied().filter(match);
    if (!l.length) return state.q
      ? empty('search', 'No tenants found', 'Try a different name, unit, phone number or building.')
      : empty('users', 'No tenants yet', 'Tenants appear here once a unit is marked Occupied.', '<button class="btn primary" data-act="tab" data-id="bld">Go to Buildings &amp; Units</button>');
    return `<div class="card tcard"><div class="tbl-wrap sw"><table class="tbl"><thead><tr><th>Tenant</th><th>Building / unit</th><th>Contact</th><th>Joined</th><th class="num">Base rent</th><th class="acts"><span class="sr">Actions</span></th></tr></thead><tbody>${l.map(row).join('')}</tbody></table></div></div>
      <div class="cards">${l.map(card).join('')}</div>`;
  },
  view() {
    const n = occupied().length;
    return {
      title: 'Tenants',
      body: `${pageHead('Tenants', `${n} occupied ${n === 1 ? 'unit' : 'units'}`)}
        <div class="toolbar">${searchBox('Search tenants', 'Search name, unit, phone or building')}</div>
        <div id="list">${ten.list()}</div>`,
    };
  },
};
