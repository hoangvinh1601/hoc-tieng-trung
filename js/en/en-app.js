'use strict';
/* ---------- English pack: swaps the Chinese-only parts of the shared engine (loaded by en.html, after the views, before app.js) ---------- */
const LB = (s, k = s) => (Z.lab && Z.lab[k]) || s; // per-pack wording (data/vi.js sets Z.lab)
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const enNorm = s => String(s || '').toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();
const lev = (a, b) => { const d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (const ca of a) { let p = d[0]; d[0]++; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (ca === b[j - 1] ? 0 : 1)); p = t; } }
  return d[b.length]; };
const relabel = h => h.replace(/Đua thanh điệu/g, 'Đua nghe từ');
const wNote = w => w.m ? `<p class="small" style="margin:6px 0 0"><b>Lỗi hay gặp:</b> ${w.m}</p>` : '';
const sentsOf = w => Z.sents.filter(s => LANG.find(w, s)).slice(0, 3);

/* ---------- pronunciation: the 44 IPA sounds ---------- */
const pairHtml = ps => `<div class="pairs">${ps.map(p => `<button class="pair" data-say="${p.a}"><span>${p.a}</span></button><button class="pair" data-say="${p.b}"><span>${p.b}</span></button><p class="small mute" style="grid-column:1/-1;margin:0 0 8px">${p.n}</p>`).join('')}</div>`;
function sndLesson(g) {
  const grp = Z.snd[g], ps = Z.minpairs.filter(p => p.g === g);
  return [introCard('Phát âm', Z.sndIntro[g]), T.card('Bảng âm', sndHtml(grp)),
    ...(ps.length ? [T.card('Cặp âm dễ nhầm', `<p class="txt">Bấm để nghe hai từ chỉ khác một âm.</p>${pairHtml(ps)}`)] : []),
    tipCard(...Z.sndTip[g]), ...Array.from({ length: 6 }, () => G.sound(grp.items))];
}
G.sound = items => { const it = pick(items), sym = k => k.slice(1, -1);
  const pool = items.filter(x => x !== it && !it.p.includes(sym(x.k)));
  return { type: 'choice', kind: 'Nghe âm', q: 'Nghe từ, chọn âm có trong từ', say: it.c, sound: it, show: `<div class="zh">${it.c}</div>`,
    opts: shuffle([it, ...shuffle(pool).slice(0, 3)]).map(x => ({ h: `<b style="font-size:24px">${x.k}</b>`, ok: x === it, x })),
    ans: () => `<b>${it.c}</b> ${it.p}` }; };
G.tone = () => G.sound(allSnd(Z.snd));

/* ---------- writing a word: hear it or see its meaning, type it ---------- */
G.spell = w => ({ type: 'spell', kind: 'Viết từ', w, time: 60 });
G.blank = s => { const c = Z.words.filter(w => LANG.find(w, s)); return c.length ? { type: 'spell', kind: 'Điền từ', w: pick(c), s, time: 60 } : G.sentMeaning(s); };
VIEW.spell = ex => `<p class="q">${ex.s ? 'Điền từ còn thiếu vào câu' : 'Nghe rồi viết từ có nghĩa này'}</p>
  <div class="show">${ex.s ? `<p class="zh gapline">${ex.s.t.replace(LANG.wre ? LANG.wre(ex.w.t) : new RegExp(`\\b${reEsc(ex.w.t)}\\b`, 'i'), '<u class="gap">＿＿＿</u>')}</p><p>${ex.s.v}</p>`
    : `<p style="font-size:24px;font-weight:700;margin:0">${ex.w.v}</p><p class="mute">${ex.w.p}</p>`}${playBtn(ex.s ? ex.s.t : ex.w.t, 'play sm')}</div>
  <label class="f">${LB('Từ tiếng Anh')}<input type="text" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"></label>`;
MOUNT.spell = ex => {
  const inp = $('#ans'); inp.focus(); if (!ex.s) say(ex.w.t);
  const go = () => { const v = enNorm(inp.value), t = enNorm(ex.w.t), d = v ? lev(v, t) : 9, res = d === 0 ? true : d === 1 && t.length > 3 ? 'mid' : false;
    finish(ex, res, `<div class="zh">${ex.w.t}</div><div>${ex.w.p} · ${ex.w.v}</div>${playBtn(ex.w.t, 'play sm')}${res === true ? '' : v ? `<p class="small">Bạn viết: <b>${esc(inp.value)}</b>${res === 'mid' ? ', sai một chữ cái.' : '.'}</p>` : ''}${wNote(ex.w)}`); };
  inp.onkeydown = e => { if (e.key === 'Enter' && inp.value.trim()) { e.preventDefault(); go(); } };
  $('#chk').onclick = go; $('#skip').onclick = () => { inp.value = ''; go(); };
  startTimer(ex.time, go);
};

/* ---------- IELTS-style writing: timed, word count, model answer, self-check on the 4 criteria ---------- */
const CRIT = Z.crit || ['Trả lời đủ mọi ý của đề (Task Response)', 'Mỗi đoạn một ý, có từ nối hợp lý (Coherence and Cohesion)', 'Dùng từ đúng, không lặp lại một từ quá nhiều (Lexical Resource)', 'Đúng thì, đúng dạng động từ, có cả câu đơn và câu ghép (Grammar)'];
const wc = s => (s.match(/[\p{L}’']+/gu) || []).length;
G.essay = p => ({ type: 'essay', kind: `Viết · ${p.title}`, p, time: p.time * 60 });
VIEW.essay = ex => `<p class="q">${ex.p.q}</p><p class="small mute">Ít nhất ${ex.p.words} từ, ${ex.p.time} phút.</p>
  <textarea id="ans" rows="10" lang="${LANG.id}" spellcheck="false" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:1px solid var(--line)">${esc((st.ew || {})[ex.p.title] || '')}</textarea><p class="small" id="wc" aria-live="polite"></p>`;
MOUNT.essay = ex => {
  const inp = $('#ans'), cnt = () => { const n = wc(inp.value); $('#wc').textContent = `${n} từ${n < ex.p.words ? `, còn thiếu ${ex.p.words - n}` : ''}`; };
  inp.oninput = () => { cnt(); (st.ew = st.ew || {})[ex.p.title] = inp.value; save(); }; cnt();
  const end = () => { clearInterval(timer); inp.readOnly = true; const n = wc(inp.value);
    foot(`<div class="fb"><div class="h">Bài mẫu</div><p style="white-space:pre-line;text-align:left">${ex.p.model}</p>
      <div class="small" style="text-align:left">Bài của bạn: ${n} từ${n < ex.p.words ? ` (đề yêu cầu ít nhất ${ex.p.words})` : ''}. ${LB('Tự chấm theo 4 tiêu chí IELTS')}:<ul>${CRIT.map(c => `<li>${c}</li>`).join('')}</ul></div>
      ${(ex.p.tips || []).map(id => tipHtml(id)).join('')}</div><button class="btn alt" id="selfNo">Cần viết lại</button><button class="btn" id="selfOk">Đạt cả 4</button>`, 'mid');
    $('#selfNo').onclick = () => finish(ex, false, '<p class="small">Bài của bạn vẫn được lưu. Lần sau mở lại đề này, sửa tiếp từ bản cũ.</p>');
    $('#selfOk').onclick = () => finish(ex, true, ''); };
  $('#chk').textContent = 'Nộp bài'; $('#chk').onclick = end; $('#skip').onclick = end;
  startTimer(ex.time, end);
};

/* ---------- IELTS-style speaking: prepare, speak against the clock, record to listen back, compare with a model ---------- */
G.talk = p => ({ type: 'talk', kind: `Nói · Part ${p.part} · ${p.title}`, p, time: p.time });
VIEW.talk = ex => `<p class="q">${ex.p.part === 2 ? 'Nói liên tục 1–2 phút' : 'Trả lời từng câu hỏi'}</p>
  <div class="show" style="text-align:left">${ex.p.q.map(q => `<div class="row" style="flex-wrap:nowrap">${playBtn(q, 'play sm')}<p style="margin:0">${q}</p></div>`).join('')}</div>
  <div class="row"><label class="btn alt" id="recL">${ICON.mic}Ghi âm để tự nghe<input type="file" accept="audio/*" capture id="rec" hidden></label></div>
  <audio id="myrec" controls hidden></audio><p class="small mute" id="tkInfo">${ex.p.prep ? `Có ${ex.p.prep} giây chuẩn bị. Chỉ ghi vài từ khóa, đừng viết cả câu.` : 'Trả lời ngay, mỗi câu 2–3 ý: ý chính, lý do, ví dụ.'}</p>`;
MOUNT.talk = ex => {
  $('#rec').onchange = e => { const f = e.target.files[0]; if (!f) return; const a = $('#myrec'); a.src = URL.createObjectURL(f); a.hidden = false; };
  const end = () => { clearInterval(timer);
    foot(`<div class="fb"><div class="h">Bài nói mẫu</div><p style="text-align:left">${ex.p.model}</p>${playBtn(ex.p.model, 'play sm')}
      <div class="small" style="text-align:left">Cụm từ nên dùng: ${ex.p.phrases.map(x => `<b>${x}</b>`).join(' · ')}</div>${tipHtml(ex.p.part === 1 ? 'e-s1' : 'e-s2')}</div>
      <button class="btn alt" id="selfNo">Còn ngập ngừng</button><button class="btn" id="selfOk">Nói trôi chảy</button>`, 'mid');
    $('#selfNo').onclick = () => finish(ex, false, why(['Nghe bài mẫu, nói đuổi theo từng câu, rồi làm lại đề này sau một ngày.'], ['e-say', 'e-say2']));
    $('#selfOk').onclick = () => finish(ex, true, ''); };
  const speak = () => { $('#tkInfo').textContent = 'Bắt đầu nói. Ghi âm để nghe lại.'; $('#chk').textContent = 'Xem bài mẫu'; $('#chk').onclick = end; startTimer(ex.time, end); };
  $('#skip').onclick = end;
  if (ex.p.prep) { $('#chk').textContent = 'Bắt đầu nói'; $('#chk').onclick = speak; startTimer(ex.p.prep, speak); } else speak();
};

/* ---------- words: no strokes to write, show IPA, meaning, a common mistake and example sentences ---------- */
T.word = w => T.card('Từ mới', `<div class="big zh">${w.t}</div><div class="mean">${w.v}</div><div class="mute">${w.p}</div>${wNote(w)}<div class="row">${playBtn(w.t)}<button class="btn alt" data-word="${w.id}">Ví dụ</button></div>`, w.t, w.id);
const enWordDlg = w => {
  openDlg(`<div class="row" style="justify-content:space-between"><span class="zh" style="font-size:40px">${w.t}</span>${playBtn(w.t)}</div><div><b>${w.v}</b> · ${w.p}</div>${wNote(w)}${wordMastery(w.id)}
   ${sentsOf(w).map(egRow).join('')}`);
};
addEventListener('DOMContentLoaded', () => { wordDlg = enWordDlg; }); // app.js declares its own wordDlg after this file
function sentTips(s) { return (Z.timeRe || /\b(yesterday|today|tomorrow|every|always|usually|often|never|last|next|ago|morning|evening|at \d)/i).test(s) ? ['e-g2'] : []; }

/* ---------- tabs, handbook, practice ---------- */
TABS.splice(0, TABS.length, ...TABS.filter(([id]) => !LANG.hide.includes(id)));
$('#tabs').innerHTML = TABS.map(([id, n, ic]) => `<a href="#${id}" data-tab="${id}">${ICON[ic]}<span>${n}</span></a>`).join('');
function vSocial() { return ''; }
const vLearn0 = vLearn; vLearn = () => relabel(vLearn0());

TIP_G.splice(0, TIP_G.length, ...Z.tipG); TIPS.splice(0, TIPS.length, ...Z.tips);
Object.keys(TIP).forEach(k => delete TIP[k]); Z.tips.forEach(t => { TIP[t.id] = t; }); TIP.g1 = TIP['e-g2'];

const lookup = q => { q = enNorm(q); if (!q) return `<p class="small mute">${LB('Gõ từ tiếng Anh hoặc nghĩa tiếng Việt.')}</p>`;
  const hit = ALLW.filter(w => enNorm(w.t).startsWith(q) || enNorm(w.v).includes(q)).slice(0, 20);
  return hit.length ? hit.map(wRow).join('') : `<p class="small">Chưa có “${esc(q)}” trong ${ALLW.length} từ của app. Thử từ khác, hoặc tra ở các trang trong mục Tài liệu.</p>`; };
const wRow = w => `<button class="wl" data-word="${w.id}"><span class="zh">${w.t}</span><span style="flex:1">${w.v}<br><span class="small mute">${w.p}</span></span></button>`;
SUBS.splice(0, SUBS.length, ['ipa', LB('Bảng IPA')], ['pair', 'Cặp âm'], ['tra', 'Tra từ'], ['vocab', 'Từ vựng'], ['gram', 'Ngữ pháp'], ['ielts', LB('IELTS')], ['meo', 'Mẹo'], ['res', 'Tài liệu']);
sub = 'ipa';
['tone', 'ini', 'fin', 'rule', 'sandhi', 'stroke', 'rad', 'ts'].forEach(k => delete SUBV[k]);
Object.assign(SUBV, {
  ipa: () => sounds(Z.snd, Z.sndIntro[0]),
  pair: () => `<p>Mỗi cặp chỉ khác một âm. Nghe nhiều lần cho tới khi phân biệt được, rồi tự đọc cả hai.</p>${Z.snd.map((g, i) => { const ps = Z.minpairs.filter(p => p.g === i); return ps.length ? `<h3>${g.g}</h3>${pairHtml(ps)}` : ''; }).join('')}`,
  tra: () => `<label class="f">Tra từ<input type="search" id="enQ" autocomplete="off" spellcheck="false" placeholder="vd: sample, giao hàng"></label><div id="enRes">${lookup('')}</div>`,
  vocab: () => Z.lessons.map(l => `<h3 style="margin-top:18px">${l.name}</h3>${l.words.map(id => wRow(W[id])).join('')}`).join(''),
  ielts: () => `<p>${LB('Đề viết và nói theo dạng IELTS, do app soạn, có đếm giờ và bài mẫu để so sánh. Bài nói không được máy chấm điểm: bạn ghi âm, nghe lại và tự so với bài mẫu.', 'ielts')}</p>
    <h3>Viết</h3><div class="grid">${Z.writing.map((p, i) => `<div class="card"><b>${p.title}</b><p class="small">${p.q}</p><button class="btn alt" data-ew="${i}">Viết ${p.time} phút</button></div>`).join('')}</div>
    <h3 style="margin-top:20px">Nói</h3><div class="grid">${Z.speaking.map((p, i) => `<div class="card"><b>Part ${p.part} · ${p.title}</b><p class="small">${p.q[0]}</p><button class="btn alt" data-es="${i}">Luyện nói</button></div>`).join('')}</div>`,
  res: () => `<p>Nguồn miễn phí nên dùng thêm. App chỉ tham khảo cách sắp xếp nội dung của các trang này; bài học trong app do app tự soạn.</p><div class="grid">${Z.res.map(([n, u, d]) => `<div class="card"><b>${u ? `<a href="${u}" target="_blank" rel="noopener">${n}</a>` : n}</b><p class="small">${d}</p></div>`).join('')}</div>`,
});
document.addEventListener('input', e => { if (e.target.id === 'enQ') $('#enRes').innerHTML = lookup(e.target.value); });
document.addEventListener('click', e => { const t = e.target.closest('[data-ew],[data-es]'); if (!t) return;
  if (t.dataset.ew) runSet(LB('Viết kiểu IELTS'), [G.essay(Z.writing[+t.dataset.ew])], { timed: true });
  else runSet(LB('Nói kiểu IELTS'), [G.talk(Z.speaking[+t.dataset.es])], { timed: true }); });

SKILLS.splice(0, SKILLS.length,
  ['Nghe', 'ear', [['tone', LB('Nghe âm IPA')], ['listen', 'Nghe chọn nghĩa'], ['listenChar', 'Nghe chọn từ']]],
  ['Nói', 'mic', [['read', 'Đọc to câu'], ['trans', 'Dịch rồi nói'], ['talk', LB('Nói kiểu IELTS')]]],
  ['Đọc', 'book', [['meaning', 'Đọc từ chọn nghĩa'], ['passage', 'Đọc hiểu đoạn văn']]],
  ['Viết', 'pen', [['spell', 'Nghe và viết từ'], ['blank', 'Điền từ vào câu'], ['order', 'Ghép câu'], ['essay', LB('Viết kiểu IELTS')]]]);
function vPractice() {
  const dd = st.days[today()], k = known().length;
  return `<div class="card daily"><h3>Bài luyện hôm nay</h3><p class="small" style="margin:0">12 câu đủ nghe, nói, đọc, viết, khoảng 10 phút, có tính giờ. Mỗi ngày một bộ khác.</p>
    <button class="btn" id="goDaily">${dd != null ? `Làm lại (lần trước đạt ${dd}%)` : 'Bắt đầu'}</button></div>
   ${relabel(mgCard())}<a class="card hskentry" href="#so-tay" data-sub="ielts"><span class="seal" aria-hidden="true">${LB('IE')}</span><span><b>${LB('Viết và nói kiểu IELTS')}</b><span class="small mute">${Z.writing.length} đề viết, ${Z.speaking.length} đề nói, có đếm giờ và bài mẫu.</span></span>${ICON.go}</a>
   <h2 style="margin-top:24px">Tự luyện theo kỹ năng</h2>
   <div class="card row" style="margin-bottom:12px"><label class="f" style="flex:2 1 200px">Phạm vi<select id="bScope"><option value="learned">Từ đã học (${k})</option><option value="all" ${bank.scope === 'all' ? 'selected' : ''}>Tất cả từ</option>${Z.lessons.map(l => `<option value="${l.id}" ${bank.scope === l.id ? 'selected' : ''}>${l.name}</option>`).join('')}</select></label>
    <label class="f" style="flex:1 1 80px">Số câu<select id="bN">${[5, 10, 20].map(n => `<option ${n === bank.n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <label class="f" style="grid-auto-flow:column;align-items:center;justify-content:start;gap:8px;align-self:end;min-height:48px"><input type="checkbox" id="bT" ${st.set.tm !== false ? 'checked' : ''} style="width:22px;height:22px"> Tính giờ</label></div>
   <div class="skills">${SKILLS.map(([n, ic, modes]) => `<div class="card skill"><h3>${ICON[ic]}${n}</h3><div class="row">${modes.map(([m, mn]) => `<button data-bank="${m}">${mn}</button>`).join('')}</div></div>`).join('')}</div>
   <p class="note">Có tính giờ: viết từ và điền từ 60 giây, nói 45 giây. ${LB('Đề IELTS chỉ có 1 bài mỗi lượt.')}</p>`;
}
function startBank(mode) {
  if (mode === 'essay') return runSet(LB('Viết kiểu IELTS'), [G.essay(pick(Z.writing))], { timed: true });
  if (mode === 'talk') return runSet(LB('Nói kiểu IELTS'), [G.talk(pick(Z.speaking))], { timed: true });
  const pool = poolWords(bank.scope), ss = poolSents(bank.scope), n = bank.n;
  const gen = { tone: G.tone, listen: () => G.listen(pick(pool)), listenChar: () => G.listenChar(pick(pool)), meaning: () => G.meaning(pick(pool)), spell: () => G.spell(pick(pool)),
    blank: () => ss.length ? G.blank(pick(ss)) : null, read: () => G.speak(pick(ss), 'read'), trans: () => G.speak(pick(ss), 'trans'),
    order: () => { const o = ss.filter(orderable); return o.length ? G.order(pick(o)) : null; } }[mode];
  runSet('Tự luyện', mode === 'passage' ? shuffle(Z.readings).flatMap(G.read).slice(0, n) : Array.from({ length: n }, gen), { timed: bank.timed });
}
function daily() {
  rnd = seeded(LANG.id + today());
  const p = poolWords('learned'), ss = poolSents('learned');
  const set = [G.tone(), G.tone(), G.listen(pick(p)), G.listenChar(pick(p)), G.meaning(pick(p)), ...G.read(pick(Z.readings)).slice(0, 2), G.spell(pick(p)), ss.length ? G.blank(pick(ss)) : G.spell(pick(p)), G.spell(pick(p)), G.speak(pick(ss), 'read'), G.speak(pick(ss), 'trans')];
  rnd = Math.random;
  return [...set, ...madWords().slice(0, 3).map(w => quiz(w, 'meaning'))];
}
// mini game: hear a word, pick how it is written, as many as you can in 30 seconds
function mgTones() {
  openDlg(`<h3>Đua nghe từ ${TONE_SECS} giây</h3><p class="small">Nghe rồi chọn đúng từ. Sai thì app cho xem đáp án và sang câu mới.</p>
   <p class="mgbar"><span><b id="mgT">${TONE_SECS}</b> giây</span><span><b id="mgS">0</b> câu đúng</span><button class="chipbtn" id="mgSay">Nghe lại</button></p><div class="pickl" id="mgO"></div><p class="small" id="mgInfo" aria-live="polite"></p>`);
  const pool = poolWords('learned'); let it, score = 0; const end = Date.now() + TONE_SECS * 1000;
  const next = () => { it = pick(pool); say(it.t);
    $('#mgO').innerHTML = shuffle([it, ...others(it, pool.length > 4 ? pool : Z.words, 't')]).map(x => `<button data-mw="${x.id}"><b>${x.t}</b></button>`).join('');
    $$('#mgO button').forEach(b => b.onclick = () => { if (b.dataset.mw === it.id) { $('#mgS').textContent = ++score; $('#mgInfo').textContent = ''; } else $('#mgInfo').innerHTML = `Đó là <b>${it.t}</b> ${it.p}: ${it.v}.`; next(); }); };
  $('#mgSay').onclick = () => say(it.t);
  const iv = setInterval(() => { const el = $('#mgT'); if (!el) return clearInterval(iv);
    const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); el.textContent = s; if (s) return;
    clearInterval(iv); $$('#mgO button').forEach(b => b.disabled = true); $('#mgSay').disabled = true;
    mgEnd('word', score, (n, best) => `Hết giờ: ${n} câu đúng. Kỷ lục của bạn: ${best} câu.`, mgTones, (a, b) => a > b); }, 250);
  next();
}
MO_ACT.tones = mgTones;

/* ---------- story, realms and first-run screens ---------- */
['tt', 'vd'].forEach(m => { const o = Z.mode[m], M = MODES[m];
  Object.assign(M.npc, o.npc); Object.assign(M.story, o.story); Object.assign(M.w, o.w); Object.assign(M.ob, o.ob); M.realm = o.realm; M.pitch = o.pitch; });
const OB0 = OBS[0], OB2 = OBS[2];
OBS[0] = () => OB0().map(h => h.replace('học tiếng Trung', LB('học tiếng Anh')));
OBS[2] = () => OB2().map(h => h.replace('Đã biết pinyin và thanh điệu', LB('Đã đọc được phiên âm IPA')));
OBS.splice(4, 1); // no second script to choose
applyMode();
