'use strict';
/* ---------- "Rừng của tôi": every word in Kho của tôi is a seed ----------
   A plant's stage follows its word's mastery (wLv), so any study of the word (Kho của tôi, Ôn tập, practice) grows it.
   A word left past its review day by 3+ days dries out until reviewed. "Chăm rừng" = 3 words a round, like the pet and linh mộc. */
const FK = ['hoa', 'cây gỗ', 'cây ăn quả'];
const FST = ['Hạt giống', 'Nảy mầm', 'Cây con', 'Cây non', 'Trưởng thành', 'Ra hoa'];
const FEND = ['Nở rộ', 'Cổ thụ', 'Kết trái'];
const fKind = id => [...id].reduce((a, c) => a + c.charCodeAt(0), 0) % 3;
const fStage = id => st.wd[id] || st.sr[id] ? Math.min(6, 1 + wLv(id)) : 0;
const fDry = id => { const s = st.sr[id]; return !!s && s.due < dayN() - 2; };
const fName = id => { const s = fStage(id); return s === 6 ? FEND[fKind(id)] : FST[s]; };

function plantSvg(id) {
  const s = fStage(id), k = fKind(id), lf = fDry(id) ? '#c9b458' : '#4caf6e', lf2 = fDry(id) ? '#d8c77a' : '#6cc68a';
  const soil = '<ellipse cx="20" cy="44" rx="15" ry="3.5" fill="#a5824a"/>';
  if (!s) return `${soil}<ellipse cx="20" cy="41.5" rx="3.5" ry="2.5" fill="#7a5a2f"/>`;
  if (s === 1) return `${soil}<path d="M20 43v-7" stroke="${lf}" stroke-width="2"/><path d="M20 37q-6-1-6-6q6 0 6 6q0-6 6-6q0 5-6 6" fill="${lf2}"/>`;
  const h = 6 + s * 4, top = 43 - h, cr = 2 + s * 1.7;
  const dots = (c, n, r) => Array.from({ length: n }, (_, i) => `<circle cx="${20 + Math.cos(i * 2.4) * cr * .65}" cy="${top + Math.sin(i * 2.4) * cr * .55}" r="${r}" fill="${c}"/>`).join('');
  if (k === 0) { // flower: stem, leaves, bud then blooms
    const bloom = s >= 4 ? `${dots('#f7a8c4', s === 6 ? 7 : s, 2.6)}<circle cx="20" cy="${top}" r="2.4" fill="#f2c230"/>` : `<ellipse cx="20" cy="${top}" rx="2.5" ry="3.5" fill="#e98bb0"/>`;
    return `${soil}<path d="M20 43V${top}" stroke="${lf}" stroke-width="2"/><path d="M20 ${43 - h / 2}q-7-1-7-6q7 0 7 6q0-6 7-6q0 5-7 6" fill="${lf2}"/>${bloom}`;
  }
  const crown = `<circle cx="20" cy="${top}" r="${cr}" fill="${k === 1 && s === 6 ? '#2f8a52' : lf}"/><circle cx="${20 - cr * .5}" cy="${top + 3}" r="${cr * .6}" fill="${lf2}"/><circle cx="${20 + cr * .5}" cy="${top + 3}" r="${cr * .6}" fill="${lf2}"/>`;
  const fruit = k === 2 && s >= 5 ? dots(s === 6 ? '#e8503a' : '#f7c6d6', 6, s === 6 ? 2 : 1.6) : '';
  return `${soil}<path d="M20 43V${top}" stroke="#7a5a2f" stroke-width="${1 + s * .6}"/>${crown}${fruit}`;
}

/* seeds = own words + words found in own passages (passages need the dictionary, loaded once) */
let PSEED = null;
function fWords() {
  const own = MINE.w;
  if (!MINE.ps.length) return own;
  if (!DT.size) { loadDict().then(() => { if (location.hash === '#mine') render(); }).catch(() => {}); return own; }
  const k = MINE.ps.map(p => p.id).join();
  if (!PSEED || PSEED.k !== k) PSEED = { k, w: [...new Map(MINE.ps.flatMap(p => buildPassage(p).lines.flatMap(l => l.toks)).filter(x => x.w && x.v && [...x.t].some(isHan)).map(x => [x.w.id, x.w])).values()] };
  const have = new Set(own.map(w => w.t));
  return own.concat(PSEED.w.filter(w => !have.has(w.t)));
}

function forestCard() {
  const ws = fWords();
  if (!ws.length) return `<div class="card fcard"><h3>Rừng của tôi</h3><p class="small mute" style="margin:0">Rừng đang trống. Mỗi từ bạn thêm vào kho, và mỗi từ trong đoạn văn bạn thêm, là một hạt giống. Học, luyện và ôn từ đó thì hạt nảy mầm, lớn thành hoa, cây gỗ hay cây ăn quả.</p></div>`;
  const ss = ws.map(w => fStage(w.id)), grown = ss.filter(s => s >= 4).length, dry = ws.filter(w => fDry(w.id)).length, green = Math.round(ss.reduce((a, s) => a + s, 0) / (ws.length * 6) * 100);
  const SHOW = 60, f = st.forest || {}, rounds = f.d === today() ? f.n | 0 : 0;
  return `<div class="card fcard"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Rừng của tôi</h3><span class="small"><b>${green}%</b> phủ xanh</span></div>
   <p class="small mute" style="margin:4px 0 0">${ws.length} cây (từ bạn thêm và từ trong đoạn văn của bạn), ${grown} cây đã trưởng thành${dry ? `, <b style="color:var(--bad)">${dry} cây đang khô vì quá hạn ôn</b>` : ''}. Mỗi lần bạn trả lời đúng một từ, ở bất kỳ đâu trong app, cây của từ đó lớn thêm. Như rừng thật, cây chỉ xanh khi được chăm đều.</p>
   <div class="forest">${ws.slice(0, SHOW).map(w => `<button class="plot" data-word="${w.id}" aria-label="${esc(w.t)}: ${FK[fKind(w.id)]}, ${fName(w.id)}${fDry(w.id) ? ', cần tưới' : ''}"><svg viewBox="0 0 40 48" aria-hidden="true">${plantSvg(w.id)}</svg><span class="zh">${esc(w.t)}</span></button>`).join('')}</div>
   ${ws.length > SHOW ? `<p class="small mute">Đang hiện ${SHOW} cây đầu, còn ${ws.length - SHOW} cây nữa.</p>` : ''}
   <div class="row"><button class="btn" id="fCare" ${ws.length < 2 ? 'disabled' : ''}>Chăm rừng: 3 từ</button><span class="small mute">${rounds < 3 ? `+1 xu mỗi lượt, còn ${3 - rounds} lượt có xu hôm nay` : 'Hôm nay đã nhận đủ xu, vẫn chăm được'}</span></div>
   <p class="small mute" style="margin:0">Cây linh mộc trong Trạng thái là một cây chung, lớn lên từ từ vựng cây cỏ của app. Rừng này mọc từ chính những từ bạn tự thêm.</p></div>`;
}

function careForest() {
  const ws = fWords(), need = w => (fDry(w.id) ? -20 : 0) + fStage(w.id) * 2 + rnd();
  const pick3 = [...ws].sort((a, b) => need(a) - need(b)).slice(0, 3);
  const types = w => w.v === NOV ? ['listenChar', 'ime'] : ['meaning', 'listenChar', 'ime', 'listen'];
  const qs = shuffle(pick3.flatMap((w, i) => { const t = types(w); return [quiz(w, t[i % t.length]), quiz(w, t[(i + 1) % t.length])]; }));
  runSet('Chăm rừng', [...pick3.filter(w => !fStage(w.id)).map(w => T.word(w)), ...qs], { garden: 1, onDone: pct => {
    if (pct < 70) return;
    pick3.forEach(w => learn(w.id));
    const f = st.forest || (st.forest = {}); if (f.d !== today()) { f.d = today(); f.n = 0; }
    if (f.n++ < 3) st.coin = coin() + 1;
  }, end: pct => pct < 70 ? 'Chưa đủ 70%, cây chưa lớn thêm. Thử lại nhé' : `Đã chăm ${pick3.map(w => w.t).join(', ')}` });
}
