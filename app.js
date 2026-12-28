import { LABEL, EYES } from './rooms.js';
import { TYPES, ROOMS, today, house, PLACE, shell, solve, fits, ell, overhang, IDEAS, ideaLayout } from './data.js';
const $ = i => document.getElementById(i), R = Math.PI / 180, esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ft = v => { const n = Math.round(Math.abs(v)); return `${n / 12 | 0}' ${n % 12}"`; }, inch = v => (Math.round(v * 10) / 10) + '"';

// ---------- state ----------
let rid = 'office', whole = false, st = today(rid), sel = null, tab = 'add', view = innerWidth > 1100 ? 'both' : '3d', showSmall = true, S = shell(st.room);
let past = [], future = [], ready = false;
const item = id => st.items.find(i => i.id === id), type = i => TYPES[i.t] || TYPES.custom, top = i => i.z + (type(i).top || i.h);
const isWall = i => type(i).kind === 'wall', isCeil = i => type(i).kind === 'ceil';
const kindOf = s => s.room.kind || 'office', door = () => { for (const w of Object.values(S.walls)) for (const o of w.open) if (o.kind !== 'window' && o.name !== 'Closet') return { w, ...o }; };
const valid = s => s && s.room && Array.isArray(s.items) && ROOMS[kindOf(s)]?.need.every(k => s.room[k] > 0);
const snap = () => JSON.stringify(st);
function push(before) { if (before === snap()) return; past.push(before); if (past.length > 100) past.shift(); future.length = 0; changed(); }
function edit(fn) { const b = snap(); fn(); push(b); }
function load(json) { st = typeof json === 'string' ? JSON.parse(json) : json; st.inv ||= []; if (['living', 'main'].includes(kindOf(st)) || ROOMS[kindOf(st)].plan) st.room = { ...ROOMS[kindOf(st)].size, ...st.room }; S = shell(st.room); if (!item(sel)) sel = null; }
function step(from, to) { if (!from.length || whole) return; to.push(snap()); load(from.pop()); changed(true); }
function changed() { if (whole) return; save(); draw(); }
function draw() { drawPlan(); view3d?.sync(); panel(); $('undo').disabled = !past.length; $('redo').disabled = !future.length; }

// Move something and everything resting on it together.
const kids = i => st.items.filter(k => k.on === i.id).flatMap(k => [k, ...kids(k)]);
function withKids(i, fn) {
  const p = { ...i }, pt = top(i); fn(); const a = (i.rot - p.rot) * R, c = Math.cos(a), s = Math.sin(a), dz = top(i) - pt;
  for (const k of kids(i)) { const x = k.x - p.x, y = k.y - p.y; k.x = i.x + x * c - y * s; k.y = i.y + x * s + y * c; k.rot = norm(k.rot + i.rot - p.rot); k.z = Math.max(0, k.z + dz); }
}
const norm = a => ((a + 180) % 360 + 360) % 360 - 180;
const corners = (i, x = i.x, y = i.y) => { const c = Math.cos(i.rot * R), s = Math.sin(i.rot * R); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + a * i.w / 2 * c - b * i.d / 2 * s, y + a * i.w / 2 * s + b * i.d / 2 * c]); };
function placeWall(i, id, s, z) {
  const w = S.walls[id]; i.wall = id; i.s = Math.min(Math.max(s, i.w / 2), Math.max(i.w / 2, w.len - i.w / 2)); if (z != null) i.z = Math.min(Math.max(z, 0), Math.max(0, w.h - i.h));
  i.x = w.a[0] + w.u[0] * i.s + w.n[0] * i.d / 2; i.y = w.a[1] + w.u[1] * i.s + w.n[1] * i.d / 2; i.rot = norm(w.rot);
}
function nearestWall(x, y) { let b = null; for (const w of Object.values(S.walls)) { const s = Math.min(Math.max((x - w.a[0]) * w.u[0] + (y - w.a[1]) * w.u[1], 0), w.len), d = Math.hypot(x - w.a[0] - w.u[0] * s, y - w.a[1] - w.u[1] * s); if (!b || d < b.d) b = { id: w.id, s, d }; } return b; }
// Keep an item inside the room and pull it flush when an edge comes within 2.5 inches of a wall.
// True outline, solid parts and point test; only an L-desk differs from its box.
const place = (i, u, v, x = i.x, y = i.y) => { const c = Math.cos(i.rot * R), s = Math.sin(i.rot * R); return [x + u * c - v * s, y + u * s + v * c]; };
const outer = (i, x, y) => type(i).ell ? ell(i).line.map(p => place(i, p[0], p[1], x, y)) : corners(i, x, y);
const parts = i => type(i).ell ? ell(i).parts : i.t === 'island' ? [[-i.w / 2, -i.d / 2, i.w / 2, i.d / 2, i.h - 1.6, i.h], [-i.w / 2 + 1.5, -i.d / 2 + overhang(i), i.w / 2 - 1.5, i.d / 2, 0, i.h - 1.6]] : null; // chairs may slide under the island's overhang
const solids = i => parts(i) ? parts(i).map(([a, b, c, d, z0, z1]) => ({ P: [[a, b], [c, b], [c, d], [a, d]].map(p => place(i, ...p)), z0: i.z + z0, z1: i.z + z1 })) : [{ P: corners(i), z0: type(i).open ? i.z + i.h - 1.5 : i.z + (type(i).lift || 0), z1: i.z + i.h }];
const inside = (i, u, v) => { if (Math.abs(u) > i.w / 2 || Math.abs(v) > i.d / 2) return false; if (!type(i).ell) return true; const e = ell(i); return v >= e.m || u >= e.r; };
function settle(i, x, y) {
  if (isCeil(i)) return [x, y];
  for (let n = 0; n < 2; n++) for (const w of Object.values(S.walls)) {
    if (w.part) { const s = (x - w.a[0]) * w.u[0] + (y - w.a[1]) * w.u[1]; if (s < -1 || s > w.len + 1) continue; if (w.open.some(o => o.kind === 'gap' && s > o.s0 + i.w / 3 && s < o.s1 - i.w / 3)) continue; }
    const m = Math.min(...outer(i, x, y).map(c => (c[0] - w.a[0]) * w.n[0] + (c[1] - w.a[1]) * w.n[1]));
    if (m < 2.5 && m > -Math.max(i.w, i.d) * 1.5) { x -= w.n[0] * m; y -= w.n[1] * m; }
  }
  return [x, y];
}
function moveTo(i, x, y) {
  withKids(i, () => { if (isWall(i)) { const n = nearestWall(x, y); placeWall(i, n.id, n.s); } else if (i.on || type(i).flat) { i.x = x; i.y = y; } else[i.x, i.y] = settle(i, x, y); });
}
// Inventory: removed items keep their spot, and where they sat on whatever held them (rel).
const stored = id => st.inv.find(i => i.id === id), storedKids = i => st.inv.filter(k => k.on === i.id).flatMap(k => [k, ...storedKids(k)]);
const wallsKey = () => (st.room.spec ? Object.keys(st.room).filter(k => typeof st.room[k] === 'number' && k !== 'H') : ['W', 'L', 'S', 'c', 'a', 'b', 'kx', 'ky', 'dd', 'gw', 'gi', 'bA', 'bW', 'bD', 'gapW']).filter(k => k in st.room).map(k => st.room[k]).join();
function stash(list) {
  const g = new Set(list.map(i => i.id));
  for (const i of list) { i.was = wallsKey(); const p = item(i.on); if (p) { const a = -p.rot * R, x = i.x - p.x, y = i.y - p.y; i.rel = [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), norm(i.rot - p.rot), i.z - top(p)]; } }
  st.items = st.items.filter(i => !g.has(i.id)); st.inv.push(...list); if (g.has(sel)) sel = null;
}
function unstash(i) { // comes back with whatever was on it
  const list = [i, ...storedKids(i)], g = new Set(list.map(k => k.id)); st.inv = st.inv.filter(k => !g.has(k.id));
  for (const k of list) {
    const p = item(k.on), r = k.rel, same = k.was === wallsKey(); delete k.rel; delete k.was; st.items.push(k);
    if (p && r) { [k.x, k.y] = place(p, r[0], r[1]); k.rot = norm(p.rot + r[2]); k.z = Math.max(0, top(p) + r[3]); }
    else if (k.on) { delete k.on; k.x = st.room.W * .52; k.y = st.room.L * .45; k.z = 0; drop(k); }
    else if (isWall(k)) placeWall(k, k.wall, k.s, k.z); else if (isCeil(k)) k.z = st.room.H - k.h; else if (!same && !type(k).flat) [k.x, k.y] = settle(k, k.x, k.y);
  }
}
function drop(i) { // small things land on whatever surface is under them
  if (!type(i).stack) return; const mine = new Set([i.id, ...kids(i).map(k => k.id)]); let b = null;
  for (const p of st.items) { if (!type(p).surf || mine.has(p.id)) continue; const a = -p.rot * R, dx = i.x - p.x, dy = i.y - p.y, u = dx * Math.cos(a) - dy * Math.sin(a), v = dx * Math.sin(a) + dy * Math.cos(a); if (!inside(p, u, v) || top(p) > 90) continue; const q = Math.abs(top(p) - i.z) - (p.id === i.on ? 3 : 0); if (!b || (i.z < 1 ? top(p) > top(b.p) && top(p) < 55 : q < b.q)) b = { p, q }; }
  withKids(i, () => { if (b) { i.on = b.p.id; i.z = top(b.p); } else { delete i.on; i.z = 0; } });
}
// Overlap test: separating axes on the footprint, plus height ranges.
function hits(i) {
  if (type(i).flat || type(i).soft || isCeil(i)) return []; const fam = new Set([i.id, ...kids(i).map(k => k.id)]); for (let p = i; p; p = item(p.on)) fam.add(p.id);
  const mine = solids(i);
  return st.items.filter(k => { if (fam.has(k.id) || (k.on && k.on === i.on) || type(k).flat || type(k).soft || isCeil(k)) return false; 
    return solids(k).some(q => mine.some(p => p.z1 > q.z0 + .5 && q.z1 > p.z0 + .5 && [i.rot, i.rot + 90, k.rot, k.rot + 90].every(r => { const x = Math.cos(r * R), y = Math.sin(r * R), f = P => P.map(p => p[0] * x + p[1] * y), a = f(p.P), b = f(q.P); return Math.min(Math.max(...a), Math.max(...b)) - Math.max(Math.min(...a), Math.min(...b)) > .7; }))); });
}
function select(id, t) { sel = id; if (id && t !== false) tab = 'item'; draw(); }
function hint(t) { $('hint').textContent = t; clearTimeout(hint.t); hint.t = setTimeout(() => $('hint').textContent = '', 3500); }

// ---------- plan ----------
const svg = $('svg'); let vb = null;
const span = () => { const x = S.P.map(p => p[0]), y = S.P.map(p => p[1]), a = Math.min(...x), b = Math.min(...y); return { x: a, y: b, w: Math.max(...x) - a, h: Math.max(...y) - b }; };
const fitBox = () => { if (whole) { const b = span(); return { x: b.x - 16, y: -b.y - b.h - 16, w: b.w + 32, h: b.h + 32 }; } if (st.room.spec) { const b = span(); return { x: b.x - 30, y: -b.y - b.h - 30, w: b.w + 60, h: b.h + 60 }; } if (rid === 'living') { const b = span(); return { x: b.x - 24, y: -b.y - b.h - 24, w: b.w + 62, h: b.h + 48 }; } const { W, L, a = 0 } = st.room; return { x: -21 - a, y: -L - 23, w: W + 42 + a, h: L + (a ? 46 : 54) }; };
const pt = e => { const m = svg.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return [p.x, -p.y]; };
const lum = c => { const n = parseInt(c.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11; };
function glyph(i) { // detail inside the outline, local axes: x across, y toward the front
  const { w, d } = i, m = type(i).m || i.t, k = lum(i.c) > 120 ? '#0005' : '#fff7', r = (x, y, a, b, q = 0) => `<rect x="${x}" y="${y}" width="${Math.max(a, 0)}" height="${Math.max(b, 0)}" rx="${q}" fill="none" stroke="${k}" stroke-width=".4"/>`, c = (x, y, q) => `<circle cx="${x}" cy="${y}" r="${q}" fill="none" stroke="${k}" stroke-width=".4"/>`;
  if (m === 'chair') return r(-w * .39, -d * .42, w * .78, d * .16, 1) + r(-w * .39, -d * .24, w * .78, d * .66, 2) + r(-w * .5, -d * .2, w * .09, d * .45, 1) + r(w * .41, -d * .2, w * .09, d * .45, 1);
  if (m === 'drafting') return r(-w * .36, -d * .46, w * .72, d * .14, 2) + r(-w * .38, -d * .26, w * .76, d * .7, 5) + r(-w * .5, -d * .2, w * .1, d * .4, 1) + r(w * .4, -d * .2, w * .1, d * .4, 1);
  if (m === 'quilt') { let q = `<rect x="${-w / 2}" y="${-d * .2}" width="${w}" height="${d * .7}" fill="#f4eee0" stroke="none"/>`, k = ''; for (let a = 0; a < 5; a++) for (let b = 0; b < 7; b++) q += `<circle cx="${(a - 2) * w * .2}" cy="${-d * .15 + b * d * .1}" r="${w * .045}" fill="${(a + b) % 2 ? '#8b9478' : '#e8a3aa'}"/>`; for (let a = 0; a < 6; a++) k += `M${(a / 5 - .5) * w} ${-d * .2}V${d / 2}`; for (let b = 0; b < 8; b++) k += `M${-w / 2} ${-d * .2 + b * d * .1}H${w / 2}`; return q + `<path d="${k}" stroke="#2c5fa8" stroke-width=".8" fill="none"/>`; }
  if (['night', 'brimnes'].includes(m)) return r(-w / 2, d / 2 - 1.4, w, 1.4); if (m === 'purifier') return r(-w * .4, d * .02, w * .8, d * .3, 1); if (m === 'stand') return r(-w / 2, -d * .1, w, d * .2); if (m === 'tlamp') return c(0, 0, w * .3);
  if (m === 'plush') return c(0, d * .1, Math.min(w, d) * .28); if (m === 'books') return Array.from({ length: 7 }, (_, k) => `<path d="M${(k / 7 - .43) * w} ${-d * .3}v${d * .6}" stroke="#0006" stroke-width=".4"/>`).join('');
  if (m === 'recline') { const n = Math.max(1, Math.round((w - 14) / 26)), a = 6.5, L = i.t === 'reclove' ? [[a, (w - 2 * a - 11) / 2], [w / 2 - 5.5, 11], [w / 2 + 5.5, (w - 2 * a - 11) / 2]] : Array.from({ length: n }, (_, k) => [a + k * (w - 2 * a) / n, (w - 2 * a) / n]); return r(-w / 2, -d / 2, w, d * .26, 2) + L.map(([x, q]) => r(x - w / 2, -d * .24, q, d * .74, 1.5)).join('') + (i.t === 'reclove' ? c(0, d * .16, 1.8) + c(0, d * .3, 1.8) : ''); }
  if (m === 'linerug') { let q = ''; for (let k = 1; k < 9; k++) q += `M${(k / 9 - .5) * w} ${-d / 2}V${d / 2}`; for (let k = 0; k < 9; k++) for (const e of [.14, .47, .8]) { const y = ((e + (k % 3) * .11) % 1 - .5) * d; q += `M${(k / 9 - .5) * w} ${y}q${w / 18} ${w / 12} ${w / 9} 0`; } return `<path d="${q}" fill="none" stroke="#b39468" stroke-width=".9"/>`; }
  if (m === 'sleigh') { let q = r(-w / 2, -d / 2, w, 4, 1) + r(-w / 2, d / 2 - 2.5, w, 2.5, .5); for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) q += `<ellipse cx="${(a - 2) * w * .19 + (b % 2 ? 4 : -2)}" cy="${-d * .12 + b * d * .125}" rx="3.4" ry="1.7" transform="rotate(${b % 2 ? 35 : -35} ${(a - 2) * w * .19} ${-d * .12 + b * d * .125})" fill="#f3f5ee"/>`; return `<rect x="${-w / 2 + 1}" y="${-d * .3}" width="${w - 2}" height="${d * .77}" fill="#9db4a8"/>` + q; }
  if (m === 'persian') return `<rect x="${-w / 2 + 1.5}" y="${-d / 2 + 1.5}" width="${w - 3}" height="${d - 3}" fill="none" stroke="#d9cba6" stroke-width="3"/><rect x="${-w / 2 + 7}" y="${-d / 2 + 7}" width="${w - 14}" height="${d - 14}" fill="none" stroke="#2b2f49" stroke-width="5"/><ellipse rx="${w * .16}" ry="${d * .16}" fill="#2b2f49" stroke="#d9cba6"/>`;
  if (m === 'redcase' || m === 'stepcase') return r(-w / 2, d / 2 - 1.4, w, 1.4) + `<path d="M${m === 'redcase' ? 0 : w * .16} ${-d / 2}v${d}" stroke="${k}" stroke-width=".4"/>`; if (m === 'hamper') return `<ellipse rx="${w * .34}" ry="${d * .32}" fill="none" stroke="${k}" stroke-width=".5"/>`; if (m === 'steelbowl') return c(0, 0, w * .36); if (m === 'petfood') return c(0, 0, w * .38) + `<path d="M${-w * .3} 0h${w * .6}M0 ${-w * .3}v${w * .6}" stroke="${k}" stroke-width=".5"/>`; if (m === 'massager') return r(-w * .36, -d * .1, w * .24, d * .5, 2) + r(w * .12, -d * .1, w * .24, d * .5, 2); if (m === 'slabair') return r(-w / 2, d * .3, w, d * .2);
  if (m === 'xtree') return c(0, 0, w * .36) + c(0, 0, w * .22) + c(0, 0, w * .09); if (m === 'accent') return r(-w * .5, -d / 2, w * .1, d) + r(w * .4, -d / 2, w * .1, d) + r(-w * .38, -d / 2, w * .76, d * .24, 1);
  if (m === 'island') return `<path d="M${-w / 2} ${d / 2 - overhang(i)}H${w / 2}" stroke="${k}" stroke-width=".4" stroke-dasharray="1.5 1.2"/>` + r(-9, -d * .38, 18, 13, 1) + c(0, -d * .42, .9); if (m === 'range') return [-1, 1].map(x => [-1, 1].map(y => c(x * w * .24, y * d * .22 + 1, 3.4)).join('')).join('') + r(-w / 2, -d / 2, w, 2);
  if (['lower', 'fridge', 'glasscab', 'console'].includes(m)) return r(-w / 2, d / 2 - 1.4, w, 1.4) + (m === 'fridge' || m === 'glasscab' ? `<path d="M0 ${d / 2 - 1.4}v1.4" stroke="${k}" stroke-width=".4"/>` : ''); if (m === 'dogbed') return r(-w * .36, -d * .32, w * .72, d * .78, 3); if (m === 'ottoman') return c(0, 0, w * .4); if (['riblamp', 'brasslamp'].includes(m)) return c(0, 0, w * .2);
  if (m === 'sofa') return r(-w / 2, -d / 2, w, d * .24, 1) + r(-w / 2, -d / 2, w * .12, d, 1) + r(w * .38, -d / 2, w * .12, d, 1);
  if (m === 'bed') return r(-w / 2, -d * .1, w, d * .6, 1) + r(-w * .4, -d * .43, w * .35, d * .2, 2) + r(w * .05, -d * .43, w * .35, d * .2, 2);
  if (m === 'tread') return r(-w * .46, -d * .36, w * .72, d * .72) + `<rect x="${w * .27}" y="${-d / 2}" width="${w * .23}" height="${d}" fill="#eee"/>`;
  if (['drawers', 'cabinet', 'maple', 'wardrobe'].includes(m)) return r(-w / 2, d / 2 - 1.4, w, 1.4);
  if (m === 'fan') return ''; if (m === 'bosu') return c(0, 0, w * .38) + c(0, 0, w * .22);
  if (m === 'rack') return [-1, 1].map(x => [-1, 1].map(y => r(x * w * .3 - 2.4, y * d * .3 - 1.7, 4.8, 3.4)).join('')).join('') + r(-w * .1, -1.7, w * .2, 3.4);
  if (m === 'bike') return r(-w / 2, d * .07, w, d * .42, 2) + `<ellipse cx="0" cy="${-d * .26}" rx="5" ry="5.6" fill="#222"/>`;
  if (m === 'bosu') return c(0, 0, w * .3); if (m === 'plant') return c(0, 0, w * .2); if (m === 'monitor') return r(-w / 2, d * .02, w, 1.4);
  if (m === 'deskmat') return c(w * .26, 0, 4); if (m === 'cart') return r(-w * .45, -d * .4, w * .9, d * .8); return '';
}
function outline(i) {
  const { w, d } = i, m = type(i).m || i.t, f = i.c, o = type(i).round ? `<ellipse class="s" rx="${w / 2}" ry="${d / 2}" fill="${f}"/>` : null;
  if (i.t === 'fan') return `<circle class="s" r="${w / 2}" fill="none" stroke-dasharray="2 2" pointer-events="stroke"/><circle r="4" fill="none" class="s" pointer-events="none" stroke-dasharray="1.5 1.5"/>`;
  if (['canlight', 'disc'].includes(i.t)) return `<circle class="s" r="${w / 2}" fill="none" stroke-dasharray="1.5 1.2"/>`;
  if (i.t === 'vent') return `<rect class="s" x="${-w / 2}" y="${-d / 2}" width="${w}" height="${d}" fill="none" stroke-dasharray="1.5 1.5"/>`;
  if (i.t === 'hutch') { const e = ell(i), [a, b, c, d] = e.tower; return `<polygon class="s" points="${e.line.map(p => `${p[0]},${-p[1]}`).join(' ')}" fill="${f}"/><path class="s" d="M${a} ${-b}V${-d}M${a + 1} ${-b}V${-d}" fill="none"/>`; }
  if (type(i).ell) { const e = ell(i); return `<polygon class="s" points="${e.line.map(p => `${p[0]},${-p[1]}`).join(' ')}" fill="${f}"/><path class="s" d="M${e.r} ${-e.m}H${w / 2}" fill="none"/><circle class="s" cx="0" cy="${-d / 2 + 2.5}" r="1.1" fill="#222"/><circle class="s" cx="${w / 2 - 2.5}" cy="${d / 4}" r="1.1" fill="#222"/>`; }
  return o || `<rect class="s" x="${-w / 2}" y="${-d / 2}" width="${w}" height="${d}" rx="${['chair', 'sofa', 'backpack', 'shoes', 'recline', 'accent', 'dogbed', 'throwb', 'shag', 'cushion', 'massager'].includes(m) ? 2 : .4}" fill="${f}"/>`;
}
function label(i) {
  if (isWall(i) || isCeil(i) || i.on || type(i).flat && i.w < 40) return '';
  const cs = corners(i), xs = cs.map(c => c[0]), ys = cs.map(c => c[1]), big = i.w * i.d > 250; if (!big) return '';
  const nice = Math.min(Math.abs(i.rot % 90), 90 - Math.abs(i.rot % 90)) < 8, long = i.w >= i.d ? i.w : i.d, words = i.name.split(', ')[0].split(' '), fs = 2.7;
  let L = [words.join(' ')]; if (L[0].length * fs * .53 > long - 1) { const h = Math.ceil(words.length / 2); L = [words.slice(0, h).join(' '), words.slice(h).join(' ')]; }
  let a = i.w >= i.d || type(i).ell ? -i.rot : -i.rot + 90; a = norm(a); if (a > 90.5) a -= 180; if (a < -89.5) a += 180; if (nice && !type(i).ell && Math.max(...L.map(t => t.length)) * fs * .53 < Math.max(...xs) - Math.min(...xs) - 1) a = 0;
  // use the first spot along the item that nothing taller covers
  const len = Math.max(...L.map(t => t.length)) * fs * .5, deep = (L.length * 3) / 2, ax = i.rot * R, lx = a * R, over = st.items.filter(k => k !== i && !isCeil(k) && !isWall(k) && k.z + k.h > i.z + i.h + .3 && (showSmall || !k.on));
  const covered = (x, y) => over.some(k => { const t = k.rot * R, u = (x - k.x) * Math.cos(t) + (y - k.y) * Math.sin(t), v = -(x - k.x) * Math.sin(t) + (y - k.y) * Math.cos(t); return inside(k, u, v); });
  let X, Y, ok = false; for (const [p, q] of type(i).ell ? [[-.12, -1], [.12, -1], [-.2, -1]] : [[0, 0], [0, 1], [0, -1], [.25, 0], [-.25, 0], [.3, 1], [-.3, 1], [.38, 0], [-.38, 0]]) { const u = p * i.w, v = q * Math.max(0, i.d / 2 - deep - (type(i).ell ? 9 : .8)); X = i.x + u * Math.cos(ax) + v * Math.sin(ax); Y = i.y + u * Math.sin(ax) - v * Math.cos(ax); if ([-1, -.5, 0, .5, 1].every(k => !covered(X + Math.cos(lx) * k * len / 2, Y - Math.sin(lx) * k * len / 2))) { ok = true; break; } } if (!ok) return '';
  const dark = lum(i.c) < 125; return `<g transform="translate(${X} ${-Y}) rotate(${a})" font-size="${fs}" font-weight="650" text-anchor="middle" fill="${dark ? '#fff' : '#191817'}" stroke="${dark ? '#0009' : '#fff9'}" stroke-width=".5" paint-order="stroke">${L.map((t, n) => `<text y="${(n - (L.length - 1) / 2) * 3 + 1}">${esc(t)}</text>`).join('')}</g>`;
}
function dim(a, b, n, off, t) { const p = [a[0] + n[0] * off, a[1] + n[1] * off], q = [b[0] + n[0] * off, b[1] + n[1] * off], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; let r = Math.atan2(-(q[1] - p[1]), q[0] - p[0]) / R; if (r > 89) r -= 180; if (r < -91) r += 180; const tk = c => `<path d="M${c[0] - n[0]} ${-(c[1] - n[1])}L${c[0] + n[0]} ${-(c[1] + n[1])}"/>`; const lw = t.length * 1.75 + 2; return `<g stroke="var(--dim)" stroke-width=".3"><path d="M${p[0]} ${-p[1]}L${q[0]} ${-q[1]}"/>${tk(p)}${tk(q)}</g><g transform="translate(${m[0]} ${-m[1]}) rotate(${r})"><rect x="${-lw / 2}" y="-2.2" width="${lw}" height="4.4" fill="var(--bg)"/><text text-anchor="middle" y="1.2" font-size="3.4" font-weight="650" fill="var(--ink)">${t}</text></g>`; }
const seg = (w, s0, s1, o0, o1) => [[s0, o0], [s1, o0], [s1, o1], [s0, o1]].map(([s, o]) => `${w.a[0] + w.u[0] * s + w.n[0] * o},${-(w.a[1] + w.u[1] * s + w.n[1] * o)}`).join(' ');
function drafting(W) {
  let planks = ''; const B = span(); for (let y = 0; y < B.h + 40; y += 7) planks += `<path d="M${B.x - 30} ${20 - B.y - y}H${B.x + B.w + 30}"/>`; for (let k = 0, n = Math.ceil(B.h / 7) + 3; k < n * Math.ceil(B.w / 70); k++) planks += `<path d="M${B.x + (k * 47) % (B.w + 20) - 10} ${20 - B.y - (k % n) * 7}v-7"/>`;
  const each = f => Object.values(W).flatMap(w => w.open.map(o => f(w, o))).join('');
  const swing = (w, o) => { const q = o.s1 - o.s0, t = (o.ajar && o.turn || .5) * Math.PI, e = q * Math.cos(t) * (o.flip ? -1 : 1), v = q * Math.sin(t), f = o.flip, i = o.out ? -1 : 1, h = f ? o.s1 : o.s0, at = (s, n) => `${w.a[0] + w.u[0] * s + w.n[0] * n} ${-(w.a[1] + w.u[1] * s + w.n[1] * n)}`; return `<g fill="none" stroke="var(--ink)" stroke-width=".4"><path d="M${at(h + e, v * i)}A${q} ${q} 0 0 ${!f === (i > 0) ? 1 : 0} ${at(f ? o.s0 : o.s1, 0)}" stroke-dasharray="1.6 1.2"/>${o.turn && o.ajar ? `<path d="M${at(h, 0)}L${at(h + e, v * i)}" stroke-width="1.8"/><path d="M${at(h, 0)}L${at(h + e, v * i)}" stroke="var(--bg)" stroke-width="1"/>` : `<polygon points="${seg(w, h, h + (f ? -1.4 : 1.4), 0, q * i)}" fill="var(--bg)"/>`}</g>`; };
  return { planks, each, swing };
}
function drawPlan() {
  if (whole) return drawHouse();
  const r = st.room, W = S.walls, T = S.T, P = S.P.map(p => `${p[0]},${-p[1]}`).join(' '); vb ||= fitBox(); svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  const { planks, each, swing } = drafting(W);
  let h = `<defs><clipPath id="fl"><polygon points="${P}"/></clipPath></defs>${each((w, o) => o.kind === 'window' || o.name === 'Closet' ? '' : `<polygon points="${seg(w, o.s0, o.s1, -T - 12, 0)}" fill="var(--floor)" opacity=".55"/>`)}<polygon points="${P}" fill="var(--ink)" stroke="var(--ink)" stroke-width="${T * 2}" stroke-linejoin="miter"/><polygon points="${P}" fill="var(--floor)"/><g clip-path="url(#fl)" stroke="var(--plank)" stroke-width=".35" fill="none">${planks}</g>
  ${each((w, o) => o.kind === 'window' ? `<polygon points="${seg(w, o.s0, o.s1, -T - .2, .2)}" fill="var(--bg)" stroke="var(--ink)" stroke-width=".5"/><polygon points="${seg(w, o.s0, o.s1, -T / 2 - .3, -T / 2 + .3)}" fill="var(--ink)"/>` : `<polygon points="${seg(w, o.s0, o.s1, -T - .2, .2)}" fill="var(--floor)"/>` + (o.kind === 'door' ? swing(w, o) : ''))}`;
  const lab = (w, s, o, t) => { let a = -Math.atan2(w.u[1], w.u[0]) / R; if (a > 89) a -= 180; if (a < -91) a += 180; return `<text transform="translate(${w.a[0] + w.u[0] * s + w.n[0] * o} ${-(w.a[1] + w.u[1] * s + w.n[1] * o)}) rotate(${a})" text-anchor="middle" y="1" font-size="3" fill="var(--dim)">${t}</text>`; };
  const hi = i => { const p = item(i.on); return p && type(p).m === 'recline' ? Math.max(i.z + i.h, p.z + p.h + .1) : i.z + i.h; }, list = [...st.items].sort((a, b) => (isCeil(a) - isCeil(b)) || hi(a) - hi(b) || a.z - b.z), sm = i => i.on || isWall(i) || isCeil(i);
  let lbl = '';
  for (const i of list) { if (!showSmall && sm(i) && i.id !== sel) continue; h += `<g class="it${i.id === sel ? ' sel' : ''}" data-id="${esc(i.id)}" transform="translate(${i.x} ${-i.y}) rotate(${-i.rot})"><title>${esc(i.name)}</title>${outline(i)}${glyph(i)}</g>`; lbl += label(i); }
  h += lbl; const s = item(sel);
  if (s) { h += `<polygon points="${outer(s).map(c => `${c[0]},${-c[1]}`).join(' ')}" fill="none" stroke="var(--red)" stroke-width="1" pointer-events="none"/>`; if (!isWall(s) && !isCeil(s)) for (const g of gaps(s)) h += `<g pointer-events="none"><path d="M${g.p[0]} ${-g.p[1]}L${g.q[0]} ${-g.q[1]}" stroke="var(--red)" stroke-width=".5" stroke-dasharray="1.5 1"/><text x="${(g.p[0] + g.q[0]) / 2}" y="${-(g.p[1] + g.q[1]) / 2 - 1}" font-size="3.6" font-weight="650" text-anchor="middle" fill="var(--red)" stroke="var(--bg)" stroke-width="1" paint-order="stroke">${Math.round(g.d)}"</text></g>`; }
  const neg = n => [-n[0], -n[1]];
  if (r.spec) for (const w of Object.values(W)) { if (w.len > 20) h += dim(w.a, w.b, neg(w.n), 21, ft(w.len)); }
  else if (rid === 'living') for (const [p, q, n, o] of [[W.N.a, W.N.b, [0, 1], 14], [[r.W, r.bD], W.E.b, [1, 0], 12], [W.T1.a, [r.W, 0], [0, -1], 14], [W.G.a, W.G.b, [0, -1], 12], [W.G2.a, W.G2.b, [0, -1], 12], [W.T0.b, W.T0.a, [1, 0], 12], [W.W.a, W.W.b, [-1, 0], 12], [W.B.a, W.B.b, [0, 1], 4]]) h += dim(p, q, n, o, ft(Math.hypot(p[0] - q[0], p[1] - q[1])));
  else for (const [k, o] of [['N', 14], ['E', 12], ['W', 12], ...r.kind === 'bedroom' ? [['A', 12]] : [['S', r.kind ? 20 : 12]]]) h += dim(W[k].a, W[k].b, neg(W[k].n), o, k === 'S' && !r.kind ? Math.round(W.S.len) + '"' : ft(W[k].len));
  if (r.kind === 'bedroom') { const w = W.S, s = w.open[0].s1; h += dim([w.a[0] + s * w.u[0], w.a[1]], w.b, neg(w.n), 12, ft(w.len - s)); }
  h += each((w, o) => lab(w, (o.s0 + o.s1) / 2, o.kind === 'gap' ? -T - 5 : -T - 3.2, `${o.name} ${Math.round(o.s1 - o.s0)}"`)); if (W.C) h += lab(W.C, W.C.len / 2, -T - 3, Math.round(W.C.len) + '"');
  svg.innerHTML = h;
}
// The whole house, to look at: tap a room to open it.
function drawHouse() {
  const W = S.walls, T = S.T, { planks, each, swing } = drafting(W), poly = f => f.P.map(p => `${p[0]},${-p[1]}`).join(' '); vb ||= fitBox(); svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  let h = `<defs><clipPath id="fl">${S.floors.map(f => `<polygon points="${poly(f)}"/>`).join('')}</clipPath></defs>` + S.floors.map(f => `<polygon points="${poly(f)}" fill="var(--ink)" stroke="var(--ink)" stroke-width="${T * 2}"/>`).join('') + S.floors.map(f => `<polygon class="rm" data-room="${f.id}" points="${poly(f)}" fill="var(--floor)"/>`).join('') + `<g clip-path="url(#fl)" stroke="var(--plank)" stroke-width=".35" fill="none" pointer-events="none">${planks}</g><g pointer-events="none">`;
  h += each((w, o) => o.kind === 'window' ? `<polygon points="${seg(w, o.s0, o.s1, -T - .2, .2)}" fill="var(--bg)" stroke="var(--ink)" stroke-width=".5"/><polygon points="${seg(w, o.s0, o.s1, -T / 2 - .3, -T / 2 + .3)}" fill="var(--ink)"/>` : `<polygon points="${seg(w, o.s0, o.s1, -T - .3, .3)}" fill="var(--floor)"/>`) + each((w, o) => o.kind === 'door' ? swing(w, o) : '');
  for (const i of [...st.items].sort((a, b) => a.z + a.h - b.z - b.h)) { if (isWall(i) || isCeil(i) || i.on && i.w * i.d < 60) continue; h += `<g class="it" opacity=".82" transform="translate(${i.x} ${-i.y}) rotate(${-i.rot})">${outline(i)}${glyph(i)}</g>`; }
  for (const f of S.floors) { const [x, y] = LABEL[f.id] || centre(f.P), n = (ROOMS[f.id].short || ROOMS[f.id].name).split('|'); h += `<g transform="translate(${x} ${-y})" font-weight="650" text-anchor="middle" fill="var(--ink)" stroke="var(--bg)" stroke-width="2.6" paint-order="stroke" stroke-linejoin="round" font-size="9">${n.map((t, k) => `<text y="${(k - (n.length - 1) / 2) * 10 + 3}">${esc(t)}</text>`).join('')}</g>`; }
  svg.innerHTML = h + '</g>';
}
const centre = P => { let a = 0, x = 0, y = 0; P.forEach((p, k) => { const q = P[(k + 1) % P.length], c = p[0] * q[1] - q[0] * p[1]; a += c; x += (p[0] + q[0]) * c; y += (p[1] + q[1]) * c; }); return [x / 3 / a, y / 3 / a]; };
// Straight-line clearance from the item's edges to the four main directions' walls.
function gaps(i) {
  const c = corners(i), out = []; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const e = Math.max(...c.map(p => p[0] * dx + p[1] * dy)), p = dx ? [dx * e, i.y] : [i.x, dy * e]; let b = 1e9; for (const w of Object.values(S.walls)) { const den = dx * w.n[0] + dy * w.n[1]; if (den > -.01) continue; const t = ((w.a[0] - p[0]) * w.n[0] + (w.a[1] - p[1]) * w.n[1]) / den, q = [p[0] + dx * t, p[1] + dy * t], s = (q[0] - w.a[0]) * w.u[0] + (q[1] - w.a[1]) * w.u[1]; if (t >= -.5 && t < b && s > -.1 && s < w.len + .1) b = t; } if (b > 1 && b < 1e8) out.push({ p, q: [p[0] + dx * b, p[1] + dy * b], d: b, n: dx > 0 ? 'East' : dx < 0 ? 'West' : dy > 0 ? 'North' : 'South' }); } return out;
}
let drag = null;
svg.addEventListener('pointerdown', e => { if (e.button) return; const g = !whole && e.target.closest('.it'), p = pt(e), rm = whole && e.target.dataset.room; svg.setPointerCapture(e.pointerId);
  if (g && ready) { const i = item(g.dataset.id); drag = { i, ox: p[0] - i.x, oy: p[1] - i.y, b: snap(), sx: e.clientX, sy: e.clientY }; } else drag = { pan: 1, rm, sx: e.clientX, sy: e.clientY, vb: { ...vb } }; });
svg.addEventListener('pointermove', e => { if (!drag) return; if (!drag.go && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 4) return; drag.go = 1;
  if (drag.pan) { const k = 1 / svg.getScreenCTM().a; vb.x = drag.vb.x - (e.clientX - drag.sx) * k; vb.y = drag.vb.y - (e.clientY - drag.sy) * k; svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`); return; }
  if (sel !== drag.i.id) { sel = drag.i.id; tab = 'item'; } const p = pt(e); moveTo(drag.i, p[0] - drag.ox, p[1] - drag.oy); drawPlan(); view3d?.sync(); });
const endDrag = e => { if (!drag) return; const d = drag; drag = null; if (d.pan) { if (!d.go) { if (d.rm) enter(d.rm); else if (!whole) select(null); } return; } if (!d.go) return select(d.i.id); drop(d.i); push(d.b); draw(); };
svg.addEventListener('pointerup', endDrag); svg.addEventListener('pointercancel', endDrag);
const zoom = (k, x = vb.x + vb.w / 2, y = vb.y + vb.h / 2) => { const w = Math.min(Math.max(vb.w * k, 25), Math.max(400, fitBox().w * 1.4)), q = w / vb.w; vb = { x: x - (x - vb.x) * q, y: y - (y - vb.y) * q, w, h: vb.h * q }; drawPlan(); };
svg.addEventListener('wheel', e => { e.preventDefault(); const p = pt(e); zoom(e.deltaY > 0 ? 1.12 : .89, p[0], -p[1]); }, { passive: false });
$('zin').onclick = () => zoom(.75); $('zout').onclick = () => zoom(1.33); $('zfit').onclick = () => { vb = null; drawPlan(); };
$('small').onclick = e => { showSmall = !showSmall; e.currentTarget.setAttribute('aria-pressed', showSmall); drawPlan(); };

// ---------- side panel ----------
const num = (id, l, v, o = '') => `<label>${l}<input id="${id}" type="number" inputmode="decimal" value="${Math.round(v * 10) / 10}" ${o}></label>`;
const ADD = [...new Set(Object.values(TYPES).map(t => t.add).filter(Boolean))];
const area = P => Math.abs(P.reduce((a, p, k) => a + p[0] * P[(k + 1) % P.length][1] - P[(k + 1) % P.length][0] * p[1], 0)) / 288;
function panel() {
  document.querySelectorAll('.tabs button').forEach(b => { b.classList.toggle('on', b.dataset.tab === tab); b.setAttribute('aria-selected', b.dataset.tab === tab); });
  const el = $('panel'), keep = document.activeElement?.closest?.('#panel') && document.activeElement.id, y = panel.t === tab + sel ? el.scrollTop : 0; panel.t = tab + sel; const i = item(sel);
  document.body.classList.toggle('whole', whole);
  if (whole) { el.innerHTML = `<h2>Whole house</h2><p class="dim">Tap a room in the plan or 3D view, or pick one here, to open it and move things. This view always shows your current layouts.</p><div class="list">${S.floors.map(f => `<button data-room="${f.id}"><span>${esc(ROOMS[f.id].name)}</span><small>${Math.round(area(f.P))} sq ft</small></button>`).join('')}</div><p class="dim">How the rooms connect comes from your walkthrough video. Rooms you have not measured yet are close estimates.</p><h3>Export</h3><div class="row"><button data-act="svg">Floor plan (SVG)</button><button data-act="png">3D picture (PNG)</button><button data-act="stl">3D model (STL)</button></div>`; return; }
  if (tab === 'item') el.innerHTML = !i ? `<h2>Nothing selected</h2><p class="dim">Tap anything in the plan or 3D view, or pick it from Items.</p><p class="dim">Drag to move it. In 3D, tap it first, then drag. Things on a desk or shelf travel with it.</p>` : itemPanel(i);
  if (tab === 'add') el.innerHTML = `<h2>Add furniture</h2><p class="dim">It lands in the middle of the room. Then set its real size.</p>` + ADD.map(g => `<h3>${g}</h3><div class="cat">${Object.entries(TYPES).filter(([, t]) => t.add === g).map(([k, t]) => `<button data-add="${k}">${t.name}<small>${t.w} × ${t.d} × ${t.h}"</small></button>`).join('')}</div>`).join('');
  if (tab === 'inv') { const V = st.inv, row = (q, n) => { const c = V.filter(k => k.on === q.id), m = storedKids(q).length; return `<div class="inv" style="padding-inline-start:${Math.min(n, 3) * 16}px"><i style="background:${esc(q.c)}"></i><span>${esc(q.name)}${m ? `<small>with ${m} thing${m > 1 ? 's' : ''} on it</small>` : ''}</span><button data-back="${esc(q.id)}" aria-label="Put back ${esc(q.name)}">Put back</button><button data-toss="${esc(q.id)}" aria-label="Delete ${esc(q.name)}" title="Delete">✕</button></div>` + c.map(k => row(k, n + 1)).join(''); };
    el.innerHTML = `<h2>Inventory</h2>${V.length ? `<p class="dim">${V.length} removed item${V.length > 1 ? 's' : ''}. Each goes back where it was, along with anything that was on it.</p><button class="wide" data-act="allback">Put everything back</button>${V.filter(q => !stored(q.on)).map(q => row(q, 0)).join('')}` : '<p class="dim">Nothing here yet. Anything you remove from the room is kept here so you can put it back.</p>'}`; }
  if (tab === 'list') { const G = [['Furniture and floor', q => !q.on && !isWall(q) && !isCeil(q)], ['On surfaces', q => q.on], ['Walls and ceiling', q => isWall(q) || isCeil(q)]]; el.innerHTML = `<h2>${st.items.length ? st.items.length + ' items' : 'The room is empty'}</h2>${st.items.length ? '<div class="row"><button data-act="clear" class="red">Remove all items</button><button data-act="floor">Keep only walls and ceiling</button></div>' : `<p class="dim">${st.inv.length ? 'Your things are in Inventory. Put them back from there, or add new furniture.' : 'Add furniture to start fresh.'}</p>`}` + G.filter(([, f]) => st.items.some(f)).map(([n, f]) => `<h3>${n}</h3><div class="list">${st.items.filter(f).map(q => `<button data-pick="${esc(q.id)}" class="${q.id === sel ? 'on' : ''}"><i style="background:${esc(q.c)}"></i>${esc(q.name)}</button>`).join('')}</div>`).join(''); }
  if (tab === 'room') { const r = st.room; el.innerHTML = `<h2>${ROOMS[rid].name} size</h2><p>${ROOMS[rid].note}</p>
    ${ROOMS[rid].fields.map(([g, f]) => (g ? `<h3>${g}</h3>` : '') + `<div class="g2">${f.map(([k, l]) => num('r-' + k, l, k === 'M' ? S.walls.W.len : k === 'F' ? r.L - r.bD : r[k])).join('')}</div>` + (['Entry door', 'Back door', 'Both doors', 'Door', 'Doors'].includes(g) ? `<button class="wide" data-act="swing">${r.doorOpen ? 'Close' : 'Open'} the door${g.endsWith('doors') ? 's' : ''}</button>` : '')).join('')}
    <dl>${S.walls.D ? `<dt>Doorway wall</dt><dd>${ft(S.walls.D.len)}</dd>` : ''}<dt>Floor area</dt><dd>${Math.round(area(S.P))} sq ft</dd></dl>`; }
  if (tab === 'save') el.innerHTML = `<h2>Layouts</h2><p class="dim">${store ? 'Your current layout saves by itself. Keep named copies to compare ideas.' : 'Layouts are saved in this browser only.'}</p><label>Name<input id="l-name" maxlength="60" value="${esc(panel.draft || '')}" placeholder="Desk by the window"></label><button class="wide go" data-act="keep">Save a copy</button>${IDEAS[rid] ? `<h3>Recommended</h3>${IDEAS[rid].map(q => `<div class="idea"><b>${esc(q.name)}</b><p class="dim">${esc(q.why)}</p><button class="wide" data-idea="${q.id}">Try it</button></div>`).join('')}` : ''}<h3>Saved copies</h3>${saved.length ? saved.map(l => `<div class="lay"><b>${esc(l.name)}</b><button data-open="${esc(l.id)}">Open</button><button data-del="${esc(l.id)}">Delete</button></div>`).join('') : '<p class="dim">None yet.</p>'}<button class="wide" data-act="reset">Back to the room in the photos</button><h3>Export</h3><div class="row"><button data-act="svg">Floor plan (SVG)</button><button data-act="png">3D picture (PNG)</button><button data-act="stl">3D model (STL)</button></div>`;
  el.scrollTop = y; if (keep && $(keep)) $(keep).focus();
}
function itemPanel(i) {
  const h = hits(i), sup = item(i.on);
  return `<label>Name<input id="i-name" maxlength="60" value="${esc(i.name)}"></label><div class="g3" style="margin-top:12px">${num('i-w', 'Width', i.w, 'min=".2" step=".5"')}${num('i-d', 'Depth', i.d, 'min=".2" step=".5"')}${num('i-h', 'Height', i.h, 'min=".1" step=".5"')}</div>
  ${isWall(i) ? `<div class="g2">${num('i-z', 'Up from floor', i.z)}${num('i-s', 'Along wall', i.s)}</div><p class="dim">On the ${S.walls[i.wall].title}. Drag it to another wall in the plan.</p>` : `<div class="row"><button data-turn="90">Turn left</button><button data-turn="-90">Turn right</button></div><div class="g2">${num('i-rot', 'Angle', norm(i.rot), 'step="5"')}${num('i-z', 'Up from floor', i.z)}</div><label>Fine turn<input id="i-spin" type="range" min="-180" max="180" step="1" value="${Math.round(norm(i.rot))}"></label>`}
  <label>Color<input id="i-c" type="color" value="${esc(i.c)}"></label>
  ${sup ? `<p style="margin-top:12px">Sitting on: ${esc(sup.name)}</p>` : ''}${h.length ? `<p class="red" style="margin-top:12px">Overlaps ${h.slice(0, 4).map(k => esc(k.name)).join(', ')}${h.length > 4 ? ` and ${h.length - 4} more` : ''}</p>` : ''}
  ${!isWall(i) && !isCeil(i) ? `<h3>Space to the walls</h3><dl>${gaps(i).map(g => `<dt>${g.n}</dt><dd>${inch(g.d)}</dd>`).join('') || '<dt>Flush on every side</dt>'}</dl>` : ''}
  <div class="row"><button data-act="dup">Duplicate</button><button data-act="rm" class="red">Remove</button></div>`;
}
const pan = $('panel');
pan.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !ready) return; const d = b.dataset, i = item(sel); if (whole) return d.room ? enter(d.room) : d.act && exportAs(d.act);
  if (d.add) edit(() => { const q = TYPES[d.add], id = 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), n = { id, t: d.add, name: q.name, w: q.w, d: q.d, h: q.h, c: q.c, x: st.room.W * .52, y: st.room.L * .45, rot: 0, z: 0 }; if (q.kind === 'wall') { const [w, f] = ROOMS[rid].newWall; placeWall(n, w, S.walls[w].len * f, 48); } else if (q.kind === 'ceil') n.z = st.room.H - q.h; st.items.push(n); sel = id; tab = 'item'; hint(`${q.name} added. Drag it into place.`); });
  else if (d.pick) select(d.pick); else if (d.turn) edit(() => turn(i, i.rot + +d.turn)); else if (d.open) openCopy(d.open); else if (d.idea) openIdea(d.idea); else if (d.del) ask('Delete this saved copy?', 'Delete', () => delCopy(d.del));
  else if (d.back) { const q = stored(d.back), n = 1 + storedKids(q).length; edit(() => { unstash(q); sel = q.id; }); const o = hits(q); hint(`${q.name} is back${n > 1 ? ` with ${n - 1} thing${n > 2 ? 's' : ''} on it` : ''}.${o.length ? ` It overlaps ${o[0].name}.` : ''}`); }
  else if (d.toss) { const q = stored(d.toss), k = storedKids(q), g = new Set([q, ...k].map(x => x.id)); ask(`Delete ${q.name}${k.length ? ` and the ${k.length} thing${k.length > 1 ? 's' : ''} on it` : ''} for good? You can still undo this.`, 'Delete', () => edit(() => { st.inv = st.inv.filter(x => !g.has(x.id)); })); }
  else if (d.act === 'allback') { edit(() => { while (st.inv.length) unstash(st.inv.find(q => !stored(q.on))); }); hint('Everything is back in the room.'); }
  else if (d.act === 'rm') remove(i); else if (d.act === 'dup') edit(() => { const map = {}, all = [i, ...kids(i)].map(q => { const n = { ...q, id: 'n' + Math.random().toString(36).slice(2, 10) }; map[q.id] = n.id; return n; }); all.forEach((n, k) => { if (k) n.on = map[n.on]; n.x += 6; n.y -= 6; }); if (isWall(i)) placeWall(all[0], i.wall, i.s + i.w + 2, i.z); st.items.push(...all); sel = all[0].id; });
  else if (d.act === 'clear') removeAll();
  else if (d.act === 'floor') ask('Move everything to the inventory except what is on the walls, shelves and ceiling?', 'Remove', () => { edit(() => { const root = i => { while (item(i.on)) i = item(i.on); return i; }, go = st.items.filter(i => !isWall(root(i)) && !isCeil(i)); stash(go); }); hint('Floor cleared. It is all in Inventory.'); });
  else if (d.act === 'swing') edit(() => { st.room.doorOpen = !st.room.doorOpen; S = shell(st.room); }); else if (d.act === 'reset') resetRoom(); else if (d.act === 'keep') keepCopy(); else if (d.act) exportAs(d.act); });
function turn(i, a) { withKids(i, () => { i.rot = norm(a); if (!i.on && !type(i).flat && !isCeil(i))[i.x, i.y] = settle(i, i.x, i.y); }); }
function removeAll() { if (!st.items.length) return hint('The room is already empty.'); ask(`Move all ${st.items.length} items to the inventory, including what hangs on the walls and ceiling?`, 'Remove all', () => { edit(() => stash([...st.items])); hint('Room emptied. Everything is in Inventory.'); }); }
$('clear').onclick = () => { if (ready && !whole) removeAll(); };
// Swap in a layout built from the room in the photos; anything of the user's own goes to the inventory.
function startFrom(t) { edit(() => { const g = new Set([...t.items, ...t.inv].map(q => q.id)); stash([...st.items]); t.inv.push(...st.inv.filter(q => !g.has(q.id) && !q.id.startsWith('idea-'))); load(t); vb = null; }); }
function openIdea(id) { const q = IDEAS[rid].find(i => i.id === id); ask(`Switch to “${q.name}”? It replaces your current arrangement, and furniture you added moves to the inventory. To keep what you have now, save a copy first. You can undo this.`, 'Switch', () => { startFrom(ideaLayout(rid, id)); hint(`Showing “${q.name}”. Undo goes back.`); }); }
function resetRoom() { ask(`Return the ${ROOMS[rid].name.toLowerCase()} to its original state, as in your photos? Furniture you added moves to the inventory. Saved copies are kept, and you can undo this.`, 'Reset room', () => { startFrom(today(rid)); hint('Room is back to its original state.'); }); }
$('reset').onclick = () => { if (ready && !whole) resetRoom(); };
function remove(i) { if (!i) return; edit(() => stash([i, ...kids(i)])); hint(`${i.name} moved to Inventory.`); }
let spin = null;
pan.addEventListener('input', e => { const i = item(sel); if (e.target.id === 'l-name') panel.draft = e.target.value; if (i && e.target.id === 'i-spin' && ready) { spin ||= snap(); withKids(i, () => i.rot = +e.target.value); $('i-rot').value = e.target.value; drawPlan(); view3d?.sync(); } });
pan.addEventListener('change', e => { const id = e.target.id, v = e.target.value, n = parseFloat(v), i = item(sel); if (!ready) return;
  if (id === 'i-spin') { const b = spin; spin = null; if (b) push(b); return; }
  if (id.startsWith('r-')) { const k = id.slice(2), lim = { W: [40, 600], L: [60, 600], F: [60, 600], M: [20, 600], S: [20, 580], c: [4, 80], H: [72, 240], doorW: [18, 120], doorH: [60, st.room.H], doorA: [0, 580], a: [4, 300], b: [12, 300], closA: [0, 580], closW: [16, 96], closH: [60, st.room.H], winW: [10, 200], winH: [8, st.room.H - st.room.winB], winA: [0, 400], winB: [0, 80], win2A: [0, 400], win3A: [0, 400], hN: [72, st.room.H], kx: [132, 400], dd: [10, 300], gw: [40, 400], gi: [1, 200], bA: [4, 300], bW: [20, 200], bD: [1, 40], gapW: [16, 120], slope: [4, 300], bathA: [2, 580], bathW: [18, 96] }[k] || [1, 600]; if (isFinite(n) && !roomFits(k, Math.min(Math.max(n, lim[0]), lim[1]))) hint('That size does not fit with the other walls and doors. Check those first.'); else if (isFinite(n)) edit(() => resizeRoom(k, Math.min(Math.max(n, lim[0]), lim[1]))); return panel(); }
  if (!i || !id.startsWith('i-')) return;
  if (id === 'i-name') return edit(() => i.name = v.trim() || i.name); if (id === 'i-c') return edit(() => i.c = v); if (!isFinite(n)) return panel();
  edit(() => { const k = id.slice(2); if (k === 'rot') return turn(i, n); withKids(i, () => { if (k === 's') placeWall(i, i.wall, n); else if (k === 'z') i.z = Math.max(0, n); else { i[k] = Math.min(Math.max(n, .1), 400); if (isCeil(i)) i.z = st.room.H - i.h; } if (isWall(i)) placeWall(i, i.wall, i.s, i.z); }); }); });
const roomFits = (k, v) => fits(solve(st.room, k, v));
function resizeRoom(k, v) {
  const r = st.room, o = { ...r }; Object.assign(r, solve(o, k, v)); const dW = r.W - o.W, dL = r.L - o.L, dA = (r.a || 0) - (o.a || 0), dK = (r.kx || 0) - (o.kx || 0), dD = (r.dd || 0) - (o.dd || 0), mid = [o.W / 2, o.L / 2]; S = shell(r); if (r.spec) { for (const i of st.items) if (!i.on) withKids(i, () => { if (isWall(i)) placeWall(i, i.wall, i.s, i.z); else if (isCeil(i)) i.z = r.H - i.h; else { if (dW && i.x > mid[0]) i.x += dW; if (dL && i.y > mid[1]) i.y += dL; } }); vb = null; return; } if (r.kind !== 'main') { r.winW = Math.min(r.winW, r.W - 4); r.winA = Math.min(r.winA, r.W - r.winW - 2); } if (S.walls.D) { r.doorW = Math.min(r.doorW, S.walls.D.len - 4); r.doorA = Math.min(r.doorA, S.walls.D.len - r.doorW - 2); } else if (r.closH) r.closH = Math.min(r.closH, r.H); if (r.hN) r.hN = Math.min(r.hN, r.H); r.doorH = Math.min(r.doorH, r.H); S = shell(r);
  for (const i of st.items) if (!i.on) withKids(i, () => { if (isWall(i)) placeWall(i, i.wall, i.wall === 'N' && i.x < mid[0] ? i.s + dW : i.wall === 'S' ? i.s + dA : i.s, i.z); else { if (dW && i.x > mid[0]) i.x += dW; if (dL && i.y > mid[1]) i.y += dL; if (dK && i.x < -o.kx / 2) i.x -= dK; if (dD && i.x < 0 && i.y < 0) i.y -= dD; if (isCeil(i)) i.z = r.H - i.h; } }); vb = null;
}
document.querySelector('.tabs').onclick = e => { const b = e.target.closest('button'); if (b) { tab = b.dataset.tab; panel(); } };
function setView(v) { view = v; $('stage').dataset.view = v; for (const b of document.querySelectorAll('.seg button')) { b.classList.toggle('on', b.dataset.view === v); b.setAttribute('aria-pressed', b.dataset.view === v); } view3d?.resize(); }
document.querySelector('.seg').onclick = e => { const v = e.target.dataset.view; if (v) setView(v); };
$('undo').onclick = () => step(past, future); $('redo').onclick = () => step(future, past);
addEventListener('keydown', e => { if (!$('ask').hidden) { if (e.key === 'Escape') $('askno').click(); return; } const typing = /INPUT|SELECT/.test(e.target.tagName), k = e.key.toLowerCase(), i = item(sel); if (typing || !ready || whole) return;
  if ((e.ctrlKey || e.metaKey) && (k === 'z' || k === 'y')) { e.preventDefault(); return k === 'y' || e.shiftKey ? step(future, past) : step(past, future); } if (!i) return; const a = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, 1], arrowdown: [0, -1] }[k];
  if (a) { e.preventDefault(); const q = e.shiftKey ? 6 : 1; edit(() => withKids(i, () => { if (isWall(i)) placeWall(i, i.wall, i.s + (a[0] || 0) * q * (S.walls[i.wall].u[0] < -.1 || i.wall === 'E' ? -1 : 1), i.z + a[1] * q); else { i.x += a[0] * q; i.y += a[1] * q; } })); }
  else if (k === 'r' && !isWall(i)) edit(() => turn(i, i.rot + (e.shiftKey ? -15 : 15))); else if (k === 'delete' || k === 'backspace') { e.preventDefault(); remove(i); } else if (k === 'escape') select(null); });
function ask(q, yes, fn) { $('askq').textContent = q; $('askyes').textContent = yes; $('ask').hidden = false; $('askyes').focus(); $('askyes').onclick = () => { $('ask').hidden = true; fn(); }; $('askno').onclick = () => $('ask').hidden = true; }

// ---------- saving ----------
// db: layouts/working holds the office's live layout, layouts/working-bedroom the bedroom's; layouts/<id> are named copies, tagged with their room.
// Without a db, each room has its own entry in this browser.
let store = null, timer = 0, busy = false; const LK = Object.fromEntries(Object.keys(ROOMS).map(k => [k, k === 'office' ? 'room-planner-v1' : 'room-planner-v1-' + k])), status = t => $('status').textContent = t;
const bank = Object.fromEntries(Object.keys(ROOMS).filter(k => !ROOMS[k].house).map(k => [k, { data: null, saved: [], past: [], future: [], dirty: false }])); let saved = bank.office.saved;
const local = { get(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } }, set(k, o) { try { localStorage.setItem(k, JSON.stringify(o)); return true; } catch { return false; } } };
const keepLocal = k => local.set(LK[k], { working: bank[k].data, saved: bank[k].saved });
function save() { if (!ready) return; bank[rid].data = snap(); bank[rid].dirty = true; status('Saving…'); clearTimeout(timer); timer = setTimeout(flush, 700); }
addEventListener('pagehide', () => flush()); document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); }); // leaving: do not wait for the timer
async function flush() {
  if (busy) return; const k = Object.keys(bank).find(q => bank[q].dirty); if (!k) return; busy = true; const b = bank[k]; b.dirty = false; let ok = true;
  try { if (store) await store.doc(k === 'office' ? 'layouts/working' : 'layouts/working-' + k).set({ name: 'Working layout', room: k, data: b.data, at: Date.now() }); else if (!keepLocal(k)) throw 0; status('Saved'); } catch { ok = false; status('Not saved'); hint('Could not save just now. Your next change will try again.'); }
  busy = false; if (ok || b.dirty) flush(); else b.dirty = false;
}
async function keepCopy() { const k = rid, name = ($('l-name').value || '').trim() || `Layout ${saved.length + 1}`, l = { id: 'c' + Date.now().toString(36), name, data: snap(), at: Date.now() }; try { if (store) await store.doc('layouts/' + l.id).set({ name, room: k, data: l.data, at: l.at }); bank[k].saved.push(l); if (!store) { bank[k].data = l.data; if (!keepLocal(k)) throw 0; } panel.draft = ''; panel(); hint(`Saved “${name}”.`); } catch { const s = bank[k].saved, n = s.indexOf(l); if (n >= 0) s.splice(n, 1); hint('That copy could not be saved.'); } }
function openCopy(id) { const l = saved.find(x => x.id === id); try { const s = JSON.parse(l.data); if (!valid(s) || kindOf(s) !== rid) throw 0; edit(() => { load(s); vb = null; }); hint(`Opened “${l.name}”. Undo goes back.`); } catch { hint('That copy could not be read.'); } }
async function delCopy(id) { const k = rid, s = bank[k].saved; try { if (store) await store.doc('layouts/' + id).delete(); s.splice(s.findIndex(x => x.id === id), 1); if (!store) { bank[k].data ||= snap(); keepLocal(k); } panel(); } catch { hint('Could not delete it.'); } }
const wait = (p, ms) => Promise.race([p, new Promise((_, n) => setTimeout(() => n(Error('timeout')), ms))]);
// Switch rooms. Each keeps its own furniture, inventory, undo history and saved copies.
function enter(id) {
  if (!ready || !ROOMS[id]) return; if (id !== (whole ? 'house' : rid)) { if (!whole) bank[rid].data = snap(); show(id); local.set('room-planner-room', id); draw(); view3d?.view('over'); flush(); }
}
const layoutOf = id => { let s = null; try { s = bank[id].data && JSON.parse(bank[id].data); } catch { /* start from the photos */ } if (!s || !valid(s) || kindOf(s) !== id) return today(id); s.room = { ...ROOMS[id].size, ...s.room }; return fits(s.room) ? s : today(id); };
function show(id) {
  whole = id === 'house';
  if (whole) { past = []; future = []; sel = null; vb = null; st = house(Object.fromEntries(Object.keys(PLACE).map(k => [k, layoutOf(k)]))); S = shell(st.room); $('which').value = id; ['door', 'desk'].forEach((k, n) => document.querySelector(`[data-cam=${k}]`).textContent = ['Front door', 'Living room'][n]); return; }
  const b = bank[id]; rid = id; past = b.past; future = b.future; saved = b.saved; sel = null; vb = null; if (tab === 'item') tab = 'add'; panel.draft = '';
  let s = null; try { s = b.data && JSON.parse(b.data); } catch { /* start from the photos */ } load(s && valid(s) && kindOf(s) === id ? s : today(id)); $('which').value = id; ['door', 'desk'].forEach((k, n) => document.querySelector(`[data-cam=${k}]`).textContent = (ROOMS[id].views || ['Doorway', 'Window'])[n]);
}
async function boot(hot) {
  const use = window.claude?.use;
  if (use) { status('Opening your layout…'); try { const db = await wait(use.call(window.claude, 'db'), 12000); if (db) { const q = await wait(db.collection('layouts').get(), 10000); for (const d of q.docs) { const v = d.data(), w = /^working(?:-(\w+))?$/.exec(d.id), b = bank[w ? w[1] || 'office' : v.room || 'office']; if (!b) continue; if (w) b.data = v.data; else b.saved.push({ id: d.id, name: v.name, data: v.data, at: v.at }); } if (!q.metadata?.fromCache || q.docs.length) store = db; for (const b of Object.values(bank)) b.saved.sort((a, c) => a.at - c.at); } } catch { store = null; for (const b of Object.values(bank)) { b.data = null; b.saved.length = 0; } } }
  if (!store) for (const k in bank) { const l = local.get(LK[k]); bank[k].data = l.working || null; if (Array.isArray(l.saved)) bank[k].saved.push(...l.saved); }
  const first = ROOMS[hot?.room] ? hot.room : local.get('room-planner-room'); if (hot?.st) bank[bank[hot.room] ? hot.room : 'office'].data = hot.st;
  show(typeof first === 'string' && ROOMS[first] ? first : 'office');
  ready = true; status(store ? 'Saves automatically' : 'Saved in this browser'); draw(); view3d?.view('over');
  try { window.claude?.hot?.snapshot(() => whole ? { room: 'house' } : { st: snap(), room: rid }); } catch { /* not offered */ }
}
const browserSave = { save({ filename, data }) { const a = document.createElement('a'), u = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type: filename.endsWith('svg') ? 'image/svg+xml' : 'model/stl' })); a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); } };
async function exportAs(k) {
  const dl = !window.claude ? browserSave : await Promise.resolve(window.claude?.use?.('downloads')).catch(() => null); if (!dl) return hint('Downloads are not available in this view.');
  const file = ROOMS[whole ? 'house' : rid].file; try { let filename, data;
    if (k === 'svg') { const keep = [vb, sel]; vb = null; sel = null; drawPlan(); const c = svg.cloneNode(true), cs = getComputedStyle(document.documentElement), q = document.createElement('i'); document.body.append(q); let s = new XMLSerializer().serializeToString(c); for (const v of ['bg', 'ink', 'dim', 'floor', 'plank', 'red']) { q.style.color = `var(--${v})`; s = s.replaceAll(`var(--${v})`, getComputedStyle(q).color); } q.style.color = 'var(--ink)'; s = s.replace(/>/, `><style>.s{stroke:${getComputedStyle(q).color};stroke-width:.35}text{font-family:sans-serif}</style>`); q.remove();[vb, sel] = keep; drawPlan(); filename = file + '-floor-plan.svg'; data = s; }
    else if (!view3d) return hint('The 3D view is not running.'); else if (k === 'png') { filename = file + '-3d.png'; data = await view3d.png(); } else { filename = file + '-3d-model.stl'; data = await view3d.stl(); }
    await dl.save({ filename, data }); hint('File ready.'); } catch (e) { if (e?.code !== 'declined') hint('That file could not be saved here.'); }
}

// ---------- start ----------
let view3d = null; setView(view); drawPlan(); panel(); draw();
const h = window.claude?.hot; $('which').onchange = e => enter(e.target.value); h?.ready ? h.ready(boot) : boot(h?.data);
import('./view3d.js').then(m => { view3d = m.start({ el: $('three'), get st() { return st; }, get S() { return S; }, door, get sel() { return sel; }, get ready() { return ready && !whole; }, get eyes() { return whole ? EYES : ROOMS[rid].eyes; }, item, type, isWall, isCeil, select: (id, t) => { if (!whole) select(id, t); else if (id) enter(id.split(':')[0]); }, moveTo, withKids, placeWall, drop, snap, push, drawPlan, hint }); $('loading').remove(); view3d.sync(); setView(view); }).catch(e => { console.error(e); $('loading').textContent = 'The 3D view could not start in this browser. The floor plan still works.'; if (view === '3d') setView('plan'); });
