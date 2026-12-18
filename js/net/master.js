'use strict';
/* ---------- test (master) account: profiles.test, set by the owner on the server ----------
   Each time it signs in, everything the app holds is unlocked at the top level, so new lessons, words, items
   and badges shipped later are added too, and the streak never breaks. Called from loadMe() in js/net/sb.js.
   Rule from the owner: every new feature adds its own "full" top-up here (forest, harvest, stages, items...).
   The server keeps such accounts off every ranking and weekly reward (private.board_rank, test=is.false). */
async function masterUp() {
  const d = new Date(), t = Date.now(), due = dayN() + 30;
  const top = id => { st.sr[id] = { b: 5, due }; st.wd[id] = { r: 30, w: 0, m: 30 }; };
  ALL.forEach(l => { st.done[l.key] = st.done[l.key] || t; st.lc[l.key] = 8; });
  ALLW.forEach(w => top(w.id));
  ['pet', 'tree'].forEach(k => GD[k].words.forEach(w => { top(w.id); st[k].fed[w.id] = st[k].fed[w.id] || today(); }));
  ACH.forEach(([id]) => { st.ach[id] = st.ach[id] || t; });
  ITEMS.forEach(i => { st.inv[i.id] = Math.max(1, st.inv[i.id] | 0); });
  for (let i = 0; i < 60; i++, d.setDate(d.getDate() - 1)) st.act[dkey(d)] = Math.max(st.act[dkey(d)] | 0, st.set.goal); // last 60 days
  Object.assign(st, { xp: Math.max(st.xp | 0, 999999), coin: Math.max(st.coin | 0, 99999), cg: CG_AT.length - 1 });
  if (LANG.id === 'zh') await Promise.all(HSK_LV.map(([lv]) => loadHsk(lv).then(ws => {
    ws.forEach(w => top(w.id));
    st.hsk[lv] = { p: [...Array(Math.ceil(ws.length / PACK)).keys()], best: 100 };
  }))).catch(() => {}); // a level that fails to load is filled next time
  if (LANG.id === 'zh' && typeof MINE === 'object') { // Rừng của tôi: a sample passage when the test account has none, every tree full grown, harvest full
    if (!MINE.ps.length && !MINE.w.length) { MINE.ps.push({ id: 'test-forest', title: 'Bài thử rừng', at: t,
      text: '我們在山上種了很多樹。春天的時候，花開得很漂亮，有紅色的花，也有白色的花。秋天，樹上的蘋果和橘子都熟了。小鳥在樹林裡唱歌，我和朋友一起去爬山，喝茶，看海。老師說，種樹可以讓空氣更乾淨，也可以保護地球。' }); saveMine(); }
    await loadDict().catch(() => {});
    fWords().forEach(w => top(w.id));
    Object.assign(hv(), { n: [99, 99, 99], r: [99, 99, 99], p: {} }); st.forest = Object.assign(st.forest || {}, { lock: 0 });
  }
  if (typeof dtUp === 'function') dtUp(); // Bách tộc (vi.html): every village visited, every title
  save();
}
// en.html and vi.html have no accounts: the flag is set on this device when the test account signs in on the Chinese page
if (typeof rest !== 'function' && localStorage.getItem('hoc-test') === '1') addEventListener('load', () => masterUp().then(() => typeof render === 'function' && render()));
