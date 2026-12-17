'use strict';
/* ---------- why an answer was wrong: short Vietnamese explanation + matching mẹo ---------- */
const INITS = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w'];
const bare = s => String(s || '').normalize('NFD').replace(/[̄́̌̀]/g, '').normalize('NFC').toLowerCase();
function splitSyl(syl) { const b = bare(syl), i = INITS.find(x => b.startsWith(x)) || ''; return { i, f: b.slice(i.length), t: tn(syl), s: syl }; }
const pairKey = (a, b) => [a, b].sort().join('|');
const INI_TIP = { 'z|zh': 'curl', 'c|ch': 'curl', 's|sh': 'curl', 'r|z': 'curl', 'l|r': 'curl', 'b|p': 'asp', 'd|t': 'asp', 'g|k': 'asp', 'j|q': 'asp', 'c|z': 'asp', 'ch|zh': 'asp',
  'ch|q': 'jqx', 'sh|x': 'jqx', 'j|zh': 'jqx', 'q|x': 'jqx', 'j|x': 'jqx', 'c|q': 'cts', 'c|s': 'cts', 'h|k': 'hkh', 'l|n': 'ln' };
const finTip = (a, b) => (a + b).includes('ng') && a.replace(/g$/, '') === b.replace(/g$/, '') ? 'nng'
  : /ü|v/.test(a + b) ? 'uu' : /ian/.test(a + b) ? 'ian' : /(^|[^i])e/.test(a + b) ? 'ue' : null;
const TONE_TIP = { 1: 't1', 2: 't2', 3: 't3', 4: 't5' };
const why = (lines, tips) => { const t = [...new Set(tips.filter(Boolean))].slice(0, 2);
  return lines.length || t.length ? `<div class="why">${lines.map(l => `<p>${l}</p>`).join('')}${t.map(id => tipHtml(id)).join('')}</div>` : ''; };
const sylName = s => `<b class="t${tn(s)}">${s}</b>`;

// compare one heard/typed syllable with the expected one; returns [sentence, tip id]
function sylDiff(got, exp, han) {
  const a = splitSyl(got), b = splitSyl(exp);
  if (bare(got) === bare(exp)) {
    if (a.t === b.t) return null;
    const sandhi = (han === '不' && a.t === 2) || (han === '一' && a.t !== 1) ? (han === '不' ? 'sbu' : 'syi') : null;
    return [`${han ? `Chữ ${han}: ` : ''}cần ${(TONE_NAME[b.t] || 'thanh nhẹ').toLowerCase()}, không phải ${(TONE_NAME[a.t] || 'thanh nhẹ').toLowerCase()}.`, sandhi || (a.t + b.t === 5 && a.t * b.t === 6 ? 'tn' : TONE_TIP[b.t])];
  }
  const parts = [];
  if (a.i !== b.i) parts.push(`phụ âm đầu <b>${b.i || '(không có)'}</b> chứ không phải <b>${a.i || '(không có)'}</b>`);
  if (a.f !== b.f) parts.push(`vần <b>${b.f}</b> chứ không phải <b>${a.f}</b>`);
  if (a.t !== b.t) parts.push(`${(TONE_NAME[b.t] || 'thanh nhẹ').toLowerCase()}`);
  const tip = a.i !== b.i ? INI_TIP[pairKey(a.i, b.i)] : a.f !== b.f ? (finTip(a.f, b.f) || (/^[zcsr]h?$/.test(b.i) && b.f === 'i' ? 'zi' : null)) : TONE_TIP[b.t];
  return [`${han ? `Chữ ${han} ` : ''}${sylName(exp)}: ${parts.join(', ')}.`, tip];
}
function pyDiff(gotY, expY, hanStr) {
  const han = [...(hanStr || '')].filter(isHan), out = [], tips = [];
  if (!gotY || gotY.length !== expY.length) return { out, tips };
  expY.forEach((e, k) => { const d = sylDiff(gotY[k], e, han[k]); if (d) { out.push(d[0]); tips.push(d[1]); } });
  return { out, tips };
}

/* multiple choice: ex = exercise, x = the option item the learner picked */
function explainChoice(ex, x) {
  if (x == null) return '';
  const w = ex.w || (ex.wid && W[ex.wid]), lines = [], tips = [];
  if (ex.toneN) { // tone drill
    lines.push(`Bạn chọn ${TONE_NAME[x].toLowerCase()}, nhưng đây là ${TONE_NAME[ex.toneN].toLowerCase()}.`);
    tips.push(x + ex.toneN === 5 && x * ex.toneN === 6 ? 'tn' : TONE_TIP[ex.toneN]); return why(lines, tips);
  }
  if (ex.sound) { // initial / final drill: x and ex.sound are {k, p, tip}
    lines.push(`Âm đúng là <b>${ex.sound.k}</b>: ${ex.sound.tip}`, `Còn <b>${x.k}</b> bạn chọn: ${x.tip}`);
    const a = x.k.replace(/^-/, ''), b = ex.sound.k.replace(/^-/, '');
    tips.push(INI_TIP[pairKey(a, b)] || finTip(a, b)); return why(lines, tips);
  }
  if (ex.rad) { lines.push(`Bộ <span class="zh">${rad(ex.rad)}</span> (${ex.rad.hv}) nghĩa là “${ex.rad.v}”, có trong <span class="zh">${ex.rad.eg}</span>. Bạn chọn “${x.v}” là nghĩa của bộ <span class="zh">${rad(x)}</span>.`);
    tips.push(['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8'].find(id => TIP[id].t.includes(ex.rad.f))); return why(lines, tips); }
  if (typeof x === 'string') return why([`Đáp án đúng là <b>${esc(String(ex.who || ''))}</b>. Xem lại tên người nói ở đầu mỗi lượt.`], []);
  if (!x.t) return '';
  if (ex.sent) { // sentence meaning: name the key word the learner missed
    const key = Z.words.filter(v => ex.sent.t.includes(v.t) && !x.t.includes(v.t)).sort((a, b) => b.t.length - a.t.length)[0];
    lines.push(`Nghĩa bạn chọn là của <span class="zh">${rb(x)}</span>.`);
    if (key) lines.push(`Từ khóa giúp phân biệt: <span class="zh">${rb(key)}</span> = ${key.v}.`);
    return why(lines, [charTip(ex.sent.t)]);
  }
  if (!w || x.t === w.t) return '';
  if (ex.gap) lines.push(`<span class="zh">${rb(x)}</span> nghĩa là “${x.v}”, không hợp chỗ trống này; cần <span class="zh">${rb(w)}</span> (${w.v}).`);
  else if (ex.say) lines.push(`Bạn nghe thành <span class="zh">${rb(x)}</span> (${x.v}). Từ đúng: <span class="zh">${rb(w)}</span> (${w.v}).`);
  else lines.push(`“${x.v}” là nghĩa của <span class="zh">${rb(x)}</span>. Từ này <span class="zh">${rb(w)}</span> nghĩa là “${w.v}”.`);
  const same = [...w.t].filter(c => isHan(c) && x.t.includes(c));
  if (same.length) lines.push(`Hai từ cùng có chữ <span class="zh">${same.join('')}</span>; nhìn kỹ chữ còn lại.`);
  if (ex.say && x.y && w.y) {
    if (x.y.map(bare).join() === w.y.map(bare).join()) lines.push('Hai từ đọc gần như nhau, chỉ khác thanh điệu. Nghe kỹ đường lên xuống của giọng.');
    const near = x.y.length === w.y.length && x.y.filter((y, i) => bare(y) !== bare(w.y[i])).length <= 1;
    if (near) { const d = pyDiff(x.y, w.y, w.t); lines.push(...d.out.slice(0, 2)); tips.push(...d.tips); }
  }
  if (w.hv) lines.push(`Nhớ qua Hán Việt: <span class="zh">${txt(w)}</span> đọc là “${w.hv}”.`);
  tips.unshift(charTip(w.t));
  return why(lines, tips);
}

/* pinyin typing: called by gradePy for the message */
function explainPy(input, w, wrongTones) {
  const L = bare(input).replace(/v/g, 'ü').replace(/[^a-zü]/g, ''), E = w.y.map(bare).join('');
  const typed = input.trim().split(/[\s'·-]+|(?<=[0-5])/).map(s => s.trim()).filter(s => /[a-zü]/i.test(s));
  const lines = [], tips = [];
  if (!input.trim()) return why([`Đáp án: ${pyc(w.p)}.`], ['mark']);
  if (wrongTones) {
    wrongTones.forEach(({ k, got }) => lines.push(`Chữ ${[...w.t].filter(isHan)[k] || ''} ${sylName(w.y[k])}: cần ${TONE_NAME[tn(w.y[k])].toLowerCase()}, bạn gõ ${got ? 'thanh ' + got : 'chưa có thanh'}.`));
    const k0 = wrongTones[0], t = tn(w.y[k0.k]), next = w.y[k0.k + 1] && tn(w.y[k0.k + 1]);
    tips.push(t === 3 && next === 3 && k0.got === 2 ? 's33' : TONE_TIP[t]);
    if (t === 3 && next === 3 && k0.got === 2) lines.push('Bạn gõ theo cách đọc. Pinyin vẫn viết thanh gốc, chỉ khi đọc mới đổi.');
    return why(lines, tips);
  }
  lines.push(`Bạn gõ <b>${esc(input.trim())}</b>, đáp án là ${pyc(w.p)}.`);
  const sub = (s, re, r) => s.replace(re, r);
  if (sub(L, /([zcs])h/g, '$1') === sub(E, /([zcs])h/g, '$1')) tips.push('curl');
  else if (sub(L, /ng/g, 'n') === sub(E, /ng/g, 'n')) tips.push('nng');
  else if (sub(L, /iou|uei|uen/g, m => ({ iou: 'iu', uei: 'ui', uen: 'un' })[m]) === E) tips.push('iu');
  else if (sub(L, /l/g, 'n') === sub(E, /l/g, 'n')) tips.push('ln');
  else if (L.replace(/^y|^w/, '') === E.replace(/^y|^w/, '')) tips.push('yw');
  else if (sub(L, /ü/g, 'u') === sub(E, /ü/g, 'u')) tips.push('jqxu');
  else if (typed.length === w.y.length) { const d = pyDiff(typed.map(s => s.replace(/[0-5]$/, '')), w.y, w.t); lines.push(...d.out.slice(0, 2)); tips.push(...d.tips); }
  return why(lines, tips);
}

/* typing characters: wrong homophone or look-alike */
let CHPY = null;
const charPy = c => { if (!CHPY) { CHPY = new Map(); ALLW.forEach(w => [...w.t].filter(isHan).forEach((h, i) => { if (w.y && w.y[i] && !CHPY.has(h)) CHPY.set(h, w.y[i]); [...(w.s || '')].filter(isHan).forEach((s, j) => { if (j === i && w.y[i] && !CHPY.has(s)) CHPY.set(s, w.y[i]); }); })); } return CHPY.get(c); };
function explainChar(v, w) {
  if (!v) return why([`Đáp án: <span class="zh">${rb(w)}</span>. Bật bộ gõ tiếng Trung, gõ pinyin ${w.y.map(bare).join('')} rồi chọn chữ.`], []);
  const got = [...v], exp = [...txt(w)].filter(isHan), lines = [`Bạn gõ <span class="zh">${esc(v)}</span>, đáp án là <span class="zh">${rb(w)}</span>.`], tips = [];
  if (got.length !== exp.length) lines.push(got.length < exp.length ? 'Còn thiếu chữ.' : 'Thừa chữ.');
  else got.forEach((c, i) => { if (c === exp[i] || c === [...w.t].filter(isHan)[i] || c === [...w.s].filter(isHan)[i]) return;
    const p = charPy(c), same = p && bare(p) === bare(w.y[i]);
    lines.push(same ? `<span class="zh">${esc(c)}</span> và <span class="zh">${exp[i]}</span> cùng đọc ${bare(w.y[i])}: bộ gõ chọn nhầm chữ đồng âm, nhìn kỹ mặt chữ trước khi chọn.`
      : `Chữ thứ ${i + 1} phải là <span class="zh">${exp[i]}</span> (${w.y[i]}), không phải <span class="zh">${esc(c)}</span>${p ? ` (${p})` : ''}.`);
    tips.push(charTip(c + exp[i])); });
  return why(lines, tips);
}

/* sentence order: show the learner's order and the rule that fits */
function sentTips(s) {
  const tips = [];
  if (/今天|明天|昨天|現在|现在|早上|晚上|下午|上午|週末|周末|每天/.test(s)) tips.push('g1');
  if (/在/.test(s)) tips.push('g6');
  if (/嗎|吗/.test(s)) tips.push('g2');
  if (/什麼|什么|哪|誰|谁|幾|几|多少|怎麼|怎么/.test(s)) tips.push('g3');
  if (/的/.test(s)) tips.push('h2');
  if (/了/.test(s)) tips.push('g5');
  if (/[個个本張张條条件位雙双杯輛辆隻只把]/.test(s)) tips.push('m1');
  return tips;
}
function explainOrder(got, ex) {
  const tips = sentTips(ex.s.t); if (!tips.length) tips.push('g1');
  const first = got.findIndex((t, i) => t !== ex.toks[i].t);
  return why([got.length ? `Bạn xếp: <span class="zh">${got.join(' ')}</span>.` : '', first >= 0 ? `Từ thứ ${first + 1} phải là <span class="zh">${ex.toks[first].t}</span>.` : ''].filter(Boolean), tips);
}
function explainIme(x, w) {
  const tw = `<span class="zh">${txt(w)}</span>`;
  if (!x) return why([`Gõ <b>${LANG.key(w.p)}</b> (${pyc(w.p)}) rồi chọn ${tw}: ${w.v}.`], []);
  const tx2 = `<span class="zh">${txt(x)}</span> (${pyc(x.p)})`;
  return LANG.key(x.p) === LANG.key(w.p)
    ? why([`${tx2} nghĩa là “${x.v}”: cùng cách gõ nhưng khác nghĩa.`, `Từ cần tìm là ${tw}: ${w.v}. Khi gõ tiếng Trung, luôn chọn chữ theo nghĩa.`], [])
    : why([`Bạn chọn ${tx2}: ${x.v}.`, `${tw} gõ là <b>${LANG.key(w.p)}</b> (${pyc(w.p)}).`], []);
}
