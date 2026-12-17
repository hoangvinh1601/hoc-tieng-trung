'use strict';
/* ---------- random ---------- */
let rnd = Math.random;
function seeded(str) { let h = 1779033703 ^ str.length; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), h = h << 13 | h >>> 19; return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
const pick = a => a[Math.floor(rnd() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const others = (x, list, key, n = 3) => { const seen = new Set([x[key]]); return shuffle(list).filter(y => !seen.has(y[key]) && seen.add(y[key])).slice(0, n); };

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
