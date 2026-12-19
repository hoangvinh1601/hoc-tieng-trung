'use strict';
/* ---------- display mode for the status window and "Rừng của tôi": Cơ bản (cards) or Game (HUD panels, isometric forest)
   Saved per device. Game art: Meshy (CC BY 4.0) pieces in assets/ui; the rest is SVG/CSS. */
const sex = () => st.sex === 'f' ? 'f' : 'm';
// female 2D art is not in yet: the SVG avatar stands in
const gArt = () => `<img class="gart" src="assets/ui/hero-${sex()}.webp?v=2" width="440" height="788" alt="Nhân vật ${sex() === 'm' ? 'nam' : 'nữ'}">`;
const sexSw = () => `<div class="vsw gsex" role="group" aria-label="Nhân vật"><button data-sex="m" class="${sex() === 'm' ? 'on' : ''}">Nam</button><button data-sex="f" class="${sex() === 'f' ? 'on' : ''}">Nữ</button></div>`;
const GVK = 'hoc-view';
const GV = () => localStorage.getItem(GVK) === 'game';
const viewSw = () => `<div class="vsw" role="group" aria-label="Kiểu hiển thị"><button data-gv="0" class="${GV() ? '' : 'on'}">Cơ bản</button><button data-gv="1" class="${GV() ? 'on' : ''}">Game</button></div>`;

// status, game view: a character screen (big figure, equipment slots, bars, stats) with round tabs at the bottom
let gTab = 'nv';
const GSLOT = { head: 'M6 15h20l-3-8q-7-5-14 0z', body: 'M9 6l7 4 7-4 5 6-4 3v13H8V15l-4-3z', acc: 'M16 3l3 3-10 20-3-3z', aura: 'M16 4a12 12 0 1 0 .1 0zm0 4a8 8 0 1 1-.1 0z', title: 'M6 6h20v14l-10 7-10-7z' };
const gIcon = (s, c) => `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${GSLOT[s]}" fill="${c || '#8f8270'}" fill-rule="evenodd"/></svg>`;
function gSlot([s, n]) {
  const id = eq()[s], i = s === 'title' ? null : IT[id], tn = s === 'title' ? titleName() : '';
  const col = i && i.look ? (i.look.split(':')[1] || (i.look[0] === '#' ? i.look : '')) : '';
  return `<button class="gslot ${i ? 'r' + i.rar : tn ? 'r1' : 'emp'}" data-gt="tui" aria-label="${n}: ${i ? i.name : tn || 'trống'}">${gIcon(s, col)}<span>${i ? i.name : tn || n}</span></button>`;
}
function gameStatus() {
  const r = realm(), tot = Object.values(st.wd).reduce((a, x) => [a[0] + x.r, a[1] + x.r + x.w], [0, 0]), acc = tot[1] ? Math.round(tot[0] / tot[1] * 100) : 0;
  const bar = (n, v, max, cls) => `<div class="gb2 ${cls}"><div><span>${n}</span><b>${v}${max ? ` / ${max}` : '%'}</b></div><i style="--p:${Math.round(Math.min(100, max ? v / max * 100 : v))}"></i></div>`;
  const owned = ITEMS.filter(i => inv()[i.id]), t = titleName();
  const tabs = [['nv', 'Nhân vật', 'M16 4a5 5 0 1 1 0 10a5 5 0 1 1 0-10zM6 28q1-10 10-10t10 10z'], ['tui', 'Hành trang', 'M8 10h16l2 18H6zM12 10q0-6 4-6t4 6'], ['tt', 'Thành tựu', 'M9 4h14v6a7 7 0 0 1-14 0zM13 18h6v4h4v5H9v-5h4z'], ['lt', 'Linh thú', 'M16 6q9 0 9 10t-9 12t-9-12t9-10z'], ['shop', 'Cửa hàng', 'M5 12h22l-2 15H7zM9 12l3-7h8l3 7']];
  const body = gTab === 'tui' ? `<h3 class="grib">Hành trang</h3><div class="gbag">${owned.map(i => `<button class="gcell r${i.rar}${eq()[i.slot] === i.id ? ' on' : ''}" data-it="${eq()[i.slot] === i.id ? `off:${i.slot}` : `wear:${i.id}`}" aria-label="${i.name}, ${RAR[i.rar]}${eq()[i.slot] === i.id ? ', đang dùng' : ''}">${gIcon(i.slot, (i.look.split(':')[1] || (i.look[0] === '#' ? i.look : '')))}<span>${i.name}</span>${inv()[i.id] > 1 ? `<em>${inv()[i.id]}</em>` : ''}</button>`).join('')}${'<span class="gcell emp"></span>'.repeat(Math.max(0, 12 - owned.length))}</div>
      <p class="small">${owned.length ? 'Bấm món đồ để mặc vào hoặc tháo ra.' : 'Túi còn trống. Học bài, ôn tập, thi hoặc hái quả trong rừng để mở rương.'}</p>`
    : gTab === 'tt' ? `<h3 class="grib">Thành tựu ${ACH.filter(a => st.ach[a[0]]).length}/${ACH.length}</h3>${achHtml()}`
    : gTab === 'lt' ? `<h3 class="grib">Linh thú và linh mộc</h3><div class="ggrid">${gardenCard('pet')}${gardenCard('tree')}</div>${realmCard()}`
    : `<div class="gstage"><div class="gcol">${SLOTS.slice(0, 3).map(gSlot).join('')}</div>
        <div class="ghero"><svg class="gring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="38"/><path d="M50 6v8M50 86v8M6 50h8M86 50h8M19 19l6 6M75 75l6 6M81 19l-6 6M25 75l-6 6"/></svg>${gArt()}</div>
        <div class="gcol">${SLOTS.slice(3).map(gSlot).join('')}<button class="gslot r2" data-gt="lt" aria-label="Linh thú">${gIcon('aura', '#7fc8a9')}<span>Linh thú</span></button></div></div>
      <div class="gname2"><b>${myName()}</b>${t ? `<span>${t}</span>` : ''}<small>${r.name} · cấp ${r.i + 1}</small>${sexSw()}</div>
      ${bar('Tu vi', Math.round(r.pct), 0, 'red')}${bar('Chân khí (độ chính xác)', acc, 0, 'blue')}${bar('Chuỗi ngày', streak(), Math.max(7, Math.ceil((streak() + 1) / 7) * 7), 'gold')}
      <div class="gstats"><span>Từ đã học<b>${known().length}</b></span><span>Bài đã học<b>${Object.keys(st.done).length}</b></span><span>${tx('pts')}<b>${st.xp}</b></span><span>Hoa được tặng<b>${st.flw | 0}</b></span></div>`;
  return `<div class="gs"><div class="gtop"><span class="grealm">${r.name}</span><span>${COIN}<b>${coin()}</b></span><span>✦ <b>${st.xp}</b></span></div>${body}
    <nav class="gnav">${tabs.map(([k, n, d]) => `<button ${k === 'shop' ? 'data-it="shop"' : `data-gt="${k}"`} class="${gTab === k ? 'on' : ''}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="${d}"/></svg><span>${n}</span></button>`).join('')}</nav><p class="gcred">Hình nhân vật nam và khung: Meshy, CC BY 4.0 · Hình nhân vật nữ: Canva AI</p></div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('#stDlg [data-gt],#stDlg [data-sex]'); if (!b) return;
  if (b.dataset.sex) { st.sex = b.dataset.sex; save(); } else gTab = b.dataset.gt; $('#stDlg').innerHTML = statusHtml();
});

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
  localStorage.setItem(GVK, b.dataset.gv === '1' ? 'game' : 'basic'); if (typeof syncMark === 'function') syncMark('view');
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
