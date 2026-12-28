import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { build, mat, onTexture } from './models.js';

export function start(app) {
  const el = app.el, rn = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), cv = rn.domElement; el.prepend(cv);
  rn.setPixelRatio(Math.min(devicePixelRatio, 2)); rn.shadowMap.enabled = true; rn.shadowMap.type = THREE.PCFSoftShadowMap; rn.toneMapping = THREE.NoToneMapping;
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, 1, 2, 2000), ctl = new OrbitControls(cam, cv); ctl.maxPolarAngle = Math.PI * .93; ctl.minDistance = 4; ctl.maxDistance = 520;
  sc.add(new THREE.HemisphereLight('#ffffff', '#f0e6d8', 2.5)); const sun = new THREE.DirectionalLight('#fff6e8', 1.3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .3; sc.add(sun, sun.target); const fillL = new THREE.DirectionalLight('#e8eeff', .45); sc.add(fillL);
  const roomG = new THREE.Group(), itemsG = new THREE.Group(); sc.add(roomG, itemsG);
  let need = true, roomKey = '', ceiling, walls = []; const made = new Map(), dirty = () => need = true; ctl.addEventListener('change', dirty); onTexture.fn = dirty;
  const sel = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: '#d01840', depthTest: false })); sel.renderOrder = 9; sel.visible = false; sc.add(sel);

  const oak = (() => { const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'), P = ['#cba577', '#c49d6e', '#d2ae82', '#c8a274', '#bf9768']; for (let r = 0; r < 8; r++) { let x = -((r * 397) % 500); for (let k = 0; x < 1024; k++) { const w = 430 + (r * 71 + k * 131) % 240; g.fillStyle = P[(r * 3 + k * 2) % 5]; g.fillRect(x, r * 128, w, 128); g.strokeStyle = '#7d5a3520'; for (let j = 0; j < 9; j++) { const y = r * 128 + 8 + (j * 31 + k * 17) % 112; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + w * .3, y + 7, x + w * .6, y - 7, x + w, y + 3); g.stroke(); } g.fillStyle = '#6b4c2b'; g.fillRect(x + w - 2, r * 128, 2, 128); x += w; } g.fillStyle = '#6b4c2b'; g.fillRect(0, r * 128, 1024, 2); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 58, 1 / 58); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return new THREE.MeshStandardMaterial({ map: t, roughness: .62 }); })();
  const wallM = mat('#f1ede4', { roughness: .95 }), trim = mat('#fbfaf7'), slat = mat('#ffffff', { side: THREE.DoubleSide });
  const prism = (q, z0, z1, m) => { const s = new THREE.Shape(q.map(p => new THREE.Vector2(p[0], p[1]))), g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.rotateX(-Math.PI / 2); const o = new THREE.Mesh(g, m); o.position.y = z0; o.castShadow = o.receiveShadow = true; return o; };
  function room() {
    const r = app.st.room, { walls: W, P, T } = app.S, key = JSON.stringify(r); if (key === roomKey) return; const first = !roomKey; roomKey = key;
    roomG.traverse(o => o.geometry?.dispose()); roomG.clear(); walls = [];
    const fl = prism(P, -1, 0, oak); fl.castShadow = false; roomG.add(fl);
    ceiling = prism(P, r.H, r.H + 1, mat('#f6f4ef', { roughness: 1 })); ceiling.castShadow = false; roomG.add(ceiling);
    for (const w of Object.values(W)) {
      const g = new THREE.Group(), at = (s, o) => [w.a[0] + w.u[0] * s + w.n[0] * o, w.a[1] + w.u[1] * s + w.n[1] * o], o0 = w.open[0], hole = o0 && [o0.s0, o0.s1, o0.z0, o0.z1];
      if (!hole) g.add(prism([w.a, w.b, w.ob, w.oa], 0, r.H, wallM)); else { const [a, b, z0, z1] = hole; g.add(prism([w.a, at(a, 0), at(a, -T), w.oa], 0, r.H, wallM), prism([at(b, 0), w.b, w.ob, at(b, -T)], 0, r.H, wallM)); const m = [at(a, 0), at(b, 0), at(b, -T), at(a, -T)]; if (z0 > 0) g.add(prism(m, 0, z0, wallM)); if (z1 < r.H) g.add(prism(m, z1, r.H, wallM)); }
      for (const [a, b] of hole && !hole[2] ? [[0, hole[0]], [hole[1], w.len]] : [[0, w.len]]) if (b - a > .5) g.add(prism([at(a, 0), at(a, .5), at(b, .5), at(b, 0)].reverse(), 0, 3.6, trim));
      if (o0?.kind === 'window') { const [a, b, z0, z1] = hole, bar = (p, q, o0, o1, y0, y1, m = trim) => g.add(prism([at(p, o0), at(q, o0), at(q, o1), at(p, o1)], y0, y1, m)); bar(a, b, -T, -T + .3, z0, z1, mat('#cfe3f2', { emissive: '#bcd8ee', emissiveIntensity: .55, transparent: true, opacity: .8 })); for (const [y, h] of [[z0, 2], [z0 + (z1 - z0) / 2, 1.6], [z1 - 2, 2]]) bar(a, b, -T + .3, -T + 1.2, y, y + h); bar(a - 1.5, b + 1.5, -.5, 1.4, z0 - 1.2, z0); bar(a - 1, b + 1, 0, 2, z1 - 2, z1 + 4); const n = Math.floor((z1 - z0) / 2.1); for (let k = 0; k < n; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(b - a - .5, .12, 2), slat), c = at((a + b) / 2, -1.2); s.position.set(c[0], z0 + 1 + k * 2.1, -c[1]); s.rotation.x = .35; s.castShadow = true; g.add(s); } }
      if (o0?.kind === 'door') { // a panelled leaf in its casing, hinged at s0 and opening into the room
        const [a, b, , z1] = hole, W = b - a, bar = (p, q, y0, y1) => g.add(prism([at(p, -.2), at(q, -.2), at(q, .7), at(p, .7)], y0, y1, trim)); bar(a - 2.4, a, 0, z1 + 2.4); bar(b, b + 2.4, 0, z1 + 2.4); bar(a, b, z1, z1 + 2.4);
        const leaf = new THREE.Group(), box = (w, h, d, x, y, z, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; leaf.add(o); }, c = at(a, -.7), n = o0.panels, H = z1 - 1; box(W - .4, H, 1.3, W / 2, H / 2 + .6, 0, trim);
        for (let k = 0; k < n; k++) { const h = n > 2 ? [H / n - 5] : [H * .3, H * .52], ph = h[k] || h[0], y = n > 2 ? (k + .5) * H / n + 1 : k ? H * .68 : H * .24; for (const z of [-.68, .68]) { box(W - 8, ph, .1, W / 2, y, z, mat('#dedcd6')); box(W - 9.4, ph - 1.4, .16, W / 2, y, z, trim); } }
        for (const z of [-1, 1]) { const k = new THREE.Mesh(new THREE.SphereGeometry(1.1, 16, 12), mat('#8d8a84', { metalness: .7, roughness: .35 })); k.position.set(W - 2.6, 36, z * 1.9); leaf.add(k); } for (const y of [10, 40, 70]) box(.5, 3.4, .5, .1, y, -.8, mat('#8d8a84'));
        leaf.position.set(c[0], 0, -c[1]); leaf.rotation.y = Math.atan2(w.u[1], w.u[0]) + (o0.ajar ? Math.PI * .47 : 0); if (o0.ajar) { const c = at(a + .7, .7); leaf.position.set(c[0], 0, -c[1]); } g.add(leaf);
      }
      for (const [kind, s, z] of w.fix) { const c = at(s, .15), two = kind === 'switch', q = new THREE.Mesh(new THREE.BoxGeometry(two ? 4.6 : 2.8, two ? 4.8 : 4.5, .3), mat('#fff')); q.position.set(c[0], z, -c[1]); q.rotation.y = w.rot * Math.PI / 180; g.add(q); for (const e of [-1, 1]) { const k = new THREE.Mesh(new THREE.BoxGeometry(1.4, two ? 2.8 : 1.3, .3), mat(two ? '#f1f1ef' : '#d9d7d1')); k.position.set(two ? e * .85 : 0, two ? 0 : e * .95, .2); q.add(k); } }
      g.userData = w; roomG.add(g); walls.push(g);
    }
    const { w: D, s0: a, s1: b } = app.door(), at = (s, o) => [D.a[0] + D.u[0] * s + D.n[0] * o, D.a[1] + D.u[1] * s + D.n[1] * o]; const hall = prism([at(a, -T - 14), at(b, -T - 14), at(b, 0), at(a, 0)], -1, -.02, oak); hall.castShadow = false; roomG.add(hall);
    sun.position.set(r.W * .15, 260, -r.L * .15); sun.target.position.set(r.W * .5, 0, -r.L * .5); const c = sun.shadow.camera; c.left = c.bottom = -130; c.right = c.top = 130; c.far = 420; c.updateProjectionMatrix(); fillL.position.set(r.W * 1.4, 120, 90); if (first) view('over');
  }
  function sync() {
    room(); const seen = new Set();
    for (const i of app.st.items) { const key = [i.t, i.w, i.d, i.h, i.c, i.on === 'cart'].join(); let m = made.get(i.id); if (!m || m.key !== key) { if (m) { itemsG.remove(m.g); m.g.traverse(o => o.geometry?.dispose()); } const g = build(i, app.type(i)); g.userData.id = i.id; if (app.type(i).kind === 'wall') g.children.forEach(o => o.castShadow = !app.type(i).soft); m = { g, key }; made.set(i.id, m); itemsG.add(g); } m.g.position.set(i.x, i.z, -i.y); m.g.rotation.y = i.rot * Math.PI / 180; seen.add(i.id); }
    for (const [id, m] of made) if (!seen.has(id)) { itemsG.remove(m.g); m.g.traverse(o => o.geometry?.dispose()); made.delete(id); }
    const s = app.item(app.sel); sel.visible = !!s; if (s) { sel.scale.set(s.w + .6, s.h + .6, s.d + .6); sel.position.set(s.x, s.z + s.h / 2, -s.y); sel.rotation.y = s.rot * Math.PI / 180; } dirty();
  }
  function cull() { // hide any wall between the camera and the room, with whatever hangs on it
    const x = cam.position.x, y = -cam.position.z, off = {}; for (const g of walls) { const w = g.userData; g.visible = (x - w.a[0]) * w.n[0] + (y - w.a[1]) * w.n[1] > -.5; off[w.id] = !g.visible; } const up = cam.position.y > app.st.room.H; ceiling.visible = !up;
    const P = app.S.P; let inside = false; for (let i = 0, j = 5; i < 6; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) inside = !inside; if (inside) for (const g of walls) { g.visible = true; off[g.userData.id] = false; }
    if (!inside) ceiling.visible = false;
    for (const i of app.st.items) { const m = made.get(i.id); if (!m) continue; let r = i; while (r.on && app.item(r.on)) r = app.item(r.on); m.g.visible = app.isWall(r) ? !off[r.wall] : app.isCeil(r) ? !up : true; }
  }
  function view(k) { const { W, L, kind } = app.st.room, a = Math.max(1, 1.15 / Math.max(cam.aspect, .3)); const V = { over: [[-W * .42 * a, 142 * a, 118 * a], [W * .52, 20, -L * .5]], back: [[W * 1.42 * a, 142 * a, -L - 118 * a], [W * .48, 20, -L * .5]], door: [[W * .17, 64, -L * .06], [W * .66, 38, -L * .72]], desk: [[W * .62, 64, -L * .93], [W * .5, 36, 0]], top: [[W / 2, 235 * a, -L * .45 + .5], [W / 2, 0, -L * .45]] }[k]; if (kind && k === 'door') V.splice(0, 2, [-3, 66, -4], [W * .66, 32, -L * .72]); cam.fov = k === 'door' || k === 'desk' ? 72 : 42; cam.position.set(...V[0]); ctl.target.set(...V[1]); cam.updateProjectionMatrix(); ctl.update(); dirty(); }
  el.querySelector('.tools').onclick = e => { const k = e.target.dataset.cam; if (k) view(k); };

  // picking and dragging: first tap selects, then drag moves it
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), aim = e => { const r = cv.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(v2, cam); };
  const idOf = o => { while (o && !o.userData.id) o = o.parent; return o?.userData.id; }, hit = () => ray.intersectObjects(itemsG.children.filter(g => g.visible))[0]; let d = null;
  cv.addEventListener('pointerdown', e => { if (e.button || !e.isPrimary) { if (d) { d = null; } return; } aim(e); const h = hit(), id = h && idOf(h.object); d = { id, x: e.clientX, y: e.clientY }; if (id && id === app.sel && app.ready) { const i = app.item(id); d.i = i; d.b = app.snap(); d.pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -h.point.y); d.ox = h.point.x - i.x; d.oy = -h.point.z - i.y; d.oz = h.point.y - i.z; ctl.enabled = false; try { cv.setPointerCapture(e.pointerId); } catch { /* fine */ } } }, true);
  cv.addEventListener('pointermove', e => { if (!d) return; if (!d.go && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 5) return; d.go = 1; if (!d.i) return; aim(e); const i = d.i;
    if (app.isWall(i)) { let b = null; const o = ray.ray.origin, q = ray.ray.direction; for (const g of walls) { if (!g.visible) continue; const w = g.userData, den = q.x * w.n[0] - q.z * w.n[1]; if (den > -.001) continue; const t = ((w.a[0] - o.x) * w.n[0] + (w.a[1] + o.z) * w.n[1]) / den, X = o.x + q.x * t, Y = -(o.z + q.z * t), Z = o.y + q.y * t, s = (X - w.a[0]) * w.u[0] + (Y - w.a[1]) * w.u[1]; if (t > 0 && s >= 0 && s <= w.len && (!b || t < b.t)) b = { t, id: w.id, s, z: Z - d.oz }; } if (b) app.withKids(i, () => app.placeWall(i, b.id, b.s, b.z)); }
    else { const p = ray.ray.intersectPlane(d.pl, new THREE.Vector3()); if (p && p.distanceTo(cam.position) < 900) app.moveTo(i, p.x - d.ox, -p.z - d.oy); } sync(); app.drawPlan(); });
  const up = e => { if (!d) return; const q = d; d = null; ctl.enabled = true; if (q.i && q.go) { app.drop(q.i); app.push(q.b); sync(); } else if (!q.go && e.type === 'pointerup') { app.select(q.id || null); if (q.id) app.hint(app.item(q.id).name + ': drag to move'); } }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

  function resize() { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; const was = cam.aspect; cam.aspect = w / h; rn.setSize(w, h, false); cam.updateProjectionMatrix(); if (Math.abs(was - cam.aspect) > .25 && cam.fov === 42 && !resize.done) { resize.done = 1; view('over'); } dirty(); }
  const ro = new ResizeObserver(resize); ro.observe(el);
  const render = () => { cull(); rn.render(sc, cam); }; (function loop() { requestAnimationFrame(loop); if (need && roomKey) { need = false; render(); } })();
  return { sync, resize, view,
    png: () => new Promise(r => { const s = sel.visible; sel.visible = false; sc.background = new THREE.Color('#eceae5'); render(); cv.toBlob(b => { sc.background = null; sel.visible = s; dirty(); r(b); }, 'image/png'); }),
    async stl() { const { STLExporter } = await import('three/addons/exporters/STLExporter.js'), G = new THREE.Group(); G.add(roomG.clone(), itemsG.clone()); G.traverse(o => o.visible = true); G.children[0].remove(G.children[0].children[1]); G.rotation.x = Math.PI / 2; G.updateMatrixWorld(true); return new STLExporter().parse(G, { binary: true }); } };
}
