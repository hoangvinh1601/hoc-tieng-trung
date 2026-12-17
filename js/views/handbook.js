'use strict';
const SUBS = [['meo', 'Mẹo'], ['tone', 'Thanh điệu'], ['ini', 'Phụ âm đầu'], ['fin', 'Vần'], ['rule', 'Quy tắc pinyin'], ['sandhi', 'Biến điệu'], ['stroke', 'Nét chữ'], ['rad', 'Bộ thủ'], ['vocab', 'Từ vựng'], ['gram', 'Ngữ pháp'], ['ts', 'Phồn và giản']];
let sub = 'vocab';
function vBook() {
  return `<h2>Sổ tay</h2><p class="mute small">Tra lại kiến thức bất cứ lúc nào. Muốn học mới, hãy vào tab Học.</p><div class="subnav" role="group" aria-label="Mục">${SUBS.map(([k, n]) => `<button data-sub="${k}" aria-pressed="${k === sub}">${n}</button>`).join('')}</div><div id="subBody">${SUBV[sub]()}</div>`;
}
function sounds(groups, intro) {
  return `<p>${intro}</p>${groups.map(g => `<h3>${g.g}</h3><div class="chips">${g.items.map(it => `<button class="chip" data-snd='${JSON.stringify({ k: it.k, c: it.c, cs: it.cs, p: it.p, tip: it.tip })}'>${it.k}</button>`).join('')}</div>`).join('')}
   <div class="card tipbox" id="sndTip" aria-live="polite"><span class="mute">Bấm một âm để nghe ví dụ và cách đọc.</span></div>`;
}
const SUBV = {
  meo: () => `<p>Mẹo ngắn để nhớ nhanh, gom từ nhiều nguồn và viết lại cho người Việt. Khi bạn trả lời sai, app cũng nhắc mẹo hợp với lỗi đó.</p>${TIP_G.map(([g, n]) => `<h3 style="margin-top:20px">${n}</h3><div class="grid">${TIPS.filter(t => t.g === g).map(t => `<div class="card tipc"><b>${t.t}</b><p class="small">${t.x}</p></div>`).join('')}</div>`).join('')}`,
  tone: () => `${INTRO.tone}<div class="tones" style="margin-top:12px">${TONES.map(([n, p, c, v, tip]) => `<button class="tone t${n}" data-say="${c}">${toneSvg(n)}<b>${p}</b><span class="small" style="color:var(--ink)">${tip} <span class="mute">${v}</span></span></button>`).join('')}</div>
   <h3 style="margin-top:20px">Bấm từng ô để nghe và so sánh</h3>${Z.toneSets.map(tsetHtml).join('')}
   <div class="row" style="margin-top:16px"><button class="btn" id="toneDrill">${ICON.ear}Luyện nghe thanh (10 câu)</button></div>`,
  ini: () => sounds(Z.initials, INTRO.ini + ' Người Đài Loan thường uốn lưỡi nhẹ, nên zh, ch, sh nghe gần z, c, s.'),
  fin: () => sounds(Z.finals, INTRO.fin),
  rule: () => `<div class="grid">${[
     ['j, q, x + ü viết thành u', 'Sau j, q, x không bao giờ có u thật, nên ü bỏ hai chấm: 去 qù = q + ü.'],
     ['n, l + ü giữ hai chấm', 'Để phân biệt với u: 女 nǚ (nữ), 綠 lǜ (xanh lá).'],
     ['Không có phụ âm đầu: i → y', 'i đứng đầu viết yi hoặc y: 一 yī, 也 yě.'],
     ['Không có phụ âm đầu: u → w', 'u đứng đầu viết wu hoặc w: 五 wǔ, 我 wǒ.'],
     ['Không có phụ âm đầu: ü → yu', '魚 yú (cá), 雲 yún (mây).'],
     ['Dấu thanh đặt ở đâu?', 'Ưu tiên a → o → e. Với iu và ui, đặt trên chữ sau: liù, duì.'],
     ['Thanh nhẹ không có dấu', '謝謝 xièxie: chữ sau đọc nhẹ, không dấu.'],
     ['Gõ dấu thanh', 'Gõ số 1–4 ngay sau mỗi âm, app tự đổi thành dấu: ni3 → nǐ, xie4 → xiè. Chữ ü gõ là v. Trên điện thoại có thể bấm nút ā á ǎ à sau mỗi âm.']].map(([a, b]) => `<div class="card"><b>${a}</b><p class="small">${b.replace(/([一-鿿])/g, '<span class="zh">$1</span>')}</p></div>`).join('')}</div>`,
  sandhi: () => `<p>Biến điệu là khi một thanh đổi cách đọc vì đứng cạnh thanh khác.</p><div class="grid">${Z.sandhi.map(s => `<div class="card gram"><h3>${s.title}</h3><p class="small">${s.ex}</p>${s.eg.map(egRow).join('')}</div>`).join('')}</div>`,
  stroke: () => `<p>${INTRO.str}</p><div class="grid">${Z.strokes.map(s => `<div class="card row" style="flex-wrap:nowrap"><button class="hw" data-anim="${s.c}" aria-label="Xem cách viết ${s.c}"><span class="zh" style="font-size:64px">${s.c}</span></button><div><b>${s.v}</b> <span class="zh">${s.t}</span> <span class="small mute">${s.p}</span><p class="small">${s.tip}</p></div></div>`).join('')}</div>
   <h3 style="margin-top:24px">7 quy tắc thứ tự nét</h3><div class="grid">${Z.rules.map((r, i) => `<div class="card row" style="flex-wrap:nowrap"><button class="hw" data-anim="${r.c}" aria-label="Xem cách viết ${r.c}"><span class="zh" style="font-size:64px">${r.c}</span></button><div><b>${i + 1}. ${r.v}</b></div></div>`).join('')}</div>
   <div class="card" style="margin-top:16px"><h3>Tự tập viết một chữ</h3><div class="row"><input type="text" id="freeCh" lang="zh" maxlength="1" placeholder="Nhập 1 chữ, vd: 謝" style="width:12em"><button class="btn" id="freeGo">${ICON.pen}Tập viết</button></div><p class="small mute">Có dữ liệu cho mọi chữ trong ứng dụng.</p></div>`,
  rad: () => `<p>${INTRO.rad}</p><div class="grid">${Z.radicals.map(r => `<div class="card"><span class="zh" style="font-size:44px;color:var(--pri)">${rad(r)}</span><div><b>Bộ ${r.n}</b> <span class="mute">(${r.hv})</span>: ${r.v}</div><p class="zh" style="font-size:26px;margin:6px 0 0">${[...r.eg].map((c, i) => `<button data-say="${c}" style="min-height:40px;padding:0 4px">${sc() === 's' ? [...r.egs][i] : c}</button>`).join('')}</p></div>`).join('')}</div>`,
  vocab: () => Z.lessons.map(l => `<h3 style="margin-top:18px">${l.name}</h3>${l.words.map(id => { const w = W[id]; return `<button class="wl" data-word="${id}"><span class="zh">${rb(w)}</span><span style="flex:1">${w.v}<br><span class="small mute">Hán Việt: ${w.hv}</span></span></button>`; }).join('')}`).join(''),
  gram: () => `<div class="grid">${Object.values(Z.grammar).map(gramCard).join('')}</div>`,
  ts: () => `<p><b>Phồn thể</b> (繁體) dùng ở Đài Loan, Hồng Kông. <b>Giản thể</b> (简体) dùng ở Trung Quốc đại lục, Singapore. Cách đọc giống nhau, chỉ khác mặt chữ. Giản thể thường là phồn thể bỏ bớt nét hoặc thay bộ (訁→讠, 釒→钅, 糹→纟).</p><p class="small mute">Đây là chỗ duy nhất hiện cả hai kiểu chữ cạnh nhau để so sánh. Ở các phần khác, ứng dụng chỉ hiện kiểu bạn chọn.</p>
   <div class="pairs">${Z.pairs.map(p => `<button class="pair" data-say="${p.t}"><span class="zh">${p.t}<small>phồn</small></span><span class="zh">${p.s}<small>giản</small></span></button>`).join('')}</div>`,
};
