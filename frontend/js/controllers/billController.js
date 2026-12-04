// Rent bill flow: details → review → hold to confirm → PNG preview/download/share.
// Nothing here is saved; the PNG exists only for the current preview.
import { state, unit } from '../models/store.js';
import { total, validCharge } from '../models/calc.js';
import { makeBillPng } from '../views/billImage.js';
import { modal, head, $, esc, fmt, options, toast, icon } from '../views/ui.js';
import { online } from './helpers.js';
import { MONTHS } from '../config.js';
import { tenantName } from '../models/store.js';

const NEXT = '<button class="btn primary wide" data-act="gnext">Review and confirm</button>';

export function gen(d) {
  if (!online()) return;
  const u = unit(d.id);
  const now = new Date();
  const el = modal(`${head('Generate rent')}
    <ol class="steps" data-step="1"><li>1 · Details</li><li>2 · Review &amp; confirm</li></ol>
    <div class="uinfo"><b>${esc(tenantName(u))}</b><p class="mut">${esc(u['Building Name'])} · Unit ${esc(u['Unit Number'])} · Meter ${esc(u['Electricity Meter ID'] || '—')}</p><p class="mut">${esc(u['Building Address'])}</p></div>
    <div class="g2">
      <label>Billing month<select id="gm">${options(MONTHS.map((m, i) => [i + 1, m]), now.getMonth() + 1)}</select></label>
      <label>Billing year<input id="gy" type="number" value="${now.getFullYear()}"></label>
    </div>
    <label>Electricity bill (৳)<input id="ge" type="number" min="0" step="any" inputmode="decimal" placeholder="0"></label>
    <label>Due date<input id="gd" type="date"></label>
    <div id="gp" class="breakdown" aria-live="polite"></div>
    <div id="gx">${NEXT}</div>`);
  el.dataset.id = d.id;

  const preview = () => {
    const cur = unit(d.id), e = $('#ge').value, elec = validCharge(e) ? +e : 0;
    $('#gp').innerHTML = [['Base Rent', cur['Base Rent']], ['Water Bill', cur['Water Bill']], ['Gas Bill', cur['Gas Bill']], ['Service Charge', cur['Service Charge']], ['Electricity Bill', elec]]
      .map(([l, v]) => `<div class="ln"><span>${l}</span><span>${fmt(v)}</span></div>`).join('') +
      `<div class="tot"><span>Total Due</span><span>${fmt(total(cur['Base Rent'], cur['Water Bill'], cur['Gas Bill'], cur['Service Charge'], elec))}</span></div>`;
  };
  preview();
  $('#ge').oninput = preview;
}

export function gnext() {
  const electricity = $('#ge').value, due = $('#gd').value, year = +$('#gy').value;
  if (!validCharge(electricity)) return toast('Enter the electricity bill (zero or more).', true);
  if (!due || isNaN(Date.parse(due)) || +due.slice(0, 4) < 2000 || +due.slice(0, 4) > 2100) return toast('Select a valid due date.', true);
  if (!(year >= 2000 && year <= 2100)) return toast('Enter a valid billing year.', true);

  ['gm', 'gy', 'ge', 'gd'].forEach((id) => { $('#' + id).disabled = true; });
  document.querySelector('.steps').dataset.step = '2';
  $('#gx').innerHTML = `<p class="note">Check the breakdown above, then confirm to create the bill.</p>
    <button id="hold" class="hold" aria-describedby="hh"><span class="fill"></span><b>Hold to Generate Bill</b></button>
    <p id="hh" class="mut center" style="margin-top:8px">Hold for 1.5 seconds (touch, mouse, or Space/Enter).</p>
    <button class="textbtn" data-act="gnohold">Can't hold? Confirm without holding</button>
    <button class="textbtn" data-act="gback" style="text-decoration:none;padding-top:0">← Back to edit details</button>`;

  // Hold-to-confirm: releasing early cancels
  const button = $('#hold'), fill = button.firstChild;
  let start = 0, frame = 0;
  const tick = (t) => {
    const p = Math.min((t - start) / 1500, 1);
    fill.style.width = p * 100 + '%';
    if (p >= 1) { start = 0; run(); } else frame = requestAnimationFrame(tick);
  };
  const begin = () => { if (start || state.running) return; start = performance.now(); frame = requestAnimationFrame(tick); };
  const stop = () => { if (start) { cancelAnimationFrame(frame); start = 0; fill.style.width = 0; } };
  button.onpointerdown = begin;
  button.onpointerup = button.onpointerleave = button.onpointercancel = stop;
  button.onkeydown = (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); begin(); } };
  button.onkeyup = stop;
  button.onblur = stop;
}

export function gback() {
  ['gm', 'gy', 'ge', 'gd'].forEach((id) => { $('#' + id).disabled = false; });
  document.querySelector('.steps').dataset.step = '1';
  $('#gx').innerHTML = NEXT;
}

export async function run() {
  if (state.running || !online()) return;
  state.running = true;
  const id = $('.mo').dataset.id;
  const values = { month: +$('#gm').value, year: +$('#gy').value, electricity: +$('#ge').value, due: $('#gd').value };
  try {
    const u = unit(id); // current details at the moment of generation
    const blob = await makeBillPng(u, values);
    const url = URL.createObjectURL(blob);
    modal(`${head('Bill preview')}<img class="pv" src="${url}" alt="Rent bill for unit ${esc(u['Unit Number'])}">
      <div class="acts"><button class="btn ghost" data-act="close">Close</button><button class="btn soft" data-act="dl">${icon('download', 16)} Download PNG</button><button class="btn primary" data-act="share">${icon('share', 16)} Share</button></div>`, 'wide');
    state.bill = { blob, url, name: `rent-bill-${u['Unit Number']}-${values.year}-${String(values.month).padStart(2, '0')}.png` };
    toast('Rent bill generated successfully.');
  } catch { toast('Could not generate the bill image. Try again.', true); }
  state.running = false;
}

export function dl() {
  if (!state.bill) return;
  const a = document.createElement('a');
  a.href = state.bill.url; a.download = state.bill.name; a.click();
  toast('PNG prepared for download.');
}

export async function share() {
  if (!state.bill) return;
  const file = new File([state.bill.blob], state.bill.name, { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); toast('PNG ready to share.'); }
    catch (e) { if (e.name !== 'AbortError') dl(); }
  } else dl();
}
