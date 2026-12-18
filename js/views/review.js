'use strict';
function vReview() {
  const due = dueWords(), k = known().length, wk = weakWords();
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); const kk = dkey(d); return [kk, st.act[kk] || 0]; });
  const mx = Math.max(1, ...days.map(d => d[1]));
  return `${madCard()}<div class="card duecard"><span class="small"><b>Từ cần ôn hôm nay</b></span><span class="big">${due.length}</span>
    ${due.length ? `<button class="btn" id="goDue">Ôn ngay (${Math.min(15, due.length)} từ)</button>` : `<p class="small" style="margin:0"><b>Không có từ nào đến hạn.</b> ${k ? 'Quay lại vào ngày mai nhé.' : 'Học bài đầu tiên ở tab Học để bắt đầu.'}</p>`}
    <p class="small mute" style="margin:0">Từ bạn nhớ sẽ quay lại sau 1, 2, 4, 7, 15 rồi 30 ngày. Từ trả lời sai sẽ quay lại ngay ngày mai. Ôn đúng lúc giúp nhớ lâu mà tốn ít thời gian.</p></div>
   <label class="small" style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" id="tmT" ${st.set.tm !== false ? 'checked' : ''} style="width:22px;height:22px"> Tính giờ khi ôn (đếm ngược mỗi câu)</label>
   ${mixHtml()}${learnedHtml()}
   <h3 style="margin-top:20px">Số bài mỗi ngày, 14 ngày qua</h3><div class="bars" role="img" aria-label="Số bài đã làm mỗi ngày trong 14 ngày qua">${days.map(([kk, v]) => `<div class="${v ? 'hit' : ''}" style="height:${v ? Math.max(10, v / mx * 100) : 4}%" title="${kk}: ${v} bài"></div>`).join('')}</div>
   <h3 style="margin-top:20px">Từ hay sai (${wk.length})</h3>${wk.length ? `<div class="row"><button class="btn alt" id="goWeak">${ICON.rev}Luyện riêng các từ này</button><button class="btn alt" data-cg="fight">${cgx().fight}</button></div>${wk.slice(0, 30).map(w => `<button class="wl" data-word="${w.id}"><span class="zh">${rb(w)}</span><span style="flex:1">${w.v}</span>${mTag(w.id)}<span class="small mute">sai ${st.wd[w.id].w}</span></button>`).join('')}` : '<p class="mute">Chưa có. Từ nào bạn trả lời sai sẽ hiện ở đây.</p>'}
   <p class="small mute" style="margin-top:24px">${dbReady ? 'Tiến độ được lưu vào tài khoản, mở trên điện thoại hay máy tính đều thấy.' : 'Tiến độ đang lưu trên trình duyệt này.'}</p>`;
}
const reviewSet = ws => shuffle(ws).map((w, i) => quiz(w, ['meaning', 'listen', 'listenChar', 'ime'][i % 4]));
// several learned lessons in one short mixed set; each picked lesson counts one more completion (js/ui/runner.js credit)
function mixHtml() {
  const ls = ALL.filter(x => st.done[x.key]); if (ls.length < 2) return '';
  const on = new Set(ls.slice(-3).map(x => x.key));
  return `<div class="card"><h3>Học gộp nhiều bài</h3><p class="small mute">Chọn vài bài đã học, làm một lượt câu hỏi trộn lẫn. Đạt 60% trở lên thì mỗi bài được tính thêm 1 lần học.</p>
    <details><summary class="small">Chọn bài (${ls.length} bài đã học)</summary><div class="mixl">${ls.map(x => `<label class="small"><input type="checkbox" value="${x.key}"${on.has(x.key) ? ' checked' : ''}> ${x.u.name} · ${x.name}</label>`).join('')}</div></details>
    <button class="btn" id="goMix">Học gộp các bài đã chọn</button></div>`;
}
document.addEventListener('click', e => {
  if (!e.target.closest('#goMix')) return;
  const xs = $$('.mixl input:checked').map(i => BYKEY[i.value]).filter(Boolean);
  if (xs.length < 2) return toast('Chọn ít nhất 2 bài.');
  if (xs.some(x => x.u.hsk && !HSK[x.u.hsk])) return hskFor(xs).then(() => e.target.closest('#goMix').click()).catch(() => toast('Chưa tải được từ vựng, thử lại nhé.'));
  rnd = Math.random;
  runSet(`Học gộp ${xs.length} bài`, reSet(xs, Math.floor(Math.random() * 5), Math.min(16, 4 * xs.length + 2)), { multi: xs });
});
