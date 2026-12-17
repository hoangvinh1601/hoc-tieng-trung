'use strict';
/* ---------- random ---------- */
let rnd = Math.random;
function seeded(str) { let h = 1779033703 ^ str.length; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), h = h << 13 | h >>> 19; return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
const pick = a => a[Math.floor(rnd() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
// Wrong options that look or sound like the answer: same lesson, shared characters or syllables, similar spelling.
const sylBare = p => (p || '').normalize('NFD').replace(/[\u0300-\u036f\d]/g, '').toLowerCase();
function simil(x, y) {
  if (!x.t || !y.t) return 0;
  let s = (x.l && x.l === y.l ? 3 : 0) + ([...x.t].length === [...y.t].length ? 1 : 0);
  if (LANG.ime) {
    s += [...y.t].filter(c => isHan(c) && x.t.includes(c)).length * 3;
    const a = (x.y || []).map(sylBare), b = (y.y || []).map(sylBare);
    s += b.filter(v => a.includes(v)).length * 2 + (a[0] && a[0] === b[0] ? 2 : 0);
  } else {
    const a = x.t.toLowerCase(), b = y.t.toLowerCase();
    s += (a[0] === b[0] ? 1 : 0) + (a.slice(0, 2) === b.slice(0, 2) ? 2 : 0) + (a.slice(-2) === b.slice(-2) ? 1 : 0);
  }
  return s;
}
const others = (x, list, key, n = 3) => {
  const seen = new Set([x[key]]), sc = new Map(list.map(y => [y, simil(x, y) + rnd() * 3]));
  return [...list].sort((a, b) => sc.get(b) - sc.get(a)).filter(y => y !== x && (!x.t || y.t !== x.t) && !seen.has(y[key]) && seen.add(y[key])).slice(0, n);
};

/* ---------- sentence tiles ---------- */
const WT = Z.words.map(w => w.t).filter(t => [...t].every(isHan)).sort((a, b) => b.length - a.length);
function tokens(s) {
  if (!LANG.ime) return s.t.replace(/[.,!?;:"“”]/g, '').split(/\s+/).filter(Boolean).map(t => ({ t, s: t }));
  const cs = [...s.t], ss = [...s.s], out = []; let i = 0, k = 0;
  while (i < cs.length) {
    if (!isHan(cs[i])) { i++; continue; }
    const rest = cs.slice(i).join(''), m = WT.find(x => rest.startsWith(x)) || cs[i], n = [...m].length;
    out.push({ t: m, s: ss.slice(i, i + n).join(''), y: s.y.slice(k, k + n) }); i += n; k += n;
  }
  return out;
}
const orderable = s => /[a-zà-ỹ]/i.test(s.v) && tokens(s).length >= 3 && tokens(s).length <= 8;
