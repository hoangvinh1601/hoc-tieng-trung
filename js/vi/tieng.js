'use strict';
/* ---------- Bách tộc: language lessons (data/tieng.js). A lesson shows its words, then a timed check: 5 questions, 15 seconds each. ---------- */
const TG_LANG = { 'Tày': 'tyz', 'Mông': 'hnj', 'Khơ-me': 'km' };
const TG_TITLES = [[0, 'Chưa học bài nào'], [1, 'Học trò của bản'], [7, 'Nói được một tiếng bản'], [14, 'Biết hai tiếng bản'], [21, 'Sứ giả ba tiếng bản']];
const tgSt = n => { const s = dtSt(); s.l = s.l || {}; return s.l[n] || (s.l[n] = {}); };
const tgN = n => Object.keys(tgSt(n)).length;
const tgAll = () => Object.keys(TG).reduce((a, n) => a + tgN(n), 0);
const tgTitle = () => TG_TITLES.filter(([k]) => tgAll() >= k).pop()[1];
const TG_WARN = '<p class="tgwarn">Bản thử: chưa được người bản ngữ duyệt. Dấu ⚠ là từ chưa đối chiếu được với nguồn.</p>';
const tgSrc = g => `<p class="small mute">Nguồn: ${g.src.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('; ')}. Chưa có âm thanh vì chưa có bản ghi được phép dùng.</p>`;
const tgBar = () => `<div class="card tgbar"><b>Học tiếng dân tộc</b><span class="small mute">Danh hiệu: <b>${tgTitle()}</b> · ${tgAll()}/${Object.keys(TG).length * 7} bài</span>
  <div class="row">${Object.entries(TG).map(([n, g]) => `<button class="btn alt" data-tgo="${n}">${g.lang[0].toUpperCase() + g.lang.slice(1)} · ${tgN(n)}/${g.ls.length}</button>`).join('')}</div></div>`;

function tgList(n) {
  const g = TG[n], s = tgSt(n);
  openDlg(`<span class="dtb">Bản thử</span><h2>Học ${g.lang}</h2><p>${g.intro}</p>${TG_WARN}
    <div class="tgls">${g.ls.map((l, i) => `<button class="card dtc${s[i] ? ' done' : ''}" data-tgl="${n}|${i}"><b>Bài ${i + 1}. ${l.t}</b><span class="small mute">${l.w.length} từ, câu${s[i] ? ` · ${ICON.check} ${s[i]}%` : ''}</span></button>`).join('')}</div>
    ${g.miss ? `<p class="small">${g.miss}</p>` : ''}${tgSrc(g)}`, 'wide');
}
function tgLesson(n, i) {
  const g = TG[n], l = g.ls[i];
  openDlg(`<p class="small mute">${g.lang} · bài ${i + 1}/${g.ls.length}</p><h2>${l.t}</h2>${l.tip ? `<p>${l.tip}</p>` : ''}
    <div class="tgws">${l.w.map(x => `<div class="tgw"><b lang="${TG_LANG[n]}">${x.w}</b>${x.y ? `<span class="small mute">${x.y}</span>` : ''}<span>${x.v}${x.q ? ' <span class="tgq" title="Chưa đối chiếu được với nguồn">⚠</span>' : ''}</span></div>`).join('')}</div>
    ${TG_WARN}<div class="row"><button class="btn" data-tgq="${n}|${i}">Kiểm tra (5 câu, 15 giây mỗi câu)</button><button class="btn alt" data-tgo="${n}">Danh sách bài</button></div>`, 'wide');
}

// questions use only this lesson's words; a choice with the same meaning ("hai" and "hai (cách khác)") never sits beside the answer
const tgCore = v => v.split(' (')[0];
function tgQs(n, i) {
  const ws = TG[n].ls[i].w;
  return shuffle(ws).slice(0, 5).map((x, k) => {
    const back = k % 2 === 1, key = y => back ? y.w : y.v, other = shuffle(ws.filter(y => y !== x && tgCore(y.v) !== tgCore(x.v)));
    return { q: back ? `Nói “${x.v}” trong ${TG[n].lang}?` : `“${x.w}” nghĩa là gì?`, ok: key(x), a: shuffle([key(x), ...[...new Set(other.map(key))].slice(0, 3)]) };
  });
}
let TQ = null, tqT = 0;
function tgAsk() {
  clearInterval(tqT); const { qs, i, n } = TQ;
  if (i >= qs.length) return tgEnd();
  const q = qs[i]; let left = 15;
  openDlg(`<p class="small mute">${TG[n].lang} · bài ${TQ.l + 1} · câu ${i + 1}/${qs.length} · <b id="dqL">${left}</b> giây</p><div class="dqbar"><i id="dqB"></i></div>
    <h3>${q.q}</h3><div class="dqa">${q.a.map((a, k) => `<button class="btn alt" data-tga="${k}">${a}</button>`).join('')}</div><p id="dqF" class="small" role="status"></p>`);
  tqT = setInterval(() => { left--; const el = $('#dqL'); if (!el) return clearInterval(tqT); el.textContent = left; $('#dqB').style.width = (left / 15 * 100) + '%'; if (left <= 0) tgPick(null); }, 1000);
}
function tgPick(k) {
  clearInterval(tqT); const q = TQ.qs[TQ.i], a = k == null ? null : q.a[k], good = a === q.ok; if (good) TQ.ok++;
  $$('[data-tga]').forEach(b => { b.disabled = true; const v = q.a[b.dataset.tga]; if (v === q.ok) b.classList.add('ok'); else if (v === a) b.classList.add('bad'); });
  $('#dqF').textContent = good ? 'Đúng rồi!' : `${a ? 'Chưa đúng' : 'Hết giờ'}. Đáp án: ${q.ok}.`;
  TQ.i++; setTimeout(() => TQ && tgAsk(), good ? 900 : 1800);
}
function tgEnd() {
  const { n, l, ok, qs } = TQ, p = Math.round(ok / qs.length * 100), s = tgSt(n), was = tgTitle(); TQ = null;
  if (p >= 60) { s[l] = Math.max(s[l] || 0, p); save(); }
  const now = tgTitle(), next = l + 1 < TG[n].ls.length;
  openDlg(`<h2>${p >= 60 ? `Xong bài ${l + 1}` : 'Chưa qua bài kiểm tra'}</h2><p>Bạn đúng ${ok}/${qs.length} câu (${p}%). ${p >= 60 ? '' : 'Cần đúng ít nhất 3 câu.'}</p>
    ${now !== was ? `<p><b>Danh hiệu mới: ${now}</b></p>` : ''}<div class="row">${p >= 60 && next ? `<button class="btn" data-tgl="${n}|${l + 1}">Bài tiếp theo</button>` : `<button class="btn" data-tgq="${n}|${l}">Làm lại</button>`}
    <button class="btn alt" data-tgl="${n}|${l}">Xem lại bài</button><button class="btn alt" data-tgo="${n}">Danh sách bài</button></div>`);
  if ($('#toc.on')) render();
}
const tgUp = () => Object.entries(TG).forEach(([n, g]) => g.ls.forEach((_, i) => { tgSt(n)[i] = 100; })); // Kiếm tiên: every lesson done

document.addEventListener('click', e => {
  const t = e.target.closest('[data-tgo],[data-tgl],[data-tgq],[data-tga]'); if (!t) return; const d = t.dataset;
  if (d.tgo) tgList(d.tgo);
  else if (d.tgl) { const [n, i] = d.tgl.split('|'); tgLesson(n, +i); }
  else if (d.tgq) { const [n, i] = d.tgq.split('|'); TQ = { n, l: +i, qs: tgQs(n, +i), i: 0, ok: 0 }; tgAsk(); }
  else if (d.tga != null && TQ) tgPick(+d.tga);
});
