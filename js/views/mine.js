'use strict';
/* ---------- page "Kho của tôi" (#mine) ---------- */
let upl = null, delAsk = null; // parsed file waiting for the learner's choice; item waiting for a second press to delete
function mineQuiz(ws) {
  return shuffle(ws).map((w, i) => quiz(w, w.v === NOV ? ['listenChar', 'ime'][i % 2] : ['meaning', 'listen', 'listenChar', 'ime'][i % 4]));
}
const delBtn = (k, id) => `<button class="ib" data-mdel="${k}:${id}" aria-label="${delAsk === `${k}:${id}` ? 'Bấm lần nữa để xóa' : 'Xóa'}">${delAsk === `${k}:${id}` ? '<span class="small" style="color:var(--bad);font-weight:800">Xóa?</span>' : ICON.x}</button>`;
function uplHtml() {
  if (!upl) return '';
  if (upl.err) return `<p class="small" style="color:var(--bad)">${upl.err}</p>`;
  const han = [...upl.text].filter(isHan).length;
  return `<div class="card" style="display:grid;gap:10px;margin-top:10px"><b>${esc(upl.name)}</b>
    ${upl.words.length ? `<span class="small">${upl.words.length} dòng có thể là từ vựng, ví dụ: <span class="zh">${upl.words.slice(0, 4).map(w => w.t).join(', ')}</span></span><button class="btn" id="uW">Thêm ${upl.words.length} từ</button>` : ''}
    ${han ? `<span class="small">Đoạn văn ${han} chữ Hán.</span><button class="btn ${upl.words.length ? 'alt' : ''}" id="uP">Thêm làm đoạn văn</button>` : ''}
    ${!upl.words.length && !han ? '<span class="small">Không thấy chữ Hán trong file này.</span>' : ''}</div>`;
}
function vMine() {
  const ws = MINE.w, ps = MINE.ps, learned = ws.filter(w => st.sr[w.id]).length;
  return `<h2>Kho của tôi</h2><p class="small mute">Thêm từ và đoạn văn bạn cần cho công việc, rồi học như bài trong app. Mọi thứ bạn thêm chỉ lưu trên trình duyệt của máy này.</p>
   ${forestCard()}
   <div class="card mcard"><h3>Thêm từ</h3>
    <div class="mform"><label class="f">Chữ Hán<input type="text" id="mZh" class="zh" autocomplete="off" placeholder="vd: 樣品"></label>
     <label class="f">Pinyin (không bắt buộc)<input type="text" id="mPy" autocomplete="off" placeholder="vd: yang4pin3"></label>
     <label class="f">Nghĩa<input type="text" id="mVi" autocomplete="off" placeholder="Bỏ trống nếu có trong kho HSK"></label></div>
    <button class="btn" id="mAdd">Thêm từ</button>
    <details><summary>Dán nhiều từ một lúc</summary><p class="small mute">Mỗi dòng một từ: chữ Hán | pinyin | nghĩa. Có thể chép thẳng nhiều dòng từ Excel.</p>
     <textarea id="mBulk" rows="5" placeholder="樣品 | yàngpǐn | hàng mẫu&#10;出貨 | chūhuò | xuất hàng"></textarea><button class="btn alt" id="mBulkGo">Thêm các từ này</button></details></div>
   <div class="card mcard"><h3>Thêm đoạn văn hoặc hội thoại</h3>
    <label class="f">Tên bài<input type="text" id="mT" autocomplete="off" placeholder="vd: Gọi điện cho khách"></label>
    <label class="f">Nội dung<textarea id="mP" rows="5" class="zh" placeholder="Hội thoại thì ghi người nói đầu dòng:&#10;A：你好，請問陳經理在嗎？&#10;B：他在開會。"></textarea></label>
    <button class="btn" id="mPAdd">Thêm đoạn văn</button></div>
   <div class="card mcard"><h3>Tải file lên</h3><p class="small mute">File Word (.docx), Excel (.xlsx), .csv hoặc .txt. Bảng có cột chữ Hán, pinyin, nghĩa sẽ thành từ vựng; chữ thường thành đoạn văn. File được đọc ngay trên máy, không gửi đi đâu.</p>
    <input type="file" id="mFile" accept=".docx,.xlsx,.csv,.txt"><div id="mUpl">${uplHtml()}</div></div>
   <h3 style="margin-top:24px">Từ của tôi (${ws.length})</h3>
   ${ws.length ? `<div class="row"><button class="btn" id="mLearn" ${ws.length < 2 ? 'disabled' : ''}>${ICON.rev}Ôn ${Math.min(15, ws.length)} từ</button><span class="small mute">Đã vào lịch ôn: ${learned}/${ws.length}</span></div>
     ${ws.slice().reverse().map(w => `<div class="wl"><button class="zh" data-word="${w.id}" style="text-align:left">${rb(w)}</button><span style="flex:1">${w.v}${w.src === 0 ? ' <span class="tag">nghĩa tự động</span>' : ''}</span>${delBtn('w', w.id)}</div>`).join('')}`
     : '<p class="small mute">Chưa có từ nào. Thêm vài từ hay gặp ở chỗ làm để bắt đầu.</p>'}
   <h3 style="margin-top:24px">Đoạn văn của tôi (${ps.length})</h3>
   ${ps.length ? ps.map(p => `<div class="card mpas"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><b>${esc(p.title)}</b>${delBtn('p', p.id)}</div>
     <p class="zh small" style="margin:0">${esc(p.text.slice(0, 60))}${p.text.length > 60 ? '…' : ''}</p>
     <div class="row"><button class="btn" data-mrun="${p.id}">Luyện bài này</button>${SAMPLE ? `<button class="btn alt" data-mai="${p.id}">${p.qs ? 'Soạn lại câu hỏi' : 'Nhờ Claude dịch và soạn câu hỏi'}</button>` : ''}</div>
     ${p.qs ? `<span class="small mute">Có bản dịch và ${p.qs.length} câu hỏi đọc hiểu do Claude soạn.</span>` : ''}</div>`).join('')
     : '<p class="small mute">Chưa có đoạn văn nào. App sẽ tự tạo câu hỏi ôn từ đoạn văn bạn thêm: điền chỗ trống, chọn nghĩa, nghe chọn câu, ghép câu và đoán người nói trong hội thoại.</p>'}
   ${SAMPLE ? '<p class="note">Nút “Nhờ Claude” gửi đoạn văn đó cho Claude để dịch và soạn câu hỏi. Các phần khác không gửi đi đâu.</p>' : ''}`;
}
const busy = (b, on, label) => { if (!b) return; b.disabled = on; if (label) b.textContent = label; };
async function mineClick(e) {
  const t = e.target.closest('button'); if (!t) return;
  const d = t.dataset, sec = $('#mine');
  if (d.mdel) { if (delAsk !== d.mdel) { delAsk = d.mdel; return render(); }
    const [k, id] = d.mdel.split(':'); delAsk = null;
    if (k === 'w') { MINE.w = MINE.w.filter(w => w.id !== id); const i = ALLW.findIndex(w => w.id === id); if (i >= 0) ALLW.splice(i, 1); delete W[id]; MINE.w.forEach(w => { w.pool = MINE.w; }); }
    else MINE.ps = MINE.ps.filter(p => p.id !== id);
    saveMine(); toast('Đã xóa.'); return render(); }
  delAsk = null;
  if (t.id === 'mAdd') { const zh = $('#mZh').value; if (![...zh].some(isHan)) return toast('Nhập chữ Hán của từ.');
    busy(t, true); await loadDict().catch(() => {}); const n = addWords([mineWord(zh, $('#mPy').value, $('#mVi').value)]);
    toast(n ? 'Đã thêm từ.' : 'Từ này đã có trong kho của bạn.'); return render(); }
  if (t.id === 'mBulkGo') { busy(t, true, 'Đang thêm…'); await loadDict().catch(() => {}); const ws = rowsToWords($('#mBulk').value.split(/\r?\n/).map(l => l.split(/\s*[|\t;,]\s*/)));
    toast(ws.length ? `Đã thêm ${addWords(ws)} từ.` : 'Không thấy dòng nào có chữ Hán.'); return render(); }
  if (t.id === 'mPAdd') { const tx = $('#mP').value; if (![...tx].some(isHan)) return toast('Đoạn văn cần có chữ Hán.');
    if (addPassage($('#mT').value, tx)) toast('Đã thêm đoạn văn.'); return render(); }
  if (t.id === 'uW') { const n = addWords(upl.words); upl = null; toast(`Đã thêm ${n} từ.`); return render(); }
  if (t.id === 'uP') { const name = upl.name.replace(/\.[^.]+$/, ''); if (addPassage(name, upl.text)) toast('Đã thêm đoạn văn.'); upl = null; return render(); }
  if (t.id === 'fCare') return careForest(); // js/learn/forest.js
  if (t.id === 'mLearn') { const ws = MINE.w, due = ws.filter(w => !st.sr[w.id]).concat(ws.filter(w => st.sr[w.id] && st.sr[w.id].due <= dayN()));
    const pick15 = (due.length >= 4 ? due : ws).slice(0, 15); return runSet('Từ của tôi', mineQuiz(pick15), { onDone: () => pick15.forEach(w => learn(w.id)) }); }
  if (d.mrun) { busy(t, true, 'Đang chuẩn bị…'); await loadDict().catch(() => {}); const p = MINE.ps.find(x => x.id === d.mrun);
    busy(t, false, 'Luyện bài này'); return runSet(p.title, passageSet(buildPassage(p)), {}); }
  if (d.mai) { const p = MINE.ps.find(x => x.id === d.mai); busy(t, true, 'Claude đang soạn…'); await loadDict().catch(() => {});
    try { await askClaude(p); toast('Đã có bản dịch và câu hỏi.'); } catch (err) { toast(err && err.code === 'rate_limited' ? 'Claude đang bận, thử lại sau ít phút.' : 'Chưa nhờ Claude được lúc này.'); }
    if (sec.classList.contains('on')) render(); }
}
$('#mine').addEventListener('click', mineClick);
$('#mine').addEventListener('change', async e => {
  if (e.target.id !== 'mFile' || !e.target.files[0]) return;
  const f = e.target.files[0]; $('#mUpl').innerHTML = '<p class="small mute">Đang đọc file…</p>';
  try { const [r] = await Promise.all([readFile(f), loadDict()]); upl = { name: f.name, words: rowsToWords(r.rows), text: r.text || '' }; }
  catch (err) { upl = { name: f.name, err: err.message === 'old' ? 'App chưa đọc được file .doc hoặc .xls đời cũ. Mở file rồi lưu lại dạng .docx hoặc .xlsx.' : err.message === 'type' ? 'App chỉ đọc file .docx, .xlsx, .csv hoặc .txt.' : 'Không đọc được file này. Thử lưu lại rồi tải lên lần nữa.' }; }
  $('#mUpl').innerHTML = uplHtml();
});
