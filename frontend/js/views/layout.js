// App shell: sidebar (desktop/tablet), top bar, mobile bottom tabs. Extend NAV for future roles/pages.
import { state } from '../models/store.js';
import { icon } from './ui.js';
import { brand, BRAND } from './brand.js';
import { syncChip, lastSync } from './parts.js';
import { OFFLINE_MSG } from '../config.js';

const NAV = [
  ['Overview', [['dash', 'Dashboard', 'dash']]],
  ['Property Management', [['bld', 'Buildings & Units', 'building'], ['ten', 'Tenants', 'users']]],
  ['Financial Management', [['gen', 'Generate Rent', 'receipt'], ['pay', 'Payments', 'wallet']]],
];
const SETTINGS = ['set', 'Settings', 'gear'];
const TABS = [['dash', 'Home', 'dash'], ['bld', 'Buildings', 'building'], ['ten', 'Tenants', 'users'], ['gen', 'Rent', 'receipt'], ['pay', 'Payments', 'wallet']];

const item = ([key, label, ic]) => `<button class="ni ${key === state.view ? 'on' : ''}" data-act="tab" data-id="${key}" data-tip="${label}" aria-label="${label}" ${key === state.view ? 'aria-current="page"' : ''}>${icon(ic, 20)}<span class="lbl">${label}</span></button>`;

// page: { title, body }
export const layout = (page) => `
  <div class="shell ${state.collapsed ? 'collapsed' : ''}">
    <aside class="side" aria-label="Sidebar">
      <div class="sidehead">${brand()}<button class="collbtn" data-act="collapse" aria-label="${state.collapsed ? 'Expand' : 'Collapse'} sidebar" aria-expanded="${!state.collapsed}">${icon('panel', 18)}</button></div>
      <nav aria-label="Main">${NAV.map(([g, items]) => `<p class="glabel">${g}</p>${items.map(item).join('')}`).join('')}</nav>
      <div class="sidefoot"><p class="glabel" style="padding-top:0">System</p>${item(SETTINGS)}</div>
    </aside>
    <div class="main">
      <header class="topbar">
        <div class="mbrand">${brand(28)}</div>
        <nav class="crumb" aria-label="Breadcrumb"><span>${BRAND.name}</span>${icon('chevr', 14)}<b aria-current="page">${page.title}</b></nav>
        <span class="tgrow"></span>
        <span title="Last sync: ${lastSync()}">${syncChip()}</span>
        <button class="iconbtn" data-w data-act="sync" aria-label="Sync now" title="Sync now">${icon('refresh', 18)}</button>
        <button class="iconbtn mset" data-act="tab" data-id="set" aria-label="Settings" title="Settings">${icon('gear', 18)}</button>
      </header>
      ${state.online ? '' : `<div class="offbanner" role="status">${icon('wifioff', 16)}${OFFLINE_MSG}</div>`}
      <main class="page" id="main">${page.body}</main>
    </div>
    <nav class="tabs" aria-label="Main">
      ${TABS.map(([key, label, ic]) => `<button class="${key === state.view ? 'on' : ''}" data-act="tab" data-id="${key}" ${key === state.view ? 'aria-current="page"' : ''}>${icon(ic, 22)}<span>${label}</span></button>`).join('')}
    </nav>
  </div>`;

export const loginView = () => `
  <main class="login">
    <form id="lf" class="lbox" novalidate>
      ${brand(40)}
      <h1>Welcome back</h1>
      <p class="mut">Sign in to manage your properties.</p>
      <label for="pw">Password</label>
      <div class="pwrap">
        <input id="pw" type="password" placeholder="Enter your password" autocomplete="current-password" required aria-describedby="lerr">
        <button type="button" class="iconbtn" data-act="pw" aria-label="Show password" aria-pressed="false">${icon('eye', 18)}</button>
      </div>
      <p id="lerr" class="errtext" role="alert" hidden></p>
      <button id="lbtn" class="btn primary wide" style="margin-top:16px">Sign in</button>
    </form>
  </main>`;
