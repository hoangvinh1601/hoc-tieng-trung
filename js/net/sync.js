'use strict';
/* ---------- account copy of data that used to stay in one browser: Kho của tôi (and so the trees of Rừng của tôi), view choices,
   and progress of the English and Vietnamese apps. Chinese progress has its own table (js/net/sb.js). Needs js/net/sbcore.js. ---------- */
const SKEY = 'hoc-sync'; // { u: { key: account it was last synced with }, ts: { key: last change on this device } }
const syncMeta = () => { let m = null; try { m = JSON.parse(localStorage.getItem(SKEY)); } catch (e) {} return Object.assign({ u: {}, ts: {} }, m); };
const setMeta = m => { try { localStorage.setItem(SKEY, JSON.stringify(m)); } catch (e) {} };
const byId = (a, b) => [...new Map([...b, ...a].map(x => [x.id, x])).values()]; // union; a wins on the same id
const doneN = s => Object.keys(s.done || {}).length + Object.keys(s.wd || {}).length;
const SYNC = { // get, set, and for data made before accounts kept it: has (anything there?), join (local, account), blank
  mine: { get: () => JSON.parse(JSON.stringify(MINE, (k, v) => k === 'pool' ? undefined : v)), set: setMine, blank: () => ({ w: [], ps: [] }),
    has: v => (v.w || []).length + (v.ps || []).length > 0, join: (l, c) => ({ w: byId(l.w || [], c.w || []), ps: byId(l.ps || [], c.ps || []) }) },
  view: { get: () => ({ gv: localStorage.getItem(GVK), s: f3o().s }), // forest quality stays per device
    set: v => { if (v.gv) localStorage.setItem(GVK, v.gv); localStorage.setItem(F3K, JSON.stringify(Object.assign(f3o(), { s: v.s | 0 }))); } }
};
if (LANG.id !== 'zh') SYNC['prog-' + LANG.id] = { get: () => st, set: v => { st = upgrade(v); localStorage.setItem(KEY, JSON.stringify(st)); applyMode(); },
  blank: () => Object.assign(fresh(), { set: st.set }), has: v => doneN(v) > 0, join: (l, c) => doneN(l) >= doneN(c) ? l : c };
if (typeof sbSave !== 'function') window.sbSave = () => syncMark('prog-' + LANG.id); // called from save() in js/core/state.js

const syncT = {};
const syncPush = (k, ts) => ins('user_data', { user_id: myId(), k, data: SYNC[k].get(), ts }, 'resolution=merge-duplicates,return=minimal');
function syncMark(k) { // a change on this device: copy it to the account soon
  if (!SYNC[k]) return;
  const m = syncMeta(); m.ts[k] = Date.now(); setMeta(m);
  if (!myId() || m.u[k] !== myId()) return; // waits for the first sync of this device with this account
  clearTimeout(syncT[k]); syncT[k] = setTimeout(() => syncPush(k, m.ts[k]).catch(() => {}), 2500);
}
async function syncAll() { // on sign-in and on opening a page: the newer copy wins; data from before accounts kept it is joined, not lost
  const id = myId(); if (!id) return;
  const rows = await rest(`user_data?user_id=eq.${id}&select=k,data,ts`), m = syncMeta(), push = [];
  let changed = false;
  for (const [k, S] of Object.entries(SYNC)) {
    const row = rows.find(r => r.k === k), lt = m.ts[k] || 0, was = m.u[k];
    let v = null;
    if (was && was !== id) v = row ? row.data : S.blank && S.blank(); // another account used this device before
    else if (!row) push.push(k);
    else if (!was && S.has && S.has(S.get())) { v = S.join(S.get(), row.data); push.push(k); }
    else if (!was || row.ts > lt) v = row.data;
    else if (lt > row.ts) push.push(k);
    if (v) { S.set(v); changed = true; m.ts[k] = push.includes(k) ? Date.now() : row ? row.ts : 0; }
    if (!m.ts[k] && push.includes(k)) m.ts[k] = Date.now();
    m.u[k] = id;
  }
  setMeta(m);
  await Promise.all(push.map(k => syncPush(k, m.ts[k])));
  if (changed && !R && OB == null) render();
}
// en.html and vi.html have no sign-in: they use the session made on the Chinese page
if (typeof afterLogin !== 'function') addEventListener('load', async () => {
  await syncAll().catch(() => {});
  if (localStorage.getItem('hoc-test') === '1') { await masterUp(); render(); } // test account: everything open (js/net/master.js)
});
