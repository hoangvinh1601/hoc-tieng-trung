'use strict';
/* ---------- account core on Supabase: session, requests (plain fetch, no library); loaded on every page ----------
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
