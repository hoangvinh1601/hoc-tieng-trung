'use strict';
/* ---------- staying with it: notice a stall, ask "busy or bored?", then adapt ----------
   Busy: daily goal drops to 1 and a 6-question quick set is offered.
   Bored: two short mini games, a daily reward chest and a reminder time (in-app banner, browser notification if allowed).
   Everything lives in st.mo, so it follows the learner's own progress (per account in the artifact, per device on Pages). */
const STALL_GAP = 3, STALL_STAY = 7, ASK_EVERY = 7, QUICK_N = 6, TONE_SECS = 30;
const mo = () => st.mo || (st.mo = {});
const dnum = k => Math.round(Date.parse(k + 'T00:00:00Z') / 864e5);
const hhmm = () => new Date().toTimeString().slice(0, 5);
const goalLeft = () => Math.max(0, st.set.goal - (st.act[today()] || 0));

function stall() {
  const m = mo(), r = realm(), now = dayN();
  if (!m.rs || m.rs.name !== r.name) { m.rs = { name: r.name, since: now }; save(); }
  const past = [...Object.keys(st.act), ...Object.keys(st.days)].filter(k => k < today()).sort();
  const gap = past.length && !st.act[today()] ? now - dnum(past.pop()) - 1 : 0; // whole days skipped
  const stay = lessonsDone() ? now - m.rs.since : 0;
  return { gap, stay, r, ask: !m.why && (gap >= STALL_GAP || stay >= STALL_STAY) && now - (m.ask ?? -99) >= ASK_EVERY };
}

const nudgeBtn = () => APP.social ? '<button class="chipbtn" data-mo="nudge">Nhờ bạn rủ học</button>' : '';
function moCard() {
  const m = mo(), s = stall(), left = goalLeft();
  let h = '';
  if (m.why === 'busy') h = `<div class="card mocard"><b>Chế độ bận</b><span class="small">Mục tiêu tạm là 1 bài mỗi ngày. Không kịp học bài mới thì làm bài nhanh ${QUICK_N} câu, khoảng 3 phút, vẫn tính là xong hôm nay.</span>
    <div class="row"><button class="btn" data-mo="quick">Bài nhanh 3 phút</button><button class="chipbtn" data-mo="remind">Giờ nhắc học</button><button class="chipbtn" data-mo="normal">Hết bận rồi</button></div></div>`;
  else if (m.why === 'bored') h = `<div class="card mocard"><b>Đổi gió một chút</b><span class="small">Chơi một trò ngắn, mở rương thưởng khi xong bài hôm nay, hoặc đặt giờ để app nhắc bạn.</span>
    <div class="row"><button class="btn alt" data-mo="pairs">Ghép cặp</button><button class="btn alt" data-mo="tones">Đua thanh điệu</button><button class="chipbtn" data-mo="remind">Giờ nhắc học</button>${nudgeBtn()}<button class="chipbtn" data-mo="normal">Hết chán rồi</button></div></div>`;
  else if (s.ask) h = `<div class="card mocard ask"><b>${s.gap >= STALL_GAP ? `Đã ${s.gap} ngày bạn chưa học` : `Bạn đã ở ${s.r.name} ${s.stay} ngày`}</b>
    <span class="small">Dạo này bạn thế nào? Chọn một để app đổi cách học cho hợp.</span>
    <div class="row"><button class="btn alt" data-mo="busy">Đang bận</button><button class="btn alt" data-mo="bored">Thấy hơi chán</button><button class="chipbtn" data-mo="ok">Vẫn ổn</button></div></div>`;
  if (m.rem && left && hhmm() >= m.rem) h += `<div class="card mocard warm"><b>Đến giờ học rồi (${m.rem})</b><span class="small">Còn ${left} bài cho hôm nay.</span><div class="row"><button class="btn" data-mo="quick">Bài nhanh 3 phút</button></div></div>`;
  if (!left && m.chest !== today()) h += `<div class="card mocard chest"><span class="seal zh" aria-hidden="true">寶</span><span><b>Xong bài hôm nay!</b><span class="small">Mở rương để nhận điểm thưởng.</span></span><button class="btn" data-mo="chest">Mở rương</button></div>`;
  return h;
}
const mgCard = () => `<div class="card mocard"><h3>Mini game</h3><span class="small">Hai trò ngắn để đổi gió. Lấy từ bạn đã học.</span>
  <div class="row"><button class="btn alt" data-mo="pairs">Ghép cặp chữ và nghĩa</button><button class="btn alt" data-mo="tones">Đua thanh điệu ${TONE_SECS} giây</button><button class="chipbtn" data-mo="remind">Giờ nhắc học</button></div></div>`;

function setWhy(why) {
  const m = mo(); m.ask = dayN();
  if (why === 'busy') { m.goal0 = st.set.goal; st.set.goal = 1; }
  if (why !== 'ok') m.why = why;
  save(); render();
  if (why === 'busy') toast('Đã đổi mục tiêu còn 1 bài mỗi ngày.');
}
function backToNormal() {
  const m = mo();
  if (m.goal0) st.set.goal = m.goal0;
  delete m.why; delete m.goal0; m.rs = { name: realm().name, since: dayN() };
  save(); render(); toast('Đã trở lại nhịp học thường.');
}
function openChest() {
  const g = 5 + Math.floor(Math.random() * 16);
  mo().chest = today(); st.xp += g; st.coin = coin() + 10; save(); render(); toast(`Rương thưởng: +${g} ${tx('pts')}, +10 xu`);
}

/* ---------- reminder: banner on the path, browser notification only after the learner allows it, only while the page is open ---------- */
const canNotify = () => 'Notification' in window;
function remindDlg() {
  const m = mo(), perm = canNotify() ? Notification.permission : 'none';
  openDlg(`<h3>Giờ nhắc học</h3><p class="small">Quá giờ này mà chưa xong bài hôm nay, trang Hành trình sẽ hiện lời nhắc.</p>
   <label class="f">Giờ nhắc<input type="time" id="moTime" value="${m.rem || '20:00'}"></label>
   <div class="row"><button class="btn" id="moSave">Lưu giờ nhắc</button>${m.rem ? '<button class="btn alt" id="moOff">Tắt nhắc</button>' : ''}</div>
   ${perm === 'none' ? '<p class="small mute">Trình duyệt này không hỗ trợ thông báo, nên chỉ nhắc trong app.</p>'
     : perm === 'granted' ? `<p class="small">Thông báo trình duyệt: ${m.notif ? 'đang bật' : 'đang tắt'}. Chỉ hiện khi trang này đang mở.</p><button class="chipbtn" id="moNotif">${m.notif ? 'Tắt thông báo' : 'Bật thông báo'}</button>`
     : perm === 'denied' ? '<p class="small mute">Bạn đã chặn thông báo cho trang này. Muốn bật lại thì đổi trong cài đặt trình duyệt.</p>'
     : '<p class="small">Muốn nhận thông báo của trình duyệt? Chỉ hiện khi trang này đang mở.</p><button class="chipbtn" id="moNotif">Cho phép thông báo</button>'}`);
  $('#moSave').onclick = () => { m.rem = $('#moTime').value || '20:00'; save(); closeDlg(); toast(`Sẽ nhắc lúc ${m.rem}.`); };
  if ($('#moOff')) $('#moOff').onclick = () => { delete m.rem; save(); closeDlg(); toast('Đã tắt nhắc học.'); };
  if ($('#moNotif')) $('#moNotif').onclick = () => {
    if (Notification.permission === 'granted') { m.notif = !m.notif; save(); return remindDlg(); }
    Notification.requestPermission().then(p => { m.notif = p === 'granted'; save(); remindDlg(); }).catch(() => {});
  };
}
function moTick() {
  const m = mo(); if (!m.rem || !goalLeft() || hhmm() < m.rem || m.nt === today()) return;
  m.nt = today(); save();
  const body = `Còn ${goalLeft()} bài cho hôm nay. Mở app học vài phút nhé.`;
  if (m.notif && canNotify() && Notification.permission === 'granted') { try { new Notification(`Đến giờ học ${LANG.name.toLowerCase()}`, { body }); return; } catch (e) {} }
  if (!document.hidden) toast(body);
}
setInterval(moTick, 60000);

/* ---------- mini game 1: match each word to its meaning ---------- */
function mgPairs() {
  const ws = [...new Map(shuffle(poolWords('learned')).map(w => [w.v, w])).values()].slice(0, 6);
  const tiles = shuffle(ws.flatMap((w, i) => [{ i, s: 'z', h: `<span class="zh">${txt(w)}</span>` }, { i, s: 'v', h: w.v }]));
  openDlg(`<h3>Ghép cặp</h3><p class="small">Chạm một chữ rồi chạm nghĩa của nó. Càng nhanh càng tốt.</p>
   <div class="mggrid">${tiles.map(t => `<button class="mgt" data-mi="${t.i}" data-ms="${t.s}">${t.h}</button>`).join('')}</div><p class="small" id="mgInfo" aria-live="polite"></p>`);
  const t0 = Date.now(); let sel = null, got = 0;
  $('#dlgBody').querySelectorAll('.mgt').forEach(b => b.onclick = () => {
    if (b.disabled) return;
    if (!sel || sel === b) { sel = sel === b ? null : b; return b.classList.toggle('sel'); }
    const a = sel; sel = null; a.classList.remove('sel');
    if (a.dataset.mi === b.dataset.mi && a.dataset.ms !== b.dataset.ms) {
      [a, b].forEach(x => { x.disabled = true; x.classList.add('ok'); }); say(ws[+b.dataset.mi].t);
      if (++got === ws.length) mgEnd('pair', Math.round((Date.now() - t0) / 1000), (s, best) => `Xong trong ${s} giây. Kỷ lục của bạn: ${best} giây.`, mgPairs, (a, b) => a < b);
    } else { [a, b].forEach(x => x.classList.add('no')); setTimeout(() => [a, b].forEach(x => x.classList.remove('no')), 450); }
  });
}

/* ---------- mini game 2: hear a syllable, pick its tone, as many as you can in 30 seconds ---------- */
function mgTones() {
  openDlg(`<h3>Đua thanh điệu ${TONE_SECS} giây</h3><p class="small">Nghe rồi chọn đúng thanh. Sai thì app cho xem đáp án và sang câu mới.</p>
   <p class="mgbar"><span><b id="mgT">${TONE_SECS}</b> giây</span><span><b id="mgS">0</b> câu đúng</span><button class="chipbtn" id="mgSay">Nghe lại</button></p>
   <div class="mgtones">${[1, 2, 3, 4].map(n => `<button class="mgt" data-mt="${n}"><span class="t${n}">${toneSvg(n)}</span>${TONE_NAME[n]}</button>`).join('')}</div><p class="small" id="mgInfo" aria-live="polite"></p>`);
  let it, score = 0; const end = Date.now() + TONE_SECS * 1000;
  const next = () => { it = pick(Z.toneDrill); say(it.c); };
  const btns = [...$('#dlgBody').querySelectorAll('.mgt')];
  $('#mgSay').onclick = () => say(it.c);
  btns.forEach(b => b.onclick = () => {
    if (+b.dataset.mt === it.n) { $('#mgS').textContent = ++score; $('#mgInfo').textContent = ''; }
    else $('#mgInfo').innerHTML = `Đó là <span class="zh">${ch(it)}</span> <b class="t${it.n}">${it.p}</b>, ${TONE_NAME[it.n].toLowerCase()}.`;
    next();
  });
  const iv = setInterval(() => {
    const el = $('#mgT'); if (!el) return clearInterval(iv); // dialog closed
    const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); el.textContent = s;
    if (s) return;
    clearInterval(iv); btns.forEach(b => b.disabled = true); $('#mgSay').disabled = true;
    mgEnd('tone', score, (n, best) => `Hết giờ: ${n} câu đúng. Kỷ lục của bạn: ${best} câu.`, mgTones, (a, b) => a > b);
  }, 250);
  next();
}

function mgEnd(k, v, msg, again, better) {
  const m = mo(), mg = m.mg || (m.mg = {}), rec = mg[k] == null || better(v, mg[k]);
  if (rec) mg[k] = v;
  st.xp += 5; st.coin = coin() + 3; save();
  $('#mgInfo').innerHTML = `<b>${msg(v, mg[k])}</b>${rec ? ' Kỷ lục mới!' : ''} +5 ${tx('pts')}, +3 xu. <button class="chipbtn" id="mgAgain">Chơi lại</button>`;
  $('#mgAgain').onclick = again;
}

const MO_ACT = {
  busy: () => setWhy('busy'), bored: () => setWhy('bored'), ok: () => setWhy('ok'), normal: backToNormal,
  quick: () => runSet('Bài nhanh', daily().slice(0, QUICK_N)), chest: openChest, remind: remindDlg,
  pairs: mgPairs, tones: mgTones, nudge: () => APP.social && APP.social.nudge(),
};
