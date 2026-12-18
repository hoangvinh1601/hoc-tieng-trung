'use strict';
/* ---------- cultivation: realm by lessons done, breakthrough exam, word and lesson mastery, mistake penalties ----------
   Names come from MODES[mode].cg, so each story tells the same rules in its own words. */
const CG_AT = [0, 10, 25, 45, 70, 100, 140, 190, 250, 320, 400, 490, 590, 700, 820, 950]; // lessons needed to reach each major realm
const worldOf = i => cgx().worlds.reduce((n, [at, w]) => i >= at ? w : n, '');
const MW = [0, 3, 6, 10, 15, 20, 30]; // word mastery: rounds of study + right answers
const ML = [0, 1, 2, 3, 5, 8];        // lesson mastery: times the lesson was finished
const WRONG_DROP = 10, WRONG_MAD = 15, CURE = 3, EXAM_PASS = 80, FIGHT_PASS = 70;
const cgx = () => TH().cg;
const lvOf = (n, at) => at.reduce((k, t, i) => n >= t ? i : k, 0);
const lessonsDone = () => Object.keys(st.done).length + Object.values(st.hsk || {}).reduce((a, s) => a + s.p.length, 0);
const wLv = id => { const r = st.wd[id]; return r ? lvOf(r.m ?? r.r, MW) : 0; };
const lLv = key => st.done[key] ? lvOf(st.lc[key] || 1, ML) : 0;
const madWords = () => ALLW.filter(w => (st.wd[w.id] || {}).th);

function realm() {
  const n = lessonsDone(), can = lvOf(n, CG_AT), i = Math.min(can, st.cg || 0), c = cgx(), lo = CG_AT[i], hi = CG_AT[i + 1];
  if (can > i) return { i, n, name: `${c.realms[i]} · ${c.peak}`, pct: 100, exam: i + 1 };
  if (hi == null) return { i, n, name: `${c.realms[i]} · ${c.sub[2]}`, pct: 100 };
  const f = (n - lo) / (hi - lo);
  return { i, n, name: `${c.realms[i]} · ${c.sub[Math.min(2, Math.floor(f * 3))]}`, pct: f * 100, left: hi - n };
}

// Called from rec() after every graded answer. Returns a note for the feedback panel, or ''.
function train(id, r, ok) {
  const c = cgx(), w = W[id] || ALLW.find(x => x.id === id), nm = w ? `<span class="zh">${txt(w)}</span>` : 'Từ này';
  const note = (h, cls = '') => `<div class="cgnote ${cls}">${h}</div>`, before = lvOf(r.m, MW);
  if (ok) {
    r.m++; r.c = (r.c || 0) + 1;
    if (r.th && r.c >= CURE) { r.th = 0; r.e = 0; r.dr = 0; return note(`${nm} đúng ${CURE} lần liền, đã thoát ${c.mad.toLowerCase()}.`, 'good'); }
    const up = lvOf(r.m, MW);
    return up > before ? note(`${nm} lên <b>${c.ladder[up]}</b>.`, 'good') : '';
  }
  r.c = 0; r.e = (r.e ?? r.w - 1) + 1;
  if (r.e >= WRONG_MAD && !r.th) { r.th = 1; return note(`<b>${c.mad}:</b> ${nm} đã sai ${r.e} lần. Từ này sẽ quay lại mỗi ngày trong Ôn tập và Bài hôm nay. Trả lời đúng ${CURE} lần liền hoặc thắng ${c.fight.toLowerCase()} để thoát.`, 'bad'); }
  if (r.e >= WRONG_DROP && !r.dr) { r.dr = 1; r.m = MW[Math.max(0, before - 1)]; return note(`<b>${c.wrong}:</b> ${nm} đã sai ${r.e} lần, tụt xuống ${c.ladder[lvOf(r.m, MW)]}.`, 'bad'); }
  return '';
}

const mTag = id => { const l = wLv(id), th = (st.wd[id] || {}).th; return `<span class="mtag l${l}${th ? ' mad' : ''}">${th ? cgx().mad : cgx().ladder[l]}</span>`; };
function wordMastery(id) {
  const r = st.wd[id]; if (!r) return '';
  const l = wLv(id), nx = MW[l + 1], pts = r.m ?? r.r;
  return `<p class="small">${mTag(id)} ${nx ? `Luyện thêm ${nx - pts} lần để lên ${cgx().ladder[l + 1]}.` : ''} Đúng ${r.r}, sai ${r.w}.</p>`;
}

// Realm card on the path page and in the character window; madCard on the review page.
function realmCard() {
  const r = realm(), c = cgx();
  const sub = r.exam ? `${c.bottle}. Vượt bài thi để lên ${c.realms[r.exam]}.` : r.left ? `Học thêm ${r.left} bài để lên ${c.realms[r.i + 1]}.` : `${c.title} cao nhất hiện có.`;
  return `<div class="card cgcard"><span class="seal zh" aria-hidden="true">${st.set.mode === 'vd' ? '階' : '境'}</span><div class="cgmain"><span class="small mute">${worldOf(r.i)} · ${c.title} · ${r.n} bài đã học</span><b>${r.name}</b>
    <div class="rbar soft" role="img" aria-label="Tiến độ ${Math.round(r.pct)}%"><i style="width:${r.pct}%"></i></div><span class="small">${sub}</span>
    <div class="row">${r.exam ? `<button class="btn" data-cg="exam">${c.exam}</button>` : ''}<button class="chipbtn" data-cg="info">Cách tính</button></div></div></div>`;
}
function madCard() {
  const c = cgx(), mad = madWords().length;
  return mad ? `<div class="card madcard"><b>${c.mad}: ${mad} từ</b><span class="small">Những từ sai từ ${WRONG_MAD} lần trở lên. Luyện tăng cường hoặc vào trận để thoát.</span>
    <div class="row"><button class="btn alt" data-cg="boost">${c.boost}</button><button class="btn" data-cg="fight">${c.fight}</button></div></div>` : '';
}
const cgCard = () => realmCard() + madCard();

// After a set: a line when the realm or the lesson mastery went up.
function cgSummary(r0, les) {
  const r1 = realm(), c = cgx(), out = [];
  if (r1.exam && !r0.exam) out.push(`${c.bottle}! Vào trang Hành trình để ${c.exam.toLowerCase()} lên ${c.realms[r1.exam]}.`);
  else if (r1.name !== r0.name) out.push(`${c.title}: ${r1.name}.`);
  if (les) { const n = st.lc[les.key], l = lLv(les.key); if (n === ML[l]) out.push(`Bài này đạt ${c.ladder[l]} (học ${n} lần).`); }
  return out.map(t => `<p class="cgline">${t}</p>`).join('');
}

const uniq = ws => [...new Map(ws.map(w => [w.id, w])).values()];
function cgExam() {
  const r = realm(), c = cgx(); if (!r.exam) return;
  const k = known(), ws = uniq([...shuffle(weakWords().slice(0, 4)), ...shuffle(k.length >= 8 ? k : poolWords('learned'))]).slice(0, 12);
  const kinds = ['meaning', 'listen', 'listenChar', 'ime', 'typeChar'];
  runSet(`${c.exam}: ${c.realms[r.exam]}`, shuffle([...ws.map((w, i) => quiz(w, kinds[i % kinds.length])), G.tone(), G.tone(), G.tone()]), {
    boss: true, timed: true, retry: cgExam,
    onDone: pct => { if (pct >= EXAM_PASS) st.cg = r.exam; },
    end: pct => pct >= EXAM_PASS ? c.up(c.realms[r.exam]) : `${c.fail} (cần đúng ${EXAM_PASS}%)`,
  });
}
function cgFight() {
  const c = cgx(), ws = uniq([...madWords(), ...weakWords()]).slice(0, 8);
  if (!ws.length) return toast(`Chưa có ${c.foe}. Từ nào sai nhiều sẽ hiện ở đây.`);
  const k = ['meaning', 'listen', 'ime', 'listenChar'];
  runSet(c.fight, shuffle(ws.flatMap((w, i) => [quiz(w, k[i % 4]), quiz(w, k[(i + 2) % 4])])), { timed: true,
    boss: true, retry: cgFight,
    onDone: pct => { if (pct < FIGHT_PASS) return; st.ach.tamma = st.ach.tamma || Date.now(); ws.forEach(w => Object.assign(st.wd[w.id], { th: 0, e: 0, dr: 0 })); },
    end: pct => pct >= FIGHT_PASS ? c.win : `${c.lose} (cần đúng ${FIGHT_PASS}%)`,
  });
}
function cgBoost() {
  const ws = madWords().slice(0, 8);
  runSet(cgx().boost, shuffle(ws.flatMap(w => [quiz(w, 'meaning'), quiz(w, 'listen'), quiz(w, 'ime')])));
}
function cgInfo() {
  const c = cgx(), ks = known(), cnt = MW.map((_, i) => ks.filter(w => wLv(w.id) === i).length);
  openDlg(`<h3>${c.title} và độ thuần thục</h3>
   <p><b>${c.title}.</b> Mỗi bài trên Hành trình hoặc gói HSK học xong tính là 1 bài. Mỗi bậc chia ${c.sub.join(', ')}. Đủ bài thì ${c.bottle.toLowerCase()}: phải ${c.exam.toLowerCase()} (15 câu, có tính giờ, ${3} ${tx('life')}, đúng từ ${EXAM_PASS}%) mới lên bậc mới.</p>
   <div class="cgtable">${c.realms.map((n, i) => `${c.worlds.some(([at]) => at === i) ? `<b>${worldOf(i)}</b>` : ''}<span>${n}</span><span>${CG_AT[i]} bài</span>`).join('')}</div>
   <p><b>Độ thuần thục từng từ.</b> Mỗi lần học thẻ từ hoặc trả lời đúng là 1 lần luyện.</p>
   <div class="cgtable">${c.ladder.map((n, i) => `<span>${n}</span><span>${MW[i]}+ lần · ${cnt[i]} từ</span>`).join('')}</div>
   <p><b>Độ thuần thục từng bài.</b> Tính theo số lần học xong bài: ${c.ladder.slice(1, ML.length).map((n, i) => `${n} ${ML[i + 1]} lần`).join(', ')}.</p>
   <p><b>Khi sai nhiều.</b> Một từ sai ${WRONG_DROP} lần: ${c.wrong.toLowerCase()}, tụt một bậc. Sai ${WRONG_MAD} lần: ${c.mad.toLowerCase()}, từ đó quay lại mỗi ngày trong Ôn tập và Bài hôm nay. Trả lời đúng ${CURE} lần liền, hoặc thắng ${c.fight.toLowerCase()} (đúng từ ${FIGHT_PASS}%), là thoát.</p>`);
}
const CG_ACT = { exam: cgExam, fight: cgFight, boost: cgBoost, info: cgInfo };
