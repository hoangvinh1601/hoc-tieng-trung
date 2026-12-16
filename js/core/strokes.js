'use strict';
/* ---------- stroke data + writers ---------- */
let SD = null, SDcache = {};
const loadSD = () => SD || (SD = fetch('data/strokes.json').then(r => r.json()).then(d => (SDcache = d)).catch(() => ({})));
const cssColor = v => { const e = document.createElement('i'); e.style.color = `var(${v})`; document.body.append(e); const c = getComputedStyle(e).color; e.remove(); return c; };
// characters outside the lesson set live in data/strokes/<codepoint >> 8, hex>.json
const SDpart = {};
const loadPart = c => { const k = (c.codePointAt(0) >> 8).toString(16); return SDpart[k] || (SDpart[k] = fetch(`data/strokes/${k}.json`).then(r => r.ok ? r.json() : {}).then(p => Object.assign(SDcache, p)).catch(() => ({}))); };
async function writer(el, c, opt = {}) {
  let d = await loadSD();
  if (!d[c] && isHan(c)) { await loadPart(c); d = SDcache; }
  if (!d[c] || !window.HanziWriter) { el.innerHTML = `<p class="small mute">Chưa có dữ liệu nét cho chữ ${c}.</p>`; return null; }
  el.innerHTML = '';
  const size = el.clientWidth || 132;
  return HanziWriter.create(el, c, Object.assign({ width: size, height: size, padding: 6, showOutline: true, strokeColor: cssColor('--ink'), radicalColor: cssColor('--pri'), outlineColor: cssColor('--line'), highlightColor: cssColor('--ok'), delayBetweenStrokes: 250, strokeAnimationSpeed: 1, charDataLoader: (x, ok, no) => d[x] ? ok(d[x]) : no() }, opt));
}
async function animate(el, c) { const w = await writer(el, c); if (w) w.animateCharacter(); }
const strokeCount = c => SDcache[c] ? SDcache[c].strokes.length : 6;
