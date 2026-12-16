'use strict';
/* ---------- teaching cards ---------- */
const T = {
  card: (kind, html, say, wid) => ({ type: 'teach', kind, html, say, wid }),
  word: w => T.card('Từ mới', `<div class="big zh">${rb(w)}</div><div class="mean">${w.v}</div>${w.hv ? `<div class="mute">Hán Việt: ${w.hv}</div>` : `<div class="mute">${pyc(w.p)}</div>`}${autoNote(w)}<div class="row">${playBtn(w.t)}<button class="btn alt" data-word="${w.id}">${ICON.pen}Xem cách viết</button></div>`, w.t, w.id),
  sent: s => T.card('Mẫu câu', `<div class="zh" style="font-size:30px;line-height:2;font-weight:700">${rb(s)}</div><div class="mean" style="font-size:20px">${s.v}</div>${playBtn(s.t)}`, s.t),
  gram: g => T.card('Ngữ pháp', gramCard(g)),
  story: (k, text, s, kind = tx('story')) => T.card(kind, `<div class="story">${av(k, true)}<div class="who"><b>${NPC[k][0]}</b><span class="small mute">${NPC[k][3]}</span></div><p class="tale">${text}</p>
    ${s ? `<div class="say"><div class="zh">${rb(s)}</div><div class="small">${s.v}</div>${playBtn(s.t, 'play sm')}</div>` : ''}</div>`, s && s.t),
};
const chart = () => `<svg class="chart" viewBox="0 0 120 64" role="img" aria-label="Đường đi của 4 thanh">${[1, 2, 3, 4, 5].map(i => `<line x1="12" x2="116" y1="${6 + (5 - i) * 12}" y2="${6 + (5 - i) * 12}" stroke="var(--line)" stroke-width=".6"/><text x="2" y="${9 + (5 - i) * 12}">${i}</text>`).join('')}
  <path d="M18 6L108 6" stroke="var(--t1)"/><path d="M18 30L108 6" stroke="var(--t2)"/><path d="M18 42Q48 66 70 54T108 18" stroke="var(--t3)"/><path d="M18 8L108 54" stroke="var(--t4)"/></svg>`;
const tsetHtml = s => `<div class="tset"><b>${s.b}</b>${s.items.map((it, i) => `<button data-say="${it.c}"><span class="zh">${ch(it)}</span><span class="t${i + 1}">${it.p}</span><span class="small mute">${it.v}</span></button>`).join('')}</div>`;
const sndHtml = g => `<div class="txt"><h3>${g.g}</h3><div class="chips">${g.items.map(it => `<button class="chip" data-snd='${JSON.stringify({ k: it.k, c: it.c, cs: it.cs, p: it.p, tip: it.tip })}'>${it.k}</button>`).join('')}</div><div class="card tipbox" id="sndTip" aria-live="polite"><span class="mute">Bấm từng âm để nghe ví dụ và cách đọc.</span></div></div>`;
const INTRO = {
  tone: `<div class="txt"><p>Tiếng Trung có <b>4 thanh</b> và <b>1 thanh nhẹ</b>. Đổi thanh là đổi nghĩa, giống tiếng Việt: ma, má, mả, mạ.</p>${chart()}<p class="small mute">Biểu đồ chia giọng thành 5 mức, 5 là cao nhất. Mỗi thanh có một màu riêng, dùng giống nhau trong cả ứng dụng.</p></div>`,
  ini: 'Phụ âm đầu là phần đầu của âm tiết, như “b” trong “bā”. Chú ý các cặp không bật hơi và bật hơi: b–p, d–t, g–k, j–q, zh–ch, z–c.',
  fin: 'Vần là phần sau phụ âm đầu. Nhiều vần đọc gần tiếng Việt, nhưng cách viết khác cách đọc: ian đọc gần “iên”, ui đọc “uây”, iu đọc “i-âu”.',
  str: 'Chữ Hán ghép từ 8 nét cơ bản. Viết đúng thứ tự nét giúp nhớ chữ và viết đẹp. Mỗi thẻ sẽ tự vẽ mẫu, bấm ô để xem lại.',
  rad: 'Bộ thủ là phần gợi nghĩa của chữ. Người Việt có lợi thế: biết bộ và âm Hán Việt là đoán được nhiều chữ.',
};
const introCard = (kind, h) => T.card(kind, h.startsWith('<') ? h : `<p class="txt" style="font-size:18px">${h}</p>`);
const toneCard = ([n, p, c, v, tip]) => T.card('Thanh điệu', `<div class="tbig t${n}">${toneSvg(n)}<span>${p}</span></div><div class="zh" style="font-size:48px">${c}</div><div class="mean">${v}</div><p class="txt">${tip}</p>`, c);
const strokeCard = s => T.card('Nét cơ bản', `<button class="hw lg" data-anim="${s.c}" aria-label="Xem lại cách viết"></button><div class="mean">${s.v} <span class="zh">${s.t}</span></div><div class="mute">${s.p}</div><p class="txt">${s.tip}</p>`);
const ruleCard = (r, i) => T.card('Thứ tự nét', `<button class="hw lg" data-anim="${r.c}" aria-label="Xem lại cách viết"></button><div class="mean">${i + 1}. ${r.v}</div>`);
const radCard = r => T.card('Bộ thủ', `<div class="zh" style="font-size:96px;line-height:1.3;color:var(--pri)">${rad(r)}</div><div class="mean">Bộ ${r.n} <span class="mute">(${r.hv})</span></div><p>${r.v}</p><div class="row" style="justify-content:center">${[...r.eg].map((c, i) => `<button class="tile zh" data-say="${c}">${sc() === 's' ? [...r.egs][i] : c}</button>`).join('')}</div>`);
