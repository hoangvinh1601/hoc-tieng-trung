'use strict';
const VIEW = {
  teach: ex => `<div class="teach">${ex.html}</div>`,
  choice: ex => {
    let top = '';
    if (ex.say) top = `<div class="show"><button class="bigplay" data-say="${ex.say}" aria-label="Nghe lại">${ICON.play}</button><p class="small mute">Bấm để nghe lại</p></div>`;
    if (ex.show) top = `<div class="show">${ex.show}</div>`;
    if (ex.passage) top = passageHtml(ex.passage, false);
    return `${top}<p class="q">${ex.q}</p><div class="opts" style="${ex.cols === 1 ? 'grid-template-columns:minmax(0,1fr)' : ''}">${ex.opts.map((o, i) => `<button class="opt" data-i="${i}">${o.h}</button>`).join('')}</div>`;
  },
  order: ex => `<p class="q">Sắp xếp thành câu</p><p style="font-size:20px;margin:0">${ex.s.v}</p><div class="tiles ans" id="ansT" aria-label="Câu của bạn"></div><div class="tiles" id="bankT">${shuffle(ex.toks.map((t, i) => i)).map(i => `<button class="tile zh" data-t="${i}">${rb(ex.toks[i])}</button>`).join('')}</div>`,
  pinyin: ex => `<p class="q">Gõ pinyin của từ này</p><div class="show"><div class="zh">${txt(ex.w)}</div><p>${ex.w.v}</p></div>
    <label class="f">Pinyin: gõ số 1–4 sau mỗi âm, app tự thêm dấu (ni3 → nǐ)<input type="text" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="vd: nǐ hǎo"></label>${toneKeys()}`,
  typeChar: ex => `<p class="q">Gõ chữ Hán cho từ này</p><div class="show"><p style="font-size:24px;margin:0">${pyc(ex.w.p)}</p><p>${ex.w.v} ${playBtn(ex.w.t, 'play sm')}</p></div>
    <label class="f">Chữ Hán<input type="text" id="ans" lang="zh" autocomplete="off" placeholder="Dùng bàn phím tiếng Trung"></label><p class="small mute">Bật bàn phím tiếng Trung (Pinyin) trên điện thoại, gõ pinyin rồi chọn chữ.</p>`,
  ime: ex => `<p class="q">${ex.s ? 'Điền từ còn thiếu: gõ pinyin rồi chọn chữ' : 'Gõ pinyin rồi chọn đúng chữ cho nghĩa này'}</p>
    <div class="show">${ex.s ? `<p class="zh gapline">${txt(ex.s).replace(txt(ex.w), `<u class="gap">${'＿'.repeat([...txt(ex.w)].length)}</u>`)}</p><p>${ex.s.v}</p>` : `<p style="font-size:24px;font-weight:700;margin:0">${ex.w.v}</p>`}</div>
    <label class="f">Pinyin, không cần dấu thanh (ü gõ v)<input type="text" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="vd: nihao" enterkeyhint="done"></label>
    <div class="cands" id="cands" aria-live="polite"></div>`,
  draw: ex => `<p class="q">${ex.label ? `Viết ${ex.label} theo đúng thứ tự nét` : `Viết chữ “${ex.w.v}” theo đúng thứ tự nét`}</p><p class="mute small">${ex.label ? '' : `Chữ thứ ${ex.i + 1} của từ <b>${pyc(ex.w.p)}</b>. `}Vẽ từng nét trong ô. Sai 3 lần sẽ hiện gợi ý.</p><div class="show"><div class="hw lg" id="hw" style="margin:auto"></div></div><p class="small mute" id="drawInfo" aria-live="polite"></p>`,
  speak: ex => `<p class="q">${ex.mode === 'read' ? 'Đọc to câu này' : `Nói câu này bằng ${LANG.name.toLowerCase()}`}</p>
    <div class="show">${ex.mode === 'read' ? `<p class="zh" style="font-size:28px;line-height:2">${rb(ex.s)}</p>` : `<p style="font-size:22px;font-weight:700">${ex.s.v}</p>`}</div>
    <div class="row"><button class="btn alt" id="mic" hidden>${ICON.mic}Nói để máy nghe</button><label class="btn alt" id="recL">${ICON.mic}Ghi âm để tự nghe<input type="file" accept="audio/*" capture id="rec" hidden></label></div>
    <div class="heard" id="heard" aria-live="polite" hidden></div><audio id="myrec" controls hidden></audio>
    <p class="small mute">Nói ngay, đừng chuẩn bị lâu. Bấm “Xem câu mẫu” để so sánh.</p>`,
};
function passageHtml(r, vi) {
  return `<div class="passage"><b>${r.title}</b>${r.lines.map(l => `<p class="zh">${l.who ? `<span class="who">${l.who}</span>` : ""}${rb(l)}</p>${vi ? `<div class="vi">${l.v}</div>` : ''}`).join('')}<div class="row"><button class="btn alt" data-say="${r.lines.map(l => l.t).join('')}">${ICON.play}Nghe cả bài</button></div></div>`;
}
const MOUNT = {
  teach: (ex, b) => {
    learn(ex.wid);
    if (ex.say) setTimeout(() => say(ex.say), 250);
    b.querySelectorAll('[data-anim]').forEach(el => animate(el, el.dataset.anim));
    $('#next').onclick = go; $('#next').focus();
  },
  choice: (ex, b) => {
    if (ex.say) setTimeout(() => say(ex.say), 250);
    b.querySelectorAll('.opt').forEach(btn => btn.onclick = () => {
      if (ex.done) return;
      const o = ex.opts[+btn.dataset.i];
      b.querySelectorAll('.opt').forEach((x, i) => { if (ex.opts[i].ok) x.classList.add('ok'); });
      if (!o.ok) btn.classList.add('no');
      finish(ex, o.ok, (ex.ans ? `<div>${ex.ans()}</div>` : '') + (o.ok ? '' : explainChoice(ex, o.x)));
    });
    startTimer(ex.time || (ex.passage ? 60 : 20), () => { if (ex.done) return; b.querySelectorAll('.opt').forEach((x, i) => { if (ex.opts[i].ok) x.classList.add('ok'); }); finish(ex, false, `<div>Hết giờ.</div>${ex.ans ? `<div>${ex.ans()}</div>` : ''}`); });
  },
  order: ex => {
    const ans = $('#ansT'), bank = $('#bankT'), chk = $('#chk');
    const upd = () => { chk.disabled = !ans.children.length; chk.style.opacity = ans.children.length ? 1 : .5; };
    bank.onclick = e => { const t = e.target.closest('.tile'); if (!t || ex.done) return; t.disabled = true;
      const c = t.cloneNode(true); c.disabled = false; c.dataset.from = t.dataset.t; ans.append(c); upd(); };
    ans.onclick = e => { const t = e.target.closest('.tile'); if (!t || ex.done) return; bank.querySelector(`[data-t="${t.dataset.from}"]`).disabled = false; t.remove(); upd(); };
    const check = () => { const got = [...ans.children].map(t => ex.toks[t.dataset.from].t), ok = got.join('') === ex.toks.map(t => t.t).join('');
      finish(ex, ok, `<div class="zh">${rb(ex.s)}</div><div>${ex.s.v}</div>${playBtn(ex.s.t, 'play sm')}${ok ? '' : explainOrder(got, ex)}`); say(ex.s.t); };
    chk.onclick = check; $('#skip').onclick = () => finish(ex, false, `<div class="zh">${rb(ex.s)}</div><div>${ex.s.v}</div>${explainOrder([], ex)}`); upd();
    startTimer(ex.time || 60, () => ex.done || $('#skip').click());
  },
  pinyin: ex => {
    const inp = $('#ans'); pinyinInput(inp, $('.tkeys')); inp.focus();
    const go = () => { const r = gradePy(inp.value, ex.w); finish(ex, r.res, `<div class="zh">${rb(ex.w)}</div><div>${pyc(ex.w.p)} · ${ex.w.v}</div>${playBtn(ex.w.t, 'play sm')}${r.msg}`); };
    inp.onkeydown = e => { if (e.key === 'Enter' && inp.value.trim()) go(); };
    $('#chk').onclick = go; $('#skip').onclick = () => { inp.value = ''; go(); };
    startTimer(ex.time, go);
  },
  typeChar: ex => {
    const inp = $('#ans'); inp.focus();
    const go = () => { const v = inp.value.replace(/[\s，。,.!?！？]/g, ''); const ok = v && (v === ex.w.t.replace(/\s/g, '') || v === ex.w.s.replace(/\s/g, ''));
      finish(ex, !!ok, `<div class="zh">${rb(ex.w)}</div><div>${ex.w.v}</div>${ok ? '' : explainChar(v, ex.w)}`); };
    inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing && inp.value.trim()) go(); };
    $('#chk').onclick = go; $('#skip').onclick = () => { inp.value = ''; go(); };
    startTimer(ex.time, go);
  },
  ime: ex => { // like a real pinyin keyboard: type the sound, then pick the word by its meaning
    const inp = $('#ans'), box = $('#cands'); let list = [];
    const draw = () => { list = imeFind(inp.value, ex.w);
      box.innerHTML = !LANG.key(inp.value) ? '<p class="small mute">Gõ pinyin để hiện chữ. Bấm số để chọn nhanh.</p>' : list.length
        ? list.map((x, i) => `<button class="opt cand" data-i="${i}"><small>${i + 1}</small><span class="zh">${txt(x)}</span></button>`).join('') : '<p class="small mute">Không có chữ nào khớp. Thử gõ lại pinyin.</p>'; };
    const end = x => { if (ex.done) return; const ok = !!x && (x.t === ex.w.t || x.s === ex.w.s);
      box.querySelectorAll('.cand').forEach((b, i) => { if (list[i] === x) b.classList.add(ok ? 'ok' : 'no'); else if (!ok && txt(list[i]) === txt(ex.w)) b.classList.add('ok'); });
      finish(ex, ok, `<div class="zh">${rb(ex.s || ex.w)}</div><div>${ex.s ? ex.s.v : `${pyc(ex.w.p)} · ${ex.w.v}`}</div>${playBtn((ex.s || ex.w).t, 'play sm')}${ok ? '' : explainIme(x, ex.w)}`); };
    inp.oninput = draw;
    inp.onkeydown = e => { if (e.isComposing) return; const n = +e.key;
      if (n >= 1 && n <= list.length) { e.preventDefault(); end(list[n - 1]); } else if (e.key === 'Enter' && list.length) { e.preventDefault(); end(list[0]); } };
    box.onclick = e => { const b = e.target.closest('.cand'); if (b) end(list[+b.dataset.i]); };
    $('#chk').remove(); $('#skip').onclick = () => end(null);
    draw(); inp.focus(); startTimer(ex.time, () => end(null));
  },
  draw: async ex => {
    const c = [...txt(ex.w)][ex.i], el = $('#hw');
    let miss = 0;
    const end = (ok, msg) => finish(ex, ok, `<div>${msg}</div><div class="zh">${rb(ex.w)}</div><div>${ex.w.v}</div>${ok ? '' : tipHtml(charTip(c)) || '<p class="small">Mẹo: viết theo thứ tự trên trước dưới sau, trái trước phải sau, ngang trước sổ sau. Bấm Xem mẫu để xem lại.</p>'}`);
    $('#chk').textContent = 'Xem mẫu';
    $('#skip').onclick = () => end(false, 'Đã bỏ qua.');
    const w = await writer(el, c, { showCharacter: false, showHintAfterMisses: 3, highlightOnComplete: true });
    if (ex.done || !$('#chk')) return;
    $('#chk').onclick = () => { if (w) w.animateCharacter(); else end(false, ''); };
    if (!w) return;
    w.quiz({ onMistake: () => { miss++; $('#drawInfo').textContent = `Sai ${miss} lần`; }, onComplete: d => { const n = strokeCount(c); end(d.totalMistakes <= Math.max(1, Math.floor(n / 3)), `Viết xong chữ ${c} với ${d.totalMistakes} lỗi (${n} nét).`); } });
    startTimer(ex.time, () => end(false, 'Hết giờ.'));
  },
  speak: ex => {
    const heard = $('#heard'), mic = $('#mic');
    let text = '';
    const end = () => { if (dict) dict.stop().catch(() => {}); clearInterval(timer);
      const target = LANG.units(ex.s.t), simp = LANG.units(ex.s.s || ex.s.t), heardT = text.toLowerCase();
      const got = text ? target.filter((c, i) => heardT.includes(c) || heardT.includes(simp[i])).length : 0;
      const pct = target.length ? Math.round(got / target.length * 100) : 0;
      foot(`<div class="fb"><div class="h">Câu mẫu</div><div class="zh">${rb(ex.s)}</div><div>${ex.s.v}</div><div class="row">${playBtn(ex.s.t)}<span class="small">Nghe mẫu rồi tự chấm</span></div>${text ? `<div class="small">Máy nghe được khớp khoảng ${pct}% chữ.</div>` : ''}</div><button class="btn alt" id="selfNo">Chưa được</button><button class="btn" id="selfOk">Nói được</button>`, 'mid');
      say(ex.s.t);
      $('#selfNo').onclick = () => finish(ex, false, `<div class="zh">${rb(ex.s)}</div>${why(['Nghe mẫu thêm 2–3 lần, nói theo từng cụm từ, chú ý đường lên xuống của từng thanh.'], [LANG.ime ? (ex.s.y && ex.s.y.some(y => tn(y) === 3) ? 't3' : 'l1') : 'e-say'])}`);
      $('#selfOk').onclick = () => finish(ex, true, `<div class="zh">${rb(ex.s)}</div>`);
    };
    if (dict) {
      mic.hidden = false;
      mic.onclick = () => {
        heard.hidden = false; heard.textContent = '…';
        dict.onPartial(({ text: t }) => { heard.textContent = text + t; });
        dict.onFinal(({ text: t }) => { text += t; heard.textContent = text; });
        dict.start().catch(err => { heard.textContent = err && err.code === 'not_granted' ? 'Chưa được dùng micro. Hãy dùng nút ghi âm.' : 'Chưa nghe được. Thử lại hoặc dùng nút ghi âm.'; });
      };
    }
    $('#rec').onchange = e => { const f = e.target.files[0]; if (!f) return; const a = $('#myrec'); a.src = URL.createObjectURL(f); a.hidden = false; };
    $('#chk').textContent = 'Xem câu mẫu'; $('#chk').onclick = end; $('#skip').onclick = () => finish(ex, false, `<div class="zh">${rb(ex.s)}</div><div>${ex.s.v}</div>`);
    startTimer(ex.time, end);
  },
};

/* candidates for the IME step: every word whose typed key starts with what was typed. Exact matches (homophones) come first,
   in an order fixed per exercise so the list does not jump while typing and the position never gives the answer away. */
let imeIdx = null;
const hsh = s => [...s].reduce((a, c) => (a * 31 + c.codePointAt(0)) >>> 0, 7);
function imeFind(typed, w, max = 8) {
  const k = LANG.key(typed); if (!k) return [];
  if (!imeIdx || imeIdx.n !== ALLW.length) { imeIdx = ALLW.map(x => [LANG.key(x.p), x]); imeIdx.n = ALLW.length; }
  const wk = LANG.key(w.p), seen = new Set(), exact = [], pre = [];
  for (const [kk, x] of [[wk, w], ...imeIdx]) {
    if (!kk.startsWith(k) || seen.has(txt(x))) continue; seen.add(txt(x)); (kk === k ? exact : pre).push(x);
  }
  const ord = x => hsh(txt(x) + w.id);
  const out = [...exact.sort((a, b) => ord(a) - ord(b)), ...pre.sort((a, b) => (a.p || "").length - (b.p || "").length || ord(a) - ord(b))];
  const at = out.findIndex(x => txt(x) === txt(w));
  if (at >= max) { const j = ord(w) % Math.min(max, exact.length || max); [out[j], out[at]] = [out[at], out[j]]; }
  return out.slice(0, max);
}
