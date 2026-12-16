'use strict';
/* ---------- stroke data + writers ---------- */
let SD = null, SDcache = {};
const loadSD = () => SD || (SD = fetch('data/strokes.json').then(r => r.json()).then(d => (SDcache = d)).catch(() => ({})));
const cssColor = v => { const e = document.createElement('i'); e.style.color = `var(${v})`; document.body.append(e); const c = getComputedStyle(e).color; e.remove(); return c; };
async function writer(el, c, opt = {}) {
  const d = await loadSD();
  if (!d[c] || !window.HanziWriter) { el.innerHTML = `<p class="small mute">Chưa có dữ liệu nét cho chữ ${c}.</p>`; return null; }
  el.innerHTML = '';
  const size = el.clientWidth || 132;
  return HanziWriter.create(el, c, Object.assign({ width: size, height: size, padding: 6, showOutline: true, strokeColor: cssColor('--ink'), radicalColor: cssColor('--pri'), outlineColor: cssColor('--line'), highlightColor: cssColor('--ok'), delayBetweenStrokes: 250, strokeAnimationSpeed: 1, charDataLoader: (x, ok, no) => d[x] ? ok(d[x]) : no() }, opt));
}
async function animate(el, c) { const w = await writer(el, c); if (w) w.animateCharacter(); }
const strokeCount = c => SDcache[c] ? SDcache[c].strokes.length : 6;
