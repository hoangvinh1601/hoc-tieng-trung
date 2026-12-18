'use strict';
/* ---------- character window (tap your icon in the header), learned lessons/words for Ôn tập, shop page (#shop) ---------- */
let stLv = null; // word mastery level picked in Ôn tập
const lTag = l => `<span class="mtag l${l}">${cgx().ladder[l]}</span>`;
const myName = () => (typeof SB !== 'undefined' && SB.me && SB.me.name) ? escH(SB.me.name) : 'Người học';

function statusHtml() {
  const t = titleName(), tot = Object.values(st.wd).reduce((a, r) => [a[0] + r.r, a[1] + r.r + r.w], [0, 0]);
  const titles = [...ACH.filter(a => st.ach[a[0]]).map(a => ['a:' + a[0], achText(a[1])]), ...ITEMS.filter(i => i.slot === 'title' && inv()[i.id]).map(i => [i.id, i.name])];
  const owned = ITEMS.filter(i => i.slot !== 'title' && inv()[i.id]);
  if (GV()) return viewSw() + gameStatus();
  return `${viewSw()}<div class="hero">${avatar()}<div style="flex:1;min-width:0"><h2 style="margin:0">${myName()}</h2>${t ? `<p class="utitle">${t}</p>` : ''}
    <div class="chips"><span>${COIN}<b>${coin()}</b> xu</span><span><b>${st.xp}</b> ${tx('pts')}</span><span><b>${streak()}</b> ngày liền</span><span><b>${known().length}</b> từ</span>${st.flw ? `<span><b>${st.flw}</b> đóa hoa được tặng</span>` : ''}<span><b>${tot[1] ? Math.round(tot[0] / tot[1] * 100) : 0}%</b> đúng</span></div>
    <button class="btn" data-it="shop">${COIN}Cửa hàng</button></div></div>
   ${realmCard()}
   <div class="ggrid">${gardenCard('pet')}${gardenCard('tree')}</div>
   <h3>Uy hiệu</h3>
   ${titles.length ? `<div class="chips">${titles.map(([id, n]) => `<button class="chipbtn${eq().title === id ? ' on' : ''}" data-it="title:${id}">${n}</button>`).join('')}</div><p class="small mute">Bấm để đeo uy hiệu dưới tên. Mỗi thành tựu mở một uy hiệu.</p>` : '<p class="mute">Đạt thành tựu đầu tiên để nhận uy hiệu.</p>'}
   <h3>Thành tựu (${ACH.filter(a => st.ach[a[0]]).length}/${ACH.length})</h3>${achHtml()}
   <h3>Trang phục và phụ kiện</h3>
   ${owned.length ? SLOTS.filter(([s]) => s !== 'title').map(([s, n]) => { const xs = owned.filter(i => i.slot === s); return xs.length ? `<p class="small"><b>${n}</b></p><div class="items">${xs.map(i => itemCard(i, eq()[s] === i.id ? `<button class="chipbtn on" data-it="off:${s}">Đang mặc</button>` : `<button class="chipbtn" data-it="wear:${i.id}">Mặc</button>`)).join('')}</div>` : ''; }).join('')
    : '<p class="mute">Chưa có món nào. Học bài, ôn tập, làm bài thi để mở rương, hoặc mua ở Cửa hàng.</p>'}`;
}
function openStatus() { openDlg(`<div id="stDlg" class="${GV() ? 'gv' : ''}">${statusHtml()}</div>`, 'wide'); }
const itemCard = (i, btn) => `<div class="item r${i.rar}"><b>${i.name}</b>${itemTag(i)}${inv()[i.id] > 1 ? `<span class="small">x${inv()[i.id]}</span>` : ''}${btn}${GIFT.send && inv()[i.id] ? `<button class="chipbtn" data-it="gift:${i.id}">Tặng bạn</button>` : ''}</div>`;

// Ôn tập: lessons learned ("bí kíp đang tu luyện") and words learned, each with its mastery level
function learnedHtml() {
  const c = cgx(), ws = known(), les = ALL.filter(x => st.done[x.key]);
  const byW = c.ladder.map((_, l) => ws.filter(w => wLv(w.id) === l)), byL = c.ladder.map((_, l) => les.filter(x => lLv(x.key) === l));
  const packs = Object.entries(st.hsk || {}).filter(([, s]) => s.p.length).map(([lv, s]) => `${HSK_LV[lv - 1] ? HSK_LV[lv - 1][1] : 'HSK ' + lv}: ${s.p.length} gói`);
  return `<h3 style="margin-top:20px">Bí kíp đang tu luyện (${les.length} bài)</h3>
   <div class="lvrow">${byL.slice(1).map((a, i) => `<span>${lTag(i + 1)}<b>${a.length}</b></span>`).join('')}</div>
   ${les.length ? `<details class="card"><summary>Xem từng bài</summary>${les.map(x => `<button class="wl" data-les="${x.key}"><span style="flex:1">${x.name}</span>${lTag(lLv(x.key))}<span class="small mute">${st.lc[x.key] || 1} lần</span></button>`).join('')}</details>` : '<p class="mute">Chưa có bài nào. Học bài đầu tiên ở tab Hành trình.</p>'}
   ${packs.length ? `<p class="small">Gói từ HSK đã luyện: ${packs.join(', ')}</p>` : ''}
   <h3 style="margin-top:20px">Từ đã học (${ws.length})</h3>
   <div class="lvrow">${byW.map((a, l) => `<button class="${stLv === l ? 'on' : ''}" data-it="lv:${l}">${lTag(l)}<b>${a.length}</b></button>`).join('')}</div>
   ${stLv != null ? (byW[stLv].length ? byW[stLv].slice(0, 80).map(w => `<button class="wl" data-word="${w.id}"><span class="zh">${rb(w)}</span><span style="flex:1">${w.v}</span>${mTag(w.id)}</button>`).join('') + (byW[stLv].length > 80 ? `<p class="small mute">Còn ${byW[stLv].length - 80} từ nữa.</p>` : '') : '<p class="mute">Chưa có từ nào ở mức này.</p>') : '<p class="small mute">Bấm một mức để xem các từ.</p>'}`;
}

function vShop() {
  return `<div class="card hero">${avatar()}<div style="flex:1"><h2 style="margin:0">Cửa hàng</h2><p class="chips"><span>${COIN}<b>${coin()}</b> xu</span></p>
    <p class="small mute">Kiếm xu khi học bài, ôn tập, làm bài thi, chơi mini game, cho thú ăn và tưới cây.</p><button class="btn alt" data-it="me">Trạng thái nhân vật</button></div></div>
   <div class="card boxbuy"><div><h3>Rương bí ẩn</h3><p class="small mute" style="margin:0">Ra ngẫu nhiên một món, có thể là đồ Huyền thoại không bán trong cửa hàng.</p></div><button class="btn" data-it="box:1">${COIN}${BOX_PRICE}</button></div>
   ${SLOTS.map(([s, n]) => `<h3>${n}</h3><div class="items">${ITEMS.filter(i => i.slot === s && i.price != null).map(i => itemCard(i, inv()[i.id] ? '<span class="small mute">Đã có</span>' : `<button class="chipbtn" data-it="buy:${i.id}">${COIN}${i.price}</button>`)).join('')}</div>`).join('')}
   <h3>Gói trả phí</h3><div class="items">${PAID.map(p => `<div class="item paid"><b>${p.name}</b><span class="small mute">${p.note}</span><button class="chipbtn" disabled>Sắp có</button></div>`).join('')}</div>
   <p class="small mute">Các gói này chưa mở bán. App hiện không thu tiền.</p>`;
}

function itAct(s) {
  const [k, v] = s.split(/:(.*)/);
  if (k === 'me') return openStatus();
  if (k === 'shop') { $('#dlg').classList.remove('on'); location.hash = 'shop'; return; }
  if (k === 'lv') stLv = stLv === +v ? null : +v;
  else if (k === 'title') { eq().title = eq().title === v ? undefined : v; save(); }
  else if (k === 'off') { delete eq()[v]; save(); }
  else ({ buy, box: buyBox, wear, gift, feed, train: trainGarden })[k](v);
  refreshMe();
}
function refreshMe() {
  if (!R) render();
  const d = $('#stDlg'); if (d && $('#dlg').classList.contains('on')) d.innerHTML = statusHtml();
}
