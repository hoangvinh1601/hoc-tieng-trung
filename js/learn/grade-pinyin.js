'use strict';

/* pinyin grading: per expected syllable, compare letters and tone (numbers or marks accepted) */
function gradePy(input, w) {
  const marks = { '̄': 1, '́': 2, '̌': 3, '̀': 4 };
  const letters = []; const tones = {};
  for (const c of input.normalize('NFD').toLowerCase()) {
    if (/[a-z]/.test(c)) letters.push(c === 'v' ? 'ü' : c);
    else if (c === '̈' && letters.length) letters[letters.length - 1] = 'ü';
    else if (marks[c]) tones[letters.length - 1] = marks[c];
    else if (/[0-5]/.test(c) && letters.length) tones[letters.length - 1] = +c;
  }
  const exp = w.y.map(s => ({ l: s.normalize('NFD').replace(/[̄́̌̀]/g, '').replace(/ü/g, 'ü').normalize('NFC'), t: tn(s) }));
  const han = [...w.t].filter(isHan);
  const L = letters.join(''), E = exp.map(e => e.l).join('');
  const norm = s => s.replace(/ü/g, 'u');
  if (norm(L) !== norm(E)) return { res: false, msg: explainPy(input, w) };
  let pos = 0, missing = 0; const wrong = [];
  exp.forEach((e, k) => {
    let got = null; for (let i = pos; i < pos + e.l.length; i++) if (tones[i] != null) got = tones[i];
    pos += e.l.length;
    if (e.t === 5) return;
    const alt = han[k] === '不' ? 4 : han[k] === '一' ? 1 : e.t;
    if (got == null || got === 5 || got === 0) missing++; else if (got !== e.t && got !== alt) wrong.push({ k, got });
  });
  if (wrong.length) return { res: false, msg: explainPy(input, w, wrong) };
  if (missing) return { res: 'mid', msg: '<p class="small">Đúng âm, còn thiếu thanh điệu. Gõ số 1–4 ngay sau mỗi âm (ni3 → nǐ) hoặc bấm nút dấu.</p>' };
  return { res: true, msg: '' };
}

