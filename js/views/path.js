'use strict';
/* ---------- views ---------- */
const TABS = [['hoc', 'Hành trình', 'path'], ['luyen', 'Luyện tập', 'dumb'], ['on', 'Ôn tập', 'rev'], ['so-tay', 'Sổ tay', 'book'], ['ban', 'Giang hồ', 'users']];
const ghName = () => st.set.mode === 'vd' ? 'Đồng hành' : 'Giang hồ'; // the social tab's name follows the story mode
$('#tabs').innerHTML = TABS.map(([id, n, ic]) => `<a href="#${id}" data-tab="${id}">${ICON[ic]}<span>${n}</span></a>`).join('');
const OFF = [0, 52, 0, -52];
// first running campaign from js/config.js that the learner has not hidden
function campaignHtml() {
  const d = today(), c = APP.campaigns.find(x => x.from <= d && d <= x.to && !(st.set.hide || {})[x.id]);
  if (!c) return '';
  const link = c.link ? `<a class="btn alt" href="${encodeURI(c.link.url)}" target="_blank" rel="noopener">${c.link.label}</a>` : '';
  return `<div class="card camp"><div style="flex:1"><b>${c.title}</b><p class="small">${c.text}</p>${link}</div><button class="ib" data-camp="${c.id}" aria-label="Ẩn thông báo này">${ICON.x}</button></div>`;
}

function vLearn() {
  const nx = firstOpen(), n = st.act[today()] || 0, goal = st.set.goal, due = dueWords().length;
  const node = (x, i) => { const cls = st.done[x.key] ? 'done' : x === nx ? 'cur' : isOpen(x) ? 'open' : 'lock';
    const ic = cls === 'done' ? ICON.check : cls === 'lock' ? (x.boss ? ICON.flag : ICON.lock) : x.boss ? ICON.flag : cls === 'cur' ? ICON.star : ICON.book;
    return `<button class="node ${cls}${x.boss ? ' boss' : ''}" data-les="${x.key}" style="--x:${OFF[i % 4]}px" aria-label="${x.name}${cls === 'done' ? ', đã qua' : cls === 'lock' ? ', chưa mở' : ''}"><i>${ic}</i><span>${x.boss ? `${tx('boss')}: ${NPC[x.u.s.npc][0]}` : x.name}${cls === 'done' ? `<em class="lm">${cgx().ladder[lLv(x.key)]}</em>` : ''}</span></button>`; };
  const realmPct = lv => { const ls = lv.units.flatMap(u => u.ls); return [ls.filter(x => st.done[x.key]).length, ls.length]; };
  const cur = nx ? nx.u.lv : LEVELS[LEVELS.length - 1], [rd, rt] = realmPct(cur);
  return `${campaignHtml()}<div class="hello"><div class="ring" style="--p:${Math.min(100, n / goal * 100)}"><span>${Math.min(n, goal)}/${goal}</span></div>
    <div><b>${n >= goal ? tx('todayDone') : tx('today')}</b><span class="small mute">${n >= goal ? 'Luyện thêm nếu bạn muốn.' : `Còn ${goal - n} bài nữa`} · ${st.xp} ${tx('pts')}</span></div>
    ${due ? `<button class="duebtn" data-go="on">Ôn ${due} từ</button>` : ''}</div>${moCard()}${cgCard()}
   ${nx ? `<div class="next">${av(nx.u.s.npc, true)}<span class="lab">${cur.realm[0]} · ${tx('unit')} ${nx.u.s.ai}</span><h3>${nx.boss ? `${tx('boss')}: ${NPC[nx.u.s.npc][0]}` : nx.name}</h3>
     <div class="rbar" role="img" aria-label="${tx('bar')}: ${rd} trên ${rt} bài"><i style="width:${rd / rt * 100}%"></i></div><span class="small">${tx('bar')}: ${rd}/${rt} bài · mỗi bài 3–5 phút</span>
     <button class="btn wide" data-les="${nx.key}">${Object.keys(st.done).length ? tx('enter') : tx('start')}</button></div>`
     : `<div class="next"><h3>${tx('allDone')}</h3><span class="small">${tx('allDoneSub')}</span></div>`}
   ${nx && nx === ALL[0] ? `<p class="small center"><button class="chipbtn" data-skip0>${tx('skip0')}</button></p>` : ''}
   <div class="map">${LEVELS.map(lv => { const [d, t] = realmPct(lv);
     return `<div class="realm r${lv.i}"><b>${lv.realm[0]}</b><span class="small">${lv.realm[1]}</span><span class="cnt">${d}/${t}</span></div>${lv.units.map(u => { const dn = u.ls.filter(x => st.done[x.key]).length;
     return `<div class="uh ${nx && nx.u === u ? 'cur' : ''}">${av(u.s.npc)}<div style="flex:1"><b>${tx('unit')} ${u.no}: ${u.s.ai}</b><span class="small">${u.name}: ${u.goal}</span></div><span class="cnt">${dn}/${u.ls.length}</span></div><div class="nodes">${u.ls.map(node).join('')}</div>`; }).join('')}`; }).join('')}</div>
   ${LANG.id !== 'zh' ? '' : `<a class="card hskentry" href="en.html"><span class="seal" aria-hidden="true">En</span><span><b>Học thêm tiếng Anh</b><span class="small mute">Phát âm 44 âm IPA, 300 từ, ngữ pháp, đề viết và nói kiểu IELTS. Tiến độ riêng, cùng phong cách.</span></span>${ICON.go}</a>`}${LANG.id !== 'zh' ? '' : `<a class="card hskentry" href="#hsk"><span class="seal zh" aria-hidden="true">詞</span><span><b>${tx('more')}</b><span class="small mute">Kho từ HSK 1–9: 10.057 từ, học theo gói và thi thử từng cấp.</span></span>${ICON.go}</a>`}`;
}
