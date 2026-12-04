import { state, buildings, units } from '../models/store.js';
import { esc, icon } from './ui.js';
import { unitRow, pageHead, empty } from './parts.js';

function card(b) {
  const open = state.open.has(b.id), id = esc(b.id);
  const n = b.units.length, occ = b.units.filter((u) => u['Occupancy Status'] === 'Occupied').length;
  const rate = n ? Math.round((occ / n) * 100) : 0;
  return `<section class="card">
    <div class="bhead">
      <span class="tile">${icon('building', 22)}</span>
      <div class="grow"><h3>${esc(b.name)}</h3><p class="mut">${esc(b.address)}</p></div>
      <span class="pill ${rate === 100 ? 'on' : ''}">${rate}% occupied</span>
    </div>
    <div class="bstats"><span><b>${n}</b> ${n === 1 ? 'unit' : 'units'}</span><span class="pos"><b>${occ}</b> occupied</span><span><b>${n - occ}</b> vacant</span></div>
    <div class="bar" role="img" aria-label="${rate}% occupied"><i style="width:${rate}%"></i></div>
    <div class="btnrow">
      <button class="btn ghost sm" data-act="toggle" data-id="${id}" aria-expanded="${open}" aria-controls="u-${id}">${icon('chevron', 16)} ${open ? 'Hide units' : 'View units'}</button>
      <button class="btn soft sm" data-w data-act="addU" data-id="${id}">${icon('plus', 16)} Add unit</button>
      <button class="btn ghost sm" data-w data-act="editB" data-id="${id}">${icon('pencil', 16)} Edit</button>
      <button class="btn danger sm" data-w data-act="remB" data-id="${id}">${icon('trash', 16)} Remove</button>
    </div>
    ${open ? `<div class="units" id="u-${id}">${b.units.map(unitRow).join('')}</div>` : ''}
  </section>`;
}

export const bld = {
  view() {
    const list = buildings();
    return {
      title: 'Buildings & Units',
      body: `${pageHead('Buildings & Units', `${list.length} ${list.length === 1 ? 'building' : 'buildings'} · ${units().length} units`, `<button class="btn primary" data-w data-act="addB">${icon('plus', 18)} Add building</button>`)}
        ${list.length ? `<div class="blist">${list.map(card).join('')}</div>` : empty('building', 'No buildings yet', 'Add your first building to start managing units and tenants.', `<button class="btn primary" data-w data-act="addB">${icon('plus', 18)} Add building</button>`)}`,
    };
  },
};
