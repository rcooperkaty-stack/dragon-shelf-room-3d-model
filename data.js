// All lengths are inches. Plan axes: x runs west to east, y runs south (dragon-shelf wall) to north (window wall).
// rot is counter-clockwise degrees; at 0 an item faces south. Wall items use {wall, s, z} instead of x/y/rot.
export const ROOM = { W: 132, L: 130.3, S: 65, c: 26.66, H: 96, doorA: 7, doorW: 50, doorH: 88, winA: 9.7, winW: 39, winB: 19, winH: 58 };
// The bedroom is an L: a main room W x L, plus an entry nook a deep and b wide at its south-west corner, where x runs negative.
// doorA: bed-wall corner to the entry door.  closA: window wall to the closet door.
export const BED = { kind: 'bedroom', W: 126, L: 123, a: 28.5, b: 45, H: 96, doorA: 126, doorW: 26.4, doorH: 80, closA: 25, closW: 24, closH: 80, winA: 62.5, winW: 33, winB: 24.7, winH: 53, doorOpen: false };

// kind: floor (default) | wall | ceil.  surf: things can sit on it (top = height of that surface).
// soft: may hang over other things.  stack: small enough to land on surfaces when dropped.  open: clear underneath, so things may sit below.
const T = (name, w, d, h, c, o = {}) => ({ name, w, d, h, c, ...o });
// An L-desk's footprint in its own axes (u right, v toward the back): arm depths, and the parts that can bump into things.
export const ell = i => {
  if (i.t === 'hutch') { const w = i.w / 2, d = i.d / 2, r = w - i.w * .222, f = d - i.d * .82, k = 33 / 74 * i.h, t = 40.5 / 74 * i.h; return { m: -d, r: -w, tower: [r, f, w, d], line: [[-w, -d], [r, -d], [r, f], [w, f], [w, d], [-w, d]], parts: [[-w, -d, r, d, k, t], [-w, -d, -w + 1.2, d, 0, k], [r, f, w, d, 0, i.h]] }; }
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
  hutch: T('Desk with shelf tower', 46, 22.2, 74, '#c9a67c', { add: 'Desks and tables', surf: 1, ell: 1, top: 40.5 }),
  drafting: T('Tall mesh chair', 26, 26, 44, '#1c1d20', { add: 'Seating', surf: 1, top: 26 }),
  brimnes: T('Four-drawer chest', 30.75, 18.1, 48.9, '#f3f2ee', { add: 'Storage', surf: 1 }),
  night: T('Nightstand', 26, 20, 24.5, '#dcb27c', { add: 'Storage', surf: 1 }),
  books: T('Rolling book cart', 16.2, 11.5, 30, '#a3803f', { add: 'Storage', surf: 1 }),
  quilt: T('Bed with quilts', 40, 82, 25, '#f2c9ba', { add: 'Beds', surf: 1 }),
  tlamp: T('Table lamp', 9.5, 9.5, 20, '#8f9094', { add: 'Decor', stack: 1, round: 1 }),
  ivy: T('Ivy garland', 72, 3, 14, '#3d6b3f', { add: 'Decor', kind: 'wall', soft: 1 }),
  plush: T('Plush toy', 9, 8, 8, '#ef7f8d', { add: 'Decor', stack: 1 }),
  stand: T('Music stand', 21, 20, 56, '#1d1e21', { add: 'Decor', open: 1 }),
  purifier: T('Air purifier', 18.5, 11.5, 27, '#7a6553', { add: 'Decor', surf: 1 }),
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
  // things that are only in the bedroom today
  ivydoor: T('Ivy around the door', 43, 3, 25, '#3d6b3f', { kind: 'wall', soft: 1 }),
  sign: T('Quote sign', 11.5, 1.4, 18.6, '#5a3d29', { kind: 'wall' }),
  whitebd: T('Whiteboard and photos', 34.5, 1, 28, '#f7f7f5', { kind: 'wall' }),
  flower: T('Metal flower', 8, 1.6, 8, '#8d8d88', { kind: 'wall' }),
  pillow: T('Pillow', 24, 9, 13, '#dfe3d8', { stack: 1 }),
  purse: T('Purse', 11, 8, 2.5, '#3a322d', { stack: 1 }),
  softbag: T('Soft tote bag', 13, 9, 15, '#b3202f', { stack: 1 }),
  gift: T('Gift bag', 8, 4.5, 10, '#c22b2f', { stack: 1 }),
  blanket: T('Fleece blanket', 26, 9, 12, '#2f8a4c', { stack: 1 }),
  geode: T('Geode', 4, 4, 3, '#8a7a72', { stack: 1 }),
  pencup: T('Cup of pens', 4, 4, 8, '#3c3f42', { stack: 1, round: 1 }),
  shroom: T('Mushroom figure', 3, 3, 4, '#c23a30', { stack: 1, round: 1 }),
  trophy: T('Trophy', 3.5, 3.5, 9, '#d0a63c', { stack: 1 }),
  puppet: T('Sitting figurine', 3.5, 4, 7, '#7a2b24', { stack: 1 }),
  gamepad: T('Game controller', 6.4, 4, 2, '#f2f2f0', { stack: 1 }),
  organizer: T('Small drawer box', 9, 6, 4.5, '#dcdedd', { stack: 1 }),
  smoke: T('Smoke detector', 5, 5, 1.6, '#f6f6f3', { kind: 'ceil', round: 1 }),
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

// ---------- the bedroom ----------
const BF = [
  ['bed', 'quilt', 80, 21, -90],
  ['night', 'night', 111, 57, -90, { name: 'Maple nightstand' }],
  ['chair', 'drafting', 104.5, 86.4, -100],
  ['desk', 'hutch', 98, 111.9, 0],
  ['books', 'books', 66.4, 114.4, 0],
  ['stand', 'stand', 46, 106.5, 0, { name: 'Music stand and sweatshirt' }],
  ['redbag', 'softbag', 39.8, 117, 0, { name: 'Red tote bag', w: 14, d: 10 }],
  ['whitebag', 'softbag', 53, 116, 20, { name: 'Plastic bags', w: 8, d: 7, h: 10, c: '#ecebe8' }],
  ['chest', 'brimnes', 16.1, 112.9, 0, { name: 'White chest' }],
  ['purifier', 'purifier', 6.2, 64, 90],
  ['navy', 'backpack', 31.6, 6.3, 180, { name: 'Navy backpack', w: 12.4, c: '#1d2c4e', h: 20 }],
  ['black', 'backpack', 18.6, 6.3, 180, { name: 'Black backpack', w: 12.4, h: 20 }],
  ['canvas', 'softbag', 29, 17, 170, { name: 'Canvas tote', w: 11, d: 7, h: 9, c: '#ddd2bb' }],
  ['floorbook', 'book', 106.5, 106, 0, { name: 'Book', c: '#2a3658', w: 6, d: 8.5 }],
  ['fan', 'fan', 61, 61, 0, { w: 52, d: 52, h: 27, z: 69 }],
  ['vent', 'vent', 45, 92, 0],
  ['smoke', 'smoke', -7, 30, 0],
];
const BO = [
  ['monitor', 'monitor', 'desk', -12.6, 0, 0, { w: 23.6, h: 19.5 }],
  ['laptop', 'laptop', 'desk', -6.3, 6, 0],
  ['bottle', 'tumbler', 'desk', -19.4, 7, 0, { name: 'Water bottle', h: 10.5, c: '#24485a' }],
  ['charger', 'dock', 'desk', -14.9, 7.5, 0, { name: 'Phone charger', w: 3.5, d: 3, h: 6 }],
  ['deskbooks', 'book', 'desk', -18.9, -3, 5, { name: 'Books', h: 2.4, w: 7, d: 9 }],
  ['cube', 'router', 'desk', -0.9, -5, 0, { name: 'Power strip tower', w: 3.6, d: 3.6, h: 5 }],
  ['mouse', 'mouse', 'desk', 2.7, 6, 10, { c: '#b9a3cf' }],
  ['tumbler', 'tumbler', 'desk', 4.5, 2, 0, { c: '#a9a3ad' }],
  ['speaker', 'bottle', 'desk', 7.2, -2, 0, { name: 'Round speaker', w: 3, d: 3, h: 7, c: '#3c9a86' }],
  ['hairbrush', 'brush', 'desk', 7.2, 7, 30],
  ['pens', 'pencup', 'desk', 17.1, 2, 0],
  ['smallbox', 'box', 'desk', 16.1, 6, 0, { name: 'White box', w: 5, d: 4, h: 2, c: '#f1f0ec' }],
  ['lotion', 'bottle', 'desk', 21.1, 4, 0, { name: 'Pump bottle', w: 2.6, d: 2.6, h: 8, c: '#f3e9e2' }],
  ['glasses', 'purse', 'desk', -14.9, 6, 0, { name: 'Glasses case', w: 6.5, d: 3, h: 2.4, c: '#8a5230', z: 34.2 }],
  ['whitebox', 'box', 'desk', -19.8, 4, 0, { name: 'Box', w: 4.5, d: 6, h: 4, c: '#efeeea', z: 34.2 }],
  ['gamepad', 'gamepad', 'desk', -5, 7, 0, { z: 34.2 }],
  ['tablet', 'laptop', 'desk', 4.5, 3, 8, { name: 'Tablet', h: 0.5, z: 34.2 }],
  ['shroom1', 'shroom', 'desk', 15.6, 5, 0, { name: 'Mushroom, wood', c: '#c69a63', z: 58.4 }],
  ['shroom2', 'shroom', 'desk', 16.1, 1, 0, { name: 'Mushroom, white', c: '#eceae4', z: 58.4 }],
  ['shroom3', 'shroom', 'desk', 18.1, -3, 0, { name: 'Mushroom, red', z: 58.4, h: 5, w: 4, d: 4 }],
  ['trophy', 'trophy', 'desk', 18.1, -5, 0, { z: 74 }],
  ['puppet', 'puppet', 'desk', 20.1, 4, 0, { z: 74 }],
  ['lamp', 'tlamp', 'night', -7, -5, 0],
  ['frog', 'plush', 'night', -2.5, 4, 0, { name: 'Pink frog plush' }],
  ['bird', 'plush', 'night', 4, -2.5, 0, { name: 'Bird plush', c: '#3a4b4a', w: 6.5, d: 6 }],
  ['geode1', 'geode', 'night', -9.5, 2, 0, { name: 'Geode, back' }],
  ['geode2', 'geode', 'night', -10, 6.5, 40, { name: 'Geode, front', c: '#b09074' }],
  ['novels', 'book', 'night', 7.5, 5, 4, { name: 'Books', c: '#1f1e22', w: 9, d: 6.5, h: 2 }],
  ['pillow', 'pillow', 'bed', 8.4, -30, 0],
  ['deer', 'plush', 'bed', 1, -17, -20, { name: 'Deer plush', c: '#b98352', w: 13, d: 11, h: 9 }],
  ['elephant', 'plush', 'bed', 14, -13, 90, { name: 'Purple plush, large', c: '#8f7fc0', w: 15, d: 10, h: 11 }],
  ['bluebird', 'plush', 'bed', 14, 3, 90, { name: 'Blue plush', c: '#7fb2de', w: 14, d: 10, h: 9 }],
  ['grape', 'plush', 'bed', 15, 16, 90, { name: 'Purple plush, small', c: '#74439c', w: 10, d: 8, h: 7 }],
  ['purse', 'purse', 'bed', -4, 22, 60],
  ['blanket', 'blanket', 'chair', 0, -6, 0],
  ['gift', 'gift', 'chair', -1, 3, 0],
  ['plushred', 'plush', 'chest', -10, 1, 0, { name: 'Red and white plush', c: '#d2434c', w: 6, d: 5, h: 5 }],
  ['scissors', 'pencup', 'chest', -7, -4, 0, { name: 'Cup with scissors', w: 4, d: 4, h: 6 }],
  ['organizer', 'organizer', 'chest', 1, -4, 0],
  ['chestcup', 'pencup', 'chest', 11, 1, 0, { name: 'Black pen cup', w: 3, d: 3, h: 5 }],
  ['blackbox', 'box', 'chest', 7.5, -5, 0, { name: 'Small black box', w: 5, d: 3.5, h: 3.5, c: '#222428' }],
];
const BW = [
  ['ivyBed', 'ivy', 'S', 82.8, 0, 81, { name: 'Ivy, bed wall', w: 80 }],
  ['ivyBoard', 'ivy', 'E', 0, 38, 81, { name: 'Ivy, whiteboard wall', w: 75 }],
  ['ivyTower', 'ivy', 'E', 0, 99.5, 81, { name: 'Ivy, above the shelf tower', w: 46 }],
  ['ivyDoor', 'ivydoor', 'W', 0, 83.6, 61.5, { name: 'Ivy around the closet door' }],
  ['mirror', 'mirror', 'W', 0, 84.6, 22.5, { name: 'Over-the-door mirror', w: 14, h: 49, d: 1.6 }],
  ['sign', 'sign', 'W', 0, 57.6, 49.6],
  ['whiteboard', 'whitebd', 'E', 0, 86.8, 37.8],
  ['flower1', 'flower', 'N', 16.4, 0, 73.2, { name: 'Metal flower, silver', w: 10, h: 10 }],
  ['flower2', 'flower', 'N', 8.3, 0, 65.6, { name: 'Metal flower, green', c: '#3f7560' }],
  ['flower3', 'flower', 'N', 16.7, 0, 62.2, { name: 'Metal flower, cream', c: '#cbb995' }],
  ['flower4', 'flower', 'N', 24.8, 0, 67.8, { name: 'Metal flower, pink', c: '#b76f7c', w: 6.6, h: 6.6 }],
];

// Everything that differs between rooms. fields: [group, [room key, label] pairs]; M is always the main west wall.
export const ROOMS = {
  office: { name: 'Home office', file: 'office', size: ROOM, need: ['W', 'L', 'S', 'c', 'H'], floor: F, on: O, wall: WL, newWall: ['W', .5],
    note: 'You measured the dragon, window and medal walls and the ceiling. The rest is worked out from those and your photos. Change any size here; the cross wall adjusts so the corners still meet.',
    fields: [['', [['S', 'Dragon wall'], ['H', 'Ceiling height'], ['W', 'Window wall'], ['L', 'Desk wall'], ['M', 'Medal wall'], ['c', 'Cross wall']]], ['Doorway', [['doorW', 'Width'], ['doorH', 'Height'], ['doorA', 'From cross wall']]], ['Window', [['winW', 'Width'], ['winH', 'Height'], ['winA', 'From desk wall'], ['winB', 'Up from floor']]]] },
  bedroom: { name: 'Bedroom', file: 'bedroom', size: BED, need: ['W', 'L', 'a', 'b', 'H'], floor: BF, on: BO, wall: BW, newWall: ['S', .5],
    note: 'You measured the bed wall to the door, the closet wall and the ceiling. The rest is worked out from those and your photos. Change any size here; the whiteboard wall, closet wall and nook always add up.',
    fields: [['', [['W', 'Window wall'], ['H', 'Ceiling height'], ['L', 'Whiteboard wall'], ['M', 'Closet wall'], ['b', 'Entry nook width'], ['a', 'Entry nook depth']]], ['Entry door', [['doorA', 'Bed corner to door'], ['doorW', 'Width'], ['doorH', 'Height']]], ['Closet door', [['closA', 'From window wall'], ['closW', 'Width'], ['closH', 'Height']]], ['Window', [['winW', 'Width'], ['winH', 'Height'], ['winA', 'From whiteboard wall'], ['winB', 'Up from floor']]]] },
};

// Walls in order round the room (inside on the left). open: holes, s along the wall from a. part: does not span the whole room, so only its own stretch blocks.
export function shell(r) {
  let P, names, titles; const bed = r.kind === 'bedroom';
  if (bed) { P = [[r.W, 0], [r.W, r.L], [0, r.L], [0, r.b], [-r.a, r.b], [-r.a, 0]]; names = ['E', 'N', 'W', 'C', 'A', 'S']; titles = { E: 'whiteboard wall', N: 'window wall', W: 'closet wall', C: 'nook wall', A: 'end wall of the nook', S: 'bed wall' }; }
  else {
    const k = Math.SQRT1_2, Dx = r.W - r.S, Cx = Dx - r.c * k, Cy = -r.c * k;
    P = [[r.W, 0], [r.W, r.L], [0, r.L], [0, Cy + Cx], [Cx, Cy], [Dx, 0]]; names = ['E', 'N', 'W', 'D', 'C', 'S']; titles = { E: 'desk wall', N: 'window wall', W: 'medal wall', D: 'doorway wall', C: 'cross wall', S: 'dragon wall' };
  }
  const walls = {};
  names.forEach((n, i) => {
    const a = P[i], b = P[(i + 1) % 6], len = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], v = [-u[1], u[0]];
    walls[n] = { id: n, title: titles[n], a, b, len, u, n: v, rot: Math.atan2(v[0], -v[1]) * 180 / Math.PI, open: [], fix: [], part: (bed ? ['W', 'C'] : ['C', 'S', 'D']).includes(n) };
  });
  walls.N.open.push({ kind: 'window', name: 'Window', s0: r.winA, s1: r.winA + r.winW, z0: r.winB, z1: r.winB + r.winH });
  const D = bed ? walls.S : walls.D, d1 = D.len - r.doorA; D.open.push({ kind: bed ? 'door' : 'gap', name: bed ? 'Door' : 'Doorway', s0: d1 - r.doorW, s1: d1, z0: 0, z1: r.doorH, panels: 5, ajar: !!r.doorOpen });
  if (bed) { walls.W.open.push({ kind: 'door', name: 'Closet', s0: r.closA, s1: r.closA + r.closW, z0: 0, z1: r.closH, panels: 2 }); D.fix.push(['switch', d1 + 11, 42.5], ['outlet', d1 + 28.3, 13.7]); walls.C.fix.push(['outlet', walls.C.len * .62, 13.7]); }
  else walls.C.fix.push(['switch', walls.C.len * .44, 42.5]);
  const T = 4.5; // wall thickness, mitred outward
  names.forEach((n, i) => {
    const w = walls[n], p = walls[names[(i + 5) % 6]], m = (p, q) => { const d = 1 + p.n[0] * q.n[0] + p.n[1] * q.n[1]; return [-(p.n[0] + q.n[0]) * T / d, -(p.n[1] + q.n[1]) * T / d]; };
    const o = m(p, w); w.oa = [w.a[0] + o[0], w.a[1] + o[1]]; p.ob = w.oa;
  });
  return { P, walls, T };
}
// Wall lengths that depend on each other: one always follows from the others.
export function solve(room, k, v) {
  const r = { ...room }, M = k === 'M' ? v : shell(room).walls.W.len, q = Math.SQRT2; if (k !== 'M') r[k] = v;
  if (r.kind === 'bedroom') { if (k === 'M' || k === 'b') r.L = M + r.b; else if (k === 'L') r.b = r.L - M; else if (k === 'W') r.doorA += v - room.W; }
  else if (k === 'c') r.L = M + r.W - r.S - q * r.c; else if (['W', 'L', 'S', 'M'].includes(k)) r.c = (M + r.W - r.S - r.L) / q;
  return r;
}
export function fits(r) {
  const w = shell(r).walls; if (r.L < 60 || w.W.len < 10) return false;
  return r.kind === 'bedroom' ? r.b >= 12 && r.a >= 4 && r.doorA > 2 && r.doorA + r.doorW < w.S.len - .5 && r.closA + r.closW < w.W.len - .5 : r.c >= 4 && r.c <= 90 && r.W - r.S - r.c * Math.SQRT1_2 >= 16;
}
export function today(id = 'office') {
  const { size, floor: F, on: O, wall: WL } = ROOMS[id], room = { ...size }, S = shell(room), items = [], by = {};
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
  if (by.keyboard) { by.keyboard.z += .2; by.mouse.z += .2; }
  return { v: 1, room, items, inv: [] };
}
