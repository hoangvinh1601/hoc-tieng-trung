// Smoke test: onboarding (both modes), a lesson, practice, review, handbook, settings at phone and desktop width.
// Run: python3 -m http.server 8000 (in the project root), then: npx playwright install chromium && node tests/smoke.js
// Screenshots go to tests/shots/. It prints page width (must equal viewport width) and console errors (must be empty).
const { chromium } = require('playwright');
const fs = require('fs');
const U = process.env.URL || 'http://localhost:8000/index.html';
const S = __dirname + '/shots/';
fs.mkdirSync(S, { recursive: true });
async function answer(p) { // answer the current exercise; false when the summary shows
  if (await p.$('#fin')) return false;
  if (await p.$('#rBody .opt')) await p.click('#rBody .opt >> nth=0');
  else if (await p.$('#bankT')) { const n = (await p.$$('#bankT .tile')).length; for (let i = 0; i < n; i++) await p.click('#bankT .tile:not([disabled]) >> nth=0'); await p.click('#chk'); }
  else if (await p.$('#ans')) { await p.fill('#ans', 'ni3 hao3'); await p.click('#chk'); }
  else if (await p.$('#hw')) { await p.waitForTimeout(300); await p.click('#skip'); }
  else if (await p.$('#heard')) { await p.click('#chk'); await p.click('#selfOk'); }
  await p.click('#next'); return true;
}
async function runAll(p, tag, shotAt = -1) {
  for (let i = 0; i < 80; i++) { if (i === shotAt) await p.screenshot({ path: `${S}${tag}.png` }); if (!(await answer(p))) break; }
  await p.screenshot({ path: `${S}${tag}-sum.png` }); await p.click('#fin'); await p.waitForTimeout(200);
}
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[390, 844], [1280, 860]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => m.type() === 'error' && errs.push('CE ' + m.text()));
    await p.goto(U); await p.waitForTimeout(1000);
    await p.screenshot({ path: `${S}ob0-${w}.png` });
    await p.click(`[data-ob=mode][data-v=${w < 500 ? 'vd' : 'tt'}]`); await p.screenshot({ path: `${S}ob0-${w}.png` }); await p.click('[data-ob=go]'); await p.screenshot({ path: `${S}ob1-${w}.png` });
    await p.click('[data-ob=lvl][data-v="0"]'); await p.click('[data-ob=goal][data-v="2"]');
    await p.screenshot({ path: `${S}ob3-${w}.png` });
    await p.click('[data-ob=sc][data-v=t]'); await p.waitForTimeout(400);
    await runAll(p, `l0tones-${w}`, 2);
    await p.screenshot({ path: `${S}home-${w}.png` });
    console.log(w, 'scrollW', await p.evaluate(() => document.documentElement.scrollWidth));
    await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('zh-hoc-v1')); for (const k of ['ztones', 'zear', 'zsandhi', 'zini', 'zfin', 'zstr', 'zrule', 'zrad']) s.done[k] = 1; localStorage.setItem('zh-hoc-v1', JSON.stringify(s)); });
    await p.reload(); await p.waitForTimeout(600);
    await p.screenshot({ path: `${S}home2-${w}.png`, fullPage: w === 390 });
    await p.click('.next .btn'); await runAll(p, `words-${w}`, 1);
    await p.click('.next .btn'); await p.waitForTimeout(200);
    for (let i = 0; i < 80; i++) { if (await p.$('#bankT')) await p.screenshot({ path: `${S}order-${w}.png` }); if (!(await answer(p))) break; }
    await p.click('#fin');
    await p.goto(U + '#luyen'); await p.waitForTimeout(300); await p.screenshot({ path: `${S}luyen-${w}.png`, fullPage: true });
    await p.click('#goDaily'); await runAll(p, `daily-${w}`, 8);
    await p.click('[data-bank=passage]'); await p.waitForTimeout(200); await p.screenshot({ path: `${S}passage-${w}.png` }); await p.click('#rClose');
    await p.click('[data-bank=draw]'); await p.waitForTimeout(900); await p.screenshot({ path: `${S}draw-${w}.png` }); await p.click('#rClose');
    await p.goto(U + '#on'); await p.waitForTimeout(300); await p.screenshot({ path: `${S}on-${w}.png`, fullPage: true });
    await p.goto(U + '#so-tay'); await p.waitForTimeout(300);
    for (const s of ['tone', 'ini', 'fin', 'rule', 'sandhi', 'stroke', 'rad', 'gram', 'ts', 'vocab']) { await p.click(`[data-sub=${s}]`); await p.waitForTimeout(80); }
    await p.click('[data-sub=ini]'); await p.click('.chip >> nth=0'); await p.screenshot({ path: `${S}sotay-${w}.png` });
    await p.click('#scBtn'); await p.waitForTimeout(200);
    await p.click('[data-sub=vocab]'); await p.click('section.on [data-word] >> nth=0'); await p.waitForTimeout(1500); await p.screenshot({ path: `${S}word-${w}.png` }); await p.click('#dlgClose');
    await p.click('#setBtn'); await p.screenshot({ path: `${S}set-${w}.png` }); await p.click('#dlgClose');
    await p.goto(U + '#hsk'); await p.waitForTimeout(1000); await p.fill('#hQ', 'xue'); await p.screenshot({ path: `${S}hsk-${w}.png`, fullPage: true });
    await p.click('[data-hpack]'); await runAll(p, `hsk-pack-${w}`, 2);
    await p.click('[data-hsk="7"]'); await p.waitForTimeout(1500); await p.click('[data-htest]'); await p.waitForTimeout(300); await p.screenshot({ path: `${S}hsk-test-${w}.png` }); await p.click('#rClose');
    console.log(w, 'scrollW end', await p.evaluate(() => document.documentElement.scrollWidth));
    console.log(w, 'errors', errs);
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
