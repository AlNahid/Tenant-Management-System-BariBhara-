import { state, occupied, tenantName } from '../models/store.js';
import { esc, fmt, icon } from './ui.js';
import { pageHead, empty, searchBox } from './parts.js';

const match = (u) => `${tenantName(u)} ${u['Unit Number']} ${u['Building Name']} ${u['Electricity Meter ID']}`.toLowerCase().includes(state.q.toLowerCase());

export const gen = {
  list() {
    const l = occupied().filter(match);
    if (!l.length) return state.q
      ? empty('search', 'No matching units', 'Try a different tenant, building or unit number.')
      : empty('receipt', 'No occupied units available', 'Mark a unit as Occupied to generate its rent bill.', '<button class="btn primary" data-act="tab" data-id="bld">Go to Buildings &amp; Units</button>');
    return `<div class="gwrap">${l.map((u) => `<div class="gcard">
      <div class="bhead"><span class="tile">${icon('users', 20)}</span><div class="grow"><b>${esc(tenantName(u))}</b><p class="mut">${esc(u['Building Name'])} · Unit ${esc(u['Unit Number'])}</p><p class="tsub">Meter ${esc(u['Electricity Meter ID'] || '—')} · Base rent ${fmt(u['Base Rent'])}</p></div></div>
      <button class="btn primary wide" data-w data-act="gen" data-id="${esc(u['Unit ID'])}">${icon('receipt', 18)} Generate Rent</button></div>`).join('')}</div>`;
  },
  view() {
    return {
      title: 'Generate Rent',
      body: `${pageHead('Generate Rent', 'Select an occupied unit to create a rent bill. Bills are generated on demand and are not saved.')}
        <div class="toolbar">${searchBox('Search units or tenants', 'Search tenant, building, unit or meter')}</div>
        <div id="list">${gen.list()}</div>`,
    };
  },
};
