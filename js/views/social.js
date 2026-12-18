'use strict';
/* ---------- Giang hồ tab: account, friends + ranking, feed (pinyin/Han only), "truyền đạo" classes, messages ---------- */
let sbTab = 'friends', sbAuthUp = false, sbRank = 'friends', feedMore = null, chatWith = null, chatT = 0;
const SBT = [['friends', 'Bạn bè'], ['feed', 'Bảng tin'], ['class', 'Lớp truyền đạo'], ['chat', 'Tin nhắn']]; // the account lives in Cài đặt (sbSettings below)
const TEACH_AT = 2; // realm index needed to open a class (server checks the same)
const realmName = (i, m) => { const c = (MODES[m] || TH()).cg; return c ? c.realms[Math.min(i | 0, c.realms.length - 1)] : ''; };
const when = t => new Date(t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
// ranks always show in the viewer's own world (tu tiên realms or vấn đạo job titles); tap = small profile with actions
const who = (p, id) => `${id && id !== myId() ? `<button class="linkbtn" data-s="prof" data-id="${escH(id)}">${escH(p.name)}</button>` : `<b>${escH(p.name)}</b>`} <span class="small mute">${escH(realmName(p.realm))}</span>`;
const sbtn = (act, label, id = '', cls = 'alt') => `<button class="btn ${cls} sm" data-s="${act}" data-id="${escH(id)}">${label}</button>`;

// what each sub-tab holds, shown above the sign-in form while signed out
const SBWHY = { friends: 'Kết bạn bằng mã 6 ký tự, xem bảng xếp hạng và rủ nhau học.', feed: 'Bảng tin như mạng xã hội, nhưng chỉ được viết chữ Hán và pinyin để luyện.', class: 'Người từ Kết Đan trở lên mở lớp truyền đạo có giờ học, đặt chỗ và link phòng họp.', chat: 'Nhắn riêng với bạn bè, hoặc giữa thầy và học viên.' };
function vSocial() {
  const inn = myId();
  if (gateOn()) return ''; // the sign-in form is on the opening screen
  const nav = `<div class="subnav" role="group" aria-label="Mục bạn bè">${SBT.map(([k, n]) => `<button data-s="tab" data-id="${k}" aria-pressed="${k === sbTab}">${n}</button>`).join('')}</div>`;
  if (!inn) return nav + (SBWHY[sbTab] ? `<p class="card">${SBWHY[sbTab]} Đăng nhập để dùng.</p>` : '') + authHtml();
  setTimeout(sbFill);
  return nav + '<div id="sbBody"><p class="mute">Đang tải…</p></div>';
}
function authHtml() {
  const inClaude = window.claude ? '<p class="small mute">Bản mở trong Claude có thể không kết nối được tài khoản. Hãy dùng bản tại hoangvinh1601.github.io/hoc-tieng-trung.</p>' : '';
  return `<div class="card sbauth"><h2>Học cùng bạn bè</h2><p>Đăng nhập để tiến độ, cảnh giới và từ hay sai đi theo tài khoản, đổi máy vẫn còn. Khi có tài khoản bạn kết bạn, thi đua, đăng bài bằng tiếng Trung và vào lớp truyền đạo.</p>${inClaude}
   <div class="subnav" role="group" aria-label="Đăng nhập hoặc tạo tài khoản"><button data-s="auth" data-id="in" aria-pressed="${!sbAuthUp}">Đăng nhập</button><button data-s="auth" data-id="up" aria-pressed="${sbAuthUp}">Tạo tài khoản</button></div>
   ${sbAuthUp ? '<label class="f">Tên hiển thị<input id="aName" maxlength="24" autocomplete="nickname"></label>' : ''}
   <label class="f">Email<input id="aMail" type="email" autocomplete="email"></label>
   <label class="f">Mật khẩu (ít nhất 6 ký tự)<input id="aPw" type="password" autocomplete="${sbAuthUp ? 'new-password' : 'current-password'}"></label>
   <button class="btn wide" data-s="${sbAuthUp ? 'signup' : 'signin'}">${sbAuthUp ? 'Tạo tài khoản' : 'Đăng nhập'}</button><p class="small" id="aMsg" role="status"></p></div>`;
}
async function sbFill() {
  if ($('#sbSet')) sbSetFill();
  const el = $('#sbBody'); if (!el) return;
  try { el.innerHTML = vdw(await PANE[sbTab]()); if ($('#pTxt')) pinyinInput($('#pTxt'), $('#sbBody .tkeys')); } catch (e) { el.innerHTML = `<p class="card">${escH(errMsg(e))}</p>`; }
}

const PANE = {
  async friends() {
    const me = myId(), fr = await rest('friends?select=a,b,status');
    const ids = [...new Set([me, ...fr.flatMap(f => [f.a, f.b])])];
    const P = Object.fromEntries((await rest(`profiles?id=in.(${ids})&select=id,name,realm,lessons,words,streak,mode,test`)).map(p => [p.id, p]));
    const other = f => P[f.a === me ? f.b : f.a] || { name: '?' };
    const inc = fr.filter(f => f.status === 'pending' && f.b === me), out = fr.filter(f => f.status === 'pending' && f.a === me);
    const pals = fr.filter(f => f.status === 'accepted').map(other);
    const board = (sbRank === 'all' ? await rest('profiles?select=id,name,realm,lessons,words,streak,mode,test&test=is.false&order=realm.desc,lessons.desc,streak.desc&limit=50') : [P[me], ...pals])
      .filter(p => p && !p.test).sort((x, y) => y.realm - x.realm || y.lessons - x.lessons || y.streak - x.streak);
    const isPal = new Set(pals.map(p => p.id));
    return `<div class="card"><h3>Thêm bạn</h3><p class="small mute">Mã kết bạn của bạn: <b class="code">${escH(SB.me && SB.me.code)}</b>. Gửi mã này cho bạn bè, hoặc nhập mã của họ.</p>
      <div class="row"><input id="fCode" maxlength="6" placeholder="Mã 6 ký tự" style="max-width:10em;text-transform:uppercase">${sbtn('addf', 'Gửi lời mời', '', '')}</div></div>
     ${inc.length ? `<div class="card"><h3>Lời mời kết bạn</h3>${inc.map(f => `<div class="sbrow">${who(other(f), f.a)}<span class="row">${sbtn('acc', 'Đồng ý', f.a, '')}${sbtn('unf', 'Từ chối', f.a)}</span></div>`).join('')}</div>` : ''}
     ${out.length ? `<p class="small mute">Đang chờ: ${out.map(f => `${escH(other(f).name)} ${sbtn('unf', 'Hủy', f.b)}`).join(' ')}</p>` : ''}
     <div class="card"><h3>Bảng thi đua</h3><div class="subnav"><button data-s="rank" data-id="friends" aria-pressed="${sbRank === 'friends'}">Bạn bè</button><button data-s="rank" data-id="all" aria-pressed="${sbRank === 'all'}">Tất cả</button></div>
      <ol class="board">${board.map(p => `<li class="${p.id === me ? 'me' : ''}"><div>${who(p, p.id)}<div class="small mute">${p.lessons} bài · ${p.words} từ · ${ICON.flame}${p.streak} ngày</div></div>
       ${isPal.has(p.id) ? `<span class="row">${sbtn('nudge', 'Rủ học', p.id)}${sbtn('chat', 'Nhắn', p.id)}${sbtn('unf', 'Bỏ bạn', p.id)}</span>` : ''}</li>`).join('')}</ol>
      ${sbRank === 'friends' && !pals.length ? '<p class="small mute">Chưa có bạn nào. Gửi mã của bạn để bắt đầu thi đua.</p>' : ''}</div>`;
  },
  async feed() {
    feedMore = null;
    return funHtml() + `<div class="card"><label class="f">Viết bằng pinyin hoặc chữ Hán<textarea id="pTxt" rows="3" maxlength="500" placeholder="Wǒ jīntiān xuéle 十個字 (gõ ni3 hao3 sẽ thành nǐ hǎo)"></textarea></label>${toneKeys()}
      <p class="small" id="pHint" role="status"></p><button class="btn" data-s="post">Đăng</button></div><div id="feed">${await feedHtml()}</div>`;
  },
  async class() {
    const [cl, links] = await Promise.all([rpc('class_list'), rest('class_links?select=class_id,url')]);
    const L = Object.fromEntries(links.map(l => [l.class_id, l.url])), r = (SB.me || {}).realm | 0;
    const form = r >= TEACH_AT ? `<details class="card"><summary><b>Mở lớp truyền đạo</b></summary>
      <label class="f">Tên lớp<input id="cT" maxlength="80" placeholder="Luyện thanh 3 và biến điệu"></label>
      <label class="f">Nội dung<textarea id="cA" rows="2" maxlength="500"></textarea></label>
      <div class="row"><label class="f">Bắt đầu<input id="cS" type="datetime-local"></label><label class="f">Phút<input id="cM" type="number" min="15" max="180" value="30" style="width:6em"></label><label class="f">Số chỗ<input id="cN" type="number" min="1" max="50" value="5" style="width:6em"></label></label></div>
      <label class="f">Link phòng họp (Google Meet, Zoom...)<input id="cL" type="url" placeholder="https://meet.google.com/..."></label>
      <p class="small mute">Chỉ người đã đặt chỗ mới thấy link.</p><button class="btn" data-s="mkclass">Mở lớp</button></details>`
      : `<p class="card small">Từ cảnh giới <b>${escH(realmName(TEACH_AT))}</b> trở lên bạn có thể mở lớp để giúp người mới. Bạn đang ở ${escH(realmName(r))}.</p>`;
    return form + (cl.length ? cl.map(c => {
      const full = c.taken >= c.seats, link = L[c.id] ? `<a class="btn ok sm" href="${escH(L[c.id])}" target="_blank" rel="noopener noreferrer">Vào lớp</a>` : '';
      const acts = c.mine ? `${link}${sbtn('studs', 'Học viên', c.id)}${sbtn('rmclass', 'Hủy lớp', c.id)}`
        : c.booked ? `${link}${sbtn('chat', 'Nhắn thầy', c.teacher_id)}${sbtn('unbook', 'Hủy chỗ', c.id)}`
        : full ? '<span class="small mute">Đã đủ chỗ</span>' : sbtn('book', 'Đặt chỗ', c.id, '');
      return `<div class="card"><h3>${escH(c.title)}</h3><p class="small">${who({ name: c.teacher, realm: c.realm })} · ${when(c.starts_at)} · ${c.minutes} phút · ${c.taken}/${c.seats} chỗ</p>
        ${c.about ? `<p class="small">${escH(c.about)}</p>` : ''}<div class="row">${acts}</div><div id="st${c.id}"></div></div>`;
    }).join('') : '<p class="mute">Chưa có lớp nào sắp diễn ra.</p>');
  },
  async chat() {
    const cs = await rpc('chat_list');
    cs.sort((a, b) => b.created_at.localeCompare(a.created_at));
    return cs.length ? cs.map(c => `<button class="card sbrow chatrow" data-s="chat" data-id="${c.other}"><span>${who(c)}<span class="small mute" style="display:block">${escH(c.body.slice(0, 60))}</span></span>${c.unread ? `<b class="unread">${c.unread}</b>` : `<span class="small mute">${when(c.created_at)}</span>`}</button>`).join('')
      : '<p class="mute">Chưa có tin nhắn. Bạn nhắn được cho bạn bè, và giữa thầy với học viên của một lớp.</p>';
  },
};

/* ---------- account + reported posts, shown in the Cài đặt window (hook in js/app.js settings()) ---------- */
function sbSettings() { const c = $('#dlgClose'); if (!c || $('#sbSet')) return; c.insertAdjacentHTML('beforebegin', '<div id="sbSet" class="sbset"></div>'); sbSetFill(); }
async function sbSetFill() {
  const el = $('#sbSet'); if (!el) return;
  if (!myId()) return void (el.innerHTML = `<h3>Tài khoản</h3><p class="small mute">Chưa đăng nhập. Vào mục ${ghName()} để đăng nhập hoặc tạo tài khoản.</p>`);
  try { el.innerHTML = await acctHtml(); } catch (e) { el.innerHTML = `<p class="small">${escH(errMsg(e))}</p>`; }
}
async function acctHtml() {
  const m = SB.me || {};
  let rep = '';
  if (SB.admin) {
    const rs = await rest('reports?select=post_id,reason');
    const ids = [...new Set(rs.map(r => r.post_id))];
    const ps = ids.length ? await rest(`posts?id=in.(${ids})&select=id,body,hidden,author:profiles(name)`) : [];
    rep = `<div><h3>Bài bị báo cáo</h3>${ps.length ? ps.map(p => `<div class="sbrow"><div><b>${escH(p.author.name)}</b>: <span class="zh">${escH(p.body)}</span><div class="small mute">${rs.filter(r => r.post_id === p.id).length} báo cáo${p.hidden ? ' · đang ẩn' : ''}</div></div>
      <span class="row">${sbtn('hide', p.hidden ? 'Hiện lại' : 'Ẩn', p.id)}${sbtn('rmpost', 'Xóa bài', p.id)}${sbtn('clearrep', 'Bỏ qua', p.id)}</span></div>`).join('') : '<p class="small mute">Không có bài nào bị báo cáo.</p>'}</div>`;
  }
  return `<div><h3>Tài khoản${m.test ? ' <span class="small mute">(tài khoản thử, không vào bảng xếp hạng)</span>' : ''}</h3><label class="f">Tên hiển thị<input id="mName" maxlength="24" value="${escH(m.name)}"></label>${sbtn('rename', 'Lưu tên')}
    <p class="small">Email: ${escH(SB.s.user.email)} · Mã kết bạn: <b class="code">${escH(m.code)}</b></p>
    <p class="small mute">Tiến độ tự lưu lên tài khoản sau mỗi lần học${SB.t ? `, lần gần nhất lúc ${when(SB.t)}` : ''}.</p>
    <div class="row">${sbtn('sync', 'Lưu ngay')}${sbtn('signout', 'Đăng xuất')}</div></div>${rep}`;
}

async function feedHtml(before) {
  const ps = await rpc('feed', before ? { p_before: before } : {});
  feedMore = ps.length === 20 ? ps[ps.length - 1].id : null;
  return (ps.length ? ps.map(postHtml).join('') : before ? '' : '<p class="mute">Chưa có bài nào. Hãy là người đầu tiên.</p>')
    + (feedMore ? `<button class="btn alt wide" data-s="more">Xem thêm</button>` : '');
}
function postHtml(p) {
  const mine = p.user_id === myId();
  return `<article class="card post" id="p${p.id}"><div class="small">${who(p, p.user_id)} · <span class="mute">${when(p.created_at)}</span>${p.hidden ? ' · <span class="bad">đang ẩn</span>' : ''}</div>
    <p class="zh pbody">${escH(p.body)}</p><div class="row">
    <button class="btn alt sm" data-s="like" data-id="${p.id}" aria-pressed="${p.liked}">${ICON.heart}${p.likes}</button>
    ${!p.parent ? sbtn('cmts', `Bình luận (${p.comments})`, p.id) : ''}
    ${mine || SB.admin ? sbtn('rmpost', 'Xóa', p.id) : `${sbtn('report', 'Báo cáo', p.id)}${sbtn('block', 'Chặn', p.user_id)}`}</div><div id="c${p.id}"></div></article>`;
}
async function openChat(id) {
  chatWith = id;
  const [p] = await rest(`profiles?id=eq.${id}&select=name,realm,mode`);
  openDlg(`<h3>${who(p)}</h3><div id="msgs" class="msgs"><p class="mute">Đang tải…</p></div><div class="row" style="flex-wrap:nowrap"><input id="mTxt" maxlength="1000" placeholder="Nhắn tin" style="flex:1">${sbtn('send', 'Gửi', id, '')}</div>`);
  await loadMsgs();
  clearInterval(chatT); chatT = setInterval(() => $('#dlg').classList.contains('on') && $('#msgs') ? loadMsgs().catch(() => {}) : clearInterval(chatT), 6000);
}
async function loadMsgs() {
  const me = myId(), o = chatWith;
  const ms = await rest(`messages?or=(and(from_id.eq.${me},to_id.eq.${o}),and(from_id.eq.${o},to_id.eq.${me}))&select=from_id,body,created_at,read_at&order=created_at.desc&limit=100`);
  const el = $('#msgs'); if (!el) return;
  el.innerHTML = ms.reverse().map(m => `<p class="msg${m.from_id === me ? ' out' : ''}">${escH(m.body)}<small>${when(m.created_at)}</small></p>`).join('') || '<p class="small mute">Chưa có tin nhắn.</p>';
  el.scrollTop = el.scrollHeight;
  if (ms.some(m => m.from_id === o && !m.read_at)) patch(`messages?to_id=eq.${me}&from_id=eq.${o}&read_at=is.null`, { read_at: new Date().toISOString() }).catch(() => {});
}

async function openProf(id) {
  const me = myId(), [[p], fr] = await Promise.all([rest(`profiles?id=eq.${id}&select=id,name,realm,lessons,words,streak`), rest(`friends?or=(and(a.eq.${me},b.eq.${id}),and(a.eq.${id},b.eq.${me}))&select=a,b,status`)]);
  if (!p) return toast('Không tìm thấy người này.');
  const f = fr[0], pal = f && f.status === 'accepted', gifts = ITEMS.filter(i => i.gift && inv()[i.id]);
  const acts = pal ? `${sbtn('flower', `Tặng hoa (${FLOWER} xu)`, id, '')}${gifts.length ? sbtn('giftto', 'Tặng quà', id) : ''}${sbtn('nudge', 'Rủ học', id)}${sbtn('chat', 'Nhắn', id)}`
    : !f ? sbtn('addid', 'Kết bạn', id, '') : f.a === me ? '<span class="small mute">Đã gửi lời mời kết bạn, đang chờ.</span>' : sbtn('acc', 'Đồng ý kết bạn', id, '');
  openDlg(`<h3>${escH(p.name)}</h3><p class="small mute">${escH(realmName(p.realm))} · ${p.lessons | 0} bài · ${p.words | 0} từ · ${p.streak | 0} ngày liên tiếp</p>
    <div class="row">${acts}</div>${pal ? '' : '<p class="small mute">Tặng hoa, tặng quà và rủ học dùng được khi hai người là bạn bè.</p>'}<div id="profGift"></div>`);
}
const FLOWER = 5; // coins for one flower; the server counts it like any gift (5 gifts per 20 minutes at most)
const val = s => ($(s) || {}).value || '';
const SACT = {
  tab: id => { sbTab = id; render(); },
  auth: id => { sbAuthUp = id === 'up'; gateOn() ? sbGate() : render(); },
  async signin() { await signIn(val('#aMail').trim(), val('#aPw')); toast('Đã đăng nhập.'); gateOn() ? gateDone() : render(); },
  async signup() {
    const n = val('#aName').trim(); if (n.length < 2) return void ($('#aMsg').textContent = 'Tên cần ít nhất 2 ký tự.');
    if (await signUp(n, val('#aMail').trim(), val('#aPw'))) { toast('Đã tạo tài khoản.'); gateOn() ? gateDone() : render(); }
    else $('#aMsg').textContent = 'Đã gửi thư xác nhận. Mở email, bấm link trong thư, app sẽ tự đăng nhập.';
  },
  async signout() { if ($('#sbSet')) closeDlg(); await signOut(); toast('Đã đăng xuất. Tiến độ trên máy này vẫn giữ.'); sbGate(); render(); },
  async sync() { save(); await pushNow(); toast('Đã lưu tiến độ lên tài khoản.'); sbFill(); },
  async rename() { const n = val('#mName').trim(); await patch(`profiles?id=eq.${myId()}`, { name: n }); SB.me.name = n; toast('Đã đổi tên.'); },
  async addf() {
    const c = val('#fCode').trim().toUpperCase(), [p] = c ? await rest(`profiles?code=eq.${encodeURIComponent(c)}&select=id,name`) : [];
    if (!p) return toast('Không tìm thấy mã này.');
    if (p.id === myId()) return toast('Đây là mã của bạn.');
    await ins('friends', { b: p.id }); toast(`Đã gửi lời mời tới ${p.name}.`); sbFill();
  },
  async acc(id) { await patch(`friends?a=eq.${id}&b=eq.${myId()}`, { status: 'accepted' }); toast('Đã thành bạn bè.'); $('#dlg').classList.contains('on') && $('#profGift') ? openProf(id) : sbFill(); },
  async unf(id) { const me = myId(); await del(`friends?or=(and(a.eq.${me},b.eq.${id}),and(a.eq.${id},b.eq.${me}))`); sbFill(); },
  rank: id => { sbRank = id; sbFill(); },
  prof: id => openProf(id),
  async addid(id) { await ins('friends', { b: id }); toast('Đã gửi lời mời kết bạn.'); openProf(id); },
  async flower(id) {
    if (coin() < FLOWER) return toast(`Cần ${FLOWER} xu, bạn đang có ${coin()} xu.`);
    await ins('gifts', { from_id: myId(), to_id: id, item: 'fl' }); st.coin -= FLOWER; save(); refreshMe(); toast('Đã tặng một đóa hoa.');
  },
  giftto: id => { $('#profGift').innerHTML = `<p class="small">Chọn món trong túi để tặng (bạn sẽ mất món này):</p><div class="row">${ITEMS.filter(i => i.gift && inv()[i.id]).map(i => `<button class="btn alt sm" data-s="give" data-id="${id}|${i.id}">${escH(i.name)}</button>`).join('')}</div>`; },
  async give(v) {
    const [id, it] = v.split('|'); if (!inv()[it]) return;
    await ins('gifts', { from_id: myId(), to_id: id, item: it });
    if (!--inv()[it]) { delete inv()[it]; if (eq()[IT[it].slot] === it) delete eq()[IT[it].slot]; }
    save(); refreshMe(); toast(`Đã tặng ${IT[it].name}.`); $('#profGift').innerHTML = '';
  },
  async nudge(id) { await ins('nudges', { to_id: id }).catch(e => { throw /duplicate|unique/.test(e.message) ? new Error('Hôm nay bạn đã rủ người này rồi.') : e; }); toast('Đã rủ bạn vào học.'); },
  chat: id => openChat(id),
  async send(id) {
    const t = val('#mTxt').trim(); if (!t) return;
    await ins('messages', { to_id: id, body: t }); $('#mTxt').value = ''; await loadMsgs();
  },
  async post() {
    const t = val('#pTxt').trim(), bad = t ? zhCheck(t) : 'Hãy viết gì đó.';
    if (bad) return ($('#pHint').textContent = bad);
    await ins('posts', { body: t }); toast('Đã đăng.'); funPosted(t); sbFill(); // funPosted: js/views/feed-fun.js
  },
  async more() { $('[data-s=more]').remove(); $('#feed').insertAdjacentHTML('beforeend', await feedHtml(feedMore)); },
  async like(id, b) {
    const on = b.getAttribute('aria-pressed') === 'true';
    await (on ? del(`post_likes?post_id=eq.${id}&user_id=eq.${myId()}`) : ins('post_likes', { post_id: +id }));
    b.setAttribute('aria-pressed', !on); b.lastChild.textContent = +b.textContent + (on ? -1 : 1);
  },
  async cmts(id) {
    const box = $('#c' + id); if (box.innerHTML) return (box.innerHTML = '');
    const cs = await rpc('feed', { p_parent: +id, p_limit: 50 });
    box.innerHTML = cs.map(c => postHtml(Object.assign(c, { parent: 1 }))).join('') + `<div class="row" style="flex-wrap:nowrap"><input id="ci${id}" maxlength="500" placeholder="Bình luận bằng pinyin hoặc chữ Hán" style="flex:1">${sbtn('reply', 'Gửi', id, '')}</div>`;
  },
  async reply(id) {
    const t = val('#ci' + id).trim(), bad = t && zhCheck(t);
    if (!t) return; if (bad) return toast(bad);
    await ins('posts', { body: t, parent_id: +id }); $('#c' + id).innerHTML = ''; SACT.cmts(id);
  },
  async report(id) { await ins('reports', { post_id: +id }); toast('Đã báo cáo. Cảm ơn bạn.'); },
  async block(id) { await ins('blocks', { blocked: id }); toast('Đã chặn. Bạn sẽ không thấy bài và tin nhắn của người này.'); sbFill(); },
  async rmpost(id) { await del(`posts?id=eq.${id}`); const el = $('#p' + id); if (el) el.remove(); else sbFill(); toast('Đã xóa bài.'); },
  async hide(id, b) { await patch(`posts?id=eq.${id}`, { hidden: b.textContent === 'Ẩn' }); sbFill(); },
  async clearrep(id) { await del(`reports?post_id=eq.${id}`); sbFill(); },
  async mkclass() {
    const s = val('#cS'), url = val('#cL').trim();
    if (val('#cT').trim().length < 3 || !s) return toast('Nhập tên lớp và giờ bắt đầu.');
    if (url && !/^https:\/\/\S+$/.test(url)) return toast('Link phòng họp cần bắt đầu bằng https://');
    const [c] = await ins('classes', { title: val('#cT').trim(), about: val('#cA').trim(), starts_at: new Date(s).toISOString(), minutes: +val('#cM') || 30, seats: +val('#cN') || 5 }, 'return=representation');
    if (url) await ins('class_links', { class_id: c.id, url });
    toast('Đã mở lớp.'); sbFill();
  },
  async rmclass(id) { await del(`classes?id=eq.${id}`); toast('Đã hủy lớp.'); sbFill(); },
  async book(id) { await ins('bookings', { class_id: +id }); toast('Đã đặt chỗ. Link vào lớp hiện trên thẻ lớp.'); sbFill(); },
  async unbook(id) { await del(`bookings?class_id=eq.${id}&user_id=eq.${myId()}`); toast('Đã hủy chỗ.'); sbFill(); },
  async studs(id) {
    const bs = await rest(`bookings?class_id=eq.${id}&select=user_id,p:profiles(name,realm,mode)`);
    $('#st' + id).innerHTML = bs.length ? bs.map(b => `<div class="sbrow">${who(b.p)}${sbtn('chat', 'Nhắn', b.user_id)}</div>`).join('') : '<p class="small mute">Chưa có ai đặt chỗ.</p>';
  },
};
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-s]'); if (!b || !SACT[b.dataset.s]) return;
  if (b.disabled) return; b.disabled = true;
  try { await SACT[b.dataset.s](b.dataset.id, b); } catch (err) { const m = errMsg(err); $('#aMsg') ? ($('#aMsg').textContent = m) : toast(m); }
  finally { b.disabled = false; }
});
document.addEventListener('input', e => { if (e.target.id === 'pTxt') $('#pHint').textContent = e.target.value.trim() ? zhCheck(e.target.value) : ''; });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'mTxt') $('[data-s=send]').click(); });
