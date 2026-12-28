// All lengths are inches. Plan axes: x runs west to east, y runs south (dragon-shelf wall) to north (window wall).
// rot is counter-clockwise degrees; at 0 an item faces south. Wall items use {wall, s, z} instead of x/y/rot.
export const ROOM = { W: 132, L: 130.3, S: 65, c: 26.66, H: 96, doorA: 7, doorW: 50, doorH: 88, winA: 9.7, winW: 39, winB: 19, winH: 58 };

// kind: floor (default) | wall | ceil.  surf: things can sit on it (top = height of that surface).
// stack: small enough to land on surfaces when dropped.  open: clear underneath, so things may sit below.
const T = (name, w, d, h, c, o = {}) => ({ name, w, d, h, c, ...o });
// An L-desk's footprint in its own axes (u right, v toward the back): arm depths, and the parts that can bump into things.
export const ell = i => {
  const x = i.w / 65.125, y = i.d / 68.75, z = i.h / 29.625, w = i.w / 2, d = i.d / 2, m = d - 29.5 * y, r = w - 23.5 * x, k = 24.875 * z;
  return { m, r, line: [[-w, m], [r, m], [r, -d], [w, -d], [w, d], [-w, d]], parts: [
    [-w, m, w, d, k, i.h], [r, -d, w, m, k, i.h], // tops, with the knee space open below
    [-w + 1, m + 1, -w + 17.5 * x, d - 1, 0, k], [r + 1, -d + 1, w - 1, -d + 15.5 * y, 0, k], // drawer and door cabinets
    [-w + 1, d - 2, w - 1, d - 1, 0, k], [w - 2, -d + 1, w - 1, d - 1, 0, k]] }; // back panels
};
export const TYPES = {
  // furniture you can add
  sofa: T('Sofa', 80, 36, 33, '#6d7f8c', { add: 'Seating' }),
  loveseat: T('Loveseat', 56, 34, 33, '#8b6f5c', { add: 'Seating', m: 'sofa' }),
  armchair: T('Armchair', 33, 34, 34, '#b3123a', { add: 'Seating', m: 'sofa' }),
  chair: T('Office chair', 24, 25, 42, '#ead9ae', { add: 'Seating' }),
  gaming: T('Gaming chair', 27, 27, 50, '#26262a', { add: 'Seating', m: 'chair' }),
  stool: T('Stool', 14, 14, 24, '#a5794e', { add: 'Seating', round: 1 }),
  desk2: T('Desk', 55, 28, 29.5, '#c79a67', { add: 'Desks and tables', surf: 1, open: 1, m: 'table' }),
  // Sauder 424811, sizes from the maker's drawing. ell: an L, main desk along the back, return on the right.
  palladia: T('Sauder Palladia L-desk', 65.125, 68.75, 29.625, '#96806b', { add: 'Desks and tables', surf: 1, ell: 1 }),
  standing: T('Standing desk', 60, 30, 42, '#e8e4dc', { add: 'Desks and tables', surf: 1, open: 1, m: 'table' }),
  coffee: T('Coffee table', 42, 22, 17, '#8a5d3b', { add: 'Desks and tables', surf: 1, open: 1, m: 'table' }),
  side: T('Side table', 18, 18, 22, '#8a5d3b', { add: 'Desks and tables', surf: 1, open: 1, m: 'table' }),
  bookcase: T('Tall bookcase', 32, 12, 78, '#8a5d3b', { add: 'Storage', surf: 1 }),
  lowbook: T('Low bookcase', 42, 13, 32, '#efece4', { add: 'Storage', surf: 1, m: 'bookcase' }),
  drawers: T('Dresser', 48, 19, 32, '#efece4', { add: 'Storage', surf: 1 }),
  filecab: T('File cabinet', 15.6, 20, 27.5, '#dcb27c', { add: 'Storage', surf: 1, m: 'maple' }),
  wardrobe: T('Wardrobe', 40, 23, 76, '#efece4', { add: 'Storage' }),
  tvstand: T('TV stand', 55, 16, 22, '#4b3a30', { add: 'Storage', surf: 1, m: 'drawers' }),
  tote: T('Storage bin', 22, 16, 13, '#9fb4bf', { add: 'Storage', surf: 1, stack: 1, m: 'box' }),
  twin: T('Twin bed', 39, 75, 36, '#7d91a8', { add: 'Beds', m: 'bed' }),
  full: T('Full bed', 54, 75, 36, '#7d91a8', { add: 'Beds', m: 'bed' }),
  queen: T('Queen bed', 60, 80, 36, '#7d91a8', { add: 'Beds', m: 'bed' }),
  rug: T('Rug', 60, 84, 0.5, '#a8403f', { add: 'Decor', flat: 1 }),
  plant: T('Potted plant', 20, 20, 48, '#3f7a45', { add: 'Decor', round: 1 }),
  lamp: T('Floor lamp', 10, 10, 63, '#f7f4ec', { add: 'Decor', round: 1 }),
  shelf: T('Wall shelf', 39, 8, 9, '#5b3a26', { add: 'Decor', kind: 'wall', surf: 1 }),
  frame: T('Picture frame', 20, 1, 26, '#26262a', { add: 'Decor', kind: 'wall' }),
  mirror: T('Mirror', 24, 1, 40, '#c9a24a', { add: 'Decor', kind: 'wall', m: 'frame' }),
  tv: T('Wall-mounted TV', 48, 3, 28, '#17181b', { add: 'Decor', kind: 'wall' }),
  tread: T('Treadmill', 60, 21, 6, '#2a2b2e', { add: 'Fitness' }),
  bench: T('Weight bench', 48, 18, 18, '#26262a', { add: 'Fitness', surf: 1 }),
  rack: T('Dumbbell rack', 18, 14, 46, '#26262a', { add: 'Fitness' }),
  custom: T('Custom box', 24, 18, 30, '#d7a23c', { add: 'Anything else', surf: 1, m: 'box' }),
  // things that are only in the room today
  waterfall: T('Desk', 42, 20, 30.5, '#cfa574', { surf: 1, open: 1 }),
  dresser: T('Dresser', 63, 19, 28.5, '#dcdad0', { surf: 1, m: 'drawers' }),
  cabinet: T('Black drawer unit', 18.5, 15.5, 32, '#1d1d20', { surf: 1 }),
  table: T('White table', 47.25, 23.6, 29.5, '#f6f5f1', { surf: 1, open: 1 }),
  maple: T('Maple drawers', 15.6, 20, 27.5, '#dcb27c', { surf: 1 }),
  bike: T('Desk bike', 27, 39, 43, '#ecebe4', {}),
  cart: T('Pink exercise cart', 24, 15, 35, '#ecc3c6', { surf: 1, top: 26, open: 1 }),
  bosu: T('Balance ball', 24, 24, 13, '#1b1c20', { round: 1, stack: 1 }),
  mats: T('Yoga mats', 13, 6, 26, '#5b2440', { stack: 1 }),
  roller: T('Foam roller', 6, 6, 36, '#35a27b', { round: 1 }),
  hardcase: T('Long hard case', 44, 6, 14, '#1f2023', {}),
  box: T('Box', 15, 12, 9, '#b98a5a', { surf: 1, stack: 1 }),
  tough: T('Hard case', 17, 13, 6.5, '#1c1d20', { surf: 1, stack: 1 }),
  bag: T('Paper bag', 8, 6, 14, '#a97a4c', { stack: 1 }),
  shoes: T('Shoes', 13, 12, 5, '#20283f', { stack: 1 }),
  parcel: T('Bagged package', 12, 9, 3, '#23262c', { stack: 1 }),
  backpack: T('Backpack', 15, 11, 19, '#1b1b1e', { stack: 1 }),
  cables: T('Bin of cables', 16, 12, 8, '#c9ced2', { stack: 1 }),
  speaker: T('Speaker', 12, 12, 17, '#1b1c1e', { surf: 1 }),
  leaning: T('Leaning picture', 19, 2, 30, '#1c1c1f', {}),
  monitor: T('Monitor', 28.5, 8, 20, '#17181b', { stack: 1 }),
  soundbar: T('Soundbar', 26, 3.5, 2.8, '#1a1a1c', { stack: 1 }),
  deskmat: T('49ers desk mat', 31, 12, 0.2, '#ab1230', { stack: 1, flat: 1 }),
  keyboard: T('Keyboard', 17, 9, 1.4, '#2c2d30', { stack: 1 }),
  mouse: T('Mouse', 2.6, 4.6, 1.5, '#f4f4f2', { stack: 1 }),
  tumbler: T('Tumbler', 3.6, 3.6, 7, '#1a1a1c', { stack: 1, round: 1 }),
  figure: T('Football figure', 2.5, 2.5, 5, '#ab1230', { stack: 1 }),
  papers: T('Tool pack', 10, 7, 0.6, '#e9e9e6', { stack: 1 }),
  laptop: T('Laptop', 14, 9.5, 0.9, '#1c1d20', { stack: 1 }),
  minipc: T('Mini PC', 5, 5, 2, '#26272a', { stack: 1 }),
  router: T('Router', 4.5, 4.5, 8.5, '#f5f5f3', { stack: 1 }),
  strip: T('Power strip', 6, 2.2, 1.5, '#f5f5f3', { stack: 1 }),
  remote: T('Remotes', 4, 7, 0.9, '#2a2a2d', { stack: 1 }),
  printer: T('Epson printer', 14.8, 13.7, 9.5, '#efeeec', { stack: 1 }),
  swords: T('Swords on stand', 38, 6, 11, '#17171a', { stack: 1 }),
  hog: T('Razorback cutout', 13, 0.6, 7, '#c0202c', { stack: 1 }),
  bottle: T('Bottle', 2.5, 2.5, 9, '#5a2f16', { stack: 1, round: 1 }),
  brush: T('Hairbrush', 9, 2.6, 1.6, '#1d2c4a', { stack: 1 }),
  handheld: T('Nintendo Switch', 10, 4.5, 1.8, '#1c1c1f', { stack: 1 }),
  dock: T('Switch dock', 7, 2.4, 4.2, '#151517', { stack: 1 }),
  tray: T('Valet tray', 9, 7, 2, '#3a2a22', { stack: 1 }),
  book: T('Book', 8, 10, 0.8, '#f1efea', { stack: 1 }),
  cup: T('Plastic cup', 3.4, 3.4, 2.4, '#dfe8ee', { stack: 1, round: 1 }),
  tape: T('Tape', 4, 4, 1.4, '#7ba33b', { stack: 1, round: 1 }),
  dragon: T('Dragon', 9, 7, 9, '#8c2f28', { stack: 1 }),
  diploma: T('Diploma', 31, 1.2, 20, '#4a1c1f', { kind: 'wall' }),
  poster: T('Salt Lord poster', 18.5, 1, 21.5, '#17181a', { kind: 'wall' }),
  drawing: T('Hand-drawn picture', 8.5, 0.3, 11, '#f7f6f2', { kind: 'wall' }),
  cross: T('Carved cross', 7.5, 1, 12, '#8d4f32', { kind: 'wall' }),
  medals: T('Race medals', 15, 2, 24, '#7a4fa0', { kind: 'wall' }),
  fan: T('Ceiling fan', 50, 50, 19, '#8d8a85', { kind: 'ceil', round: 1 }),
  vent: T('Ceiling vent', 12, 5, 0.5, '#f1f1ee', { kind: 'ceil' }),
};

// Today's room. on: parent key, with [across, toward-front] offsets from the parent's centre.
const F = [
  // key, type, x, y, rot, overrides
  ['dresser', 'dresser', 122.2, 56, -90],
  ['desk', 'waterfall', 109.4, 49.4, -120],
  ['chair', 'chair', 82.5, 61.5, 50],
  ['cabinet', 'cabinet', 98, 8.4, 180],
  ['table', 'table', 51.6, 118.1, 0],
  ['mapleL', 'maple', 50.6, 118.8, 0, { name: 'Maple drawers, left' }],
  ['mapleR', 'maple', 66.4, 118.8, 0, { name: 'Maple drawers, right' }],
  ['bike', 'bike', 102.5, 105.5, -45],
  ['tread', 'tread', 38, 100.8, 2],
  ['cart', 'cart', 15.4, 75.5, 90],
  ['case', 'hardcase', 3.4, 88.5, 90],
  ['rack', 'rack', 11.4, 118.8, 45],
  ['roller', 'roller', 11, 108, 0],
  ['lamp', 'lamp', 22.6, 124.6, 0],
  ['speaker', 'speaker', 10, 44.5, 90],
  ['leaning', 'leaning', 17, 30.5, 215],
  ['cables', 'cables', 35, 57, 80],
  ['blackbag', 'parcel', 30, 69.5, 85, { name: 'Black pouch', w: 13, d: 7, h: 4 }],
  ['boxA', 'box', 75.2, 7, 0, { name: 'File box, bottom' }],
  ['amz20', 'box', 83, 19, 175, { name: 'Small Amazon box', w: 6, d: 7, h: 8 }],
  ['paperbag', 'bag', 74.5, 18, 170],
  ['shoes', 'shoes', 77, 31.5, 150],
  ['parcel', 'parcel', 40, -9.5, 40],
  ['backpack', 'backpack', 44.5, 109, 5, { z: 4 }],
  ['bin', 'box', 31.6, 115.8, 0, { name: 'Under-table bin', w: 9, d: 15, h: 13, c: '#6f7f92' }],
  ['pack2', 'backpack', 82, 123, 10, { name: 'Canvas backpack', w: 7, d: 10, h: 20, c: '#cfc3a4' }],
  ['amz28', 'box', 76, 101.5, 15, { name: 'Amazon box', w: 9, d: 8, h: 9 }],
  ['kinders', 'box', 95, 82, -60, { name: "Kinder's box", w: 13, d: 9, h: 8, c: '#1f4a2c' }],
  ['fan', 'fan', 68.5, 62.5, 0],
  ['vent', 'vent', 46, 108, 0],
];
const O = [
  ['boxB', 'box', 'boxA', 0, 0, 0, { name: 'File box, top' }],
  ['toughA', 'tough', 'boxB', 0, 0, 180, { name: 'Hard case, bottom' }],
  ['toughB', 'tough', 'toughA', 0, 0, 180, { name: 'Hard case, top' }],
  ['bagged', 'parcel', 'toughB', 1, 0, 170, { name: 'Bagged gloves', w: 12, d: 8, h: 1, c: '#53565b' }],
  ['tape', 'tape', 'toughB', 6, 4, 0],
  ['monitor', 'monitor', 'dresser', 3, -3, 0],
  ['router', 'router', 'dresser', -19, -5, 0],
  ['minipc', 'minipc', 'dresser', -13.5, -2, 0],
  ['laptop2', 'laptop', 'dresser', -24, 3.5, 0, { name: 'ThinkPad' }],
  ['strip', 'strip', 'dresser', 28, -5, 15],
  ['mat', 'deskmat', 'desk', -4.5, 2.5, 0],
  ['keyboard', 'keyboard', 'desk', -7, 4.5, 0],
  ['mouse', 'mouse', 'desk', 5, 5, -10],
  ['tumbler', 'tumbler', 'desk', -4, -2.5, 0, { name: "Kinder's tumbler" }],
  ['remotes', 'remote', 'desk', -17, 0, 20],
  ['soundbar', 'soundbar', 'desk', -1, -8, 0],
  ['figure', 'figure', 'desk', 10, -5, 0],
  ['toolpack', 'papers', 'desk', 15.5, -4, 25],
  ['glasses', 'remote', 'desk', 12, 4, 80, { name: 'Glasses case', w: 3, d: 4.4, h: 1.4 }],
  ['switch', 'handheld', 'cabinet', -2, 2, 15],
  ['dock', 'dock', 'cabinet', -5.5, -3.8, 90],
  ['tray', 'tray', 'cabinet', -1, -3.6, 0],
  ['book', 'book', 'cabinet', 3, 1.5, 4],
  ['cup', 'cup', 'cabinet', 7, -4, 0],
  ['bosu', 'bosu', 'cart', 0, 1, 0],
  ['mats', 'mats', 'cart', -5, -5, 0, { z: 8 }],
  ['printer', 'printer', 'table', -14.5, -1.5, 0],
  ['tvremote', 'remote', 'table', -18, 9.2, 70, { name: 'Remote', w: 1.8, d: 6 }],
  ['redcup', 'tumbler', 'table', -4.6, -6, 0, { name: 'Red pencil tumbler', c: '#a3131f' }],
  ['laptop', 'laptop', 'table', -0.5, 4.8, -8, { name: 'HP laptop' }],
  ['swords', 'swords', 'table', 9.5, -5, 0],
  ['hog', 'hog', 'table', 0.5, -10.2, 0],
  ['brush', 'brush', 'table', 9, 6.5, -20],
  ['bottle', 'bottle', 'table', 17, 0.5, 0],
  ['smallbox', 'box', 'table', 20, -5, 0, { name: 'Small box', w: 6, d: 7, h: 4 }],
  ['d1', 'dragon', 'shelfTop', 12, 0, 0, { name: 'Green dragon', c: '#4d5f2c', w: 10, h: 11 }],
  ['d2', 'dragon', 'shelfTop', 1, 0, 10, { name: 'Blue dragon', c: '#3d7f99', w: 9.5, h: 8 }],
  ['d3', 'dragon', 'shelfTop', -11.5, 0, 0, { name: 'Silver dragon', c: '#c9cac8', w: 10, h: 11 }],
  ['d4', 'dragon', 'shelfLow', 14, 0, 0, { name: 'Small green dragon', c: '#1f7a48', w: 4, d: 4, h: 5 }],
  ['d5', 'dragon', 'shelfLow', 6, 0, 0, { name: 'Black dragon', c: '#34363a', w: 9, h: 8.5 }],
  ['d6', 'dragon', 'shelfLow', -4, 0, 0, { name: 'Red dragon', c: '#7d2a24', w: 9, h: 10 }],
  ['d7', 'dragon', 'shelfLow', -13.5, 0, 0, { name: 'Small red dragon', c: '#c9271f', w: 4, d: 4, h: 5 }],
];
const WL = [
  // key, type, wall, x, y, bottom z
  ['shelfTop', 'shelf', 'S', 104.3, 0, 73.6, { name: 'Dragon shelf, top' }],
  ['shelfLow', 'shelf', 'S', 104.3, 0, 58.2, { name: 'Dragon shelf, bottom' }],
  ['dip1', 'diploma', 'N', 25, 0, 51.6, { name: 'Diploma, left' }],
  ['dip2', 'diploma', 'N', 57.5, 0, 51.8, { name: 'Diploma, right' }],
  ['poster', 'poster', 'E', 0, 20.5, 49],
  ['drawing', 'drawing', 'W', 0, 105, 46],
  ['medals', 'medals', 'W', 0, 43, 43.5],
  ['cross', 'cross', 'C', 57.6, -9.4, 55],
];

export function shell(r) {
  const k = Math.SQRT1_2, Dx = r.W - r.S, Cx = Dx - r.c * k, Cy = -r.c * k;
  const P = [[r.W, 0], [r.W, r.L], [0, r.L], [0, Cy + Cx], [Cx, Cy], [Dx, 0]];
  const names = ['E', 'N', 'W', 'D', 'C', 'S'], titles = { E: 'desk wall', N: 'window wall', W: 'medal wall', D: 'doorway wall', C: 'cross wall', S: 'dragon wall' };
  const walls = {};
  names.forEach((n, i) => {
    const a = P[i], b = P[(i + 1) % 6], len = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], v = [-u[1], u[0]];
    walls[n] = { id: n, title: titles[n], a, b, len, u, n: v, rot: Math.atan2(v[0], -v[1]) * 180 / Math.PI };
  });
  const T = 4.5; // wall thickness, mitred outward
  names.forEach((n, i) => {
    const w = walls[n], p = walls[names[(i + 5) % 6]], m = (p, q) => { const d = 1 + p.n[0] * q.n[0] + p.n[1] * q.n[1]; return [-(p.n[0] + q.n[0]) * T / d, -(p.n[1] + q.n[1]) * T / d]; };
    const o = m(p, w); w.oa = [w.a[0] + o[0], w.a[1] + o[1]]; p.ob = w.oa;
  });
  return { P, walls, T };
}

export function today() {
  const room = { ...ROOM }, S = shell(room), items = [], by = {};
  const put = (id, t, o) => { const q = TYPES[t], it = { id, t, name: q.name, w: q.w, d: q.d, h: q.h, c: q.c, x: 0, y: 0, rot: 0, z: 0, ...o }; items.push(it); return by[id] = it; };
  for (const [k, t, wall, x, y, z, o] of WL) {
    const w = S.walls[wall], d = TYPES[t].d;
    const s = (x - w.a[0]) * w.u[0] * (Math.abs(w.u[0]) > .01) + (y - w.a[1]) * w.u[1] * (Math.abs(w.u[1]) > .01);
    put(k, t, { wall, s, z, x: w.a[0] + w.u[0] * s + w.n[0] * d / 2, y: w.a[1] + w.u[1] * s + w.n[1] * d / 2, rot: w.rot, ...o });
  }
  for (const [k, t, x, y, rot, o] of F) { const q = TYPES[t]; put(k, t, { x, y, rot, z: q.kind === 'ceil' ? room.H - q.h : 0, ...o }); }
  for (const [k, t, p, ax, fr, r, o] of O) {
    const P = by[p], a = P.rot * Math.PI / 180;
    put(k, t, { on: p, x: P.x + ax * Math.cos(a) + fr * Math.sin(a), y: P.y + ax * Math.sin(a) - fr * Math.cos(a), rot: P.rot + r, z: P.z + (TYPES[P.t].top || P.h), ...o });
  }
  by.keyboard.z += .2; by.mouse.z += .2;
  return { v: 1, room, items, inv: [] };
}
