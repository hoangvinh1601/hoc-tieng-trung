'use strict';
/* ---------- achievements: [id, title, how to earn, test] ---------- */
// Add a badge by adding one line. A test gets nothing and reads st / helpers; st.ach[id] keeps the unlock time.
const realmDone = i => LEVELS[i] && LEVELS[i].units.every(u => u.ls.every(x => st.done[x.key]));
const ACH = [
  ['first', 'Bước đầu tiên', 'Học xong bài đầu tiên', () => Object.keys(st.done).length > 0],
  ['boss1', 'Vượt thử thách đầu', () => `Qua bài ${tx('boss').toLowerCase()} đầu tiên`, () => ALL.some(x => x.boss && st.done[x.key])],
  ['flawless', 'Không sai lần nào', () => `Qua một bài ${tx('boss').toLowerCase()} mà không mất ${tx('life')} nào`, () => st.ach.flawless],
  ['streak3', 'Ba ngày liền', 'Học 3 ngày liên tiếp', () => streak() >= 3],
  ['streak7', 'Một tuần đều đặn', 'Học 7 ngày liên tiếp', () => streak() >= 7],
  ['w20', '20 từ đầu tiên', 'Học được 20 từ', () => known().length >= 20],
  ['w50', '50 từ', 'Học được 50 từ', () => known().length >= 50],
  ['w100', '100 từ', 'Học được 100 từ', () => known().length >= 100],
  ['daily', 'Điểm tuyệt đối', 'Đạt 100% bài luyện hôm nay', () => Object.values(st.days).some(v => v === 100)],
  ['break1', () => `${cgx().exam} lần đầu`, () => `Vượt ${cgx().exam.toLowerCase()} lên ${cgx().realms[1]}`, () => st.cg >= 1],
  ['tamma', () => `Thắng ${cgx().foe}`, () => `Thắng trận ${cgx().fight.toLowerCase()} lần đầu`, () => st.ach.tamma],
  ...[0, 1, 2].map(i => [`realm${i}`, () => `Xong ${TH().realm[i][0].split(' · ')[0].toLowerCase()}`, () => TH().realm[i][0], () => realmDone(i)]),
];
const achText = v => typeof v === 'function' ? v() : v;
// Unlock newly earned badges and tell the learner once per badge.
function checkAch() {
  const fresh = ACH.filter(([id, , , test]) => !st.ach[id] && test());
  if (!fresh.length) return;
  fresh.forEach(([id]) => { st.ach[id] = Date.now(); });
  save();
  toast(`Thành tựu mới: ${fresh.map(a => achText(a[1])).join(', ')}`);
}
const achHtml = () => `<div class="ach">${ACH.map(([id, t, d]) => `<div class="badge${st.ach[id] ? ' on' : ''}"><i>${st.ach[id] ? ICON.star : ICON.lock}</i><b>${achText(t)}</b><span class="small">${achText(d)}</span></div>`).join('')}</div>`;
