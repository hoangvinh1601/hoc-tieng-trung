'use strict';
/* ---------- lesson makers ---------- */
const allSnd = g => g.flatMap(x => x.items);
const L0 = {
  tones: () => [introCard('Thanh điệu', INTRO.tone), ...TONES.map(toneCard), tipCard('t4', 'tn'), ...Array.from({ length: 6 }, G.tone)],
  ear: () => [...Z.toneSets.map(s => T.card('So sánh thanh', `<p class="txt">Bấm từng ô để nghe. Cùng âm, khác thanh là khác nghĩa.</p>${tsetHtml(s)}`)), tipCard('t0', 't3'), ...Array.from({ length: 8 }, G.tone)],
  sandhi: () => { const egs = Z.sandhi.flatMap(s => s.eg); return [introCard('Biến điệu', 'Biến điệu là khi một thanh đổi cách đọc vì đứng cạnh thanh khác. Pinyin vẫn viết thanh gốc, trừ 不 và 一 thường viết theo cách đọc.'),
    ...Z.sandhi.map(s => T.card('Biến điệu', `<div class="card gram" style="text-align:left"><h3>${s.title}</h3><p class="small">${s.ex}</p>${s.eg.map(egRow).join('')}</div>`)), tipCard('s33', 'sbu'), ...sample(egs, 4).map(e => G.egMeaning(e, egs))]; },
  ini: () => [introCard('Pinyin', INTRO.ini), ...Z.initials.map(g => T.card('Phụ âm đầu', sndHtml(g))), tipCard('curl', 'asp', 'jqx'), ...Array.from({ length: 6 }, () => G.sound(allSnd(Z.initials)))],
  fin: () => [introCard('Pinyin', INTRO.fin), ...Z.finals.map(g => T.card('Vần', sndHtml(g))), tipCard('zi', 'iu', 'nng'), ...Array.from({ length: 6 }, () => G.sound(allSnd(Z.finals)))],
  str: () => [introCard('Nét chữ', INTRO.str), ...Z.strokes.map(strokeCard), tipCard('s1', 's4'), ...sample(Z.strokes, 3).map(s => G.drawC(s.c, `nét ${s.v.toLowerCase()}`))],
  rule: () => [...Z.rules.map(ruleCard), ...sample(Z.rules, 3).map(r => G.drawC(r.c, `chữ ${r.c}`))],
  rad: () => [introCard('Bộ thủ', INTRO.rad), ...Z.radicals.map(radCard), tipCard('r0', 's3'), ...sample(Z.radicals, 5).map(G.radical)],
};
function mkWords(ws) {
  const out = [];
  ws.forEach((w, i) => {
    out.push(T.word(w));
    if (i % 2 || i === ws.length - 1) out.push((i % 4 < 2 ? G.meaning : G.listen)(ws[i - Math.floor(rnd() * (1 + i % 2))]));
  });
  const tid = charTip(ws.map(w => w.t).join('')); if (tid) out.push(tipCard(tid));
  return out.concat(sample(ws, 5).map((w, j) => quiz(w, ['listenChar', 'meaning', 'pinyin', 'ime', 'draw'][j])));
}
function mkSents(l) {
  const ss = l.ss || l.sents.map(i => SN[i]);
  const tids = [...new Set(ss.flatMap(x => sentTips(x.t)))].slice(0, 2);
  return [...l.grammar.map(g => T.gram(Z.grammar[g])), ...ss.map(T.sent), ...(tids.length ? [tipCard(...tids)] : []),
    ...shuffle([...sample(ss, 3).map(G.sentMeaning), G.blank(pick(ss)), ...sample(ss.filter(orderable), 2).map(G.order)]), G.speak(pick(ss), 'read')];
}
function mkUnit(l) {
  const ws = l.words.map(i => W[i]), ss = l.ss || l.sents.map(i => SN[i]), r = Z.readings.find(x => x.u === l.id);
  return [...sample(ws, 6).map((w, j) => quiz(w, QZ[j % QZ.length])), ...sample(ss.filter(orderable), 1).map(G.order), G.speak(pick(ss), 'trans'), ...(r ? G.read(r).slice(0, 2) : [])];
}

/* ---------- path: levels → units → lessons ---------- */
const WKEY = {}; // word id → key of the lesson that teaches it (a later lesson re-testing it counts for that one too)
function unitLs(l) { return [
  ...chunk(l.words).map((ws, i, a) => (ws.forEach(id => { WKEY[id] = WKEY[id] || `${l.id}w${i}`; }), { key: `${l.id}w${i}`, name: a.length > 1 ? `Từ mới ${i + 1}` : 'Từ mới', make: () => mkWords(ws.map(id => W[id])) })),
  { key: `${l.id}s`, name: 'Mẫu câu và ngữ pháp', make: () => mkSents(l) },
  { key: `${l.id}r`, get name() { return tx('boss'); }, make: () => mkUnit(l) }]; }
const hskFor = xs => Promise.all([...new Set(xs.map(x => x.u.hsk).filter(h => h && !HSK[h]))].map(loadHsk));
const chunk = a => { const k = Math.ceil(a.length / 7), n = Math.ceil(a.length / k); return Array.from({ length: k }, (_, i) => a.slice(i * n, i * n + n)); };
const LEVELS = [{ name: 'Cấp 0 · Nhập môn', units: LANG.l0 || [
  { id: 'zt', name: 'Thanh điệu', goal: 'Nghe và nhận ra 4 thanh.', ls: [['tones', '4 thanh điệu'], ['ear', 'Nghe phân biệt thanh'], ['sandhi', 'Biến điệu']] },
  { id: 'zp', name: 'Pinyin', goal: 'Đọc được phiên âm.', ls: [['ini', 'Phụ âm đầu'], ['fin', 'Vần']] },
  { id: 'zs', name: 'Nét chữ Hán', goal: 'Viết đúng thứ tự nét, hiểu bộ thủ.', ls: [['str', '8 nét cơ bản'], ['rule', 'Thứ tự nét'], ['rad', 'Bộ thủ']] },
].map(u => Object.assign(u, { ls: u.ls.map(([k, name]) => ({ key: 'z' + k, name, make: L0[k] })) })) }];
(LANG.levels || [[1, 'Cấp 1 · Giao tiếp cơ bản'], [2, 'Cấp 2 · Cuộc sống hằng ngày'], [3, 'Cấp 3 · Gia đình, mua sắm, cuối tuần']]).forEach(([lv, name]) => LEVELS.push({ name, units: Z.lessons.filter(l => l.lv === lv).map(l => ({ id: l.id, name: l.name, goal: l.goal, ls: unitLs(l) })) }));
// stages 16+ (data/stages.js, tools/make_stages.py): HSK words, the 25 grammar points come back as review in pairs; words load per HSK level
const GK = Object.keys(Z.grammar);
(window.STAGES ? STAGES.tiers : []).forEach(([rt, rv, hs], t) => { const sub = `HSK ${hs.join('–')} · mở rộng vốn từ`;
  LEVELS.push({ name: rt, rn: { tt: [rt, sub], vd: [rv, sub] }, units: STAGES.units.slice(t * 10, t * 10 + 10).map(([hl, idx, tn, vn, npc], j) => {
    const n = t * 10 + j, g = [GK[n * 2 % GK.length], GK[(n * 2 + 1) % GK.length]], l = { id: `g${n}`, words: idx.map(i => `h${hl}_${i}`), grammar: g, ss: g.flatMap(k => Z.grammar[k].eg) };
    return { id: l.id, name: tn, goal: `HSK ${hl} · ${idx.length} từ mới`, hsk: hl, ls: unitLs(l), gen: m => { const nm = m.id === 'vd' ? vn : tn; return [nm, npc, ...m.gtx(m.npc[npc][0], nm, idx.length, hl)]; } }; }) }); });
let uNo = 0;
LEVELS.forEach((lv, i) => { lv.i = i; });
const ALL = LEVELS.flatMap(lv => lv.units.flatMap(u => {
  u.no = ++uNo; u.lv = lv;
  return u.ls.map((x, j) => Object.assign(x, { u, boss: j === u.ls.length - 1 }));
}));
const BYKEY = Object.fromEntries(ALL.map(x => [x.key, x]));
const firstOpen = () => ALL.find(x => !st.done[x.key]);
const isOpen = x => { const f = firstOpen(); return !f || !!st.done[x.key] || ALL.indexOf(x) <= ALL.indexOf(f); };
function runLesson(x, full) {
  if (!isOpen(x)) return toast('Học xong bài trước để mở bài này.');
  if (x.u.hsk && !HSK[x.u.hsk]) return hskFor([x]).then(() => runLesson(x, full)).catch(() => toast('Chưa tải được từ vựng, kiểm tra mạng rồi thử lại.'));
  rnd = Math.random;
  const n = st.lc[x.key] ?? (st.done[x.key] ? 1 : 0);
  if (n && !full) return runSet(`${x.name} · ôn lần ${n + 1}`, [T.card(`Ôn lần ${n + 1}`, `<p class="txt">Lần này ngắn hơn: chỉ hỏi lại từ và câu của bài, ưu tiên chỗ bạn hay sai, dạng câu hỏi đổi theo mỗi lần ôn.</p><button class="btn alt sm" data-full="${x.key}">Học lại đầy đủ từ đầu</button>`), ...reSet([x], n)], { les: x, boss: x.boss });
  const s = x.u.s, pre = [];
  if (x === x.u.ls[0]) pre.push(T.story(s.npc, s.intro, s.say));
  if (x.boss) pre.push(T.story(s.npc, s.boss, null, tx('boss')));
  runSet(x.name, [...pre, ...x.make()], { les: x, boss: x.boss });
}
// short, varied set from lessons already learned: weak words first, question type rotates with n
function reSet(xs, n = 0, per = 8) {
  const qs = xs.flatMap(x => x.make()).filter(e => e.type !== 'teach');
  const bad = w => { const r = st.wd[w.id] || {}; return (r.w | 0) * 2 - (r.r | 0) - wLv(w.id) * 2 + rnd(); };
  const ws = uniq(qs.map(e => e.w || W[e.wid]).filter(w => w && w.id)).sort((a, b) => bad(b) - bad(a));
  const ss = [...new Set(qs.map(e => e.sent || e.s).filter(s => s && s.t && s.v))];
  const k = n % QZ.length, kinds = [...QZ.slice(k), ...QZ.slice(0, k)];
  let out = ws.slice(0, Math.max(4, per - 2)).map((w, i) => quiz(w, kinds[i % kinds.length]))
    .concat(shuffle(ss).slice(0, 2).map((s, i) => (i + n) % 2 ? G.blank(s) : orderable(s) ? G.order(s) : G.sentMeaning(s)));
  if (out.length < 3) out = qs; // Level 0 lessons have no words: reuse their own drills
  return shuffle(out).slice(0, per);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-full]'); if (b) runLesson(BYKEY[b.dataset.full], true); });
applyMode();
