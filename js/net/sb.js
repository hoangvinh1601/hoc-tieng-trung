'use strict';
/* ---------- accounts on Supabase: sign-in, progress sync, social data (plain fetch, no library) ----------
   Only the publishable key lives here. Every table is protected by row-level security (supabase/*.sql). */
const SB = { url: 'https://jczdaxxvlivhmpllmowl.supabase.co', key: 'sb_publishable_ScDnbm5pEJhG8x7gTOQSnw_RuG8bvXm', s: null, me: null, admin: false, t: 0 };
const AKEY = 'zh-hoc-auth', GKEY = 'zh-hoc-guest', OKEY = 'zh-hoc-acct'; // session, guest progress kept aside, owner of the cached progress
const escH = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const myId = () => SB.s && SB.s.user && SB.s.user.id;
try { SB.s = JSON.parse(localStorage.getItem(AKEY)); } catch (e) {}

const ERR = [ // server message → what the learner reads
  [/RATE_LIMIT/, 'Bạn gửi hơi nhanh. Đợi một chút rồi thử lại.'], [/zh_only|posts_body_check/, 'Bài viết chỉ được dùng pinyin hoặc chữ Hán.'],
  [/CLASS_FULL/, 'Lớp đã đủ chỗ.'], [/CLASS_STARTED/, 'Lớp đã bắt đầu.'], [/OWN_CLASS/, 'Đây là lớp của bạn.'], [/BLOCKED/, 'Không thể làm việc này với người này.'],
  [/invalid_credentials|Invalid login/i, 'Sai email hoặc mật khẩu.'], [/already registered|user_already_exists/i, 'Email này đã có tài khoản. Hãy đăng nhập.'],
  [/not confirmed|email_not_confirmed/i, 'Email chưa được xác nhận. Mở thư xác nhận rồi đăng nhập lại.'],
  [/not authorized/i, 'Hệ thống chưa gửi được thư xác nhận tới email này. Chủ app cần bật gửi thư trong Supabase.'],
  [/[Pp]assword.*(6|short|weak)/, 'Mật khẩu cần ít nhất 6 ký tự.'], [/friends_pair|duplicate key/, 'Đã có rồi.'],
  [/sending.*(confirmation|email)|email rate limit|over_email_send_rate_limit/i, 'Chưa gửi được thư xác nhận nên chưa tạo được tài khoản. Chủ app cần tắt "Confirm email" (hoặc cài SMTP) trong Supabase.'],
  [/[Ss]ignups? not allowed|signup_disabled/, 'App đang tạm khóa đăng ký tài khoản mới.'],
  [/row-level security|violates/, 'Bạn chưa có quyền làm việc này.'], [/Failed to fetch|NetworkError|Load failed/, 'Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.']];
const errMsg = e => { const m = String(e && e.message || e); return (ERR.find(([r]) => r.test(m)) || [0, 'Có lỗi: ' + m.slice(0, 120)])[1]; };

async function sbReq(path, opt = {}) {
  if (SB.s && !path.startsWith('/auth/v1/token') && SB.s.expires_at * 1000 < Date.now() + 60e3) await sbRefresh();
  const h = Object.assign({ apikey: SB.key, 'Content-Type': 'application/json' }, opt.headers);
  if (SB.s && !path.startsWith('/auth/v1/token')) h.Authorization = 'Bearer ' + SB.s.access_token;
  const r = await fetch(SB.url + path, Object.assign({}, opt, { headers: h }));
  const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = t; }
  if (!r.ok) throw new Error((j && (j.message || j.msg || j.error_description || j.error_code || j.hint)) || r.status);
  return j;
}
const rest = (q, opt) => sbReq('/rest/v1/' + q, opt);
const rpc = (f, args = {}) => rest('rpc/' + f, { method: 'POST', body: JSON.stringify(args) });
const ins = (tb, row, prefer = 'return=minimal') => rest(tb, { method: 'POST', headers: { Prefer: prefer }, body: JSON.stringify(row) });
const patch = (q, row) => rest(q, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(row) });
const del = q => rest(q, { method: 'DELETE', headers: { Prefer: 'return=minimal' } });

function setSession(j) {
  SB.s = j ? { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: j.expires_at || Math.floor(Date.now() / 1000) + (+j.expires_in || 3600), user: { id: j.user.id, email: j.user.email } } : null;
  try { j ? localStorage.setItem(AKEY, JSON.stringify(SB.s)) : localStorage.removeItem(AKEY); } catch (e) {}
}
let refreshing = null;
function sbRefresh() {
  return refreshing || (refreshing = sbReq('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: SB.s.refresh_token }) })
    .then(setSession).catch(e => { if (!/fetch|Network|Load failed/i.test(e.message)) { setSession(null); SB.me = null; } throw e; })
    .finally(() => { refreshing = null; }));
}
async function signUp(name, email, password) {
  const back = encodeURIComponent(location.origin + location.pathname);
  const j = await sbReq(`/auth/v1/signup?redirect_to=${back}`, { method: 'POST', body: JSON.stringify({ email, password, data: { name } }) });
  if (!j.access_token) return false; // the project asks to confirm the email first
  setSession(j); await afterLogin(); return true;
}
async function signIn(email, password) {
  setSession(await sbReq('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email, password }) }));
  await afterLogin();
}
async function signOut() {
  await sbReq('/auth/v1/logout', { method: 'POST' }).catch(() => {});
  setSession(null); localStorage.removeItem('hoc-test'); SB.me = null; SB.admin = false; GIFT.send = null;
  let g = null; try { g = JSON.parse(localStorage.getItem(GKEY)); localStorage.removeItem(GKEY); localStorage.removeItem(OKEY); } catch (e) {}
  useState(g ? upgrade(g) : Object.assign(fresh(), { set: st.set }));
}

/* ---------- progress: the account's copy follows the learner; guest progress is kept aside ---------- */
function useState(s) {
  st = s; applyMode();
  try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
  if (!R && OB == null) render();
}
const hasProgress = s => Object.keys(s.done).length + Object.keys(s.wd).length + Object.keys(s.hsk || {}).length > 0;
function keepGuest() { if (localStorage.getItem(OKEY) !== myId() && hasProgress(st)) try { localStorage.setItem(GKEY, JSON.stringify(st)); } catch (e) {} }
async function afterLogin() {
  const id = myId(), [row] = await rest(`progress?user_id=eq.${id}&select=data,ts`);
  const mine = localStorage.getItem(OKEY) === id, empty = !row || !hasProgress(upgrade(row.data)); // an account made on another device may hold nothing yet
  if (!empty) { if (!mine || row.ts > st.ts) { keepGuest(); useState(upgrade(row.data)); } }
  else if (!mine && hasProgress(st) && !(await askMove())) { keepGuest(); useState(Object.assign(fresh(), { set: st.set })); }
  try { localStorage.setItem(OKEY, id); } catch (e) {}
  if (empty || st.ts > row.ts) await pushNow();
  await loadMe();
}
function askMove() {
  return new Promise(ok => {
    openDlg(`<h3>Đưa tiến độ vào tài khoản?</h3><p>Máy này đang có ${lessonsDone()} bài đã học và ${Object.keys(st.wd).length} từ đã gặp.</p>
     <p class="small mute">Chọn "Đưa vào" để tiến độ này đi theo tài khoản. Chọn "Bắt đầu mới" thì tài khoản bắt đầu từ đầu, còn tiến độ cũ vẫn giữ trên máy và quay lại khi bạn đăng xuất.</p>
     <div class="row"><button class="btn" id="mvYes">Đưa vào</button><button class="btn alt" id="mvNo">Bắt đầu mới</button></div>`);
    $('#dlgClose').remove(); $('#dlgX').remove();
    $('#mvYes').onclick = () => { $('#dlg').classList.remove('on'); ok(true); };
    $('#mvNo').onclick = () => { $('#dlg').classList.remove('on'); ok(false); };
  });
}
const myStats = () => ({ realm: Math.min(30, st.cg || 0), lessons: lessonsDone(), words: known().length, xp: st.xp | 0, streak: streak(), mode: st.set.mode === 'vd' ? 'vd' : 'tt', last_seen: today(), ...(typeof boardStats === 'function' ? boardStats() : {}) }); // boardStats: js/views/boards.js
async function pushNow() {
  if (!myId()) return;
  await ins('progress', { user_id: myId(), data: st, ts: st.ts }, 'resolution=merge-duplicates,return=minimal');
  await patch(`profiles?id=eq.${myId()}`, myStats());
  SB.t = Date.now();
}
let pushT = 0;
function sbSave() { if (!myId()) return; clearTimeout(pushT); pushT = setTimeout(() => pushNow().catch(() => {}), 2500); } // called from save()
async function loadMe() {
  const [me] = await rest(`profiles?id=eq.${myId()}&select=*`); SB.me = me;
  SB.admin = (await rest(`admins?user_id=eq.${myId()}&select=user_id`)).length > 0;
  checkNudges(); checkGifts(); GIFT.send = sendGift;
  if (me && me.test) localStorage.setItem('hoc-test', '1'); else localStorage.removeItem('hoc-test'); // lets en.html and vi.html top up too
  if (me && me.test && typeof masterUp === 'function') await masterUp(); // js/net/master.js
}

/* ---------- friend nudges: shown once, then marked seen ---------- */
async function checkNudges() {
  const n = await rest(`nudges?to_id=eq.${myId()}&seen=eq.false&select=id,from:profiles!nudges_from_id_fkey(name)`).catch(() => []);
  if (!n.length) return;
  const who = [...new Set(n.map(x => x.from.name))];
  toast(`${who.slice(0, 3).join(', ')} rủ bạn vào học hôm nay!`);
  if (typeof onFriendNudge === 'function') onFriendNudge(who);
  patch(`nudges?id=in.(${n.map(x => x.id)})`, { seen: true }).catch(() => {});
}

/* ---------- friend gifts (hook in js/core/items.js): send one item to a friend; picked up once on their next sign-in ---------- */
async function checkGifts() {
  const g = (await rest(`gifts?to_id=eq.${myId()}&claimed=eq.false&select=item,from:profiles!gifts_from_id_fkey(name)`,
    { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ claimed: true }) }).catch(() => [])) || [];
  g.forEach(x => giveItem(x.item, x.from && x.from.name));
  if (g.length) render();
}
async function sendGift(item) {
  const me = myId(), fr = (await rest('friends?status=eq.accepted&select=a,b')).map(f => f.a === me ? f.b : f.a);
  if (!fr.length) { toast(`Bạn chưa có bạn bè. Thêm bạn bằng mã kết bạn ở mục ${ghName()} > Bạn bè.`); return false; }
  const ps = await rest(`profiles?id=in.(${fr})&select=id,name&order=name`);
  const to = await new Promise(ok => {
    openDlg(`<h3>Tặng ${escH(IT[item].name)} cho ai?</h3><p class="small mute">Bạn sẽ mất món này. Bạn kia nhận được ở lần mở app tới.</p>
      <div class="sbgift">${ps.map(p => `<button class="btn alt wide" data-to="${p.id}">${escH(p.name)}</button>`).join('')}</div>`);
    document.querySelectorAll('#dlg [data-to]').forEach(b => b.onclick = () => { closeDlg(); ok(ps.find(p => p.id === b.dataset.to)); });
    $('#dlgClose').onclick = () => { closeDlg(); ok(null); };
  });
  if (!to) return false;
  try { await ins('gifts', { from_id: me, to_id: to.id, item }); } catch (e) { toast(errMsg(e)); return false; }
  toast(`Đã tặng ${IT[item].name} cho ${to.name}.`);
  return true;
}

// "Nhờ bạn rủ học" (js/learn/motivate.js): ask every friend to study together today
APP.social = { async nudge() {
  if (!myId()) { location.hash = 'ban'; return toast('Đăng nhập để rủ bạn bè học cùng.'); }
  const me = myId(), fr = await rest('friends?status=eq.accepted&select=a,b').catch(() => []);
  if (!fr.length) { location.hash = 'ban'; return toast('Bạn chưa có bạn bè. Thêm bạn bằng mã kết bạn.'); }
  await rest('nudges?on_conflict=from_id,to_id,day', { method: 'POST', headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' }, body: JSON.stringify(fr.map(f => ({ from_id: me, to_id: f.a === me ? f.b : f.a }))) })
    .then(() => toast(`Đã rủ ${fr.length} bạn vào học cùng hôm nay.`), e => toast(errMsg(e)));
} };

/* ---------- feed rule: only pinyin (tone marks or numbers) and Chinese characters; same check as the server ---------- */
const PY = new Set(('a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen ceng cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ci cong cou cu cuan cui cun cuo da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo e ei en eng er fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu luan lun luo lü lüe lue ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nuo nü nüe nue o ou pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo sa sai san sang sao se sen seng sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo r m n ng hm').split(' '));
const PYF = 'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛÜvV', PYT = 'aaaaeeeeiiiioooouuuuüüüüaaaaeeeeiiiioooouuuuüüüüüüü';
function pyOk(t) { // can these letters be split into pinyin syllables?
  const ok = [true];
  for (let i = 0; i < t.length; i++) if (ok[i]) for (let j = 1; j <= 6 && i + j <= t.length; j++) if (PY.has(t.slice(i, i + j))) ok[i + j] = true;
  return !!ok[t.length];
}
function zhCheck(s) { // '' when fine, else the reason
  const b = [...s].map(c => { const i = PYF.indexOf(c); return i < 0 ? c : PYT[i]; }).join('').toLowerCase();
  const bad = [...b].find(c => !/[a-zü0-9\s\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff00-\uffef.,!?;:'"()…~-]/.test(c));
  if (bad) return `Không dùng được ký tự "${bad}". Chỉ viết pinyin hoặc chữ Hán.`;
  if (!/[a-zü\u3400-\u4dbf\u4e00-\u9fff]/.test(b)) return 'Hãy viết ít nhất một chữ Hán hoặc một âm pinyin.';
  const w = b.split(/[^a-zü]+/).find(t => t && !pyOk(t));
  return w ? `"${w}" không phải pinyin.` : '';
}

/* ---------- start: finish an email confirmation link, then refresh the account copy ---------- */
(function boot() {
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get('access_token') && h.get('refresh_token')) {
    history.replaceState(null, '', location.pathname + '#ban');
    SB.s = { access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_at: +h.get('expires_at') || 0, user: {} };
    sbReq('/auth/v1/user').then(u => { setSession(Object.assign({}, SB.s, { user: u, expires_in: 3600 })); return afterLogin(); })
      .then(() => { toast('Đã xác nhận email và đăng nhập.'); gateOn() ? gateDone() : render(); }).catch(e => { setSession(null); toast(errMsg(e)); });
  } else if (myId()) setTimeout(() => afterLogin().then(() => location.hash === '#ban' && render()).catch(() => {}), 0);
})();

/* ---------- sign-in screen on opening the app (Pages only; the Claude copy can't reach Supabase) ---------- */
function sbGate() {
  if (window.claude || myId() || location.hash.includes('access_token')) return false;
  document.documentElement.classList.add('gate');
  $('#gate').innerHTML = `<div class="wrap"><div class="glogo"><span class="zh">學</span><b>Học tiếng Trung</b></div>${authHtml()}</div>`;
  return true;
}
const gateOn = () => document.documentElement.classList.contains('gate');
function gateDone() {
  if (!gateOn()) return;
  document.documentElement.classList.remove('gate'); $('#gate').innerHTML = '';
  render(); if (!st.set.onb) onboard(0);
}
