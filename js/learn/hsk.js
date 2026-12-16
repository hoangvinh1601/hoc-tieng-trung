'use strict';
/* ---------- HSK 3.0 word bank (data/hsk/N.json, rows: [simp, trad, pinyin, vi, src]) ---------- */
// src 2 = meaning checked by hand, 0 = from CVDICT (machine-assisted), 1 = English fallback
const HSK_LV = [[1, 'HSK 1'], [2, 'HSK 2'], [3, 'HSK 3'], [4, 'HSK 4'], [5, 'HSK 5'], [6, 'HSK 6'], [7, 'HSK 7–9']];
const HSK_TOTAL = 10057, PACK = 10;
const HSK = {}; // level -> array of word objects, once loaded
const HVT = Object.fromEntries(Z.words.map(w => [w.t, w.hv]));
function loadHsk(lv) {
  if (HSK[lv]) return Promise.resolve(HSK[lv]);
  return fetch(`data/hsk/${lv}.json`).then(r => { if (!r.ok) throw new Error(`HSK ${lv}: ${r.status}`); return r.json(); }).then(rows => {
    if (HSK[lv]) return HSK[lv];
    const pool = rows.map(([s, t, p, v, src], i) => ({ id: `h${lv}_${i}`, s, t, p, v, src, lv, hv: HVT[t] || '', y: p.split(' ') }));
    pool.forEach(w => { w.pool = pool; W[w.id] = w; ALLW.push(w); });
    return (HSK[lv] = pool);
  });
}
// load the levels the learner has already studied, so review and practice include them
const usedLv = [...new Set(Object.keys(st.sr).filter(k => k[0] === 'h').map(k => +k.slice(1, k.indexOf('_'))))];
if (usedLv.length) Promise.all(usedLv.map(loadHsk)).then(() => { if (!R && OB == null) render(); }).catch(() => {});

const hskSt = lv => (st.hsk || (st.hsk = {}))[lv] || (st.hsk[lv] = { p: [], best: null });
const packOf = (ws, i) => ws.slice(i * PACK, i * PACK + PACK);
function packRun(ws) {
  const out = [];
  for (let i = 0; i < ws.length; i += 5) {
    const g = ws.slice(i, i + 5);
    out.push(...g.map(T.word), ...shuffle(g).map((w, j) => quiz(w, ['meaning', 'listenChar', 'listen'][j % 3])));
  }
  return out.concat(sample(ws, 3).map(w => G.pinyin(w)));
}
function hskPack(lv, i) {
  const ws = packOf(HSK[lv], i);
  runSet(`${HSK_LV[lv - 1][1]} · Gói ${i + 1}`, packRun(ws), { onDone: () => { ws.forEach(w => learn(w.id)); const s = hskSt(lv); if (!s.p.includes(i)) s.p.push(i); } });
}
function hskTest(lv) {
  const ws = HSK[lv];
  runSet(`Thi thử ${HSK_LV[lv - 1][1]}`, sample(ws, 20).map((w, j) => quiz(w, ['meaning', 'listen', 'listenChar', 'meaning', 'pinyin'][j % 5])),
    { timed: true, onDone: pct => { const s = hskSt(lv); s.best = Math.max(s.best || 0, pct); } });
}
function hskReview(lv) {
  const ws = HSK[lv].filter(w => st.sr[w.id]);
  if (!ws.length) return toast('Bạn chưa học từ nào ở cấp này.');
  runSet('Ôn từ HSK', reviewSet(sample(ws, 15)));
}

let hskLv = 1, hskQ = '';
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();
function hskList() {
  const ws = HSK[hskLv]; if (!ws) return '';
  const q = norm(hskQ.trim()).replace(/\s+/g, '');
  if (!q) return '';
  const hit = ws.filter(w => w.t.includes(hskQ.trim()) || w.s.includes(hskQ.trim()) || norm(w.p).replace(/ /g, '').startsWith(q) || norm(w.v).includes(norm(hskQ.trim())));
  return hit.length ? `<p class="small mute">${hit.length} từ khớp${hit.length > 40 ? ', hiện 40 từ đầu' : ''}</p>` + hit.slice(0, 40).map(w => `<button class="wl" data-word="${w.id}"><span class="zh">${rb(w)}</span><span style="flex:1">${w.v}</span>${w.src === 2 ? '' : '<span class="tag">nghĩa tự động</span>'}</button>`).join('')
    : `<p class="small mute">Không thấy “${esc(hskQ)}” trong ${HSK_LV[hskLv - 1][1]}. Thử cấp khác hoặc gõ ít chữ hơn.</p>`;
}
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
function vHsk() {
  const ws = HSK[hskLv];
  if (!ws) { loadHsk(hskLv).then(() => location.hash === '#hsk' && render()).catch(() => { $('#hsk').innerHTML = `<p>Chưa tải được ${HSK_LV[hskLv - 1][1]}. Kiểm tra mạng rồi <button class="btn alt" data-go="hsk">thử lại</button></p>`; }); }
  const tabs = `<div class="subnav" role="group" aria-label="Chọn cấp HSK">${HSK_LV.map(([n, l]) => `<button data-hsk="${n}" aria-pressed="${n === hskLv}">${l}</button>`).join('')}</div>`;
  const head = `<h2>Kho từ HSK 1–9</h2><p class="small mute">${HSK_TOTAL.toLocaleString('vi')} từ theo danh sách HSK 3.0 bản mới. Mỗi gói 10 từ, khoảng 5 phút. Học xong một gói, từ sẽ vào lịch ôn tập.</p>${tabs}`;
  if (!ws) return head + '<div class="card skel" aria-busy="true"><p class="mute">Đang tải từ vựng…</p></div>';
  const s = hskSt(hskLv), np = Math.ceil(ws.length / PACK), learned = ws.filter(w => st.sr[w.id]).length;
  const nx = [...Array(np).keys()].find(i => !s.p.includes(i)) ?? 0, auto = ws.filter(w => w.src !== 2).length;
  return head + `<div class="card hskc"><div class="row" style="justify-content:space-between"><b style="font-size:20px">${HSK_LV[hskLv - 1][1]}</b><span class="small mute">${ws.length} từ · ${np} gói</span></div>
    <div class="rbar soft" role="img" aria-label="Đã học ${learned} trên ${ws.length} từ"><i style="width:${learned / ws.length * 100}%"></i></div>
    <span class="small">Đã học ${learned}/${ws.length} từ · xong ${s.p.length}/${np} gói${s.best != null ? ` · thi thử cao nhất ${s.best}%` : ''}</span>
    <button class="btn wide" data-hpack="${nx}">${s.p.includes(nx) ? 'Học lại' : 'Học'} gói ${nx + 1}: ${packOf(ws, nx).slice(0, 3).map(w => txt(w)).join(', ')}…</button>
    <div class="row"><label class="f" style="flex:1 1 160px">Chọn gói khác<select id="hPk">${[...Array(np).keys()].map(i => `<option value="${i}" ${i === nx ? 'selected' : ''}>Gói ${i + 1}${s.p.includes(i) ? ' ✓' : ''} (từ ${i * PACK + 1}–${Math.min(ws.length, i * PACK + PACK)})</option>`).join('')}</select></label>
      <button class="btn alt" id="hGo" style="align-self:end">Mở gói</button></div>
    <div class="row"><button class="btn alt" data-htest>${ICON.flag}Thi thử 20 câu</button><button class="btn alt" data-hrev ${learned ? '' : 'disabled'}>${ICON.rev}Ôn từ đã học</button></div></div>
   <label class="f" style="margin-top:16px">Tìm từ trong ${HSK_LV[hskLv - 1][1]}<input type="text" id="hQ" value="${esc(hskQ)}" placeholder="Chữ Hán, pinyin không dấu hoặc nghĩa" autocomplete="off"></label>
   <div id="hRes">${hskList()}</div>
   <p class="note">Từ xếp theo độ thông dụng. ${auto ? `${auto} nghĩa ở cấp này lấy tự động từ từ điển CVDICT (dịch máy, tác giả đã rà phần lớn) nên có thể chưa sát, đánh dấu “nghĩa tự động”.` : 'Nghĩa ở cấp này đã được rà tay.'} Bài học theo truyện hiện có cho HSK 1–2; từ HSK 3 trở lên học bằng gói từ ở đây.</p>`;
}
