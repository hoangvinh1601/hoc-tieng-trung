'use strict';
/* ---------- display mode for the status window and "Rừng của tôi": Cơ bản (cards) or Game (HUD panels, isometric forest)
   Saved per device. Everything is drawn here with SVG/CSS: no image assets. */
const GVK = 'hoc-view';
const GV = () => localStorage.getItem(GVK) === 'game';
const viewSw = () => `<div class="vsw" role="group" aria-label="Kiểu hiển thị"><button data-gv="0" class="${GV() ? '' : 'on'}">Cơ bản</button><button data-gv="1" class="${GV() ? 'on' : ''}">Game</button></div>`;

// status: a game HUD on top of the usual sections (the rest is restyled by css/game.css under .gv)
function gameHud() {
  const r = realm(), tot = Object.values(st.wd).reduce((a, x) => [a[0] + x.r, a[1] + x.r + x.w], [0, 0]), acc = tot[1] ? Math.round(tot[0] / tot[1] * 100) : 0;
  const bar = (n, v, max, c) => `<div class="gbar"><span>${n}</span><div class="gtrack"><i style="width:${Math.min(100, v / max * 100)}%;background:${c}"></i></div><b>${v}${max === 100 ? '%' : `/${max}`}</b></div>`;
  return `<div class="ghud"><div class="glv"><small>CẤP</small><b>${r.i + 1}</b></div><div style="flex:1;min-width:0"><b class="gname">${r.name}</b>
    ${bar('Tu vi', Math.round(r.pct), 100, 'linear-gradient(90deg,#4fc3f7,#7c4dff)')}${bar('Chính xác', acc, 100, 'linear-gradient(90deg,#ff5252,#ffb300)')}
    ${bar('Chuỗi ngày', streak(), Math.max(7, Math.ceil((streak() + 1) / 7) * 7), 'linear-gradient(90deg,#ffd54f,#ff7043)')}</div></div>`;
}

// forest: isometric island, one tile per word, trees from plantSvg(); pan by dragging, zoom with buttons
const FTW = 64, FTH = 32;
function forestScene(ws, sel = () => '') {
  const n = ws.length, c = Math.max(3, Math.ceil(Math.sqrt(n))), rows = Math.max(3, Math.ceil(n / c)), D = 18;
  const W2 = (c + rows) * FTW / 2, H2 = (c + rows) * FTH / 2, top = 70, ox = rows * FTW / 2;
  const P = (i, j) => [ox + (i - j) * FTW / 2, top + (i + j) * FTH / 2]; // tile top corner
  const tiles = [], trees = [];
  for (let s = 0; s < c + rows - 1; s++) for (let j = 0; j < rows; j++) { const i = s - j; if (i < 0 || i >= c) continue;
    const [x, y] = P(i, j), k = j * c + i, w = ws[k], g = (i + j) % 2 ? '#7cc576' : '#86cf7f';
    tiles.push(`<path data-ft="${x},${y + FTH / 2}" d="M${x} ${y}l${FTW / 2} ${FTH / 2}l${-FTW / 2} ${FTH / 2}l${-FTW / 2} ${-FTH / 2}z" fill="${w ? g : '#9fd8f0'}"/>`);
    if (w) trees.push(`<g class="ftree${sel(w.id)}" data-fw="${w.id}" data-ft="${x},${y + FTH / 2}" tabindex="0" role="button" aria-label="Cây ${esc(w.t)}: ${fName(w.id)}${canPick(w.id) ? ', hái được' : ''}${fDry(w.id) ? ', cần tưới' : ''}" transform="translate(${x - 26} ${y + FTH / 2 - 60}) scale(1.3)">${plantSvg(w.id)}${canPick(w.id) ? '<circle cx="32" cy="8" r="4" class="fpk"/>' : ''}<text x="20" y="54" text-anchor="middle" class="ftl">${esc(w.t)}</text></g>`);
  }
  const [lx, ly] = P(0, rows), [bx, by] = P(c, rows), [rx, ry] = P(c, 0);
  const side = `<path d="M${lx} ${ly}L${bx} ${by}v${D}L${lx} ${ly + D}z" fill="#8a6a3e"/><path d="M${bx} ${by}L${rx} ${ry}v${D}L${bx} ${by + D}z" fill="#6e5230"/><path d="M${lx} ${ly + D}L${bx} ${by + D}v8L${lx} ${ly + D + 8}z" fill="#5b4126"/><path d="M${bx} ${by + D}L${rx} ${ry + D}v8L${bx} ${by + D + 8}z" fill="#4a341e"/>`;
  const [ax, ay] = fpos || [P(0, 0)[0], top + FTH / 2], h = hv();
  return `<div class="fscene" id="fScene" style="--fz:${fz}"><svg viewBox="0 0 ${W2} ${H2 + top + D + 20}" style="width:calc(max(100%, ${Math.round(W2 * 1.5)}px) * var(--fz,1))" aria-label="Rừng của tôi, ${n} cây">${side}${tiles.join('')}${trees.join('')}<g id="fAv" style="transform:translate(${ax}px,${ay}px)">${avatar().replace('<svg ', '<svg width="30" height="30" x="-15" y="-30" ')}</g></svg></div>
   <div class="row fzoom"><button class="chipbtn" data-fz="-1" aria-label="Thu nhỏ">−</button><button class="chipbtn" data-fz="1" aria-label="Phóng to">+</button><span class="small mute">Bấm ô cỏ để đi, bấm cây để ghé thăm. Cây có chấm vàng là cây hái được hôm nay.</span></div>
   <p class="small" style="margin:6px 0 0">Đã hái: ${HV.map((k, i) => `${h.n[i]} ${k[0]}`).join(', ')}. Hàng xịn: ${HV.map((k, i) => `<b>${h.r[i]} ${k[1]}</b>`).join(', ')}.</p>`;
}

// harvest: a grown tree (stage 4+) can be picked once a day. Most picks give a flower/leaf/fruit (sometimes an item);
// some shake out a surprise timed test that has to be done at once, and passing it gives the rare kind.
const HV = [['hoa', 'hoa linh'], ['lá', 'lá ngọc'], ['quả', 'quả tiên']]; // by fKind: hoa, cây gỗ, cây ăn quả
const hv = () => st.hv || (st.hv = { p: {}, n: [0, 0, 0], r: [0, 0, 0] });
const canPick = id => fStage(id) >= 4 && hv().p[id] !== today();
let fpos = null;
function walkTo(el) {
  fpos = el.dataset.ft.split(',').map(Number);
  const a = $('#fAv'); if (a) a.style.transform = `translate(${fpos[0]}px,${fpos[1]}px)`;
}
function treeDlg(w) {
  const s = fStage(w.id), k = fKind(w.id);
  openDlg(`<h3>Cây ${esc(w.t)}</h3><p style="margin:0">${w.p ? `${esc(w.p)} · ` : ''}<b>${esc(w.v)}</b></p><p class="small mute">${FK[k]}, đang ở giai đoạn <b>${fName(w.id)}</b>${fDry(w.id) ? ', đang khô vì quá hạn ôn' : ''}.</p>
   <div class="row">${canPick(w.id) ? `<button class="btn" id="fPick">Hái ${HV[k][0]}</button>` : `<span class="small mute">${s < 4 ? 'Cây lớn tới Trưởng thành mới hái được. Trả lời đúng từ này thêm vài lần nhé.' : 'Hôm nay bạn đã hái cây này, mai quay lại nhé.'}</span>`}<button class="btn alt" id="fSee">Xem từ</button></div>`);
  $('#fSee').onclick = () => wordDlg(w);
  if ($('#fPick')) $('#fPick').onclick = () => pickTree(w);
}
function pickTree(w) {
  const h = hv(), k = fKind(w.id); h.p[w.id] = today();
  if (Math.random() >= 0.4) {
    h.n[k]++; const it = Math.random() < 0.3 ? rollItem() : null; if (it) addItem(it.id); save();
    return openDlg(`<h3>Bạn hái được 1 ${HV[k][0]}</h3>${it ? `<p>Trong tán lá còn rơi ra <b>${it.name}</b> ${itemTag(it)}.</p>` : '<p class="small mute">Mai quay lại hái tiếp nhé.</p>'}`);
  }
  save();
  const nw = pick(Object.values(W).filter(x => x.id !== w.id && !st.wd[x.id] && !st.sr[x.id])) || w;
  const os = shuffle(fWords().filter(x => x.id !== w.id)).slice(0, 2);
  const qs = [quiz(nw, 'meaning'), quiz(w, 'listenChar'), quiz(w, 'meaning'), ...os.map(o => quiz(o, 'meaning'))];
  openDlg(`<h3>Cây ${esc(w.t)} rung lên!</h3><p>Một thử thách bất ngờ rơi xuống: ${qs.length} câu có tính giờ, kèm 1 từ mới. Làm ngay thì mới giữ được. Đạt từ 80% sẽ được 1 <b>${HV[k][1]}</b>.</p><p class="small mute">Đóng cửa sổ này là bỏ lượt hái hôm nay.</p><button class="btn wide" id="fGo">Làm ngay</button>`);
  $('#fGo').onclick = () => { closeDlg(); runSet(`Thử thách của cây ${w.t}`, [T.word(nw), ...qs], { timed: true, garden: 1, onDone: pct => {
    if (pct < 80) return; h.r[k]++; learn(nw.id); st.coin = coin() + 5;
  }, end: pct => pct < 80 ? `Chưa đủ 80%, lần này cây chưa cho ${HV[k][1]}. Mai thử lại nhé` : `Bạn nhận được 1 ${HV[k][1]} và 5 xu, và học thêm từ ${nw.t}` }); };
}

let fz = 1;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-gv],[data-fz],[data-ft]'); if (!b) return;
  if (b.dataset.ft) { walkTo(b); if (fSel && b.dataset.fw) return togSel(b.dataset.fw); return b.dataset.fw && setTimeout(() => treeDlg(fWords().find(x => x.id === b.dataset.fw) || W[b.dataset.fw]), 450); }
  if (b.dataset.fz) { fz = Math.min(2.5, Math.max(.6, fz + b.dataset.fz * .3)); $('#fScene').style.setProperty('--fz', fz); return; }
  localStorage.setItem(GVK, b.dataset.gv === '1' ? 'game' : 'basic');
  const d = $('#stDlg'); if (d && d.contains(b)) { d.className = GV() ? 'gv' : ''; d.innerHTML = statusHtml(); } else render();
});
document.addEventListener('keydown', e => { const g = e.target.closest && e.target.closest('[data-fw]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
// mouse drag to pan (touch already scrolls natively)
document.addEventListener('pointerdown', e => {
  const s = e.target.closest('#fScene'); if (!s || e.pointerType !== 'mouse') return;
  const x0 = e.clientX, y0 = e.clientY, l0 = s.scrollLeft, t0 = s.scrollTop;
  const mv = ev => { s.scrollLeft = l0 - (ev.clientX - x0); s.scrollTop = t0 - (ev.clientY - y0); };
  addEventListener('pointermove', mv); addEventListener('pointerup', () => removeEventListener('pointermove', mv), { once: true });
});
