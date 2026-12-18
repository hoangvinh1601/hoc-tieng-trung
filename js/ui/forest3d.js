'use strict';
/* ---------- "Rừng của tôi", game view: a 3D island in a misty bay of limestone peaks (three.js, loaded only here).
   Tap the ground to walk, tap a tree to walk to it and visit it, drag to look around, pinch or wheel to zoom,
   arrow keys / WASD when the scene has focus. Falls back to the 2.5D scene when WebGL or the module is missing. */
const F3D = { refresh: () => {} };
let F3_LIB = null, F3_STOP = null;
function f3dHtml(ws, sel) {
  setTimeout(() => f3dMount(ws, sel));
  return `<div id="f3d" class="f3d"><canvas tabindex="0" aria-label="Rừng 3D: chạm mặt đất để đi, chạm cây để xem, kéo để xoay, chụm hoặc lăn chuột để phóng to"></canvas></div>
   <p class="small mute" style="margin:0">Chạm đất để đi, chạm cây để xem cây. Kéo để xoay góc nhìn, chụm hai ngón hoặc lăn chuột để phóng to. Bàn phím: mũi tên hoặc WASD. ${ws.filter(w => canPick(w.id)).length} cây có thể hái hôm nay (đốm sáng vàng).</p>`;
}
function f3dMount(ws, sel) {
  const box = $('#f3d'); if (!box) return;
  if (F3_STOP) F3_STOP();
  const fail = () => { if (box.isConnected) box.outerHTML = forestScene(ws, sel); };
  if (!window.WebGLRenderingContext) return fail();
  (F3_LIB = F3_LIB || import(new URL('js/vendor/three.module.min.js', document.baseURI).href))
    .then(T => box.isConnected && f3dBuild(T, box, ws, fail)).catch(fail);
}

// smooth wave noise, enough for rocks and hills
const f3n = (x, z) => Math.sin(x * 1.7 + z * .9) * .5 + Math.sin(x * .6 - z * 1.3 + 1.3) * .35 + Math.sin(x * 3.1 + z * 2.3) * .15;

function f3dBuild(T, box, ws, fail) {
  const cv = box.querySelector('canvas'), W = () => box.clientWidth, H = () => box.clientHeight, big = innerWidth > 700;
  let R; try { R = new T.WebGLRenderer({ canvas: cv, antialias: true }); } catch (e) { return fail(); }
  R.setPixelRatio(Math.min(devicePixelRatio, 1.5)); R.setSize(W(), H(), false);
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = big; R.shadowMap.type = T.PCFSoftShadowMap;
  const S = new T.Scene(), cam = new T.PerspectiveCamera(48, W() / H(), 0.1, 400);
  const sky = document.createElement('canvas'); sky.width = 2; sky.height = 256; const sx = sky.getContext('2d'), gr = sx.createLinearGradient(0, 0, 0, 256);
  [[0, '#7fb2df'], [.55, '#cfe3ee'], [.75, '#f4e6cf'], [1, '#e9d6b8']].forEach(([o, c]) => gr.addColorStop(o, c)); sx.fillStyle = gr; sx.fillRect(0, 0, 2, 256);
  const skyT = new T.CanvasTexture(sky); skyT.colorSpace = T.SRGBColorSpace; S.background = skyT; S.fog = new T.FogExp2('#dfe6e4', 0.012);
  S.add(new T.HemisphereLight('#eaf4ff', '#6b7f55', 1.2));
  const sun = new T.DirectionalLight('#ffe9c4', 2.2); sun.position.set(-30, 28, -18); S.add(sun);
  if (big) { sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25 }); sun.shadow.bias = -0.0005; }
  const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .85, ...o });
  const vc = M('#fff', { vertexColors: true }), tc = new T.Color();
  const n = ws.length, c = Math.max(3, Math.ceil(Math.sqrt(n))), gap = 3, IR = c * gap * 0.72 + 3.5;

  // sea with a slow swell
  const seaG = new T.PlaneGeometry(260, 260, 60, 60); seaG.rotateX(-Math.PI / 2);
  const sea = new T.Mesh(seaG, M('#3f8f97', { roughness: .18, metalness: .15, transparent: true, opacity: .93 })); sea.position.y = -.35; S.add(sea);
  const seaP = seaG.attributes.position;
  // island: a low hill that fades into a sandy shore
  const islG = new T.RingGeometry(.01, IR + 2.5, 72, 28); islG.rotateX(-Math.PI / 2);
  const col = [], cG = new T.Color('#6fae55'), cG2 = new T.Color('#8cc46a'), cS = new T.Color('#d9c79a');
  for (let i = 0, p = islG.attributes.position; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x, z), e = Math.min(1, Math.max(0, (IR + 2.5 - d) / 2.5));
    p.setY(i, e < 1 ? -.6 + e * .6 : f3n(x * .15, z * .15) * .12 * Math.min(1, Math.max(0, (IR - d) / 3)));
    tc.copy(cG).lerp(cG2, (f3n(x * .4, z * .4) + 1) / 2).lerp(cS, 1 - Math.min(1, Math.max(0, (IR + 1 - d) / 1.2))); col.push(tc.r, tc.g, tc.b);
  }
  islG.setAttribute('color', new T.Float32BufferAttribute(col, 3)); islG.computeVertexNormals();
  const isl = new T.Mesh(islG, vc); isl.receiveShadow = true; S.add(isl);
  // limestone peaks rising out of the bay, with green caps
  const rockG = new T.SphereGeometry(1, 20, 16), rp = rockG.attributes.position, rc = [], cR = new T.Color('#8d948a'), cR2 = new T.Color('#5f6b5c'), cT = new T.Color('#4d7a44');
  for (let i = 0; i < rp.count; i++) {
    const x = rp.getX(i), y = rp.getY(i), z = rp.getZ(i), k = 1 + f3n(x * 3, z * 3 + y * 2) * .18 - (y > 0 ? y * .35 : 0);
    rp.setXYZ(i, x * k, y, z * k); tc.copy(cR).lerp(cR2, (f3n(y * 6, x * 4) + 1) / 2); if (y > .6) tc.lerp(cT, (y - .6) / .4); rc.push(tc.r, tc.g, tc.b);
  }
  rockG.setAttribute('color', new T.Float32BufferAttribute(rc, 3)); rockG.computeVertexNormals();
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * Math.PI * 2 + (i % 3) * .35, d = IR + 9 + (i * 37 % 40), h = 7 + (i * 53 % 13), r = 2 + (i * 29 % 4);
    const rock = new T.Mesh(rockG, vc); rock.scale.set(r, h, r * (.8 + (i % 3) * .2)); rock.position.set(Math.cos(a) * d, h * .45 - .8, Math.sin(a) * d); rock.rotation.y = i; S.add(rock);
  }

  // trees: shape by kind (flower, timber, fruit) and stage 0-6; label = the seed word
  const G = { trunk: new T.CylinderGeometry(.1, .17, 1, 10), cone: new T.ConeGeometry(.8, 1.5, 14), ball: new T.IcosahedronGeometry(.8, 2), dot: new T.SphereGeometry(.13, 10, 8), glow: new T.SphereGeometry(.16, 12, 10), ring: new T.TorusGeometry(.9, .06, 8, 32) };
  const MT = { trunk: M('#6e4a2e'), leaf: [M('#3e8a45'), M('#4f9e4a'), M('#5fae55'), M('#2f7a48')], dry: M('#a99566'), seed: M('#6b4a2b'), flower: [M('#ff8fb1'), M('#ffd1e0'), M('#c58cff')], fruit: M('#ff9a2e', { roughness: .45 }),
    gold: new T.MeshBasicMaterial({ color: '#ffe27a' }), sel: new T.MeshBasicMaterial({ color: '#ffd54f' }) };
  const trees = [], hits = [];
  ws.forEach((w, k) => {
    const g = new T.Group(), s = fStage(w.id), kind = fKind(w.id), dry = fDry(w.id), sc = 0.4 + s * 0.14, rnd = q => ((k * 9301 + q * 49297) % 233280) / 233280;
    const i = k % c, j = Math.floor(k / c), x = (i - (c - 1) / 2) * gap + (rnd(1) - .5) * 1.4, z = (j - (c - 1) / 2) * gap + (rnd(2) - .5) * 1.4;
    if (Math.hypot(x, z) > IR - 1) return;
    const add = (geo, mat, px, py, pz, sx = 1, sy = 1, sz = 1) => { const m = new T.Mesh(geo, mat); m.position.set(px, py, pz); m.scale.set(sx, sy, sz); m.castShadow = big; g.add(m); return m; };
    if (!s) add(G.ball, MT.seed, 0, .05, 0, .25, .12, .25);
    else {
      const leaf = dry ? MT.dry : MT.leaf[k % 4], th = kind === 1 ? 1.5 : 1;
      add(G.trunk, MT.trunk, 0, th * sc / 2, 0, sc, th * sc, sc);
      if (kind === 1) for (let l = 0; l < 4; l++) add(G.cone, leaf, 0, (th + .2 + l * .55) * sc, 0, (1.05 - l * .2) * sc, sc * .9, (1.05 - l * .2) * sc);
      else for (let b = 0; b < 4; b++) { const a = b * 2.1 + k, r = b ? .45 : 0; add(G.ball, leaf, Math.cos(a) * r * sc, (th + .45 + (b ? .05 : .3)) * sc, Math.sin(a) * r * sc, sc * (b ? .75 : .95), sc * (b ? .65 : .8), sc * (b ? .75 : .95)); }
      if (s >= 5 && kind !== 1) for (let d = 0; d < 7; d++) add(G.dot, kind ? MT.fruit : MT.flower[d % 3], Math.cos(d * 2.4) * .85 * sc, (th + .35 + (d % 3) * .3) * sc, Math.sin(d * 2.4) * .85 * sc);
    }
    const top = s ? (kind === 1 ? 3.6 : 2.4) * sc + .3 : .5;
    const lab = f3dLabel(T, w.t); lab.position.y = top + .35; g.add(lab);
    const mark = add(G.glow, MT.gold, 0, top + .8, 0); mark.castShadow = false; mark.visible = false;
    const ring = add(G.ring, MT.sel, 0, .05, 0); ring.rotation.x = -Math.PI / 2; ring.visible = false;
    const hit = add(new T.CylinderGeometry(.75, .75, top + .3, 6), new T.MeshBasicMaterial({ visible: false }), 0, (top + .3) / 2, 0);
    hit.userData.w = w; hits.push(hit);
    g.position.set(x, 0, z); S.add(g); trees.push({ w, g, mark, ring, lab });
  });
  F3D.refresh = () => trees.forEach(t => { t.mark.visible = canPick(t.w.id); t.ring.visible = !!(fSel && fSel.has(t.w.id)); });
  F3D.refresh();

  // the learner, in the colour of the equipped outfit
  const lk = (IT[eq().body] || {}).look || '', robe = (lk.split(':')[1] || (lk[0] === '#' ? lk : '')).slice(0, 7) || '#4f7fc4', me = new T.Group();
  [[new T.CylinderGeometry(.22, .42, 1, 16), M(robe), .5], [new T.SphereGeometry(.24, 18, 14), M('#f2c9a0', { roughness: .6 }), 1.25], [new T.SphereGeometry(.26, 18, 10, 0, Math.PI * 2, 0, 1.5), M('#2b2620'), 1.3]]
    .forEach(([geo, mat, y]) => { const m = new T.Mesh(geo, mat); m.position.y = y; m.castShadow = big; me.add(m); });
  me.position.set(0, 0, IR - 2); S.add(me);

  // camera and input
  let yaw = 0, pitch = .42, dist = 11 + c * .8, goal = null, onArrive = null, last = performance.now(), stop = false;
  const keys = {}, P = new Map(), ray = new T.Raycaster(), v2 = new T.Vector2(), ground = new T.Plane(new T.Vector3(0, 1, 0), 0), tmp = new T.Vector3();
  const pick = (cx, cy) => { const r = cv.getBoundingClientRect(); v2.set((cx - r.left) / r.width * 2 - 1, -(cy - r.top) / r.height * 2 + 1); ray.setFromCamera(v2, cam); return ray; };
  const walk = (x, z, then) => { const d = Math.hypot(x, z); if (d > IR - .8) { x *= (IR - .8) / d; z *= (IR - .8) / d; } goal = new T.Vector3(x, 0, z); onArrive = then; };
  let drag = null, pinch = 0;
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); drag = { x: e.clientX, y: e.clientY, moved: false }; if (P.size === 2) { const [a, b] = [...P.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
  cv.addEventListener('pointermove', e => {
    if (!P.has(e.pointerId)) return; const [px, py] = P.get(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]);
    if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); dist = Math.min(45, Math.max(4, dist * pinch / (d || 1))); pinch = d; drag.moved = true; return; }
    if (drag && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) drag.moved = true;
    if (drag && drag.moved) { yaw -= (e.clientX - px) * .008; pitch = Math.min(1.3, Math.max(.12, pitch + (e.clientY - py) * .006)); }
  });
  cv.addEventListener('pointerup', e => {
    P.delete(e.pointerId); if (!drag || drag.moved || P.size) { if (!P.size) drag = null; return; } drag = null;
    const r = pick(e.clientX, e.clientY), h = r.intersectObjects(hits)[0];
    if (h) { const w = h.object.userData.w, tp = h.object.parent.position, d = tmp.subVectors(me.position, tp).setY(0).normalize();
      if (fSel) { togSel(w.id); return F3D.refresh(); }
      return walk(tp.x + d.x * 1.2, tp.z + d.z * 1.2, () => treeDlg(fWords().find(x => x.id === w.id) || w)); }
    if (r.ray.intersectPlane(ground, tmp)) walk(tmp.x, tmp.z);
  });
  cv.addEventListener('wheel', e => { e.preventDefault(); dist = Math.min(45, Math.max(4, dist * (e.deltaY > 0 ? 1.1 : .9))); }, { passive: false });
  cv.addEventListener('keydown', e => { if (/^(Arrow|[wasd]$)/i.test(e.key)) { keys[e.key.toLowerCase()] = 1; e.preventDefault(); } });
  cv.addEventListener('keyup', e => { delete keys[e.key.toLowerCase()]; });
  const ro = new ResizeObserver(() => { R.setSize(W(), H(), false); cam.aspect = W() / H(); cam.updateProjectionMatrix(); }); ro.observe(box);

  function frame(now) {
    if (stop) return; if (!cv.isConnected || location.hash !== '#rung') return kill();
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const fw = (keys.arrowup || keys.w ? 1 : 0) - (keys.arrowdown || keys.s ? 1 : 0), sd = (keys.arrowright || keys.d ? 1 : 0) - (keys.arrowleft || keys.a ? 1 : 0);
    let mx = 0, mz = 0;
    if (fw || sd) { goal = null; mx = -Math.sin(yaw) * fw + Math.cos(yaw) * sd; mz = -Math.cos(yaw) * fw - Math.sin(yaw) * sd; const l = Math.hypot(mx, mz); mx /= l; mz /= l; }
    else if (goal) { tmp.subVectors(goal, me.position).setY(0); const d = tmp.length(); if (d < .15) { goal = null; const f = onArrive; onArrive = null; if (f) f(); } else { mx = tmp.x / d; mz = tmp.z / d; } }
    if (mx || mz) { const sp = 4 * dt, nx = me.position.x + mx * sp, nz = me.position.z + mz * sp; if (Math.hypot(nx, nz) < IR - .6) me.position.set(nx, 0, nz); me.rotation.y = Math.atan2(mx, mz); me.position.y = Math.abs(Math.sin(now / 90)) * .06; }
    for (let i = 0; i < seaP.count; i++) { const x = seaP.getX(i), z = seaP.getZ(i); seaP.setY(i, Math.sin(x * .25 + now / 900) * .12 + Math.cos(z * .3 + now / 1100) * .1); }
    seaP.needsUpdate = true;
    trees.forEach(t => { if (t.mark.visible) t.mark.position.y += Math.sin(now / 300) * .003; t.lab.visible = t.ring.visible || t.g.position.distanceTo(me.position) < 7; });
    cam.position.set(me.position.x + Math.sin(yaw) * Math.cos(pitch) * dist, Math.sin(pitch) * dist + 1, me.position.z + Math.cos(yaw) * Math.cos(pitch) * dist);
    cam.lookAt(me.position.x, 1, me.position.z);
    R.render(S, cam); requestAnimationFrame(frame);
  }
  const kill = () => { if (stop) return; stop = true; ro.disconnect(); R.dispose(); if (F3_STOP === kill) F3_STOP = null; };
  F3_STOP = kill;
  requestAnimationFrame(frame);
}

function f3dLabel(T, text) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), f = '600 44px system-ui,sans-serif';
  x.font = f; const w = Math.ceil(x.measureText(text).width) + 28; c.width = w; c.height = 64;
  x.font = f; x.fillStyle = 'rgba(255,253,247,.88)'; x.beginPath(); x.roundRect ? x.roundRect(0, 4, w, 56, 16) : x.rect(0, 4, w, 56); x.fill();
  x.fillStyle = '#24361f'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, 33);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
  const s = new T.Sprite(new T.SpriteMaterial({ map: t, depthWrite: false, fog: false })); s.scale.set(w / 64 * .55, .55, 1); return s;
}
