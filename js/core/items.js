'use strict';
/* ---------- coins, items, outfits, gifts ----------
   st.coin: coins. st.inv {itemId: count}. st.eq {slot: itemId}; eq.title may be 'a:<achievement id>'.
   Add an item by adding one line. price null = chest only. paid: true = paid tier, not on sale yet (no payments in the app). */
const RAR = ['Thường', 'Hiếm', 'Quý', 'Huyền thoại'], RAR_W = [60, 28, 10, 2];
const SLOTS = [['head', 'Mũ, trâm'], ['body', 'Trang phục'], ['acc', 'Phụ kiện'], ['aura', 'Hào quang'], ['title', 'Uy hiệu']];
const ITEMS = [
  // [id, slot, name, rarity 0-3, price, look: colour or shape]
  ['h1', 'head', 'Dải lụa xanh', 0, 30, 'band:#3a8f7d'], ['h2', 'head', 'Trâm ngọc bích', 1, 80, 'pin:#4bb39a'],
  ['h3', 'head', 'Nón tre', 0, 40, 'hat:#c9a25e'], ['h4', 'head', 'Ngọc quan', 2, 200, 'guan:#e0b33c'], ['h5', 'head', 'Vương miện sao', 3, null, 'star:#f2c230'],
  ['b2', 'body', 'Áo lam đệ tử', 0, 40, '#4f7fc4'], ['b3', 'body', 'Áo hồng liên', 1, 90, '#d9667a'], ['b4', 'body', 'Áo mây trắng', 1, 90, '#e9eef2'],
  ['b5', 'body', 'Áo tinh tú', 2, 220, '#6a4fb3'], ['b6', 'body', 'Kim bào', 3, null, '#e0a82e'],
  ['a1', 'acc', 'Quạt giấy', 0, 35, 'fan'], ['a2', 'acc', 'Kiếm gỗ', 0, 45, 'sword'], ['a3', 'acc', 'Cuộn sách cổ', 1, 100, 'book'],
  ['a4', 'acc', 'Hồ lô', 1, 100, 'gourd'], ['a5', 'acc', 'Sáo ngọc', 2, 240, 'flute'],
  ['u1', 'aura', 'Hào quang lá biếc', 1, 120, '#3fbf7f'], ['u2', 'aura', 'Hào quang vàng', 2, 260, '#f0b429'], ['u3', 'aura', 'Hào quang cầu vồng', 3, null, 'rainbow'],
  ['t1', 'title', 'Chăm chỉ', 0, 50, ''], ['t2', 'title', 'Học giả nhỏ', 1, 150, ''], ['t3', 'title', 'Thư sinh áo vải', 2, null, ''],
].map(([id, slot, name, rar, price, look]) => ({ id, slot, name, rar, price, look, gift: true }));
const PAID = [{ id: 'noads', name: 'Tắt quảng cáo', note: 'Học không bị quảng cáo làm phiền' }, { id: 'plus', name: 'Gói nâng cao', note: 'Thêm bài, thêm rương mỗi ngày' }];
const IT = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const BOX_PRICE = 60;
const coin = () => st.coin | 0;
const inv = () => st.inv || (st.inv = {});
const eq = () => st.eq || (st.eq = {});
const COIN = '<svg viewBox="0 0 24 24" class="coin"><circle cx="12" cy="12" r="9" fill="#f2c230" stroke="#b8860b" stroke-width="2"/><rect x="10" y="7" width="4" height="10" rx="1" fill="#b8860b"/></svg>';

function addItem(id, n = 1) { inv()[id] = (inv()[id] || 0) + n; }
function rollItem() { // weighted by rarity, never paid items
  let r = Math.random() * RAR_W.reduce((a, b) => a + b), k = 0;
  while (r >= RAR_W[k]) r -= RAR_W[k++];
  return pick(ITEMS.filter(i => i.rar === k));
}
const itemTag = i => `<span class="rar r${i.rar}">${RAR[i.rar]}</span>`;
// Rewards after a finished set. kind: exam | daily | les | rev. Returns a line for the summary.
function loot(kind, pct) {
  const c = (2 + Math.round(pct / 25)) * (kind === 'exam' ? 2 : 1);
  st.coin = coin() + c;
  const odds = { exam: pct >= 80 ? 0.5 : 0, daily: 0.4, les: 0.25, rev: 0.15 }[kind];
  const it = Math.random() < odds ? rollItem() : null;
  if (it) addItem(it.id);
  return `<div class="loot">${COIN}<b>+${c} xu</b>${it ? ` · Rương rơi ra: <b>${it.name}</b> ${itemTag(it)} <button class="chipbtn" data-it="me">Mặc thử</button>` : ''}</div>`;
}
// Friend gifts: the social code sets GIFT.send(itemId) → Promise<boolean> and calls giveItem when a gift arrives.
const GIFT = { send: null };
function giveItem(id, from) {
  if (id === 'fl') { st.flw = (st.flw | 0) + 1; save(); toast(`${from || 'Một người bạn'} tặng bạn một đóa hoa.`); return true; } // flowers: a count, not an item
  if (!IT[id]) return false;
  addItem(id); save(); toast(`${from || 'Một người bạn'} tặng bạn ${IT[id].name}.`);
  return true;
}
const titleName = () => {
  const t = eq().title; if (!t) return '';
  if (t.startsWith('a:')) { const a = ACH.find(x => x[0] === t.slice(2)); return a && st.ach[a[0]] ? achText(a[1]) : ''; }
  return IT[t] ? IT[t].name : '';
};

/* avatar: a simple figure dressed from st.eq */
function avatar() {
  const g = s => (IT[eq()[s]] || {}).look || '', [hs, hc] = g('head').split(':'), body = g('body') || '#8a9a8f', acc = g('acc'), au = g('aura');
  const aura = !au ? '' : au === 'rainbow'
    ? '<defs><linearGradient id="rb" x1="0" x2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".5" stop-color="#f2c230"/><stop offset="1" stop-color="#4f7fc4"/></linearGradient></defs><circle cx="50" cy="52" r="46" fill="none" stroke="url(#rb)" stroke-width="6" opacity=".8"/>'
    : `<circle cx="50" cy="52" r="46" fill="${au}" opacity=".22"/><circle cx="50" cy="52" r="44" fill="none" stroke="${au}" stroke-width="3"/>`;
  const head = {
    band: `<rect x="33" y="29" width="34" height="5" rx="2" fill="${hc}"/><path d="M66 31l9 6-8 1z" fill="${hc}"/>`,
    pin: `<circle cx="50" cy="17" r="7" fill="#3b2f2a"/><path d="M38 15h26" stroke="${hc}" stroke-width="3" stroke-linecap="round"/>`,
    hat: `<ellipse cx="50" cy="25" rx="28" ry="6" fill="${hc}"/><path d="M38 24l12-14 12 14z" fill="${hc}"/>`,
    guan: `<rect x="43" y="11" width="14" height="10" rx="2" fill="${hc}"/><path d="M36 19h28" stroke="${hc}" stroke-width="3"/>`,
    star: `<path d="M34 24l4-12 6 7 6-10 6 10 6-7 4 12z" fill="${hc}" stroke="#b8860b"/>`,
  }[hs] || '';
  const hand = {
    fan: '<path d="M70 74l14-16a18 18 0 0 1 6 14z" fill="#f4e4c1" stroke="#a5824a"/>',
    sword: '<path d="M74 82l14-30" stroke="#8a6b3f" stroke-width="3"/><path d="M71 76l8 4" stroke="#5a4428" stroke-width="3"/>',
    book: '<rect x="70" y="66" width="16" height="12" rx="2" fill="#c96f3b"/><path d="M78 66v12" stroke="#f4e4c1"/>',
    gourd: '<circle cx="79" cy="66" r="5" fill="#d9a441"/><circle cx="79" cy="76" r="7" fill="#d9a441"/>',
    flute: '<path d="M68 82l22-24" stroke="#4bb39a" stroke-width="4" stroke-linecap="round"/>',
  }[acc] || '';
  return `<svg viewBox="0 0 100 100" class="avatar" aria-hidden="true">${aura}<path d="M22 98Q24 62 50 58Q76 62 78 98Z" fill="${body}" stroke="rgba(0,0,0,.15)"/><path d="M42 59l8 12 8-12" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/>
    <circle cx="50" cy="38" r="16" fill="#f6d7b8"/><path d="M34 36q2-16 16-16t16 16q-6-8-16-8t-16 8z" fill="#3b2f2a"/><circle cx="44" cy="40" r="1.8" fill="#3b2f2a"/><circle cx="56" cy="40" r="1.8" fill="#3b2f2a"/><path d="M46 46q4 3 8 0" fill="none" stroke="#a8644a" stroke-width="1.5"/>${head}${hand}</svg>`;
}

/* actions from data-it="verb:arg" (status page, shop, garden) */
function buy(id) {
  const i = IT[id]; if (!i || i.price == null) return;
  if (coin() < i.price) return toast(`Cần ${i.price} xu, bạn đang có ${coin()} xu.`);
  st.coin -= i.price; addItem(id); save(); toast(`Đã mua ${i.name}.`);
}
function buyBox() {
  if (coin() < BOX_PRICE) return toast(`Cần ${BOX_PRICE} xu, bạn đang có ${coin()} xu.`);
  st.coin -= BOX_PRICE; const it = rollItem(); addItem(it.id); save();
  openDlg(`<div class="center"><div class="boxart">${COIN}</div><h3>Rương bí ẩn mở ra</h3><p><b>${it.name}</b> ${itemTag(it)}</p></div>`);
}
function wear(id) { const i = IT[id]; if (i && inv()[id]) { eq()[i.slot] = id; save(); } }
async function gift(id) {
  if (!GIFT.send || !inv()[id]) return;
  if (await GIFT.send(id)) { if (!--inv()[id]) { delete inv()[id]; if (eq()[IT[id].slot] === id) delete eq()[IT[id].slot]; } save(); refreshMe(); }
}
