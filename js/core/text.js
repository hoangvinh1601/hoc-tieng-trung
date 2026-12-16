'use strict';
const av = (k, big) => { const n = NPC[k]; return `<span class="av ${n[2]}${big ? ' lg' : ''}" aria-hidden="true">${n[1]}</span>`; };
const TONE_PATH = ['', 'M8 6L92 6', 'M8 30L92 6', 'M8 22Q36 56 56 48T92 10', 'M8 6L92 50', ''];
const TONE_NAME = ['', 'Thanh 1 (ngang cao)', 'Thanh 2 (đi lên)', 'Thanh 3 (xuống rồi lên)', 'Thanh 4 (rơi mạnh)', 'Thanh nhẹ'];
const toneSvg = n => n === 5 ? '<svg viewBox="0 0 100 56"><circle cx="50" cy="38" r="7" fill="currentColor"/></svg>' : `<svg viewBox="0 0 100 56"><path d="${TONE_PATH[n]}"/></svg>`;
const TONES = [
  [1, 'mā', '媽', 'mẹ', 'Cao và ngang, như đọc không dấu nhưng giữ giọng cao (mức 5-5).'],
  [2, 'má', '麻', 'tê, cây gai', 'Đi lên, gần dấu sắc (mức 3-5).'],
  [3, 'mǎ', '馬', 'con ngựa', 'Xuống thấp rồi lên, gần dấu hỏi (2-1-4). Khi nói nhanh thường chỉ còn phần trầm thấp.'],
  [4, 'mà', '罵', 'mắng', 'Rơi mạnh từ cao xuống thấp, dứt khoát như ra lệnh (5-1).'],
  [5, 'ma', '嗎', 'trợ từ hỏi', 'Ngắn, nhẹ, không nhấn. Không có dấu.']];

/* ---------- text helpers ---------- */
const sc = () => st.set.sc;
const txt = o => sc() === 's' ? (o.s || o.t) : o.t;
const tn = syl => { const m = syl.normalize('NFD').match(/[̄́̌̀]/); return m ? ({ '̄': 1, '́': 2, '̌': 3, '̀': 4 })[m[0]] : 5; };
function rb(o) { // ruby: each Han char with its tone-coloured syllable
  let k = 0;
  return [...txt(o)].map(c => isHan(c) && o.y && o.y[k] != null ? `<ruby>${c}<rt class="t${tn(o.y[k])}">${o.y[k++]}</rt></ruby>` : c).join('');
}
const hvTxt = w => w.hv ? ` · Hán Việt: ${w.hv}` : '';
const autoNote = w => w.src === 0 || w.src === 1 ? '<p class="small mute">Nghĩa lấy tự động từ từ điển, có thể chưa sát.</p>' : '';
const pyc = p => p.split(' ').map(s => `<span class="t${tn(s)}">${s}</span>`).join(' ');
const ch = o => sc() === 's' ? (o.cs || o.c) : o.c;
const rad = r => sc() === 's' && r.fs ? r.fs : r.f;
const playBtn = (say, cls = 'play') => `<button class="${cls}" data-say="${say}" aria-label="Nghe">${ICON.play}</button>`;
const egRow = e => `<div class="row" style="flex-wrap:nowrap;align-items:flex-start">${playBtn(e.t, 'play sm')}<div><div class="zh">${rb(e)}</div><div class="small mute">${e.v}</div></div></div>`;
const gramCard = g => `<div class="card gram" style="text-align:left"><h3>${g.title}</h3><p class="small">${g.ex}</p>${g.eg.map(egRow).join('')}</div>`;
