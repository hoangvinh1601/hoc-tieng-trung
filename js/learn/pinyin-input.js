'use strict';
/* ---------- pinyin typing: tone numbers become tone marks as the learner types (ni3 → nǐ, lv4 → lǜ) ---------- */
const TONE_MARK = ['', '\u0304', '\u0301', '\u030C', '\u0300'];
const SYL_END = /(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[aeiouü]+(ng|n|r)?$/i;
// Mark one syllable: a or e takes the mark, then o in "ou", else the last vowel.
function markSyl(s, tone) {
  s = s.replace(/u:|v/gi, 'ü');
  if (!(tone >= 1 && tone <= 4)) return s;
  const low = s.toLowerCase();
  let i = low.search(/[ae]/);
  if (i < 0) i = low.indexOf('ou');
  if (i < 0) i = Math.max(...[...'iouü'].map(v => low.lastIndexOf(v)));
  return i < 0 ? s : (s.slice(0, i + 1) + TONE_MARK[tone] + s.slice(i + 1)).normalize('NFC');
}
// Replace every "letters + digit" with the marked syllable; only the syllable just before the digit changes.
const liveMark = v => v.replace(/([a-zü:]+)([0-5])/gi, (m, run, d) => {
  run = run.replace(/u:|v/gi, 'ü');
  const syl = run.match(SYL_END);
  return syl ? run.slice(0, syl.index) + markSyl(syl[0], +d) : m;
});
const toneKeys = () => `<div class="tkeys" role="group" aria-label="Thêm dấu thanh cho âm vừa gõ">${[1, 2, 3, 4].map(t => `<button type="button" class="tk t${t}" data-tk="${t}" aria-label="Thanh ${t}">${markSyl('a', t)}</button>`).join('')}<button type="button" class="tk" data-tk="v" aria-label="Chữ ü">ü</button></div>`;
// Wire an input: live marks while typing, tone buttons insert at the cursor.
function pinyinInput(inp, keys) {
  const apply = () => {
    const pos = inp.selectionStart ?? inp.value.length, before = liveMark(inp.value.slice(0, pos));
    const all = before + liveMark(inp.value.slice(pos));
    if (all !== inp.value) { inp.value = all; inp.setSelectionRange(before.length, before.length); }
  };
  inp.addEventListener('input', apply);
  keys.addEventListener('pointerdown', e => e.preventDefault()); // keep the phone keyboard open
  keys.addEventListener('click', e => {
    const b = e.target.closest('[data-tk]'); if (!b) return;
    const pos = inp.selectionStart ?? inp.value.length;
    inp.value = inp.value.slice(0, pos) + (b.dataset.tk === 'v' ? 'ü' : b.dataset.tk) + inp.value.slice(pos);
    inp.setSelectionRange(pos + 1, pos + 1); apply(); inp.focus();
  });
}
