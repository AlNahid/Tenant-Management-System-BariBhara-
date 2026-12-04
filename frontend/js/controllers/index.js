// Maps every data-act="..." in the views to a controller function.
import { state, render } from '../models/store.js';
import { closeModal, ask, icon, $ } from '../views/ui.js';
import { sync, signOut, prepareSheet } from './sessionController.js';
import { addB, editB, remB } from './buildingController.js';
import { addU, editU, remU } from './unitController.js';
import { addP, editP, delP } from './paymentController.js';
import { gen, gnext, gback, run, dl, share } from './billController.js';

export const actions = {
  close: closeModal,
  tab: (d) => { state.view = d.id; state.q = ''; render(); scrollTo(0, 0); },
  collapse: () => { state.collapsed = !state.collapsed; try { localStorage.sb = state.collapsed ? '1' : ''; } catch { /* ignore */ } render(); },
  pw: () => {
    const i = $('#pw'), show = i.type === 'password';
    i.type = show ? 'text' : 'password';
    const b = document.querySelector('[data-act="pw"]');
    b.setAttribute('aria-pressed', show); b.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    b.innerHTML = icon(show ? 'eyeoff' : 'eye', 18);
  },
  toggle: (d) => { state.open.has(d.id) ? state.open.delete(d.id) : state.open.add(d.id); render(); },
  sync: () => sync(true),
  out: () => ask('Sign out? Data cached on this device will be cleared.', () => { signOut(); return true; }, 'Sign out', true),
  setup: prepareSheet,
  addB, editB, remB,
  addU, editU, remU,
  addP, editP, delP,
  gen, gnext, gback, gnohold: run, dl, share,
};
