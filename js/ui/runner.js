'use strict';
/* ---------- runner ---------- */
let R = null, OB = null, timer = 0;
function openRun() { $('#run').classList.add('on'); document.body.style.overflow = 'hidden'; }
function runSet(title, list, opt = {}) {
  list = list.filter(Boolean);
  if (!list.length) return toast('Chưa có bài phù hợp.');
  OB = null; $('#dlg').classList.remove('on'); // a run never sits under a dialog
  R = { title, list, i: 0, ok: 0, n: list.filter(e => e.type !== 'teach').length, bad: [], timed: opt.timed ?? (!!opt.boss || st.set.tm !== false), daily: opt.daily, les: opt.les, hp: opt.boss ? 3 : null, onDone: opt.onDone, end: opt.end, retry: opt.retry, multi: opt.multi, garden: opt.garden };
  openRun(); runFx(list, show);
}
// short themed loading screen before a run: rune circle (tu tiên) or floor climb (vấn đạo); skipped with reduced motion
function runFx(list, go) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return go();
  const vd = st.set.mode === 'vd', ch = (JSON.stringify(list[0]).match(/\p{Script=Han}/u) || ['道'])[0], el = document.createElement('div');
  el.className = 'rfx ' + (vd ? 'vd' : 'tt'); el.setAttribute('role', 'status');
  el.innerHTML = vd ? `<div class="rfx-b">${[1, 2, 3, 4, 5].map(i => `<i style="--i:${i}"></i>`).join('')}</div><p>Đang lên tầng…</p>` : `<div class="rfx-c"><b>${ch}</b></div><p>Đang vận công…</p>`;
  $('#run').append(el); const r0 = R;
  setTimeout(() => { el.remove(); if (R === r0) go(); }, 650);
}
function closeRun() {
  clearInterval(timer); if ('speechSynthesis' in window) speechSynthesis.cancel(); if (dict) dict.stop().catch(() => {});
  if (OB != null) { st.set.onb = true; save(); }
  $('#run').classList.remove('on'); document.body.style.overflow = ''; R = null; OB = null; render();
}
$('#rClose').onclick = closeRun;
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#dlg').classList.contains('on')) closeDlg(); else if (R || OB != null) closeRun(); } });
// one setting for Luyện tập and Ôn tập; Thủ ải, exams, daily and Đấu tâm ma pass timed: true
document.addEventListener('change', e => { if (e.target.matches('#bT,#tmT')) { st.set.tm = e.target.checked; save(); } });
function startTimer(sec, onEnd) {
  clearInterval(timer); const bar = $('#rBar'), tm = $('#rTime');
  if (!R.timed || !sec) { bar.style.width = '0'; drawHp(); return; }
  let left = sec; const upd = () => { tm.innerHTML = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')} ${hpHtml()}`; tm.classList.toggle('low', left <= 10); bar.style.width = (left / sec * 100) + '%'; };
  upd(); timer = setInterval(() => { left--; upd(); if (left <= 0) { clearInterval(timer); onEnd(); } }, 1000);
}
const hpHtml = () => R && R.hp != null ? `<span class="hp" aria-label="Còn ${R.hp} ${tx('life')}">${[0, 1, 2].map(i => `<i class="${i < R.hp ? '' : 'lost'}">${ICON.heart}</i>`).join('')}</span>` : '';
function drawHp() { $('#rTime').classList.remove('low'); $('#rTime').innerHTML = hpHtml(); }
const foot = (html, cls = '') => { $('#rFoot').innerHTML = html; $('#rFootW').className = 'rfoot ' + cls; };
function show() {
  clearInterval(timer); drawHp(); $('#rBar').style.width = '0';
  if (R.hp === 0) return failed();
  if (R.i >= R.list.length) return summary();
  $('#rProg').style.width = (R.i / R.list.length * 100) + '%';
  const ex = R.list[R.i]; ex.done = false;
  $('#rNum').textContent = ex.type === 'teach' ? '' : `Câu ${R.list.slice(0, R.i + 1).filter(e => e.type !== 'teach').length}/${R.n}`;
  $('#rBody').innerHTML = `<div class="kind">${ex.kind}</div>` + VIEW[ex.type](ex);
  foot({ choice: '', teach: '<button class="btn wide" id="next">Tiếp tục</button>' }[ex.type] ?? '<button class="btn alt" id="skip">Bỏ qua</button><button class="btn" id="chk">Kiểm tra</button>');
  MOUNT[ex.type](ex, $('#rBody'));
  $('#rBody').parentElement.scrollTop = 0;
}
const go = () => { R.i++; show(); };
function finish(ex, res, html) { // res: true | false | 'mid'
  if (ex.done) return; ex.done = true; clearInterval(timer);
  if (res === true) R.ok++; else R.bad.push(ex);
  const hurt = res === false && R.hp > 0; if (hurt) { R.hp--; drawHp(); }
  const cg = res !== 'mid' ? rec(ex.wid || (ex.w && ex.w.id), res === true) : '';
  save();
  const k = res === true ? 'ok' : res === 'mid' ? 'mid' : 'no';
  foot(`<div class="fb" aria-live="polite"><div class="h">${res === true ? ICON.check + 'Chính xác!' : res === 'mid' ? 'Gần đúng' : ICON.x + 'Chưa đúng'}</div>${html || ''}${cg}${hurt ? `<div class="small"><b>Mất 1 ${tx('life')}.</b> ${R.hp ? `Còn ${R.hp} ${tx('life')}.` : `Hết ${tx('life')} rồi.`}</div>` : ''}</div><button class="btn wide ${k === 'mid' ? '' : k}" id="next">Tiếp tục</button>`, k);
  $('#next').onclick = go; $('#next').focus();
}
function summary() {
  $('#rProg').style.width = '100%'; foot(''); $('#rNum').textContent = '';
  const n = R.n, pct = n ? Math.round(R.ok / n * 100) : 100, gain = R.les ? (R.les.boss ? 20 : 10) : 5;
  const before = st.act[today()] || 0, rb0 = realm();
  if (R.les) { const k = R.les.key; st.lc[k] = (st.lc[k] ?? (st.done[k] ? 1 : 0)) + 1; st.done[k] = Date.now(); }
  const old = credit(pct), gb = !R.garden && pct >= 70 && n >= 5 ? gardenBonus() : 0; // credit: below; gardenBonus: js/learn/garden.js
  if (R.daily) st.days[today()] = Math.max(st.days[today()] || 0, pct);
  st.xp += gain; st.act[today()] = before + 1;
  if (R.onDone) R.onDone(pct);
  const lt = loot(R.les ? (R.les.boss ? 'exam' : 'les') : R.daily ? 'daily' : R.hp != null ? 'exam' : 'rev', pct);
  if (R.les && R.les.boss && R.hp === 3) st.ach.flawless = st.ach.flawless || Date.now();
  save();
  const cgUp = cgSummary(rb0, R.les);
  const hitGoal = before < st.set.goal && before + 1 >= st.set.goal;
  const bad = R.bad.filter(e => !e.passage && (e.w || e.wid || e.s));
  const x = R.les, u = x && x.u, unitDone = x && x.boss, realmUp = unitDone && u === u.lv.units[u.lv.units.length - 1];
  const tale = unitDone ? `<div class="story" style="margin-top:12px">${av(u.s.npc)}<p class="tale">${u.s.out}</p></div>` : '';
  $('#rBody').innerHTML = `<div class="center"><div class="done-art${realmUp ? ' up' : ''}">${realmUp ? ICON.flame : unitDone ? ICON.flag : ICON.star}</div><h2>${realmUp ? tx('realmUp') : unitDone ? tx('passed')(u.s.ai) : x ? 'Hoàn thành bài!' : R.end ? R.end(pct) : `${R.title}: xong!`}</h2>${hitGoal ? `<p><b>${tx('hitGoal')}</b></p>` : ''}${cgUp}${old.length ? `<p class="small">Ôn lại bài cũ, mỗi bài được tính thêm 1 lần học: ${old.map(k => `<b>${BYKEY[k].u.name} · ${BYKEY[k].name}</b>`).join(', ')}.</p>` : ''}${gb ? `<p class="small">${GD.pet.name} và ${GD.tree.name.toLowerCase()} được thêm linh lực nhờ bài này.</p>` : ''}</div>${tale}
    <div class="stats"><div class="stat"><b>+${gain}</b>${tx('pts')}</div>${n ? `<div class="stat"><b>${pct}%</b>đúng ${R.ok}/${n} câu</div>` : ''}<div class="stat"><b>${streak()}</b>ngày liên tiếp</div></div>${lt}
    ${bad.length ? `<h3>Từ sẽ được nhắc ôn sớm</h3>${bad.map(e => { const w = e.w || W[e.wid] || e.s; return `<div class="wl"><span class="zh">${rb(w)}</span><span style="flex:1">${w.v}</span>${playBtn(w.t, 'play sm')}</div>`; }).join('')}` : ''}`;
  foot((R.bad.length && !R.les ? `<button class="btn alt" id="again">Làm lại phần sai</button>` : '') + `<button class="btn" id="fin">Tiếp tục</button>`);
  $('#fin').onclick = closeRun;
  setTimeout(checkAch, 600);
  if ($('#again')) $('#again').onclick = () => runSet('Làm lại phần sai', R.bad.map(e => Object.assign({}, e, { done: false })), { timed: R.timed });
}
// Lessons whose words or sentences were answered right here count as one more completion:
// all picked lessons of a mixed set (60%+), and any other learned lesson with 2+ right answers, once a day each.
function credit(pct) {
  if (pct < 60) return [];
  const hit = {}, own = R.les && R.les.key, mk = (R.multi || []).map(x => x.key);
  R.list.filter(e => e.done && e.type !== 'teach' && !R.bad.includes(e)).forEach(e => {
    const w = e.w || W[e.wid], s = e.sent || e.s;
    [w && WKEY[w.id], s && s.l && `${s.l}s`].forEach(k => { if (k) hit[k] = (hit[k] || 0) + 1; });
  });
  const lr = st.lr || (st.lr = {});
  const ks = [...new Set([...mk, ...Object.keys(hit).filter(k => hit[k] >= 2 && lr[k] !== today())])].filter(k => k !== own && st.done[k] && BYKEY[k]);
  ks.forEach(k => { st.lc[k] = (st.lc[k] || 1) + 1; lr[k] = today(); });
  return ks;
}
function failed() {
  const x = R.les, retry = x ? () => runLesson(x) : R.retry; $('#rProg').style.width = '100%';
  $('#rBody').innerHTML = `<div class="center"><div class="done-art" style="background:var(--warm-soft);color:var(--warm)">${ICON.heart}</div><h2>${R.end ? R.end(0) : tx('failTitle')}</h2></div>
    <div class="story">${av(x ? x.u.s.npc : 'mac')}<p class="tale">${tx('failText')}</p></div>`;
  foot(`<button class="btn alt" id="fin">${tx('back')}</button>${retry ? '<button class="btn" id="retry">Thử lại</button>' : ''}`);
  $('#fin').onclick = closeRun; if (retry) $('#retry').onclick = retry;
}
