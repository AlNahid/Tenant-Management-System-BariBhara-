import { state, buildings, units, occupied, payments, sum } from '../models/store.js';
import { fmt, icon } from './ui.js';
import { periodBar, paymentTable, pageHead, empty, syncChip, lastSync, periodLabel } from './parts.js';

const kpi = (label, value, ic, sub, cls = '') =>
  `<div class="kpi ${cls}"><span class="kico">${icon(ic, 20)}</span><div><p class="klabel">${label}</p><p class="kval">${value}</p>${sub ? `<p class="ksub">${sub}</p>` : ''}</div></div>`;

export const dash = {
  view() {
    const list = payments(true), all = units().length, occ = occupied().length, vac = all - occ;
    const rate = all ? Math.round((occ / all) * 100) : 0;
    const period = periodLabel();
    return {
      title: 'Dashboard',
      body: `
        ${pageHead('Welcome back', `${syncChip()}<span>Last sync ${lastSync()}</span>`, periodBar(false))}
        <div class="kpis">
          ${kpi('Rent received', fmt(sum(list)), 'wallet', `${period} · ${list.length} ${list.length === 1 ? 'payment' : 'payments'}`, 'hero')}
          ${kpi('Total buildings', buildings().length, 'building', '')}
          ${kpi('Total units', all, 'door', '')}
          ${kpi('Occupied units', occ, 'users', 'Currently let', 'acc')}
          ${kpi('Vacant units', vac, 'door', 'Available')}
          ${kpi('Occupancy rate', rate + '%', 'percent', `${occ} of ${all} units`)}
        </div>
        <div class="dgrid">
          <section class="card tcard" aria-labelledby="rp">
            <div class="chead" style="padding:24px 24px 0"><h2 id="rp">Recent payments</h2><button class="btn ghost sm" data-act="tab" data-id="pay">View all ${icon('arrow', 16)}</button></div>
            <div style="padding:16px 0 0">${list.length ? paymentTable(list.slice(0, 5), false) : `<div style="padding:0 24px 24px">${empty('wallet', 'No payments recorded', `Nothing received in ${period}.`, '<button class="btn primary" data-w data-act="addP">Record payment</button>')}</div>`}</div>
          </section>
          <div class="stack">
            <section class="card" aria-labelledby="oc"><h2 id="oc" class="chead">Occupancy</h2>
              <div class="donutrow"><div class="donut" style="--p:${rate}" role="img" aria-label="${rate}% occupied"><div>${rate}%</div></div>
              <div class="legend"><span><i class="g"></i>${occ} occupied</span><span><i></i>${vac} vacant</span><span class="mut">${all} total units</span></div></div>
            </section>
            <section class="card" aria-labelledby="qa"><h2 id="qa" class="chead">Quick actions</h2>
              <div class="qa">
                <button class="btn soft" data-w data-act="addB">${icon('plus', 18)} Add building</button>
                <button class="btn ghost" data-act="tab" data-id="ten">${icon('users', 18)} Add or update tenant</button>
                <button class="btn ghost" data-act="tab" data-id="gen">${icon('receipt', 18)} Generate rent bill</button>
                <button class="btn primary" data-w data-act="addP">${icon('wallet', 18)} Record payment</button>
              </div>
            </section>
          </div>
        </div>`,
    };
  },
};
