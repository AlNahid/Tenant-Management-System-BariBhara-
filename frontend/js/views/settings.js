import { state } from '../models/store.js';
import { esc, icon } from './ui.js';
import { pageHead, syncChip, lastSync } from './parts.js';

export const set = {
  view() {
    return {
      title: 'Settings',
      body: `${pageHead('Settings', 'Synchronization, spreadsheet setup and account.')}
        <div class="sgrid">
          <section class="card" aria-labelledby="s1"><div class="srow"><div class="grow">
            <h2 id="s1">Synchronization</h2>
            <p class="mut" style="margin:8px 0">${syncChip()} Last successful sync: ${lastSync()}</p>
            ${!state.online ? '<p class="mut">You are offline. Cached data is shown read-only.</p>' : ''}
            ${state.error ? `<p class="errtext" role="alert">${esc(state.error)}</p>` : ''}
          </div><button class="btn primary" data-w data-act="sync">${icon('refresh', 18)} Sync now</button></div></section>
          <section class="card" aria-labelledby="s2"><div class="srow"><div class="grow">
            <h2 id="s2">Spreadsheet</h2>
            <p class="mut" style="margin-top:8px">Creates the Tenants and Rent Payments tabs in your Google Sheet and adds the Occupancy dropdown. Safe to run again.</p>
          </div><button class="btn ghost" data-w data-act="setup">${icon('sheet', 18)} Prepare spreadsheet</button></div></section>
          <section class="card" aria-labelledby="s3"><div class="srow"><div class="grow">
            <h2 id="s3">Account</h2>
            <p class="mut" style="margin-top:8px">Signing out also clears the data cached on this device.</p>
          </div><button class="btn danger" data-act="out">${icon('logout', 18)} Sign out and clear cache</button></div></section>
        </div>`,
    };
  },
};
