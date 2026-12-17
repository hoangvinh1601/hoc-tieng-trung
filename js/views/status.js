'use strict';
/* ---------- Trạng thái (#trang-thai) and Cửa hàng (#shop) ---------- */
let stLv = null; // word mastery level picked on the status page
const lTag = l => `<span class="mtag l${l}">${cgx().ladder[l]}</span>`;
const myName = () => (typeof SB !== 'undefined' && SB.me && SB.me.name) ? escH(SB.me.name) : 'Người học';

function vStatus() {
  const r = realm(), c = cgx(), t = titleName(), ws = known(), les = ALL.filter(x => st.done[x.key]);
  const byW = c.ladder.map((_, l) => ws.filter(w => wLv(w.id) === l));
  const byL = c.ladder.map((_, l) => les.filter(x => lLv(x.key) === l));
  const packs = Object.entries(st.hsk || {}).filter(([, s]) => s.p.length).map(([lv, s]) => `${HSK_LV[lv - 1] ? HSK_LV[lv - 1][1] : 'HSK ' + lv}: ${s.p.length} gói`);
  const titles = [...ACH.filter(a => st.ach[a[0]]).map(a => ['a:' + a[0], achText(a[1])]), ...ITEMS.filter(i => i.slot === 'title' && inv()[i.id]).map(i => [i.id, i.name])];
  const owned = ITEMS.filter(i => i.slot !== 'title' && inv()[i.id]);
  return `<div class="card hero">${avatar()}<div style="flex:1;min-width:0"><h2 style="margin:0">${myName()}</h2>${t ? `<p class="utitle">${t}</p>` : ''}
    <p style="margin:4px 0"><b>${worldOf(r.i)} · ${r.name}</b></p><div class="bar"><i style="width:${r.pct}%"></i></div>
    <div class="chips"><span>${COIN}<b>${coin()}</b> xu</span><span><b>${st.xp}</b> ${tx('pts')}</span><span><b>${streak()}</b> ngày liền</span><span><b>${lessonsDone()}</b> bài</span><span><b>${ws.length}</b> từ</span></div>
    <div class="row"><a class="btn" href="#shop">${COIN}Cửa hàng</a></div></div></div>
   <div class="ggrid">${gardenCard('pet')}${gardenCard('tree')}</div>
   <h3>Bí kíp đang tu luyện (${les.length} bài)</h3>
   <div class="lvrow">${byL.slice(1).map((a, i) => `<span>${lTag(i + 1)}<b>${a.length}</b></span>`).join('')}</div>
   ${les.length ? `<details class="card"><summary>Xem từng bài</summary>${les.map(x => `<button class="wl" data-les="${x.key}"><span style="flex:1">${x.name}</span>${lTag(lLv(x.key))}<span class="small mute">${st.lc[x.key] || 1} lần</span></button>`).join('')}</details>` : '<p class="mute">Chưa có bài nào. Học bài đầu tiên ở tab Hành trình.</p>'}
   ${packs.length ? `<p class="small">Gói từ HSK đã luyện: ${packs.join(', ')}</p>` : ''}
   <h3>Độ thuần thục từ vựng</h3>
   <div class="lvrow">${byW.map((a, l) => `<button class="${stLv === l ? 'on' : ''}" data-it="lv:${l}">${lTag(l)}<b>${a.length}</b></button>`).join('')}</div>
   ${stLv != null ? (byW[stLv].length ? byW[stLv].slice(0, 80).map(w => `<button class="wl" data-word="${w.id}"><span class="zh">${rb(w)}</span><span style="flex:1">${w.v}</span>${mTag(w.id)}</button>`).join('') + (byW[stLv].length > 80 ? `<p class="small mute">Còn ${byW[stLv].length - 80} từ nữa.</p>` : '') : '<p class="mute">Chưa có từ nào ở mức này.</p>') : '<p class="small mute">Bấm một mức để xem các từ.</p>'}
   <h3>Uy hiệu</h3>
   ${titles.length ? `<div class="chips">${titles.map(([id, n]) => `<button class="chipbtn${eq().title === id ? ' on' : ''}" data-it="title:${id}">${n}</button>`).join('')}</div><p class="small mute">Bấm để đeo uy hiệu, hiện dưới tên của bạn. Mỗi thành tựu mở một uy hiệu.</p>` : '<p class="mute">Đạt thành tựu đầu tiên để nhận uy hiệu.</p>'}
   <h3>Thành tựu (${ACH.filter(a => st.ach[a[0]]).length}/${ACH.length})</h3>${achHtml()}
   <h3>Trang phục và phụ kiện</h3>
   ${owned.length ? SLOTS.filter(([s]) => s !== 'title').map(([s, n]) => { const xs = owned.filter(i => i.slot === s); return xs.length ? `<p class="small"><b>${n}</b></p><div class="items">${xs.map(i => itemCard(i, eq()[s] === i.id ? `<button class="chipbtn on" data-it="off:${s}">Đang mặc</button>` : `<button class="chipbtn" data-it="wear:${i.id}">Mặc</button>`)).join('')}</div>` : ''; }).join('')
    : '<p class="mute">Chưa có món nào. Học bài, ôn tập, làm bài thi để mở rương, hoặc mua ở Cửa hàng.</p>'}`;
}
const itemCard = (i, btn) => `<div class="item r${i.rar}"><b>${i.name}</b>${itemTag(i)}${inv()[i.id] > 1 ? `<span class="small">x${inv()[i.id]}</span>` : ''}${btn}${GIFT.send && inv()[i.id] ? `<button class="chipbtn" data-it="gift:${i.id}">Tặng bạn</button>` : ''}</div>`;

function vShop() {
  return `<div class="card hero">${avatar()}<div style="flex:1"><h2 style="margin:0">Cửa hàng</h2><p class="chips"><span>${COIN}<b>${coin()}</b> xu</span></p>
    <p class="small mute">Kiếm xu khi học bài, ôn tập, làm bài thi, chơi mini game, cho thú ăn và tưới cây.</p><a class="btn alt" href="#trang-thai">Về trang Trạng thái</a></div></div>
   <div class="card boxbuy"><div><h3>Rương bí ẩn</h3><p class="small mute" style="margin:0">Ra ngẫu nhiên một món, có thể là đồ Huyền thoại không bán trong cửa hàng.</p></div><button class="btn" data-it="box:1">${COIN}${BOX_PRICE}</button></div>
   ${SLOTS.map(([s, n]) => `<h3>${n}</h3><div class="items">${ITEMS.filter(i => i.slot === s && i.price != null).map(i => itemCard(i, inv()[i.id] ? '<span class="small mute">Đã có</span>' : `<button class="chipbtn" data-it="buy:${i.id}">${COIN}${i.price}</button>`)).join('')}</div>`).join('')}
   <h3>Gói trả phí</h3><div class="items">${PAID.map(p => `<div class="item paid"><b>${p.name}</b><span class="small mute">${p.note}</span><button class="chipbtn" disabled>Sắp có</button></div>`).join('')}</div>
   <p class="small mute">Các gói này chưa mở bán. App hiện không thu tiền.</p>`;
}

function itAct(s) {
  const [k, v] = s.split(/:(.*)/);
  if (k === 'lv') { stLv = stLv === +v ? null : +v; return render(); }
  if (k === 'title') { eq().title = eq().title === v ? undefined : v; save(); return render(); }
  if (k === 'off') { delete eq()[v]; save(); return render(); }
  ({ buy, box: buyBox, wear, gift, feed, train: trainGarden })[k](v);
}
