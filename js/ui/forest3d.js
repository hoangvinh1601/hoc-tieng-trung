'use strict';
/* ---------- "Rừng của tôi", game view: a 3D forest glade with a stream and a lotus pond (three.js r160, loaded only here).
   Three scenes (Suối rừng, Hoàng hôn, Mùa thu) and two quality levels, saved per device; phones start on Thấp.
   Tap the ground to walk, tap a tree to walk to it and visit it, drag to look around, pinch or wheel to zoom,
   arrow keys / WASD when the scene has focus. The player is the Meshy 3D character (nam); nữ uses a stand-in until
   its model arrives. Sky, water, grass, trees, rocks and lotus are generated here. Falls back to the 2.5D scene. */
const F3D = { refresh: () => {} };
let F3POS = null; // where the player stood and looked, kept when the scene rebuilds (e.g. after closing a tree's dialog)
let F3_LIB = null, F3_STOP = null;
const F3K = 'hoc-f3d', F3S = ['Suối rừng', 'Hoàng hôn', 'Mùa thu'];
const f3o = () => Object.assign({ s: 0, q: innerWidth < 700 || (navigator.deviceMemory || 8) < 4 ? 0 : 1 }, JSON.parse(localStorage.getItem(F3K) || '{}'));
function f3dHtml(ws, sel) {
  const o = f3o();
  setTimeout(() => f3dMount(ws, sel));
  return `<div id="f3d" class="f3d"><canvas tabindex="0" aria-label="Rừng 3D: chạm mặt đất để đi, chạm cây để xem, kéo để xoay, chụm hoặc lăn chuột để phóng to"></canvas>
   <div class="f3bar"><button class="chipbtn" data-f3="s">Cảnh: ${F3S[o.s]}</button><button class="chipbtn" data-f3="q">Chất lượng: ${o.q ? 'Cao' : 'Thấp'}</button><button class="chipbtn" data-f3="h">Về vườn</button></div>
   <button class="f3cmp" data-f3="h" hidden aria-label="Hướng về vườn của tôi"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 2l6 18-6-4-6 4z" fill="currentColor"/></svg><span></span></button>
   <div class="f3load" role="status">Đang dựng rừng…</div></div>
   <p class="small mute" style="margin:0">Cây trong rào đá là cây của bạn, mỗi cây ghi tên từ đã gieo. Chạm đất để đi, chạm cây để xem cây. Kéo để xoay góc nhìn, chụm hai ngón hoặc lăn chuột để phóng to. Bàn phím: mũi tên hoặc WASD. ${ws.filter(w => canPick(w.id)).length} cây có thể hái hôm nay (đốm sáng vàng). Máy chạy chậm thì chọn Chất lượng: Thấp.</p>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-f3]'); if (!b) return;
  if (b.dataset.f3 === 'h') return F3D.home && F3D.home();
  const o = f3o(); if (b.dataset.f3 === 's') o.s = (o.s + 1) % F3S.length; else o.q = o.q ? 0 : 1;
  localStorage.setItem(F3K, JSON.stringify(o)); if (typeof syncMark === 'function') syncMark('view'); render();
});
function f3dMount(ws, sel) {
  const box = $('#f3d'); if (!box) return;
  if (F3_STOP) F3_STOP();
  const fail = e => { if (e) console.warn('3D forest:', e); if (box.isConnected) box.outerHTML = forestScene(ws, sel); };
  if (!window.WebGLRenderingContext) return fail();
  const u = f => import(new URL('js/vendor/' + f, document.baseURI).href);
  (F3_LIB = F3_LIB || Promise.all([u('three.module.min.js'), u('Sky.js'), u('Water.js')]))
    .then(([T, S, W]) => box.isConnected && f3dBuild(T, S.Sky, W.Water, box, ws, fail)).catch(fail);
}

// smooth wave noise, enough for rocks and hills
const f3n = (x, z) => Math.sin(x * 1.7 + z * .9) * .5 + Math.sin(x * .6 - z * 1.3 + 1.3) * .35 + Math.sin(x * 3.1 + z * 2.3) * .15;
const f3sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const F3P = [ // sky, light, fog and colours per scene
  { el: 40, az: 150, tu: 5, ra: 1.4, exp: .5, fog: '#b8c9bd', fd: .012, hemi: ['#e4f0ea', '#4d5a38', .7], sun: ['#fff1d6', 2.6],
    leaf: ['#3d7a35', '#4e8c3c', '#5d9a44', '#2f6a33', '#6aa64d'], pine: ['#2a4f2c', '#355e33'], grass: ['#3e6e2a', '#7fae4e'], deco: ['willow', 'broad', 'broad', 'pine', 'blossom'] },
  { el: 6, az: 205, tu: 8, ra: 2.2, exp: .55, fog: '#e0a878', fd: .012, hemi: ['#ffd8b0', '#5a4632', .9], sun: ['#ffb87a', 3.4],
    leaf: ['#4d6a2c', '#5a7530', '#6e7a2e', '#3f5d2a', '#7a8a3a'], pine: ['#24402a', '#2d4a2c'], grass: ['#5c6a2c', '#c2a050'], deco: ['pine', 'pine', 'pine', 'broad', 'willow'] },
  { el: 22, az: 125, tu: 4, ra: 1.1, exp: .48, fog: '#d8c8a6', fd: .011, hemi: ['#fff0da', '#5a4a30', .7], sun: ['#ffe2b0', 2.8],
    leaf: ['#d24e1c', '#e8862a', '#bb3219', '#efae36', '#c9661f'], pine: ['#2c4b2d', '#3a5a30'], grass: ['#6c7f36', '#c0a45a'], deco: ['broad', 'broad', 'pine', 'broad', 'willow'] }];

// canvas textures: leaves, blossom, willow strands, pine needles, grass, lotus petal, ground speckle, water normals
function f3Tex(T, w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = T.RepeatWrapping; return t;
}
const f3r = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
function f3Leaves(x, w, h, pal, r, bloom) {
  for (let i = 0; i < 90; i++) {
    const a = r() * 6.28, d = Math.sqrt(r()) * w * .42, px = w / 2 + Math.cos(a) * d, py = h / 2 + Math.sin(a) * d;
    x.save(); x.translate(px, py); x.rotate(r() * 6.28); x.fillStyle = pal[i % pal.length]; x.globalAlpha = .85 + r() * .15;
    x.beginPath(); x.ellipse(0, 0, 10 + r() * 6, 4.5 + r() * 2, 0, 0, 6.28); x.fill();
    x.strokeStyle = 'rgba(0,0,0,.18)'; x.lineWidth = 1; x.beginPath(); x.moveTo(-10, 0); x.lineTo(10, 0); x.stroke(); x.restore();
  }
  if (bloom) for (let i = 0; i < 34; i++) {
    const a = r() * 6.28, d = Math.sqrt(r()) * w * .4, px = w / 2 + Math.cos(a) * d, py = h / 2 + Math.sin(a) * d;
    x.fillStyle = i % 3 ? '#ffc2d4' : '#fff0f4'; for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(px + Math.cos(k * 1.26) * 4, py + Math.sin(k * 1.26) * 4, 3.6, 0, 6.28); x.fill(); }
    x.fillStyle = '#f7c948'; x.beginPath(); x.arc(px, py, 1.8, 0, 6.28); x.fill();
  }
}
function f3Texs(T, P) {
  const r = f3r(7);
  return {
    leaf: f3Tex(T, 256, 256, (x, w, h) => f3Leaves(x, w, h, P.leaf, r)),
    bloom: f3Tex(T, 256, 256, (x, w, h) => f3Leaves(x, w, h, F3P[0].leaf, r, 1)),
    willow: f3Tex(T, 64, 256, (x, w, h) => { for (let s = 0; s < 3; s++) { const cx = 14 + s * 18; x.strokeStyle = '#5b6b2e'; x.beginPath(); x.moveTo(cx, 0); x.quadraticCurveTo(cx + 4, h / 2, cx - 2, h); x.stroke();
      for (let y = 6; y < h - 4; y += 7) for (const sd of [-1, 1]) { x.save(); x.translate(cx + (y / h) * 2, y); x.rotate(sd * (.5 + r() * .3)); x.fillStyle = P.leaf[(y + s) % P.leaf.length]; x.beginPath(); x.ellipse(sd * 5, 3, 6, 1.8, 0, 0, 6.28); x.fill(); x.restore(); } } }),
    needle: f3Tex(T, 256, 128, (x, w, h) => { x.strokeStyle = '#4a3a26'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); x.lineWidth = 1.4;
      for (let i = 0; i < 260; i++) { const t = r(), px = t * w, len = (1 - t * .7) * (18 + r() * 26), sd = r() < .5 ? -1 : 1; x.strokeStyle = P.pine[i % 2]; x.beginPath(); x.moveTo(px, h / 2); x.lineTo(px + len * .5, h / 2 + sd * len); x.stroke(); } }),
    grass: f3Tex(T, 128, 128, (x, w, h) => { for (let i = 0; i < 44; i++) { const bx = 6 + r() * (w - 12), top = r() * h * .45, bend = (r() - .5) * 30, g = x.createLinearGradient(0, h, 0, top);
      g.addColorStop(0, P.grass[0]); g.addColorStop(1, P.grass[1]); x.strokeStyle = g; x.lineWidth = 1.5 + r() * 2.5; x.beginPath(); x.moveTo(bx, h); x.quadraticCurveTo(bx + bend * .3, (h + top) / 2, bx + bend, top); x.stroke(); } }),
    petal: f3Tex(T, 64, 128, (x, w, h) => { const g = x.createLinearGradient(0, h, 0, 0); g.addColorStop(0, '#fff7f9'); g.addColorStop(.6, '#ffc9da'); g.addColorStop(1, '#f2789f');
      x.fillStyle = g; x.beginPath(); x.moveTo(w / 2, h); x.bezierCurveTo(-8, h * .55, w * .25, 6, w / 2, 0); x.bezierCurveTo(w * .75, 6, w + 8, h * .55, w / 2, h); x.fill(); }),
    ground: f3Tex(T, 256, 256, (x, w, h) => { x.fillStyle = '#d8d8d0'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = 150 + r() * 105 | 0; x.fillStyle = `rgb(${v},${v},${v * .92 | 0})`; x.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); } }, 1),
    water: (() => { const c = document.createElement('canvas'), N = 256; c.width = c.height = N; const x = c.getContext('2d'), im = x.createImageData(N, N), K = 6.2832 / N;
      const hf = (i, j) => Math.sin(i * K * 3 + Math.sin(j * K * 2) * 1.5) + Math.sin(j * K * 5 + i * K * 2) * .6 + Math.sin((i + j) * K * 9) * .25 + Math.sin((i * 4 - j * 7) * K) * .3;
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const dx = hf(i + 1, j) - hf(i - 1, j), dy = hf(i, j + 1) - hf(i, j - 1), l = Math.hypot(dx, dy, .5), o = (j * N + i) * 4;
        im.data[o] = (-dx / l * .5 + .5) * 255; im.data[o + 1] = (-dy / l * .5 + .5) * 255; im.data[o + 2] = (.5 / l * .5 + .5) * 255; im.data[o + 3] = 255; }
      x.putImageData(im, 0, 0); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t; })(),
  };
}

// merge [geometry, matrix] pairs into one non-indexed geometry (position, normal, uv)
function f3Merge(T, list) {
  const P = [], N = [], U = [];
  list.forEach(([g, m]) => { const n = (g.index ? g.toNonIndexed() : g).applyMatrix4(m); P.push(...n.attributes.position.array); N.push(...n.attributes.normal.array); U.push(...n.attributes.uv.array); });
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); return o;
}
// a tree: branches as tapered tubes, leaves as textured cards whose normals point out of the canopy (soft, round shading)
function f3Tree(T, type, seed) {
  const r = f3r(seed * 7919 + 13), wood = [], leaf = [], up = new T.Vector3(0, 1, 0), one = new T.Vector3(1, 1, 1), q = new T.Quaternion(), e = new T.Euler();
  const seg = (a, b, r0, r1) => { const d = b.clone().sub(a), l = d.length(); q.setFromUnitVectors(up, d.normalize()); wood.push([new T.CylinderGeometry(r1, r0, l, 7, 1, true), new T.Matrix4().compose(a.clone().lerp(b, .5), q, one)]); };
  const card = (p, w, h, rot, hang) => { const g = new T.PlaneGeometry(w, h); if (hang) g.translate(0, -h / 2, 0); leaf.push([g, new T.Matrix4().compose(p, q.setFromEuler(rot), one)]); };
  const rv = () => new T.Vector3(r() - .5, r() - .5, r() - .5).normalize();
  if (type === 'pine') {
    const H = 9 + r() * 3; seg(new T.Vector3(), new T.Vector3(0, H, 0), .32, .04);
    for (let t = 0; t < 11; t++) { const y = 2 + t * (H - 2.4) / 11, R = 2.9 * (1 - t / 11.5) + .35, n = 7 + (t < 5 ? 2 : 0);
      for (let k = 0; k < n; k++) { const a = k / n * 6.28 + t * .7 + r() * .4, g = new T.PlaneGeometry(R, R * .55); g.translate(R / 2, 0, 0); g.rotateX(-Math.PI / 2 + .25); g.rotateZ(-.32 - r() * .12); g.rotateY(-a);
        leaf.push([g, new T.Matrix4().makeTranslation(0, y, 0)]); } }
    card(new T.Vector3(0, H - .2, 0), .9, 1.6, e.set(0, 0, 0)); card(new T.Vector3(0, H - .2, 0), .9, 1.6, e.set(0, 1.57, 0));
  } else {
    const willow = type === 'willow', grow = (a, dir, len, rad, d) => {
      const b = a.clone().addScaledVector(dir, len); seg(a, b, rad, rad * .68);
      if (!d) { if (willow) for (let k = 0; k < 9; k++) card(b.clone().add(rv().multiplyScalar(.7)).setY(b.y + r() * .3), .55, 2.4 + r() * 2.2, e.set((r() - .5) * .25, r() * 6.28, (r() - .5) * .25), 1);
        else for (let k = 0; k < 5; k++) card(b.clone().addScaledVector(rv(), .85), 1.4 + r() * .5, 1.4 + r() * .5, e.set(r() * 6.28, r() * 6.28, r() * 6.28)); return; }
      for (let i = 0, n = d > 2 ? 2 : 3; i < n; i++) {
        const ax = new T.Vector3().crossVectors(dir, rv()).normalize(), nd = dir.clone().applyAxisAngle(ax, .45 + r() * .5).applyAxisAngle(up, i * 2.4 + r());
        nd.y += willow ? .45 : .22; grow(b, nd.normalize(), len * (.66 + r() * .14), rad * .66, d - 1);
      } };
    grow(new T.Vector3(), up.clone(), willow ? 2.6 : 2.2, .3, 4);
  }
  const W = f3Merge(T, wood), L = f3Merge(T, leaf); L.computeBoundingBox();
  const c = L.boundingBox.getCenter(new T.Vector3()), p = L.attributes.position, nn = L.attributes.normal, v = new T.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).sub(c); v.y += type === 'pine' ? 0 : 1.2; v.normalize(); nn.setXYZ(i, v.x, v.y, v.z); }
  return { wood: W, leaf: L, h: L.boundingBox.max.y };
}
// sway in the wind: leaves and grass bend with height, offset by where they stand
function f3Wind(mat, amp, uT) {
  mat.onBeforeCompile = s => { s.uniforms.uT = uT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    #ifdef USE_INSTANCING
      vec3 wo = instanceMatrix[3].xyz;
    #else
      vec3 wo = modelMatrix[3].xyz;
    #endif
    float wk = max(position.y, 0.) * ${amp.toFixed(3)};
    transformed.x += sin(uT * 1.7 + wo.x * .4 + wo.z * .3 + position.y * .6) * wk;
    transformed.z += cos(uT * 1.3 + wo.z * .4 + position.x * .5) * wk * .6;`); };
  return mat;
}

// the Meshy character: a one-mesh .glb packed by tools/pack-glb.py, read here without the full GLTF loader
async function f3Glb(T, url) {
  const b = await (await fetch(url)).arrayBuffer(), jl = new DataView(b).getUint32(12, true), j = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 20, jl))), o0 = 28 + jl;
  const bv = i => { const v = j.bufferViews[i]; return [o0 + (v.byteOffset || 0), v.byteLength]; };
  const A = i => { const a = j.accessors[i], C = { 5126: Float32Array, 5125: Uint32Array, 5123: Uint16Array, 5122: Int16Array, 5121: Uint8Array, 5120: Int8Array }[a.componentType], n = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[a.type];
    return new T.BufferAttribute(new C(b, bv(a.bufferView)[0] + (a.byteOffset || 0), a.count * n), n, !!a.normalized); };
  const tex = async (ref, srgb) => { if (!ref) return null; const im = j.images[j.textures[ref.index].source], [o, l] = bv(im.bufferView);
    const t = new T.Texture(await createImageBitmap(new Blob([new Uint8Array(b, o, l)], { type: im.mimeType }))); t.flipY = false; if (srgb) t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; return t; };
  const pr = j.meshes[0].primitives[0], m = j.materials[0], pb = m.pbrMetallicRoughness || {}, g = new T.BufferGeometry();
  g.setAttribute('position', A(pr.attributes.POSITION)); g.setAttribute('normal', A(pr.attributes.NORMAL)); g.setAttribute('uv', A(pr.attributes.TEXCOORD_0)); g.setIndex(A(pr.indices));
  const [map, mr, nm] = await Promise.all([tex(pb.baseColorTexture, 1), tex(pb.metallicRoughnessTexture), tex(m.normalTexture)]);
  const mesh = new T.Mesh(g, new T.MeshStandardMaterial({ map, metalnessMap: mr, roughnessMap: mr, normalMap: nm, metalness: pb.metallicFactor ?? 1, roughness: pb.roughnessFactor ?? 1, side: T.DoubleSide }));
  g.computeBoundingBox(); const bb = g.boundingBox, k = 1.75 / (bb.max.y - bb.min.y); mesh.scale.setScalar(k); mesh.position.y = -bb.min.y * k; return mesh;
}
// stand-in figure (nữ, or nam while the model loads)
function f3Stand(T, M, f) {
  const lk = (IT[eq().body] || {}).look || '', robe = (lk.split(':')[1] || (lk[0] === '#' ? lk : '')).slice(0, 7) || (f ? '#e9a8bf' : '#8fc4a8'), g = new T.Group();
  const add = (geo, mat, y, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(0, y, z); m.castShadow = true; g.add(m); };
  add(new T.LatheGeometry([[0, 0], [.42, 0], [.34, .5], [.2, 1.1], [.16, 1.35], [0, 1.38]].map(([a, b]) => new T.Vector2(a, b)), 24), M(robe), 0);
  add(new T.SphereGeometry(.17, 20, 16), M('#f2cfae', { roughness: .6 }), 1.52);
  const hair = M('#1d1a18', { roughness: .5 }); add(new T.SphereGeometry(.18, 20, 12, 0, 6.28, 0, 1.7), hair, 1.55); add(new T.SphereGeometry(.08, 12, 10), hair, 1.74, -.08);
  if (f) add(new T.CylinderGeometry(.13, .05, .8, 12), hair, 1.2, -.12);
  return g;
}

function f3dBuild(T, Sky, Water, box, ws, fail) {
  const cv = box.querySelector('canvas'), W = () => box.clientWidth, H = () => box.clientHeight, o = f3o(), hi = !!o.q, P = F3P[o.s] || F3P[0];
  let R; try { R = new T.WebGLRenderer({ canvas: cv, antialias: hi }); } catch (e) { return fail(e); }
  R.setPixelRatio(hi ? Math.min(devicePixelRatio, 1.5) : 1); R.setSize(W(), H(), false);
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = P.exp; R.shadowMap.enabled = hi; R.shadowMap.type = T.PCFSoftShadowMap;
  const S = new T.Scene(), cam = new T.PerspectiveCamera(50, W() / H(), .1, 1000), uT = { value: 0 }, TX = f3Texs(T, P);
  S.fog = new T.FogExp2(P.fog, P.fd);
  // sky, sun and image-based light from the same sky
  const sky = new Sky(), su = sky.material.uniforms, sunDir = new T.Vector3().setFromSphericalCoords(1, T.MathUtils.degToRad(90 - P.el), T.MathUtils.degToRad(P.az));
  sky.scale.setScalar(900); su.turbidity.value = P.tu; su.rayleigh.value = P.ra; su.mieCoefficient.value = .005; su.mieDirectionalG.value = .82; su.sunPosition.value.copy(sunDir);
  const pm = new T.PMREMGenerator(R), es = new T.Scene(); es.add(sky); S.environment = pm.fromScene(es).texture; S.add(sky); pm.dispose();
  S.add(new T.HemisphereLight(P.hemi[0], P.hemi[1], P.hemi[2]));
  const sun = new T.DirectionalLight(P.sun[0], P.sun[1]); sun.position.copy(sunDir).multiplyScalar(60); S.add(sun, sun.target);
  const n = ws.length, c = Math.max(3, Math.ceil(Math.sqrt(n))), gap = 4.2, IR = c * gap * .72 + 4;
  if (hi) { sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const s = sun.shadow.camera; s.left = s.bottom = -IR - 14; s.right = s.top = IR + 14; s.far = 160; sun.shadow.bias = -.0004; sun.shadow.normalBias = .03; }
  const M = (col, x = {}) => new T.MeshStandardMaterial({ color: col, roughness: .9, ...x });

  // ground: a glade with a pond and a stream, hills and karst peaks beyond
  const PC = [IR * .25, -(IR + 8)], PR = [8.5, 5.8], ST = [[PC[0] + 6, PC[1] - 3], [PC[0] + 13, PC[1] - 11], [PC[0] + 15, PC[1] - 24], [PC[0] + 27, PC[1] - 35], [PC[0] + 30, PC[1] - 60]];
  const FR = IR + .6, LIM = IR + 9, SP = [PC[0] - PR[0] - 2.5, PC[1] + 2], GA = Math.atan2(SP[1], SP[0]), GT = [Math.cos(GA) * (FR - 1), Math.sin(GA) * (FR - 1)];
  const seg2 = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz); };
  const wet = (x, z) => { let d = (Math.hypot((x - PC[0]) / PR[0], (z - PC[1]) / PR[1]) - 1) * PR[1]; for (let i = 1; i < ST.length; i++) d = Math.min(d, seg2(x, z, ST[i - 1], ST[i]) - 1.8 - i * .25); return d; };
  const pth = (x, z) => seg2(x, z, SP, GT), hgt = (x, z) => { const d = Math.hypot(x, z), w = wet(x, z); let y = f3n(x * .07, z * .07) * .4 * f3sm(IR * .5, IR + 4, d) + f3sm(IR + 16, 120, d) * (12 + f3n(x * .025, z * .03) * 9);
    return w < 0 ? -1 + Math.max(w, -1) * .2 : w < 2 ? y * f3sm(0, 2, w) - .55 * (1 - f3sm(0, 2, w)) : y; };
  const gG = new T.PlaneGeometry(300, 300, hi ? 220 : 140, hi ? 220 : 140); gG.rotateX(-Math.PI / 2);
  const gp = gG.attributes.position, col = [], tc = new T.Color(), cg = [new T.Color(P.grass[0]), new T.Color(P.grass[1])], mud = new T.Color('#5a4a36'), stone = new T.Color('#8a8578'), lawn = new T.Color(P.grass[0]).lerp(new T.Color('#9fb36a'), .45), dirt = new T.Color('#a58a62');
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i), y = hgt(x, z), w = wet(x, z); gp.setY(i, y);
    tc.copy(cg[0]).lerp(cg[1], (f3n(x * .3, z * .3) + 1) * .3).lerp(mud, 1 - f3sm(-.2, 1.8, w)).lerp(stone, f3sm(10, 22, y) * .7).lerp(lawn, (1 - f3sm(FR - .6, FR + .4, Math.hypot(x, z))) * .7).lerp(dirt, (1 - f3sm(.7, 1.5, pth(x, z))) * .8); col.push(tc.r, tc.g, tc.b); }
  gG.setAttribute('color', new T.Float32BufferAttribute(col, 3)); gG.computeVertexNormals();
  TX.ground.repeat.set(70, 70); const ground = new T.Mesh(gG, M('#fff', { vertexColors: true, map: TX.ground })); ground.receiveShadow = true; S.add(ground);
  // water everywhere at one level; the ground hides it except in the pond and stream
  const wG = new T.PlaneGeometry(300, 300); let water;
  if (hi) { water = new Water(wG, { textureWidth: 512, textureHeight: 512, waterNormals: TX.water, sunDirection: sunDir.clone(), sunColor: new T.Color(P.sun[0]), waterColor: new T.Color('#1d3a30'), distortionScale: 1.4, fog: true });
    water.material.uniforms.size.value = 3; }
  else { TX.water.repeat.set(40, 40); water = new T.Mesh(wG, M('#2c4a40', { roughness: .06, metalness: .2, normalMap: TX.water, normalScale: new T.Vector2(.3, .3) })); }
  water.rotation.x = -Math.PI / 2; water.position.y = -.3; S.add(water);

  // rocks: mossy stones along the water, big boulders and limestone peaks around
  const rockG = new T.IcosahedronGeometry(1, 3), rp = rockG.attributes.position, rc = [], cR = new T.Color('#8a8a82'), cR2 = new T.Color('#5d625a'), moss = new T.Color('#55703a');
  for (let i = 0; i < rp.count; i++) { const x = rp.getX(i), y = rp.getY(i), z = rp.getZ(i), k = 1 + f3n(x * 2.3 + z, y * 2.1 - z) * .16 + f3n(x * 6, z * 6 + y * 4) * .05;
    rp.setXYZ(i, x * k, y * k * (y < 0 ? .6 : 1), z * k); tc.copy(cR).lerp(cR2, (f3n(y * 5, x * 4) + 1) / 2).lerp(moss, f3sm(.35, .9, y) * .8); rc.push(tc.r, tc.g, tc.b); }
  rockG.setAttribute('color', new T.Float32BufferAttribute(rc, 3)); rockG.computeVertexNormals();
  const rr = f3r(31), rocks = [], dummy = new T.Object3D(), put = (x, z, s, sy = s) => { dummy.position.set(x, hgt(x, z) - s * .2, z); dummy.rotation.set(rr() * .4, rr() * 6.28, rr() * .4); dummy.scale.set(s * (.8 + rr() * .5), sy, s); dummy.updateMatrix(); rocks.push(dummy.matrix.clone()); };
  for (let i = 0; i < (hi ? 90 : 45); i++) { const a = rr() * 6.28, t = rr(); if (i % 3) put(PC[0] + Math.cos(a) * (PR[0] + .4), PC[1] + Math.sin(a) * (PR[1] + .4), .3 + rr() * .7);
    else { const s = ST[1 + (i % (ST.length - 1))], p0 = ST[i % (ST.length - 1)], sd = rr() < .5 ? -1 : 1; put(p0[0] + (s[0] - p0[0]) * t + sd * 2.3, p0[1] + (s[1] - p0[1]) * t + sd * .8, .3 + rr() * .6); } }
  for (let i = 0; i < 14; i++) { const a = rr() * 6.28, d = IR + 10 + rr() * 30; put(Math.cos(a) * d, Math.sin(a) * d, 1.4 + rr() * 2.2, 1.2 + rr() * 2.5); }
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28 + rr() * .3, d = 105 + rr() * 30, x = Math.cos(a) * d, z = Math.sin(a) * d, s = 9 + rr() * 9;
    dummy.position.set(x, hgt(x, z) - 4, z); dummy.rotation.set(0, rr() * 6.28, 0); dummy.scale.set(s, 22 + rr() * 30, s * (.7 + rr() * .4)); dummy.updateMatrix(); rocks.push(dummy.matrix.clone()); }
  for (let a = GA + .2; a < GA + 6.28 - .2; a += .55 / FR) { const x = Math.cos(a) * FR, z = Math.sin(a) * FR; dummy.position.set(x, hgt(x, z) + .04, z); dummy.rotation.set(0, -a + rr() * .4, 0); dummy.scale.set(.34, .24 + rr() * .1, .3); dummy.updateMatrix(); rocks.push(dummy.matrix.clone()); }
  const rockI = new T.InstancedMesh(rockG, M('#fff', { vertexColors: true }), rocks.length); rocks.forEach((m, i) => rockI.setMatrixAt(i, m)); rockI.castShadow = rockI.receiveShadow = hi; S.add(rockI);

  // lotus pond: pads and flowers
  const padG = new T.CircleGeometry(.6, 20, .25, 6.03); padG.rotateX(-Math.PI / 2);
  const pads = new T.InstancedMesh(padG, M('#3f7a3a', { roughness: .5, side: T.DoubleSide }), 34), lot = [];
  for (let i = 0; i < 34; i++) { const a = rr() * 6.28, d = Math.sqrt(rr()) * .85, x = PC[0] + Math.cos(a) * d * PR[0], z = PC[1] + Math.sin(a) * d * PR[1];
    dummy.position.set(x, -.27, z); dummy.rotation.set(0, rr() * 6.28, 0); dummy.scale.setScalar(.7 + rr() * .8); dummy.updateMatrix(); pads.setMatrixAt(i, dummy.matrix); if (i % 3 === 0) lot.push([x, z]); }
  S.add(pads);
  const pet = []; for (let l = 0; l < 2; l++) for (let k = 0; k < 8; k++) { const g = new T.PlaneGeometry(.22, .4); g.translate(0, .2, 0); g.rotateX(-.35 - l * .35); g.rotateY(k / 8 * 6.28 + l * .4); pet.push([g, new T.Matrix4().makeScale(1 - l * .25, 1 - l * .2, 1 - l * .25)]); }
  const lotus = new T.InstancedMesh(f3Merge(T, pet), M('#fff', { map: TX.petal, alphaTest: .4, side: T.DoubleSide, roughness: .6 }), lot.length);
  lot.forEach(([x, z], i) => { dummy.position.set(x + .2, -.25, z); dummy.rotation.set(0, i, 0); dummy.scale.setScalar(1.3); dummy.updateMatrix(); lotus.setMatrixAt(i, dummy.matrix); }); S.add(lotus);

  // tree models: a few of each kind, shared by the word trees and the trees around the glade
  const kinds = ['broad', 'blossom', 'willow', 'pine'], TM = {};
  kinds.forEach((k, i) => TM[k] = [0, 1, 2].map(s => f3Tree(T, k === 'blossom' ? 'broad' : k, i * 10 + s)));
  const leafMat = (map, col, wind) => { const m = f3Wind(M(col, { map, alphaTest: .45, side: T.DoubleSide, roughness: .8 }), wind, uT); m.shadowSide = T.DoubleSide; return m; };
  const LM = { broad: leafMat(TX.leaf, '#fff', .035), blossom: leafMat(TX.bloom, '#fff', .035), willow: leafMat(TX.willow, '#fff', .06), pine: leafMat(TX.needle, '#fff', .012) };
  const depth = map => new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map, alphaTest: .45 });
  const DM = { broad: depth(TX.leaf), blossom: depth(TX.bloom), willow: depth(TX.willow), pine: depth(TX.needle) }, bark = M('#5a4330', { roughness: 1 });
  const dry = leafMat(TX.leaf, '#b49862', .035), tint = ['#fff', '#e6f0d8', '#fff3e0', '#dfe8d0'].map(c => leafMat(TX.leaf, c, .035));
  // trees around the glade, instanced per model
  const deco = {}, dr = f3r(57);
  for (let i = 0; i < (hi ? 70 : 28); i++) { const a = dr() * 6.28, d = IR + 11 + Math.pow(dr(), .7) * 64, x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (wet(x, z) < 1.2 || hgt(x, z) > 9 || pth(x, z) < 3) continue; const kd = wet(x, z) < 6 && dr() < .7 ? 'willow' : P.deco[i % P.deco.length], key = kd + (i % 3);
    dummy.position.set(x, hgt(x, z) - .1, z); dummy.rotation.set(0, dr() * 6.28, 0); dummy.scale.setScalar(.85 + dr() * .6); dummy.updateMatrix(); (deco[key] = deco[key] || []).push(dummy.matrix.clone()); }
  Object.entries(deco).forEach(([key, ms]) => { const kd = key.slice(0, -1), t = TM[kd][+key.slice(-1)];
    [[t.wood, bark], [t.leaf, LM[kd]]].forEach(([g, m], li) => { const im = new T.InstancedMesh(g, m, ms.length); ms.forEach((x, i) => im.setMatrixAt(i, x)); im.castShadow = hi; im.receiveShadow = hi; if (li) im.customDepthMaterial = DM[kd]; S.add(im); }); });

  // grass tufts
  const tuft = []; for (let k = 0; k < 3; k++) { const g = new T.PlaneGeometry(.9, .7); g.translate(0, .35, 0); g.rotateY(k * 1.05); tuft.push([g, new T.Matrix4()]); }
  const tG = f3Merge(T, tuft), tn = tG.attributes.normal; for (let i = 0; i < tn.count; i++) tn.setXYZ(i, 0, 1, 0);
  const gN = hi ? 5600 : 1400, grass = new T.InstancedMesh(tG, f3Wind(M('#fff', { map: TX.grass, alphaTest: .5, side: T.DoubleSide }), .18, uT), gN), gr2 = f3r(99), gc = new T.Color();
  for (let i = 0, k = 0; i < gN; k++) { const a = gr2() * 6.28, d = Math.sqrt(gr2()) * 75, x = Math.cos(a) * d, z = Math.sin(a) * d, w = wet(x, z);
    if (k > gN * 4) break; const pd = pth(x, z); if (w < .3 || hgt(x, z) > 14 || d < FR + .8 || pd < 1.3) continue; const sh = .35 + .65 * f3sm(FR, FR + 6, d) * f3sm(1.3, 4, pd);
    dummy.position.set(x, hgt(x, z), z); dummy.rotation.set(0, gr2() * 6.28, 0); dummy.scale.set(1, (.6 + gr2() * (w < 3 ? 1.6 : .9)) * sh, 1); dummy.updateMatrix(); grass.setMatrixAt(i, dummy.matrix);
    grass.setColorAt(i, gc.setHSL(.2 + gr2() * .06, .3, .72 + gr2() * .26)); i++; }
  grass.receiveShadow = hi; S.add(grass);

  // word trees: kind sets the model (flower: blossom, timber: pine, fruit: broadleaf with fruit), stage sets the size
  const G = { dot: new T.SphereGeometry(.16, 10, 8), glow: new T.SphereGeometry(.2, 12, 10), ring: new T.TorusGeometry(1.2, .07, 8, 40), seed: new T.SphereGeometry(.3, 12, 8), halo: new T.CircleGeometry(1.3, 32).rotateX(-Math.PI / 2) };
  const haloM = new T.MeshBasicMaterial({ map: f3Tex(T, 64, 64, (x, w, h) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff3b0cc'); g.addColorStop(.6, '#ffe58a55'); g.addColorStop(1, '#ffe58a00'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, blending: T.AdditiveBlending });
  const MT = { fruit: M('#ff8a1f', { roughness: .4 }), fl: M('#ff8fb1', { roughness: .5 }), gold: new T.MeshBasicMaterial({ color: '#ffe27a' }), sel: new T.MeshBasicMaterial({ color: '#ffd54f' }), seed: M('#6b4a2b') };
  const pinM = new T.SpriteMaterial({ map: f3Tex(T, 64, 96, x => { x.fillStyle = '#ffcf4a'; x.strokeStyle = '#6b4a12'; x.lineWidth = 5; x.beginPath(); x.arc(32, 32, 24, Math.PI * .8, Math.PI * .2); x.lineTo(32, 90); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#fff8e0'; x.beginPath(); x.arc(32, 32, 10, 0, 7); x.fill(); }), depthTest: false, fog: false, sizeAttenuation: false });
  const trees = [], hits = [];
  ws.forEach((w, k) => {
    const g = new T.Group(), s = fStage(w.id), kind = fKind(w.id), isDry = fDry(w.id), rnd = q => ((k * 9301 + q * 49297) % 233280) / 233280;
    const i = k % c, j = Math.floor(k / c), x = (i - (c - 1) / 2) * gap + (rnd(1) - .5) * 1.6, z = (j - (c - 1) / 2) * gap + (rnd(2) - .5) * 1.6;
    if (Math.hypot(x, z) > IR - 1) return;
    const add = (geo, mat, px, py, pz, sc = 1) => { const m = new T.Mesh(geo, mat); m.position.set(px, py, pz); m.scale.setScalar(sc); m.castShadow = hi; m.receiveShadow = hi; g.add(m); return m; };
    let top = .6;
    if (!s) { const m = add(G.seed, MT.seed, 0, 0, 0); m.scale.set(1, .4, 1); }
    else { const kd = kind === 1 ? 'pine' : kind === 0 && s >= 5 ? 'blossom' : 'broad', t = TM[kd][k % 3], sc = (kd === 'pine' ? .22 : .28) + s * (kd === 'pine' ? .095 : .12);
      add(t.wood, bark, 0, 0, 0, sc); const lm = add(t.leaf, isDry ? dry : kd === 'broad' ? (o.s === 2 ? LM.broad : tint[k % 4]) : LM[kd], 0, 0, 0, sc); lm.customDepthMaterial = DM[kd];
      top = t.h * sc + .2;
      if (s >= 5 && kind !== 1) for (let d = 0; d < 9; d++) add(G.dot, kind ? MT.fruit : MT.fl, Math.cos(d * 2.4) * 1.6 * sc, top * (.45 + (d % 3) * .12), Math.sin(d * 2.4) * 1.6 * sc); }
    const halo = add(G.halo, haloM, 0, .06, 0); halo.castShadow = halo.receiveShadow = false;
    const pin = new T.Sprite(pinM); pin.center.set(.5, 0); pin.scale.set(.026, .039, 1); pin.position.y = top + .9; pin.renderOrder = 2; g.add(pin);
    const lab = f3dLabel(T, w.t); lab.position.y = Math.min(top + .45, 1.9); g.add(lab);
    const mark = add(G.glow, MT.gold, 0, top + 1, 0); mark.castShadow = false; mark.visible = false;
    const ring = add(G.ring, MT.sel, 0, .08, 0); ring.rotation.x = -Math.PI / 2; ring.visible = false; ring.castShadow = false;
    const hit = add(new T.CylinderGeometry(1, 1, top + .4, 6), new T.MeshBasicMaterial({ visible: false }), 0, (top + .4) / 2, 0); hit.castShadow = false;
    hit.userData.w = w; hits.push(hit);
    g.position.set(x, hgt(x, z), z); g.rotation.y = rnd(3) * 6.28; S.add(g); trees.push({ w, g, mark, ring, lab, pin });
  });
  F3D.refresh = () => trees.forEach(t => { t.mark.visible = canPick(t.w.id); t.ring.visible = !!(fSel && fSel.has(t.w.id)); });
  F3D.refresh();

  // floating pollen in the light
  const pN = 160, pG = new T.BufferGeometry(), pa = new Float32Array(pN * 3), pr = f3r(5);
  for (let i = 0; i < pN; i++) pa.set([(pr() - .5) * 2 * IR, .5 + pr() * 4, (pr() - .5) * 2 * IR], i * 3);
  pG.setAttribute('position', new T.BufferAttribute(pa, 3));
  const motes = new T.Points(pG, new T.PointsMaterial({ color: o.s === 1 ? '#ffc98a' : '#fff6c8', size: .07, transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false })); S.add(motes);

  // the player: stand-in first, the Meshy model swaps in when it has loaded
  const me = new T.Group(), female = typeof sex === 'function' && sex() === 'f';
  let body = f3Stand(T, M, female); me.add(body); me.position.set(SP[0], hgt(SP[0], SP[1]), SP[1]); me.rotation.y = Math.atan2(GT[0] - SP[0], GT[1] - SP[1]); S.add(me);
  // glowing line on the ground along the wall
  const bG = new T.RingGeometry(FR - .55, FR - .3, 160, 1).rotateX(-Math.PI / 2), bp = bG.attributes.position;
  for (let i = 0; i < bp.count; i++) bp.setY(i, hgt(bp.getX(i), bp.getZ(i)) + .06);
  const bMat = new T.MeshBasicMaterial({ color: '#ffd76a', transparent: true, opacity: .7, depthWrite: false, blending: T.AdditiveBlending, fog: false }); S.add(new T.Mesh(bG, bMat));
  // gate sign over the gap in the wall
  const sign = f3dLabel(T, 'Vườn của tôi'); sign.position.set(Math.cos(GA) * FR, hgt(Math.cos(GA) * FR, Math.sin(GA) * FR) + 1.9, Math.sin(GA) * FR); sign.scale.multiplyScalar(1.1); S.add(sign);
  [-.2, .2].forEach(da => { const x = Math.cos(GA + da) * FR, z = Math.sin(GA + da) * FR, m = new T.Mesh(new T.CylinderGeometry(.09, .11, 1.6, 7), M('#8a6a3a')); m.position.set(x, hgt(x, z) + .8, z); m.castShadow = hi; S.add(m); });
  let mix = null, act = {}, cur = null; const anim = k => { const a = act[k]; if (!a || cur === a) return; a.reset().fadeIn(.25).play(); if (cur) cur.fadeOut(.25); cur = a; };
  if (female) import(new URL('js/vendor/GLTFLoader.js', document.baseURI).href).then(({ GLTFLoader }) => new GLTFLoader().loadAsync(new URL('assets/3d/hero-f.glb', document.baseURI).href)).then(g => {
    if (stop) return; const m = g.scene; mix = new T.AnimationMixer(m); g.animations.forEach(c => { act[c.name] = mix.clipAction(c); }); anim('Idle'); mix.update(.01); m.updateMatrixWorld(true);
    const bb = new T.Box3().setFromObject(m, true), k = 1.75 / (bb.max.y - bb.min.y);
    m.scale.setScalar(k); m.position.y = -bb.min.y * k; m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
    me.remove(body); body = m; me.add(m);
  }).catch(e => console.warn('3D character:', e));
  if (!female) f3Glb(T, new URL('assets/3d/hero-m.glb', document.baseURI).href).then(m => { if (stop) return; m.castShadow = true; me.remove(body); body = m; me.add(m); }).catch(e => console.warn('3D character:', e));

  // camera and input
  const ok0 = (x, z) => Math.hypot(x, z) < LIM && wet(x, z) > .4;
  let yaw = Math.atan2(SP[0] - GT[0], SP[1] - GT[1]), pitch = .3, dist = 7 + c * .3, goal = null, onArrive = null, last = performance.now(), stop = false, shown = false;
  if (F3POS && F3POS.n === n && ok0(F3POS.x, F3POS.z)) { me.position.set(F3POS.x, hgt(F3POS.x, F3POS.z), F3POS.z); me.rotation.y = F3POS.r; ({ yaw, pitch, dist } = F3POS); }
  const cmp = box.querySelector('.f3cmp'), cmpI = cmp.querySelector('svg'), cmpT = cmp.querySelector('span');
  const keys = {}, Pp = new Map(), ray = new T.Raycaster(), v2 = new T.Vector2(), tmp = new T.Vector3(), lim = LIM;
  const pick = (cx, cy) => { const r = cv.getBoundingClientRect(); v2.set((cx - r.left) / r.width * 2 - 1, -(cy - r.top) / r.height * 2 + 1); ray.setFromCamera(v2, cam); return ray; };
  const ok = (x, z) => Math.hypot(x, z) < lim && wet(x, z) > .4;
  F3D.home = () => { goal = null; onArrive = null; for (const k in keys) delete keys[k]; const x = Math.cos(GA) * (FR - 2.2), z = Math.sin(GA) * (FR - 2.2); me.position.set(x, hgt(x, z), z); me.rotation.y = Math.atan2(-x, -z); yaw = Math.atan2(x, z); pitch = .45; dist = 7 + c * .3; };
  const walk = (x, z, then) => { const d = Math.hypot(x, z); if (d > lim - .5) { x *= (lim - .5) / d; z *= (lim - .5) / d; } goal = new T.Vector3(x, 0, z); onArrive = then; };
  let drag = null, pinch = 0;
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); Pp.set(e.pointerId, [e.clientX, e.clientY]); drag = { x: e.clientX, y: e.clientY, moved: false }; if (Pp.size === 2) { const [a, b] = [...Pp.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
  cv.addEventListener('pointermove', e => {
    if (!Pp.has(e.pointerId)) return; const [px, py] = Pp.get(e.pointerId); Pp.set(e.pointerId, [e.clientX, e.clientY]);
    if (Pp.size === 2) { const [a, b] = [...Pp.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); dist = Math.min(40, Math.max(3, dist * pinch / (d || 1))); pinch = d; drag.moved = true; return; }
    if (drag && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) drag.moved = true;
    if (drag && drag.moved) { yaw -= (e.clientX - px) * .008; pitch = Math.min(1.2, Math.max(.05, pitch + (e.clientY - py) * .006)); }
  });
  cv.addEventListener('pointerup', e => {
    Pp.delete(e.pointerId); if (!drag || drag.moved || Pp.size) { if (!Pp.size) drag = null; return; } drag = null;
    const r = pick(e.clientX, e.clientY), h = r.intersectObjects(hits)[0];
    if (h) { const w = h.object.userData.w, tp = h.object.parent.position, d = tmp.subVectors(me.position, tp).setY(0).normalize();
      if (fSel) { togSel(w.id); return F3D.refresh(); }
      return walk(tp.x + d.x * 1.6, tp.z + d.z * 1.6, () => treeDlg(fWords().find(x => x.id === w.id) || w)); }
    const gh = r.intersectObject(ground)[0]; if (gh) walk(gh.point.x, gh.point.z);
  });
  cv.addEventListener('wheel', e => { e.preventDefault(); dist = Math.min(40, Math.max(3, dist * (e.deltaY > 0 ? 1.1 : .9))); }, { passive: false });
  cv.addEventListener('keydown', e => { if (/^(Arrow|[wasd]$)/i.test(e.key)) { keys[e.key.toLowerCase()] = 1; e.preventDefault(); } });
  cv.addEventListener('keyup', e => { delete keys[e.key.toLowerCase()]; });
  const ro = new ResizeObserver(() => { R.setSize(W(), H(), false); cam.aspect = W() / H(); cam.updateProjectionMatrix(); }); ro.observe(box);

  function frame(now) {
    if (stop) return; if (!cv.isConnected || location.hash !== '#rung') return kill();
    const dt = Math.min(.05, (now - last) / 1000); last = now; uT.value = now / 1000;
    const fw = (keys.arrowup || keys.w ? 1 : 0) - (keys.arrowdown || keys.s ? 1 : 0), sd = (keys.arrowright || keys.d ? 1 : 0) - (keys.arrowleft || keys.a ? 1 : 0);
    let mx = 0, mz = 0;
    if (fw || sd) { goal = null; mx = -Math.sin(yaw) * fw + Math.cos(yaw) * sd; mz = -Math.cos(yaw) * fw - Math.sin(yaw) * sd; const l = Math.hypot(mx, mz); mx /= l; mz /= l; }
    else if (goal) { tmp.subVectors(goal, me.position).setY(0); const d = tmp.length(); if (d < .2) { goal = null; const f = onArrive; onArrive = null; if (f) f(); } else { mx = tmp.x / d; mz = tmp.z / d; } }
    const p = me.position;
    if (mx || mz) { const sp = (mix ? 2.2 : 3.6) * dt, nx = p.x + mx * sp, nz = p.z + mz * sp; if (ok(nx, nz)) { p.x = nx; p.z = nz; } else goal = null; me.rotation.y = Math.atan2(mx, mz); }
    const moving = !!(mx || mz); if (mix) { p.y = hgt(p.x, p.z); anim(moving ? 'Walking' : 'Idle'); mix.update(dt); } else { p.y = hgt(p.x, p.z) + (moving ? Math.abs(Math.sin(now / 110)) * .05 : 0); body.rotation.x = moving ? .06 : 0; body.rotation.z = moving ? Math.sin(now / 220) * .04 : 0; }
    if (water.material.uniforms) water.material.uniforms.time.value += dt * .6; else TX.water.offset.set(now / 60000, now / 45000);
    for (let i = 0; i < pN; i++) { pa[i * 3 + 1] += dt * .12; pa[i * 3] += Math.sin(now / 1500 + i) * dt * .1; if (pa[i * 3 + 1] > 5) pa[i * 3 + 1] = .4; } pG.attributes.position.needsUpdate = true;
    bMat.opacity = .45 + Math.sin(now / 500) * .25;
    const pd = Math.hypot(p.x, p.z); cmp.hidden = pd < FR - .5;
    if (!cmp.hidden) { const fx = -Math.sin(yaw), fz = -Math.cos(yaw), tx = -p.x / pd, tz = -p.z / pd; cmpI.style.transform = `rotate(${Math.atan2(tx * Math.cos(yaw) - tz * Math.sin(yaw), tx * fx + tz * fz)}rad)`; cmpT.textContent = `Vườn ${Math.round(pd - FR)} m`; }
    trees.forEach(t => { const d = t.g.position.distanceTo(p); t.pin.visible = d < 15; t.lab.visible = d < 12 || t.ring.visible; });
    trees.forEach(t => { if (t.mark.visible) t.mark.position.y += Math.sin(now / 300) * .004;  });
    cam.position.set(p.x + Math.sin(yaw) * Math.cos(pitch) * dist, p.y + Math.sin(pitch) * dist + 1.6, p.z + Math.cos(yaw) * Math.cos(pitch) * dist);
    for (let k = 1; k > .45 && Math.hypot(cam.position.x, cam.position.z) > LIM + 3; k -= .1) cam.position.set(p.x + Math.sin(yaw) * Math.cos(pitch) * dist * k, p.y + Math.sin(pitch) * dist * k + 1.6, p.z + Math.cos(yaw) * Math.cos(pitch) * dist * k);
    const cx = cam.position.x, cz = cam.position.z, dx = p.x - cx, dz = p.z - cz, dd = dx * dx + dz * dz || 1;
    trees.forEach(t => { const q = t.g.position, u = Math.min(1, Math.max(0, ((q.x - cx) * dx + (q.z - cz) * dz) / dd)); t.g.visible = (u > .92 || Math.hypot(q.x - cx - u * dx, q.z - cz - u * dz) > 3.4) && Math.hypot(q.x - cx, q.z - cz) > 3.4; });
    const gy = hgt(cam.position.x, cam.position.z) + .5; if (cam.position.y < gy) cam.position.y = gy;
    cam.lookAt(p.x, p.y + 1.3, p.z);
    if (hi) { sun.position.copy(p).addScaledVector(sunDir, 60); sun.target.position.copy(p); }
    R.render(S, cam);
    if (!shown) { shown = true; const l = box.querySelector('.f3load'); if (l) l.hidden = true; }
    requestAnimationFrame(frame);
  }
  const kill = () => { if (stop) return; stop = true; F3POS = { n, x: me.position.x, z: me.position.z, r: me.rotation.y, yaw, pitch, dist }; ro.disconnect(); R.dispose(); if (F3_STOP === kill) F3_STOP = null; F3D.home = null; };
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
