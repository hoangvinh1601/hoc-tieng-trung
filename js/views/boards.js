'use strict';
/* ---------- Giang hồ > Bảng vàng (leaderboards, weekly top-3 rewards) and Kho chung (shared word bank) ----------
   Board numbers come from myStats() in js/net/sb.js; gifts and class seats are counted by the server.
   A reward is claimed once per board per week; the server checks the place (board_claims). */
const BOARDS = [
  // [key, name, column, unit, what it ranks]
  ['realm', 'Đồng cảnh giới', 'lessons', 'bài', 'Người cùng cảnh giới, xếp theo số bài đã học.'],
  ['wxp', 'Tinh tiến tuần này', 'wxp', 'tu vi', 'Tu vi kiếm được từ thứ Hai tuần này. Mỗi tuần đua lại từ đầu.'],
  ['xp', 'Tu vi thâm hậu', 'xp', 'tu vi', 'Tổng tu vi từ khi nhập môn: ai học nhiều nhất.'],
  ['streak', 'Đạo tâm bền bỉ', 'streak', 'ngày', 'Số ngày học liền nhau không nghỉ.'],
  ['words', 'Tàng kinh các', 'words', 'từ', 'Số từ đã học.'],
  ['mastery', 'Công pháp viên mãn', 'mastery', 'điểm', 'Độ thuần thục cộng dồn của mọi từ và mọi bài.'],
  ['pet', 'Linh thú mạnh nhất', 'pet', 'linh lực', 'Linh thú lớn nhờ từ chỉ con vật bạn cho ăn và ôn.'],
  ['tree', 'Tiên thực xanh tốt', 'tree', 'linh khí', 'Cây linh mộc lớn nhờ từ chỉ cây cỏ bạn tưới và ôn.'],
  ['bless', 'Phúc duyên dày', 'bless', 'lần', 'Số lần giải đúng câu đố Đại năng ban phước.'],
  ['mine', 'Tự sáng công pháp', 'mine', 'mục', 'Số từ và đoạn văn bạn tự thêm vào Kho của tôi.'],
  ['gift', 'Hào sảng giang hồ', 'gift_n', 'món', 'Số món quà tặng bạn bè trong tuần này, máy chủ tự đếm.'],
  ['teach', 'Danh sư truyền đạo', 'taught', 'chỗ', 'Số chỗ học viên đã đặt ở các lớp bạn mở, máy chủ tự đếm.'],
  ['mad', 'Tâm ma sắp hắc hóa', 'mad', 'câu sai', 'Tổng số câu trả lời sai. Chỉ hiện người tự bật tham gia.'],
];
const BRD = Object.fromEntries(BOARDS.map(b => [b[0], b]));
const PRIZE = [0, 50, 30, 15]; // coins for 1st, 2nd, 3rd; 1st also gets the board title
ITEMS.push({ id: 'tb', slot: 'title', name: 'Bảng vàng đề danh', rar: 3, price: null, look: '', gift: false }); IT.tb = ITEMS[ITEMS.length - 1];
let bdKey = 'realm', bdRealm = null;
const weekKey = () => { const d = new Date(), k = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - (d.getUTCDay() + 6) % 7)); return k.toISOString().slice(0, 10); };

// extra numbers for myStats(); called from js/net/sb.js
function boardStats() {
  const wk = weekKey(); if (!st.wk || st.wk.d !== wk) st.wk = { d: wk, x0: st.xp | 0 };
  const sum = (o, f) => Object.keys(o || {}).reduce((a, k) => a + f(k), 0);
  return {
    pet: grow('pet').pts, tree: grow('tree').pts, mastery: sum(st.wd, wLv) + sum(st.done, lLv),
    mine: MINE.w.length + MINE.ps.length, mad: sum(st.wd, k => st.wd[k].w | 0), bless: (st.fun && st.fun.bn) | 0,
    wk, wxp: Math.max(0, (st.xp | 0) - st.wk.x0),
  };
}

PANE.board = async () => {
  const b = BRD[bdKey], me = myId(), wk = weekKey();
  if (bdRealm == null) bdRealm = (SB.me && SB.me.realm) | 0;
  const flt = { realm: `&realm=eq.${bdRealm}`, wxp: `&wk=eq.${wk}`, gift: `&gift_wk=eq.${wk}`, mad: '&show_mad=is.true' }[bdKey] || '';
  const [rows, claims] = await Promise.all([rest(`profiles?select=id,name,realm,mode,${b[2]}&${b[2]}=gt.0&test=is.false${flt}&order=${b[2]}.desc,id.asc&limit=20`),
    rest(`board_claims?week=eq.${wk}&select=board,rank`)]);
  const mine = rows.findIndex(p => p.id === me) + 1, got = claims.find(c => c.board === bdKey);
  const canClaim = mine >= 1 && mine <= 3 && !got && (bdKey !== 'realm' || bdRealm === ((SB.me && SB.me.realm) | 0));
  const nav = `<div class="subnav bdnav" role="group" aria-label="Chọn bảng">${BOARDS.map(([k, n]) => `<button data-s="bd" data-id="${k}" aria-pressed="${k === bdKey}">${n}</button>`).join('')}</div>`;
  const realmSel = bdKey === 'realm' ? `<label class="f">Cảnh giới<select id="bdRealm">${CG_AT.map((_, i) => `<option value="${i}"${i === bdRealm ? ' selected' : ''}>${escH(realmName(i))}</option>`).join('')}</select></label>` : '';
  const madOpt = bdKey === 'mad' ? `<label class="small"><input type="checkbox" id="bdMad"${SB.me && SB.me.show_mad ? ' checked' : ''}> Cho mọi người thấy tâm ma của tôi trên bảng này</label>` : '';
  return `<div class="card"><h3>Bảng vàng</h3><p class="small mute">Mỗi tuần, ai đứng top 3 một bảng được nhận thưởng một lần: hạng 1 được ${PRIZE[1]} xu và uy hiệu ${IT.tb.name}, hạng 2 được ${PRIZE[2]} xu, hạng 3 được ${PRIZE[3]} xu.</p>${nav}</div>
   <div class="card"><h3>${b[1]}</h3><p class="small mute">${b[4]}</p>${SB.me && SB.me.test ? '<p class="small">Tài khoản thử không có tên trên bảng và không nhận thưởng.</p>' : ''}${realmSel}${madOpt}
    ${rows.length ? `<ol class="board">${rows.map((p, i) => `<li class="${p.id === me ? 'me' : ''}${i < 3 ? ' top' + (i + 1) : ''}"><div>${who(p, p.id)}<div class="small mute">${p[b[2]]} ${b[3]}</div></div></li>`).join('')}</ol>` : '<p class="small mute">Chưa có ai trên bảng này.</p>'}
    <p class="small">${mine ? `Bạn đang đứng hạng ${mine}.` : 'Bạn chưa vào top 20 của bảng này.'}${got ? ` Tuần này bạn đã nhận thưởng hạng ${got.rank}.` : ''}</p>
    ${canClaim ? sbtn('claim', `Nhận thưởng hạng ${mine}`, String(mine), '') : ''}</div>`;
};

PANE.bank = async () => {
  const me = myId(), [ok, own, wait] = await Promise.all([rest('shared_words?status=eq.approved&select=id,t,s,p,v&order=created_at.desc&limit=100'),
    rest(`shared_words?user_id=eq.${me}&select=t,status`), SB.admin ? rest('shared_words?status=eq.pending&select=id,t,s,p,v,user_id&order=created_at&limit=50') : []]);
  const sent = new Set(own.map(x => x.t)), have = new Set(MINE.w.map(w => w.t)), offer = MINE.w.filter(w => !sent.has(w.t) && /^[㐀-鿿]{1,12}$/.test(w.t));
  const row = (w, btn) => `<div class="sbrow"><span><b class="zh">${escH(sc() === 't' ? w.t : w.s)}</b> ${escH(w.p)} · ${escH(w.v)}</span>${btn}</div>`;
  return `<div class="card"><h3>Kho chung</h3><p class="small mute">Từ do người học góp từ Kho của tôi. Từ chỉ hiện ở đây sau khi quản trị viên duyệt.</p>
    ${ok.length ? ok.map(w => row(w, have.has(w.t) ? '<span class="small mute">Đã có</span>' : sbtn('take', 'Thêm vào kho của tôi', w.id))).join('') : '<p class="small mute">Chưa có từ nào được duyệt.</p>'}</div>
   <div class="card"><h3>Góp từ của bạn</h3><p class="small mute">Từ trong Kho của tôi chỉ nằm trên máy bạn. Bạn chọn từ nào muốn góp, từ đó sẽ chờ duyệt. ${own.length ? `Bạn đã góp ${own.length} từ, ${own.filter(x => x.status === 'pending').length} từ đang chờ duyệt.` : ''}</p>
    ${offer.length ? `<div class="bklist">${offer.slice(0, 60).map(w => `<label class="small"><input type="checkbox" class="bkOffer" value="${escH(w.id)}"> <span class="zh">${escH(w.t)}</span> ${escH(w.p)} · ${escH(w.v)}</label>`).join('')}</div>${sbtn('offer', 'Gửi duyệt', '', '')}`
      : '<p class="small mute">Không còn từ nào để góp. Thêm từ ở Sổ tay > Kho của tôi.</p>'}</div>
   ${SB.admin ? `<div class="card"><h3>Chờ duyệt (${wait.length})</h3>${wait.map(w => row(w, `<span class="row">${sbtn('approve', 'Duyệt', w.id, '')}${sbtn('reject', 'Bỏ', w.id)}</span>`)).join('') || '<p class="small mute">Không có từ nào chờ duyệt.</p>'}</div>` : ''}`;
};

Object.assign(SACT, {
  bd: id => { bdKey = id; sbFill(); },
  async claim(id) {
    const r = +id;
    await ins('board_claims', { board: bdKey, rank: r }).catch(e => { throw /duplicate|unique/.test(e.message) ? new Error('Tuần này bạn đã nhận thưởng bảng này rồi.') : /row-level|policy/.test(e.message) ? new Error('Thứ hạng vừa thay đổi, tải lại bảng rồi thử lại.') : e; });
    st.coin = coin() + PRIZE[r]; if (r === 1) addItem('tb'); save();
    toast(`Nhận ${PRIZE[r]} xu${r === 1 ? ` và uy hiệu ${IT.tb.name}` : ''}.`); sbFill();
  },
  async take(id) {
    const [w] = await rest(`shared_words?id=eq.${+id}&select=t,s,p,v`); if (!w) return;
    addWords([{ id: mid(), t: w.t, s: w.s, p: w.p, y: w.p.split(' '), v: w.v, hv: '', src: 2 }]); toast(`Đã thêm ${w.t} vào Kho của tôi.`); sbFill();
  },
  async offer() {
    const ids = new Set([...document.querySelectorAll('.bkOffer:checked')].map(x => x.value)); if (!ids.size) return toast('Chọn ít nhất một từ.');
    const rows = MINE.w.filter(w => ids.has(w.id)).map(w => ({ t: w.t, s: w.s || w.t, p: (w.p || '').slice(0, 80) || '?', v: (w.v || '').slice(0, 200) || '?' }));
    await ins('shared_words', rows); toast(`Đã gửi ${rows.length} từ chờ duyệt.`); sbFill();
  },
  async approve(id) { await patch(`shared_words?id=eq.${+id}`, { status: 'approved' }); sbFill(); },
  async reject(id) { await patch(`shared_words?id=eq.${+id}`, { status: 'rejected' }); sbFill(); },
});
SBT.splice(1, 0, ['board', 'Bảng vàng']); SBT.push(['bank', 'Kho chung']);
SBWHY.board = 'Nhiều bảng xếp hạng theo cảnh giới, linh thú, tiên thực, từ vựng, chăm học... Top 3 mỗi tuần có thưởng.';
SBWHY.bank = 'Góp từ trong Kho của tôi cho mọi người, và lấy từ người khác góp về học.';
document.addEventListener('change', async e => {
  if (e.target.id === 'bdRealm') { bdRealm = +e.target.value; sbFill(); }
  if (e.target.id === 'bdMad') { const v = e.target.checked; try { await patch(`profiles?id=eq.${myId()}`, { show_mad: v }); SB.me.show_mad = v; sbFill(); } catch (err) { toast(errMsg(err)); } }
});
