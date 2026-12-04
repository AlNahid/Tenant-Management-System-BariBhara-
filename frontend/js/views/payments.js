import { payments, sum } from '../models/store.js';
import { fmt, icon } from './ui.js';
import { periodBar, paymentTable, pageHead, empty, periodLabel } from './parts.js';

export const pay = {
  view() {
    const list = payments(false);
    return {
      title: 'Payments',
      body: `${pageHead('Payments', `<span><b class="pos">${fmt(sum(list))}</b> received · ${periodLabel()} · ${list.length} ${list.length === 1 ? 'record' : 'records'}</span>`,
          `<button class="btn primary" data-w data-act="addP">${icon('plus', 18)} Record payment</button>`)}
        <div class="toolbar" role="group" aria-label="Payment filters">${periodBar(true)}</div>
        ${list.length ? `<div class="card tcard">${paymentTable(list)}</div>` : empty('wallet', 'No payments recorded', 'No payments match these filters. Adjust them or record a new payment.', '<button class="btn primary" data-w data-act="addP">Record payment</button>')}`,
    };
  },
};
