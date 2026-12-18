'use strict';
const SKILLS = [
  ['Nghe', 'ear', [['tone', 'Thanh điệu'], ['listen', 'Nghe chọn nghĩa'], ['listenChar', 'Nghe chọn chữ']]],
  ['Nói', 'mic', [['read', 'Đọc to câu'], ['trans', 'Dịch rồi nói']]],
  ['Đọc', 'book', [['meaning', 'Đọc chữ chọn nghĩa'], ['passage', 'Đọc hiểu đoạn văn']]],
  ['Viết', 'pen', [['ime', 'Gõ pinyin, chọn chữ'], ['blank', 'Điền từ vào câu'], ['pinyin', 'Pinyin có dấu'], ['typeChar', 'Gõ chữ Hán'], ['draw', 'Vẽ chữ theo nét'], ['order', 'Ghép câu']]],
];
let bank = { scope: 'learned', n: 10, timed: true };
function vPractice() {
  const dd = st.days[today()], k = known().length;
  return `<div class="card daily"><h3>Bài luyện hôm nay</h3><p class="small" style="margin:0">12 câu đủ nghe, nói, đọc, viết, khoảng 10 phút, có tính giờ. Mỗi ngày một bộ khác.</p>
    ${k < 4 ? '<p class="small" style="margin:0">Bạn chưa học nhiều từ, nên bài sẽ lấy từ Chương 4 (chào hỏi). Học thêm ở tab Học để bài sát hơn.</p>' : ''}
    <button class="btn" id="goDaily">${dd != null ? `Làm lại (lần trước đạt ${dd}%)` : 'Bắt đầu'}</button></div>
   ${mgCard()}<a class="card hskentry" href="#hsk"><span class="seal zh" aria-hidden="true">詞</span><span><b>Kho từ HSK 1–9</b><span class="small mute">10.057 từ chia theo cấp, học theo gói 10 từ, có thi thử.</span></span>${ICON.go}</a>
   <a class="card hskentry" href="#mine"><span class="seal zh" aria-hidden="true">我</span><span><b>Kho của tôi</b><span class="small mute">Tự thêm từ, đoạn văn hoặc file Word, Excel để học theo nhu cầu.</span></span>${ICON.go}</a>
   <h2 style="margin-top:24px">Tự luyện theo kỹ năng</h2>
   <div class="card row" style="margin-bottom:12px"><label class="f" style="flex:2 1 200px">Phạm vi<select id="bScope"><option value="learned">Từ đã học (${k})</option><option value="all" ${bank.scope === 'all' ? 'selected' : ''}>Tất cả từ</option>${Z.lessons.map(l => `<option value="${l.id}" ${bank.scope === l.id ? 'selected' : ''}>${l.name}</option>`).join('')}</select></label>
    <label class="f" style="flex:1 1 80px">Số câu<select id="bN">${[5, 10, 20].map(n => `<option ${n === bank.n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <label class="f" style="grid-auto-flow:column;align-items:center;justify-content:start;gap:8px;align-self:end;min-height:48px"><input type="checkbox" id="bT" ${st.set.tm !== false ? 'checked' : ''} style="width:22px;height:22px"> Tính giờ</label></div>
   <div class="skills">${SKILLS.map(([n, ic, modes]) => `<div class="card skill"><h3>${ICON[ic]}${n}</h3><div class="row">${modes.map(([m, mn]) => `<button data-bank="${m}">${mn}</button>`).join('')}</div></div>`).join('')}</div>
   <p class="note">Bỏ chọn Tính giờ để luyện thong thả; Ôn tập dùng chung lựa chọn này. Thủ ải, thi đột phá, thi thử và Đấu tâm ma luôn tính giờ. Câu chọn đáp án 20 giây, ghép câu 60 giây, gõ pinyin chọn chữ, điền từ, pinyin có dấu 60 giây, gõ chữ và vẽ chữ 90 giây, nói 45 giây.</p>`;
}
function startBank(mode) {
  const pool = poolWords(bank.scope), ss = poolSents(bank.scope), n = bank.n;
  const gen = { tone: G.tone, listen: () => G.listen(pick(pool)), listenChar: () => G.listenChar(pick(pool)), meaning: () => G.meaning(pick(pool)),
    pinyin: () => G.pinyin(pick(pool)), ime: () => quiz(pick(pool), 'ime'), blank: () => ss.length ? G.blank(pick(ss)) : null, typeChar: () => G.typeChar(pick(pool)), draw: () => G.draw(pick(hanPool(pool))),
    read: () => G.speak(pick(ss), 'read'), trans: () => G.speak(pick(ss), 'trans'), order: () => { const o = ss.filter(orderable); return o.length ? G.order(pick(o)) : null; } }[mode];
  const list = mode === 'passage' ? shuffle(Z.readings).flatMap(G.read).slice(0, n) : Array.from({ length: n }, gen);
  runSet('Tự luyện', list, { timed: bank.timed });
}
