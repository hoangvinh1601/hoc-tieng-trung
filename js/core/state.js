'use strict';
/* ---------- state ---------- */
const KEY = LANG.id === 'zh' ? 'zh-hoc-v1' : LANG.id + '-hoc-v1'; // one saved progress per language
const fresh = () => ({ v: 2, ts: 0, done: {}, sr: {}, wd: {}, days: {}, act: {}, xp: 0, ach: {}, hsk: {}, cg: 0, lc: {}, mo: {}, coin: 0, inv: {}, eq: {}, pet: { fed: {} }, tree: { fed: {} }, set: { mode: 'tt', sc: 't', py: true, voice: LANG.voices[0][0], rate: 0.85, goal: 2, onb: false } });
function upgrade(s) {
  const f = fresh();
  if (!s || !s.set) return f;
  if (s.v !== 2) s = { wd: s.wd || {}, days: s.days || {}, set: Object.assign({}, s.set, { onb: false }) };
  return Object.assign(f, s, { set: Object.assign(f.set, s.set) });
}
let st = fresh();
try { st = upgrade(JSON.parse(localStorage.getItem(KEY))); } catch (e) {}
let dbDoc = null, dbReady = false, saveT = 0;
function save() {
  st.ts = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
  if (typeof sbSave === 'function') sbSave(); // js/net/sb.js: copy to the account
  if (!dbReady) return;
  clearTimeout(saveT);
  saveT = setTimeout(() => dbDoc.set(JSON.parse(JSON.stringify(st))).catch(() => {}), 1200);
}
const dkey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => dkey(new Date());
const dayN = () => Math.round(Date.parse(today() + 'T00:00:00Z') / 864e5);
const IV = [1, 2, 4, 7, 15, 30]; // spaced review: days until next review per box
function rec(id, ok) {
  if (!id) return '';
  const r = st.wd[id] || (st.wd[id] = { r: 0, w: 0 });
  if (r.m == null) r.m = r.r;
  ok ? r.r++ : r.w++;
  const s = st.sr[id] || (st.sr[id] = { b: 0 });
  s.b = ok ? Math.min(5, s.b + 1) : 0; s.due = dayN() + IV[s.b];
  return train(id, r, ok); // js/core/cultivate.js: mastery and mistake penalties
}
function learn(id) { // a word card shown or a pack finished counts as one round of study
  if (!id) return;
  if (!st.sr[id]) st.sr[id] = { b: 0, due: dayN() + 1 };
  const r = st.wd[id] || (st.wd[id] = { r: 0, w: 0 }); r.m = (r.m ?? r.r) + 1;
}
const known = () => ALLW.filter(w => st.sr[w.id]);
const dueWords = () => ALLW.filter(w => st.sr[w.id] && (st.sr[w.id].due <= dayN() || (st.wd[w.id] || {}).th));
const weakWords = () => ALLW.filter(w => st.wd[w.id] && st.wd[w.id].w > 0 && st.wd[w.id].w >= st.wd[w.id].r * 0.5).sort((a, b) => (st.wd[b.id].w - st.wd[b.id].r) - (st.wd[a.id].w - st.wd[a.id].r));
const active = k => !!st.act[k] || st.days[k] != null;
function streak() {
  let n = 0; const d = new Date();
  if (!active(today())) d.setDate(d.getDate() - 1);
  while (active(dkey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
