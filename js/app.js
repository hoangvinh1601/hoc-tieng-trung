'use strict';
/* ---------- render + routing ---------- */
const V = { hoc: vLearn, luyen: vPractice, on: vReview, 'so-tay': vBook, hsk: vHsk, mine: vMine, rung: vForest, ban: vSocial, shop: vShop };
function route() {
  let h = location.hash.slice(1); if (!V[h]) h = 'hoc';
  $$('main section').forEach(s => s.classList.toggle('on', s.id === h));
  $$('#tabs a').forEach(a => a.dataset.tab === (h === 'hsk' || h === 'mine' || h === 'rung' ? 'luyen' : h) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  return h;
}
function render() {
  const h = route();
  document.documentElement.classList.toggle('nopy', !st.set.py);
  document.documentElement.classList.toggle('sc', sc() === 's');
  $('#stk').innerHTML = `${ICON.flame}${streak()}`;
  if (LANG.scripts) $('#scBtn').innerHTML = sc() === 's' ? '<span class="zh">简</span><span class="lbl">Giản thể</span>' : '<span class="zh">繁</span><span class="lbl">Phồn thể</span>';
  const gh = $('#tabs [data-tab=ban] span'); if (gh) gh.textContent = ghName();
  $('#coin').innerHTML = `${COIN}${coin()}`; $('#meBtn').innerHTML = avatar();
  if (LANG.scripts) $('#scBtn').setAttribute('aria-label', `Kiểu chữ: ${sc() === 's' ? 'giản thể' : 'phồn thể'}. Bấm để đổi.`);
  $('#' + h).innerHTML = h === 'ban' ? vdw(V[h]()) : V[h]();
}
window.addEventListener('hashchange', () => { render(); scrollTo(0, 0); });

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button,a'); if (!t) return;
  const d = t.dataset;
  if (d.ob) d.ob === 'go' ? onboard(OB + 1) : obPick(d.ob, d.v);
  if (d.camp) { st.set.hide = Object.assign({}, st.set.hide, { [d.camp]: 1 }); save(); return render(); }
  else if (d.les) runLesson(BYKEY[d.les]);
  else if (t.id === 'scBtn') { st.set.sc = sc() === 's' ? 't' : 's'; save(); render(); if (R && R.list[R.i]) show(); toast(sc() === 's' ? 'Đã đổi sang chữ giản thể.' : 'Đã đổi sang chữ phồn thể.'); }
  else if (t.id === 'setBtn') settings();
  else if (t.id === 'meBtn') openStatus();
  else if (t.id === 'langBtn') langDlg();
  else if (d.go) location.hash = d.go;
  else if ('skip0' in d) { ALL.filter(x => x.key[0] === 'z').forEach(x => st.done[x.key] = Date.now()); save(); render(); }
  else if (t.id === 'goDaily') runSet('Bài hôm nay', daily(), { daily: true, timed: true });
  else if (t.id === 'goDue') runSet('Ôn tập', reviewSet(dueWords().slice(0, 15)));
  else if (t.id === 'goWeak') runSet('Ôn từ hay sai', reviewSet(weakWords().slice(0, 10)));
  else if (t.id === 'toneDrill') runSet('Luyện nghe thanh', Array.from({ length: 10 }, G.tone));
  else if (t.id === 'freeGo') { const c = [...($('#freeCh').value || '')].find(isHan); if (c) charDlg(c); else toast('Nhập một chữ Hán.'); }
  else if (d.sub) { sub = d.sub; render(); }
  else if (d.word) wordDlg(W[d.word]);
  else if (d.cg) CG_ACT[d.cg]();
  else if (d.mo) MO_ACT[d.mo]();
  else if (d.it) itAct(d.it);
  else if (d.hsk) { hskLv = +d.hsk; hskQ = ''; render(); }
  else if (d.hpack) hskPack(hskLv, +d.hpack);
  else if (t.id === 'hGo') hskPack(hskLv, +$('#hPk').value);
  else if ('htest' in d) hskTest(hskLv);
  else if ('hrev' in d) hskReview(hskLv);
  else if (d.anim) animate(t, d.anim);
  else if (d.snd) { const s = JSON.parse(d.snd); $$('.chip').forEach(c => c.setAttribute('aria-pressed', c === t)); say(s.c);
    $('#sndTip').innerHTML = `<div class="row"><b style="font-size:28px">${s.k}</b><span class="zh" style="font-size:30px">${sc() === 's' ? s.cs : s.c}</span><span class="t${tn(s.p)}" style="font-size:20px;font-weight:700">${s.p}</span>${playBtn(s.c, 'play sm')}</div><p style="margin:6px 0 0">${s.tip}</p>`; }
  else if (d.bank) { bank.scope = $('#bScope').value; bank.n = +$('#bN').value; bank.timed = st.set.tm !== false; startBank(d.bank); }
});
document.addEventListener('input', e => { if (e.target.id === 'hQ') { hskQ = e.target.value; $('#hRes').innerHTML = hskList(); } });
document.addEventListener('change', e => { if (e.target.id === 'bScope') bank.scope = e.target.value; });

/* ---------- dialogs ---------- */
let dlgBack = null; // where the page was before a pop-up opened, so closing returns there
function openDlg(html, cls = '') {
  if (!$('#dlg').classList.contains('on')) dlgBack = { y: scrollY, el: document.activeElement };
  $('#dlgBody').className = 'card ' + cls;
  $('#dlgBody').innerHTML = `<button class="dlgx" id="dlgX" aria-label="Đóng">×</button>${html}<button class="btn alt" id="dlgClose">Đóng</button>`;
  $('#dlg').classList.add('on');
  $('#dlgClose').onclick = closeDlg; $('#dlgX').onclick = () => ($('#dlgClose') ? $('#dlgClose').click() : closeDlg());
  $('#dlgX').focus({ preventScroll: true }); $('#dlgBody').scrollTop = 0;
}
function closeDlg() {
  $('#dlg').classList.remove('on');
  if (!R && OB == null) render();
  const b = dlgBack; dlgBack = null;
  if (b) { scrollTo(0, b.y); if (b.el && b.el.isConnected) b.el.focus({ preventScroll: true }); }
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#dlg').classList.contains('on') && $('#dlgClose')) $('#dlgClose').click(); });
$('#dlg').addEventListener('click', e => { if (e.target.id === 'dlg' && $('#dlgClose')) $('#dlgClose').click(); });
function langDlg() {
  openDlg(`<h3>Bạn muốn học tiếng gì?</h3><div class="langs">${[['zh', '中', 'Tiếng Trung', './'], ['en', 'En', 'Tiếng Anh', 'en.html'], ['vi', 'Vi', 'Tiếng Việt và dân tộc', 'vi.html']].map(([k, b, n, u]) => LANG.id === k
    ? `<span class="btn alt wide" aria-current="true"><b>${b}</b> ${n} · đang học</span>` : `<a class="btn wide" href="${u}"><b>${b}</b> Chuyển sang ${n}</a>`).join('')}</div>
    <p class="small mute">Mỗi tiếng có tiến độ riêng, đổi qua lại không mất bài đã học. Đăng nhập ở tiếng Trung thì tiến độ tiếng Anh và tiếng Việt cũng lưu theo tài khoản; ${ghName()} hiện chỉ có ở tiếng Trung.</p>`);
}
$('#dlg').onclick = e => { if (e.target.id === 'dlg') closeDlg(); };
function wordDlg(w) {
  const cs = [...txt(w)].filter(isHan);
  openDlg(`<div class="row" style="justify-content:space-between"><span class="zh" style="font-size:44px;line-height:1.6">${rb(w)}</span>${playBtn(w.t)}</div><div><b>${w.v}</b>${hvTxt(w)}${w.lv ? ` · ${HSK_LV[w.lv - 1][1]}` : ''}</div>${wordMastery(w.id)}${autoNote(w)}
   <div class="row">${cs.map(c => `<div style="display:grid;gap:4px;justify-items:center"><button class="hw" data-anim="${c}" aria-label="Xem lại cách viết ${c}"></button><button class="btn alt" data-practice-ch="${c}" style="min-height:40px;font-size:14px">Tập viết</button></div>`).join('')}</div><p class="small mute">Bấm ô chữ để xem lại thứ tự nét.</p>`);
  $$('#dlgBody .hw').forEach(el => animate(el, el.dataset.anim));
  $$('#dlgBody [data-practice-ch]').forEach(b => b.onclick = () => charDlg(b.dataset.practiceCh));
}
async function charDlg(c) {
  openDlg(`<h3>Tập viết <span class="zh">${c}</span></h3><p class="small mute">Xem mẫu một lần, rồi tự vẽ từng nét trong ô. Sai 3 lần sẽ hiện gợi ý.</p><div class="hw lg" id="freeHw" style="margin:auto"></div><p class="small" id="freeInfo" aria-live="polite"></p><div class="row"><button class="btn alt" id="fAnim">Xem mẫu</button><button class="btn" id="fQuiz">${ICON.pen}Tự viết</button></div>`);
  const wr = await writer($('#freeHw'), c);
  if (!wr) return;
  wr.animateCharacter();
  $('#fAnim').onclick = () => { wr.showCharacter(); wr.animateCharacter(); };
  $('#fQuiz').onclick = () => { $('#freeInfo').textContent = 'Hãy vẽ nét đầu tiên.'; wr.quiz({ showHintAfterMisses: 3, onMistake: s => $('#freeInfo').textContent = `Nét ${s.strokeNum + 1} chưa đúng.`, onCorrectStroke: s => $('#freeInfo').textContent = `Đúng nét ${s.strokeNum + 1}. Còn ${s.strokesRemaining} nét.`, onComplete: s => $('#freeInfo').textContent = `Xong! ${s.totalMistakes} lỗi.` }); };
}
function settings() {
  const hasZh = voices().length;
  openDlg(`<h3>Cài đặt</h3>
   <label class="f">Ngôn ngữ đang học<select id="sL">${[['zh', 'Tiếng Trung', './'], ['en', 'Tiếng Anh', 'en.html'], ['vi', 'Tiếng Việt và dân tộc', 'vi.html']].map(([k, n, u]) => `<option value="${u}" ${LANG.id === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
   <label class="f">Câu chuyện<select id="sM">${Object.values(MODES).map(m => `<option value="${m.id}" ${TH() === m ? 'selected' : ''}>${m.name}</option>`).join('')}</select></label>
   <label class="f">Mục tiêu mỗi ngày<select id="sG">${[1, 2, 3].map(n => `<option value="${n}" ${st.set.goal === n ? 'selected' : ''}>${n} bài (khoảng ${n * 5} phút)</option>`).join('')}</select></label>
   ${LANG.ime ? `<label class="f" style="grid-auto-flow:column;justify-content:start;align-items:center;gap:8px"><input type="checkbox" id="sP" ${st.set.py ? 'checked' : ''} style="width:22px;height:22px"> Hiện pinyin trên chữ Hán</label>` : ''}
   <label class="f" style="grid-auto-flow:column;justify-content:start;align-items:center;gap:8px"><input type="checkbox" id="sD" ${st.set.deco !== false ? 'checked' : ''} style="width:22px;height:22px"> Trang trí nền và khung (tắt nếu máy chạy chậm)</label>
   <label class="f">Giọng đọc<select id="sV">${LANG.voices.map(([v, n]) => `<option value="${v}" ${st.set.voice === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
   <label class="f">Giọng đọc cụ thể<select id="sVn"><option value="">Tự chọn giọng rõ nhất</option>${voices().map(v => `<option value="${v.name.replace(/["<>&]/g, "")}" ${st.set.vname === v.name ? 'selected' : ''}>${v.name.replace(/[<>&]/g, "")} · ${region(v)}${VQ(v) >= 3 ? ' (rõ)' : ''}</option>`).join('')}</select></label>
   <label class="f">Tốc độ đọc: <span id="sRv">${st.set.rate}</span><input type="range" id="sR" min="0.6" max="1.2" step="0.05" value="${st.set.rate}"></label>
   <button class="btn alt" data-say="${LANG.sample}">${ICON.play}Nghe thử</button>
   <p class="small mute">${hasZh ? `Máy có ${hasZh} giọng ${LANG.name.toLowerCase()}. Muốn giọng rõ như từ điển: iPhone vào Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → ${LANG.id === 'zh' ? 'Tiếng Trung → Mei-Jia (Đài Loan) hoặc Tingting (Đại lục)' : 'Tiếng Anh → Samantha hoặc Daniel'}, tải bản Nâng cao hoặc Cao cấp, rồi chọn ở ô Giọng đọc cụ thể.` : `Trình duyệt chưa báo có giọng ${LANG.name.toLowerCase()}. Nếu không nghe được, hãy cài giọng này trong cài đặt máy (iPhone: Trợ năng → Nội dung được đọc → Giọng nói; Android: Chuyển văn bản thành giọng nói).`}</p>
   <button class="btn alt" id="sOb">Xem lại phần giới thiệu</button>
   `);
  if (typeof sbSettings === 'function') sbSettings(); // account + reported posts: js/views/social.js
  $('#sM').onchange = e => { st.set.mode = e.target.value; applyMode(); save(); toast(`Đã chuyển sang ${TH().name}.`); };
  $('#sG').onchange = e => { st.set.goal = +e.target.value; save(); };
  $('#sL').onchange = e => { location.href = e.target.value; };
  $('#sD').onchange = e => { st.set.deco = e.target.checked; save(); applyMode(); };
  if ($('#sP')) $('#sP').onchange = e => { st.set.py = e.target.checked; save(); render(); };
  $('#sV').onchange = e => { st.set.voice = e.target.value; st.set.vname = ''; $('#sVn').value = ''; save(); };
  $('#sVn').onchange = e => { st.set.vname = e.target.value; save(); say(LANG.sample); };
  $('#sR').oninput = e => { st.set.rate = +e.target.value; $('#sRv').textContent = st.set.rate; save(); };
  $('#sOb').onclick = () => { closeDlg(); onboard(0); };
}

render();
if (!(window.sbGate && sbGate()) && !st.set.onb) onboard(0); // sbGate: sign-in screen first (js/net/sb.js; ?v= in index.html stops a cached old copy)

/* ---------- capabilities (optional) ---------- */
if (window.claude && claude.use) {
  claude.use('tts').then(t => { tts = t; }).catch(() => {});
  claude.use('dictation').then(d => { dict = d; }).catch(() => {});
  Promise.all([claude.use('db'), claude.use('user')]).then(async ([db, user]) => {
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    dbDoc = db.doc(`data/users/${id}/progress${LANG.id === 'zh' ? '' : '-' + LANG.id}`);
    const to = new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 10000));
    const snap = await Promise.race([dbDoc.get(), to]);
    if (snap.exists) {
      const r = snap.data();
      if (r && r.ts > st.ts) {
        st = upgrade(JSON.parse(JSON.stringify(r))); applyMode();
        try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
        if (st.set.onb && OB != null) closeRun(); else if (!R && OB == null) render();
      }
    } else if (snap.metadata && snap.metadata.fromCache) return;
    dbReady = true;
    if (!snap.exists || st.ts > (snap.data() || {}).ts) save();
  }).catch(() => {});
}
