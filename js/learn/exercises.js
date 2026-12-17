'use strict';
/* ---------- exercises ---------- */
const G = {
  tone: () => { const it = pick(Z.toneDrill); return { type: 'choice', kind: 'Nghe thanh điệu', q: 'Nghe rồi chọn thanh điệu', say: it.c, toneN: it.n,
    opts: [1, 2, 3, 4].map(n => ({ h: `<span class="t${n}">${toneSvg(n)}</span>${TONE_NAME[n]}`, ok: n === it.n, x: n })),
    ans: () => `<span class="zh">${ch(it)}</span> <b class="t${it.n}">${it.p}</b>` }; },
  listen: w => ({ type: 'choice', kind: 'Nghe', q: 'Nghe rồi chọn nghĩa đúng', say: w.t, wid: w.id,
    opts: shuffle([w, ...others(w, w.pool || Z.words, 'v')]).map(x => ({ h: x.v, ok: x === w, x })), ans: () => `<span class="zh">${rb(w)}</span> ${w.v}` }),
  listenChar: w => ({ type: 'choice', kind: 'Nghe', q: 'Nghe rồi chọn chữ đúng', say: w.t, wid: w.id,
    opts: shuffle([w, ...others(w, w.pool || Z.words, 't')]).map(x => ({ h: `<span class="zh">${txt(x)}</span>`, ok: x === w, x })), ans: () => `<span class="zh">${rb(w)}</span> ${w.v}` }),
  meaning: w => ({ type: 'choice', kind: 'Đọc', q: 'Từ này nghĩa là gì?', show: `<div class="zh">${txt(w)}</div>`, wid: w.id,
    opts: shuffle([w, ...others(w, w.pool || Z.words, 'v')]).map(x => ({ h: x.v, ok: x === w, x })), ans: () => `<span class="zh">${rb(w)}</span> ${w.v}${hvTxt(w)}` }),
  sentMeaning: s => ({ type: 'choice', kind: 'Nghe câu', q: 'Nghe rồi chọn nghĩa đúng', say: s.t, cols: 1, sent: s,
    opts: shuffle([s, ...others(s, Z.sents, 'v')]).map(x => ({ h: x.v, ok: x === s, x })), ans: () => `<span class="zh">${rb(s)}</span>` }),
  egMeaning: (e, pool) => ({ type: 'choice', kind: 'Nghe', q: 'Nghe rồi chọn nghĩa đúng', say: e.t, cols: 1, sent: e,
    opts: shuffle([e, ...others(e, pool, 'v')]).map(x => ({ h: x.v, ok: x === e, x })), ans: () => `<span class="zh">${rb(e)}</span>` }),
  sound: items => { const it = pick(items); return { type: 'choice', kind: 'Nghe âm', q: 'Nghe rồi chọn âm đúng', say: it.c, sound: it,
    opts: shuffle([it, ...others(it, items, 'k')]).map(x => ({ h: `<b style="font-size:24px">${x.k}</b>`, ok: x === it, x })),
    ans: () => `<span class="zh">${ch(it)}</span> <b class="t${tn(it.p)}">${it.p}</b>` }; },
  radical: r => ({ type: 'choice', kind: 'Bộ thủ', q: 'Bộ này mang nghĩa gì?', show: `<div class="zh">${rad(r)}</div>`, cols: 1, rad: r,
    opts: shuffle([r, ...others(r, Z.radicals, 'v')]).map(x => ({ h: x.v, ok: x === r, x })), ans: () => `Bộ ${r.n} (${r.hv}): ${r.v}` }),
  read: r => r.qs.map(q => ({ type: 'choice', kind: `Đọc hiểu · ${r.title}`, q: q.q, passage: r, cols: 1,
    opts: shuffle(q.o.map((o, j) => ({ h: o, ok: j === q.a }))), ans: () => q.o[q.a] })),
  pinyin: w => ({ type: 'pinyin', kind: 'Pinyin có dấu', w, time: 60 }), // pronunciation drill: new words and the Viết skill only
  ime: w => ({ type: 'ime', kind: 'Gõ pinyin, chọn chữ', w, time: 60 }),
  blank: s => { const c = Z.words.filter(w => LANG.find(w, s)); return c.length ? { type: LANG.ime ? 'ime' : 'spell', kind: 'Điền từ', w: pick(c), s, time: 60 } : G.sentMeaning(s); },
  typeChar: w => ({ type: 'typeChar', kind: 'Gõ chữ Hán', w, time: 90 }),
  draw: w => ({ type: 'draw', kind: 'Viết chữ', w, i: Math.floor(rnd() * [...w.t].length), time: 90 }),
  drawC: (c, label) => ({ type: 'draw', kind: 'Viết chữ', w: { t: c, s: c, v: label, p: '', y: [] }, i: 0, label, time: 90 }),
  speak: (s, mode) => ({ type: 'speak', kind: 'Nói', s, mode: mode || pick(['read', 'trans']), time: 45 }),
  order: s => ({ type: 'order', kind: 'Ghép câu', s, toks: tokens(s) }),
};
const QZ = ['meaning', 'listen', 'listenChar', 'ime', 'draw'];
const quiz = (w, k) => (k = (LANG.ex || {})[k] || k) && (k === 'draw' || k === 'ime') && (![...w.t].some(isHan) || (k === 'ime' && !w.p)) ? G.meaning(w) : G[k](w);
