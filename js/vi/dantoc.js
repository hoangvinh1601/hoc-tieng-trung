'use strict';
/* ---------- Bách tộc (vi.html only): 54 ethnic groups by region, village page, timed quiz, titles ---------- */
const DTR = [ // id, name, map dot [x, y], first provinces that belong here
  ['tb', 'Tây Bắc', [22, 22], 'Lai Châu|Sơn La|Hòa Bình'],
  ['db', 'Đông Bắc', [50, 14], 'Hà Giang|Tuyên Quang|Lào Cai|Yên Bái|Cao Bằng|Bắc Thái|Hà Bắc|Lạng Sơn|Quảng Ninh|Vĩnh Phú|Hà Tây|Hải Phòng|Hải Hưng|Ninh Bình'],
  ['bt', 'Bắc Trung Bộ', [44, 58], 'Thanh Hóa|Nghệ An|Quảng Bình|Quảng Trị|Thừa Thiên-Huế'],
  ['tn', 'Tây Nguyên', [54, 116], 'Kon Tum|Gia Lai|Đắc Lắc|Lâm Đồng'],
  ['nt', 'Nam Trung Bộ', [72, 104], 'Quảng Nam-Đà Nẵng|Quảng Ngãi|Bình Định|Phú Yên|Khánh Hòa|Ninh Thuận|Bình Thuận'],
  ['nb', 'Nam Bộ', [34, 168], 'Sông Bé|Đồng Nai|Tây Ninh|TP Hồ Chí Minh|Hậu Giang|Vĩnh Long|Trà Vinh|Kiên Giang|Minh Hải|An Giang|Châu Đốc']];
const dtReg = d => (DTR.find(r => r[3].split('|').includes(d.pv[0])) || DTR[1])[0];
const DT_TITLES = [[0, 'Lữ khách'], [3, 'Khách của bản'], [10, 'Người quen của bản'], [25, 'Bạn của núi rừng'], [40, 'Người giữ chuyện'], [53, 'Sứ giả văn hóa']];
const dtSt = () => st.dt || (st.dt = { v: {}, bad: {} });
const dtDone = () => Object.keys(dtSt().v).length;
const dtTitle = () => DT_TITLES.filter(([n]) => dtDone() >= n).pop()[1];
const dtNum = n => n.toLocaleString('vi-VN');
let dtR = 'tb';

function vToc() {
  const s = dtSt(), next = DT_TITLES.find(([n]) => n > dtDone()), list = DTOC.filter(d => d.n !== 'Kinh' && dtReg(d) === dtR);
  const map = `<svg class="dtmap" viewBox="0 0 100 190" aria-hidden="true"><path d="M30 4L58 6L64 20L50 32L46 44L56 60L66 78L74 100L76 122L70 140L58 156L40 172L24 184L18 176L30 160L44 146L56 128L60 108L52 86L40 66L34 48L30 32L18 24L14 12Z"/>
    ${DTR.map(([id, , [x, y]]) => `<circle data-dtr="${id}" class="${id === dtR ? 'on' : ''}" cx="${x}" cy="${y}" r="${id === dtR ? 6 : 4.5}"/>`).join('')}</svg>`;
  return `<div class="card dthead"><span class="dtb">Bản thử</span><h2>Bách tộc · 54 dân tộc Việt Nam</h2>
    <p class="mute small">Danh hiệu: <b>${dtTitle()}</b> · đã ghé ${dtDone()}/53 bản${next ? ` · còn ${next[0] - dtDone()} bản nữa để thành <b>${next[1]}</b>` : ''}</p></div>
  <div class="dtwrap">${map}<div class="dtregs" role="tablist" aria-label="Vùng">${DTR.map(([id, n]) => `<button role="tab" data-dtr="${id}" aria-selected="${id === dtR}">${n} <span class="mute small">${DTOC.filter(d => d.n !== 'Kinh' && dtReg(d) === id).length}</span></button>`).join('')}</div></div>
  <div class="dtgrid">${list.map(d => `<button class="card dtc${s.v[d.n] ? ' done' : ''}" data-dt="${d.n}"><b>${d.n}</b><span class="small mute">${d.fam} · ${dtNum(d.pop)} người</span>${s.v[d.n] ? `<span class="small">${ICON.check} ${s.v[d.n]}%</span>` : ''}</button>`).join('')}</div>
  <p class="small mute">Người Kinh (${dtNum(DTOC[0].pop)} người) sống khắp cả nước, nên không xếp vào vùng nào. Ảnh chụp thật của từng dân tộc sẽ được thêm sau.<br>Nguồn: ${DT_SRC.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('; ')}.</p>`;
}

function dtCard(n) {
  const d = DTOC.find(x => x.n === n), s = dtSt(), note = DT_NOTE[n] || [];
  openDlg(`<span class="dtb">Bản thử</span><h2>Bản người ${d.n}</h2>
    <div class="dtph" role="img" aria-label="Chỗ để ảnh chụp thật">Ảnh chụp thật: đang chờ</div>
    <dl class="dtdl"><dt>Tên gọi khác</dt><dd>${d.o.join(', ') || 'Không có'}</dd><dt>Sống nhiều ở</dt><dd>${d.pv.join(', ')}</dd>
    <dt>Ngữ hệ</dt><dd>${d.fam}</dd><dt>Dân số (2019)</dt><dd>${dtNum(d.pop)} người</dd></dl>
    ${note.length ? `<ul>${note.slice(0, -1).map(x => `<li>${x}</li>`).join('')}</ul><p class="small mute">Nguồn: ${note[note.length - 1]}</p>` : ''}
    <p class="small mute">Nguồn chung: danh sách của Chính phủ và Tổng điều tra 2019. Tên tỉnh theo danh sách cũ.${s.v[n] ? ` Điểm cao nhất của bạn: ${s.v[n]}%.` : ''}</p>
    <div class="row"><button class="btn" data-dtq="${n}">Thử thách bản (5 câu, 15 giây mỗi câu)</button>
    <button class="btn alt" data-dtbad="${n}">${s.bad[n] ? 'Đã báo sai' : 'Báo sai'}</button></div>`, 'wide');
}

// questions built only from the sourced rows, so every answer can be checked against the card
function dtQs(d) {
  const oth = shuffle(DTOC.filter(x => x.n !== d.n && x.n !== 'Kinh')), q = [];
  const four = (ok, bad) => shuffle([ok, ...shuffle([...new Set(bad)].filter(x => x !== ok)).slice(0, 3)]);
  q.push({ q: `Người ${d.n} nói tiếng thuộc ngữ hệ nào?`, ok: d.fam, a: four(d.fam, DTOC.map(x => x.fam)) });
  const far = oth.filter(x => dtReg(x) !== dtReg(d)).map(x => x.pv[0]).filter(p => !d.pv.includes(p));
  q.push({ q: `Tỉnh nào có nhiều người ${d.n} sinh sống?`, ok: d.pv[0], a: four(d.pv[0], far) });
  if (d.o.length) q.push({ q: `Tên gọi khác của người ${d.n} là gì?`, ok: d.o[0], a: four(d.o[0], oth.flatMap(x => x.o)) });
  const band = p => p >= 1e6 ? 'Trên 1 triệu' : p >= 1e5 ? '100 nghìn đến 1 triệu' : p >= 1e4 ? '10 nghìn đến 100 nghìn' : 'Dưới 10 nghìn';
  q.push({ q: `Năm 2019 có khoảng bao nhiêu người ${d.n}?`, ok: band(d.pop), a: ['Trên 1 triệu', '100 nghìn đến 1 triệu', '10 nghìn đến 100 nghìn', 'Dưới 10 nghìn'] });
  q.push({ q: `Người ${d.n} sống nhiều nhất ở vùng nào?`, ok: DTR.find(r => r[0] === dtReg(d))[1], a: shuffle(DTR.map(r => r[1])).slice(0, 4) });
  const last = q[q.length - 1]; if (!last.a.includes(last.ok)) last.a[0] = last.ok, last.a = shuffle(last.a);
  return q.slice(0, 5);
}
let DQ = null, dqT = 0;
function dtQuiz(n) { DQ = { d: DTOC.find(x => x.n === n), qs: null, i: 0, ok: 0 }; DQ.qs = dtQs(DQ.d); dtAsk(); }
function dtAsk() {
  clearInterval(dqT); const { qs, i, d } = DQ;
  if (i >= qs.length) return dtEnd();
  const q = qs[i]; let left = 15;
  openDlg(`<p class="small mute">Bản người ${d.n} · câu ${i + 1}/${qs.length} · <b id="dqL">${left}</b> giây</p><div class="dqbar"><i id="dqB"></i></div>
    <h3>${q.q}</h3><div class="dqa">${q.a.map(a => `<button class="btn alt" data-dqa="${a}">${a}</button>`).join('')}</div><p id="dqF" class="small" role="status"></p>`);
  dqT = setInterval(() => { left--; const l = $('#dqL'); if (!l) return clearInterval(dqT); l.textContent = left; $('#dqB').style.width = (left / 15 * 100) + '%'; if (left <= 0) dtPick(null); }, 1000);
}
function dtPick(a) {
  clearInterval(dqT); const q = DQ.qs[DQ.i], good = a === q.ok; if (good) DQ.ok++;
  $$('[data-dqa]').forEach(b => { b.disabled = true; if (b.dataset.dqa === q.ok) b.classList.add('ok'); else if (b.dataset.dqa === a) b.classList.add('bad'); });
  $('#dqF').textContent = good ? 'Đúng rồi!' : `${a ? 'Chưa đúng' : 'Hết giờ'}. Đáp án: ${q.ok}.`;
  DQ.i++; setTimeout(() => DQ && dtAsk(), good ? 900 : 1800);
}
function dtEnd() {
  const { d, ok, qs } = DQ, p = Math.round(ok / qs.length * 100), s = dtSt(), was = dtTitle(); DQ = null;
  if (p >= 60) { s.v[d.n] = Math.max(s.v[d.n] || 0, p); save(); }
  const now = dtTitle();
  openDlg(`<h2>${p >= 60 ? 'Đã ghé thăm bản người ' + d.n : 'Chưa qua thử thách'}</h2><p>Bạn đúng ${ok}/${qs.length} câu (${p}%). ${p >= 60 ? '' : 'Cần đúng ít nhất 3 câu.'}</p>
    ${now !== was ? `<p><b>Danh hiệu mới: ${now}</b></p>` : ''}<div class="row"><button class="btn" data-dtq="${d.n}">Làm lại</button><button class="btn alt" data-dt="${d.n}">Xem lại thẻ</button></div>`);
  if ($('#toc.on')) render();
}
// Kiếm tiên test account: every village visited, last title
function dtUp() { const s = dtSt(); DTOC.forEach(d => { if (d.n !== 'Kinh') s.v[d.n] = 100; }); save(); }

document.addEventListener('click', e => {
  const t = e.target.closest('[data-dtr],[data-dt],[data-dtq],[data-dtbad],[data-dqa]'); if (!t) return; const d = t.dataset;
  if (d.dtr) { dtR = d.dtr; render(); }
  else if (d.dt) dtCard(d.dt);
  else if (d.dtq) dtQuiz(d.dtq);
  else if (d.dtbad) { dtSt().bad[d.dtbad] = Date.now(); save(); t.textContent = 'Đã báo sai'; toast('Đã ghi lại trên máy này. Cảm ơn bạn!'); }
  else if (d.dqa && DQ) dtPick(d.dqa);
});
TABS.splice(1, 0, ['toc', 'Bách tộc', 'users']);
$('#tabs').innerHTML = TABS.map(([id, n, ic]) => `<a href="#${id}" data-tab="${id}">${ICON[ic]}<span>${n}</span></a>`).join('');
addEventListener('DOMContentLoaded', () => { V.toc = vToc; if (location.hash === '#toc') render(); });
