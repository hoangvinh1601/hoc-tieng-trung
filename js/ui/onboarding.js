'use strict';
/* ---------- first run ---------- */
const pickBtn = (k, v, b, s) => `<button data-ob="${k}" data-v="${v}"><b>${b}</b><span class="small mute">${s}</span></button>`;
const said = (k, t) => `<div class="story">${av(k, true)}<div class="who"><b>${NPC[k][0]}</b><span class="small mute">${NPC[k][3]}</span></div><p class="tale">${t}</p></div>`;
const OBS = [
  () => [`<h2>Chào bạn!</h2><p>Bạn muốn học tiếng Trung theo câu chuyện nào? Bài học và tiến độ giống nhau, chỉ khác cách kể. Đổi được bất cứ lúc nào trong Cài đặt.</p>
    <div class="pickl modes">${Object.values(MODES).map(m => pickBtn('mode', m.id, `<span class="zh mi">${m.icon}</span>${m.name}`, m.pitch)).join('')}</div>`],
  () => { const o = TH().ob; return [`<h2>${o.title}</h2>${said(...o.hello)}<p class="mute">${o.note}</p>`, `<button class="btn wide" data-ob="go" data-v="">${o.go}</button>`]; },
  () => { const o = TH().ob; return [`${said(...o.level)}<div class="pickl">${pickBtn('lvl', '0', 'Mới bắt đầu hoàn toàn', o.lvl0)}${pickBtn('lvl', '1', 'Đã biết pinyin và thanh điệu', o.lvl1)}</div>`]; },
  () => [`${said(...TH().ob.goal)}<div class="pickl">${pickBtn('goal', '1', '1 bài mỗi ngày', 'Khoảng 5 phút, nhẹ nhàng')}${pickBtn('goal', '2', '2 bài mỗi ngày', 'Khoảng 10 phút, nên chọn')}${pickBtn('goal', '3', '3 bài mỗi ngày', 'Khoảng 15 phút, tiến nhanh')}</div><p class="small mute">Đổi được trong Cài đặt.</p>`],
  () => [`${said(...TH().ob.script)}<div class="pickl">${pickBtn('sc', 't', '繁 Phồn thể', 'Dùng ở Đài Loan, Hồng Kông. Học phồn thể trước thì sau đọc giản thể dễ.')}${pickBtn('sc', 's', '简 Giản thể', 'Dùng ở Trung Quốc đại lục, Singapore.')}</div><p class="small mute">Ứng dụng chỉ hiện một kiểu chữ cho đỡ rối. Bấm nút chữ ở góc trên để đổi bất cứ lúc nào.</p>`],
];
function onboard(step) {
  R = null; OB = step; clearInterval(timer); openRun();
  $('#rProg').style.width = (step / OBS.length * 100) + '%'; $('#rTime').textContent = ''; $('#rNum').textContent = ''; $('#rBar').style.width = '0';
  const [body, ft] = OBS[step]();
  $('#rBody').innerHTML = body; foot(ft || '');
}
function obPick(k, v) {
  if (k === 'lvl' && v === '1') ALL.filter(x => x.key[0] === 'z').forEach(x => st.done[x.key] = st.done[x.key] || Date.now());
  if (k === 'mode') { st.set.mode = v; applyMode(); }
  if (k === 'goal') st.set.goal = +v;
  if (k === 'sc') st.set.sc = v;
  if (OB + 1 < OBS.length) return onboard(OB + 1);
  st.set.onb = true; save(); OB = null; render(); runLesson(firstOpen());
}
