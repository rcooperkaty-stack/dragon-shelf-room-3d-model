import { PLACE, MORE } from './rooms.js';
export { PLACE };
// All lengths are inches. Plan axes: x runs west to east, y runs south (dragon-shelf wall) to north (window wall).
// rot is counter-clockwise degrees; at 0 an item faces south. Wall items use {wall, s, z} instead of x/y/rot.
export const ROOM = { W: 132, L: 130.3, S: 65, c: 26.66, H: 96, doorA: 7, doorW: 50, doorH: 88, winA: 9.7, winW: 39, winB: 19, winH: 58 };
// The bedroom is an L: a main room W x L, plus an entry nook a deep and b wide at its south-west corner, where x runs negative.
// doorA: bed-wall corner to the entry door.  closA: window wall to the closet door.
export const BED = { kind: 'bedroom', W: 126, L: 123, a: 28.5, b: 45, H: 96, doorA: 126, doorW: 26.4, doorH: 80, closA: 25, closW: 24, closH: 80, winA: 62.5, winW: 33, winB: 24.7, winH: 53, doorOpen: false };

// The living room is open to the kitchen and dining area. x is 0 at the west end of the TV wall, so the kitchen and dining run negative; y is 0 at the TV wall.
// hN/slope: the ceiling comes down to the sofa wall.  bA/bW/bD: fireplace bump-out.  gapW/pd/hP: passage beside the TV wall.
// kx: TV-wall end to the range wall.  dd: how far the dining area runs past the TV wall.  gw/gi: width and depth of the indent in the green-picture wall, from its far corner.  winA, win2A: from the back-door wall; win3A: from the TV wall.
export const LIV = { kind: 'living', W: 162, L: 235, H: 108, hN: 94, slope: 28, bA: 31, bW: 61, bD: 7, gapW: 36, pd: 45, hP: 96, kx: 153, ky: 77, dd: 75, gw: 152, gi: 7, doorA: 12, doorW: 33, doorH: 80, winW: 35, winB: 25, winH: 54, winA: 13, win2A: 135, win3A: 135, doorOpen: false };

// The main bedroom: bed wall north, window wall east.  hN/slope: the ceiling comes down to the window wall.
// winA: bath wall to the near window.  win2A: bed wall to the other one.  closA: bath wall to the closet door.  bathA: closet wall to the bath door.
export const MAIN = { kind: 'main', W: 160, L: 194, H: 108, hN: 94, slope: 27, winA: 17, win2A: 15, winW: 35, winB: 26, winH: 53, closA: 35, closW: 28, bathA: 66, bathW: 29, doorH: 80, doorOpen: true };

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
// How far the island top hangs past its cabinets, on the side away from the sink.
export const overhang = i => Math.min(12.5, i.d * .34);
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
  recsofa: T('Reclining sofa', 86, 38, 38, '#8b8986', { add: 'Seating', surf: 1, top: 20, m: 'recline' }),
  reclove: T('Reclining loveseat with console', 75, 38, 39, '#8b8986', { add: 'Seating', surf: 1, top: 20, m: 'recline' }),
  recliner: T('Recliner', 36, 38, 40, '#8b8986', { add: 'Seating', surf: 1, top: 20, m: 'recline' }),
  accent: T('Wood-arm accent chair', 27, 29, 32, '#e6dfd1', { add: 'Seating' }),
  ottoman: T('Round storage ottoman', 17, 17, 17, '#77777a', { add: 'Seating', surf: 1, round: 1 }),
  tripod: T('Wood-top side table', 16, 16, 24, '#8a6242', { add: 'Desks and tables', surf: 1, open: 1 }),
  folding: T('Folding table', 30, 18, 25, '#222326', { add: 'Desks and tables', surf: 1, open: 1 }),
  dining: T('Dining table', 60, 34, 30, '#c9a273', { add: 'Desks and tables', surf: 1, open: 1, m: 'table' }),
  console: T('Three-tier console', 55, 14, 32, '#4a3a30', { add: 'Storage', surf: 1 }),
  glasscab: T('Glass-door cabinet', 32, 18.5, 82, '#f4f3ef', { add: 'Storage', surf: 1 }),
  laundry: T('Laundry basket', 22, 16, 12, '#f2f2f0', { add: 'Storage', stack: 1 }),
  basket: T('Rope basket', 16, 16, 11, '#ebe7dd', { add: 'Storage', stack: 1, round: 1 }),
  island: T('Kitchen island', 83.5, 44.5, 36, '#f6f6f3', { add: 'Kitchen', surf: 1 }),
  lower: T('Kitchen base cabinet', 36, 25, 36, '#f6f6f3', { add: 'Kitchen', surf: 1 }),
  upper: T('Kitchen wall cabinet', 36, 13, 38, '#f6f6f3', { add: 'Kitchen', kind: 'wall' }),
  range: T('Range', 30, 26, 36, '#a5a7aa', { add: 'Kitchen', surf: 1 }),
  microwave: T('Over-range microwave', 30, 15, 16, '#8f9194', { add: 'Kitchen', kind: 'wall' }),
  fridge: T('French-door fridge', 36, 31, 68, '#8b8d90', { add: 'Kitchen', surf: 1 }),
  fireplace: T('Electric fireplace', 51, 4, 18, '#141518', { add: 'Decor', kind: 'wall' }),
  mantel: T('Mantel', 54, 7, 5, '#dcc092', { add: 'Decor', kind: 'wall', surf: 1 }),
  linerug: T('Cream rug with lines', 88, 119, 0.6, '#e6dfd0', { add: 'Decor', flat: 1 }),
  shag: T('Shaggy rug', 50, 72, 0.4, '#b9a27f', { add: 'Decor', flat: 1 }),
  xtree: T('Christmas tree', 44, 44, 93, '#2c5636', { add: 'Decor', round: 1 }),
  dogbed: T('Dog bed', 44, 32, 11, '#4a3229', { add: 'Decor', surf: 1, top: 6 }),
  sleigh: T('Maple sleigh bed', 72, 90, 46, '#c8925a', { add: 'Beds', surf: 1, top: 24 }),
  redcase: T('Red glass-door bookcase', 45, 16, 69, '#9c2a2c', { add: 'Storage', surf: 1, lift: 5 }),
  stepcase: T('Low bookcase with cubbies', 38, 10, 28, '#4a2621', { add: 'Storage', surf: 1, top: 23 }),
  hamper: T('Oval laundry hamper', 22, 15, 26, '#1e1f22', { add: 'Storage', round: 1 }),
  petfood: T('Pet food container', 13, 13, 22, '#f0f1f0', { add: 'Storage', surf: 1 }),
  massager: T('Foot massager', 20, 15, 18, '#e2ddd0', { add: 'Fitness' }),
  slabair: T('White air purifier', 18, 11, 28, '#f5f5f4', { add: 'Decor', surf: 1 }),
  persian: T('Persian rug', 106, 69, 0.5, '#7c2a2e', { add: 'Decor', flat: 1 }),
  floorpad: T('Long floor cushion', 68, 28, 11, '#8f8d8f', { add: 'Decor', surf: 1, m: 'cushion' }),
  // things that are only in the main bedroom today
  cushion: T('Pillow', 26, 18, 6, '#f3f2ef', { stack: 1 }),
  steelbowl: T('Steel bowl', 9, 9, 4, '#c4c7ca', { stack: 1, round: 1 }),
  petmat: T('Pet mat', 19, 13, 0.4, '#d9bfb4', { flat: 1 }),
  easel: T('Small canvas', 6, 1.5, 5, '#a9c6de', { stack: 1 }),
  // things that are only in the living room today
  riblamp: T('Ribbed lamp', 11, 11, 21, '#8d8f8e', { stack: 1, round: 1 }),
  brasslamp: T('Brass lamp', 11, 11, 21, '#a88443', { stack: 1, round: 1 }),
  photo: T('Photo frame', 10, 1, 12, '#1d1d20', { kind: 'wall' }),
  beach: T('Beach canvas', 40, 1.5, 20, '#b9c0bf', { kind: 'wall' }),
  abstract: T('Navy and white painting', 39, 1.5, 19, '#29384f', { kind: 'wall' }),
  greenart: T('Green splash picture', 61, 1.5, 27, '#5f8a3c', { kind: 'wall' }),
  lace: T('Lace panel', 17, 0.6, 17, '#e4e0d6', { kind: 'wall' }),
  reindeer: T('Reindeer names sign', 16, 1, 36, '#8e2a2c', { kind: 'wall' }),
  snowflake: T('Snowflake stocking holder', 5, 2, 6.5, '#d5d8da', { stack: 1 }),
  joy: T('Joy stocking holder', 9, 2, 5, '#d5d8da', { stack: 1 }),
  throwb: T('Throw blanket', 30, 26, 6, '#cbd9dc', { stack: 1 }),
  santa: T('Santa pillow', 13, 7, 14, '#b5232d', { stack: 1 }),
  cap: T('Baseball cap', 8, 10, 5, '#1b1b1e', { stack: 1 }),
  bells: T('Red jingle bells', 9, 4, 9, '#b8202a', { stack: 1 }),
  projector: T('Small projector', 6, 5, 3.5, '#f2f2ef', { stack: 1 }),
  candle: T('Jar candle', 3, 3, 4, '#e9e2d2', { stack: 1, round: 1 }),
  bone: T('Dog bone', 7, 2.4, 1.6, '#8a5b38', { stack: 1 }),
  mixer: T('Stand mixer', 9, 14, 14, '#d9dadb', { stack: 1 }),
  coffeemkr: T('Coffee maker', 9, 12, 14, '#1c1d20', { stack: 1 }),
  towels: T('Paper towels', 5.5, 5.5, 12, '#fafaf8', { stack: 1, round: 1 }),
  canister: T('Canister', 5, 5, 8, '#dcd9d1', { stack: 1, round: 1 }),
  bananas: T('Bananas', 8, 6, 4, '#e6c23c', { stack: 1 }),
  plates: T('Stack of plates', 10, 10, 3, '#f1f1ee', { stack: 1, round: 1 }),
  pot: T('Cooking pot', 10, 10, 6, '#5b5d61', { stack: 1, round: 1 }),
  tray2: T('Baking tray', 17, 12, 1.4, '#a98352', { stack: 1 }),
  canlight: T('Recessed light', 7, 7, 0.4, '#fffdf4', { kind: 'ceil', round: 1 }),
  disc: T('Ceiling disc light', 8, 8, 1, '#f6f6f3', { kind: 'ceil', round: 1, m: 'smoke' }),
  // things that are only in the office today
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
  // things from the walkthrough video: baths, laundry, closet, halls and the two back bedrooms
  toilet: T('Toilet', 18, 28, 30, '#fbfbf9', { add: 'Bath' }),
  tub: T('Tub and shower', 60, 30, 80, '#f7f6f2', { add: 'Bath', open: 1 }),
  shower: T('Walk-in shower', 60, 34, 78, '#c9ced0', { add: 'Bath' }),
  vanity: T('Bathroom vanity', 36, 21, 34, '#f4f4f1', { add: 'Bath', surf: 1 }),
  linens: T('Linen shelves', 35.5, 16, 84, '#f4f4f1', { add: 'Bath', open: 1 }),
  bathmat: T('Bath mat', 32, 20, 1, '#77797d', { add: 'Bath', flat: 1 }),
  towelbar: T('Towel bar', 24, 4, 24, '#f0efeb', { add: 'Bath', kind: 'wall', soft: 1 }),
  wmirror: T('Frameless mirror', 34, 1.2, 40, '#cfdadf', { add: 'Bath', kind: 'wall' }),
  washer: T('Top-load washer', 27, 28, 42, '#8a8d91', { add: 'Laundry and closet', surf: 1, top: 37 }),
  dryer: T('Dryer', 27, 28, 42, '#8a8d91', { add: 'Laundry and closet', surf: 1, top: 37 }),
  rodshelf: T('Shelf with rod', 48, 12, 6, '#f4f4f1', { add: 'Laundry and closet', kind: 'wall', surf: 1 }),
  lidhamper: T('White hamper with lid', 14, 17, 24, '#f4f4f2', { add: 'Laundry and closet', surf: 1 }),
  dryrack: T('Folded drying rack', 26, 5, 32, '#f1f1ee', { add: 'Laundry and closet' }),
  rail: T('Clothes rack', 34, 16, 62, '#f1f1ee', { add: 'Laundry and closet', open: 1 }),
  hanging: T('Closet rod with clothes', 48, 23, 84, '#f4f4f1', { add: 'Laundry and closet', open: 1 }),
  shelves: T('Tall open shelves', 50, 14, 84, '#f4f4f1', { add: 'Laundry and closet' }),
  cubes: T('White cube shelf', 58, 15, 30, '#f4f4f1', { add: 'Storage', surf: 1 }),
  hooks: T('Wall hooks', 18, 6, 34, '#8a5d3b', { add: 'Laundry and closet', kind: 'wall', soft: 1 }),
  shoecab: T('Shoe cabinet', 35, 9.5, 36, '#c9a273', { add: 'Storage', surf: 1 }),
  whitecab: T('White cabinet, dark top', 20, 27, 34, '#f1efe6', { add: 'Storage', surf: 1 }),
  lidtote: T('Lidded storage tote', 24, 16, 17, '#2d4a78', { add: 'Storage', surf: 1 }),
  softbin: T('Fabric bin', 14, 14, 15, '#2b7c86', { add: 'Storage' }),
  towers: T('Plastic drawer tower', 14, 16, 34, '#232427', { add: 'Storage', surf: 1 }),
  twinbed: T('Twin bed with quilt', 39, 75, 27, '#eceae4', { add: 'Beds', surf: 1 }),
  deskb: T('White desk, black legs', 47, 24, 29.5, '#f6f5f1', { add: 'Desks and tables', surf: 1, open: 1 }),
  greychair: T('Grey drafting chair', 25, 25, 46, '#8f9296', { add: 'Seating' }),
  plainchair: T('Wood chair', 18, 19, 32, '#a5683c', { add: 'Seating' }),
  slatbench: T('Slatted shoe bench', 30, 13, 19, '#c98f55', { add: 'Seating', surf: 1, open: 1 }),
  piano: T('Digital piano', 52, 12, 34, '#17181b', { add: 'Music', open: 1 }),
  pbench: T('Piano bench', 24, 13, 19, '#1d1d20', { add: 'Music', surf: 1, open: 1 }),
  vintage: T('Grey vintage rug', 66, 90, 0.4, '#aab2b8', { add: 'Decor', flat: 1 }),
  runner: T('Cream runner', 116, 30, 0.4, '#e4dccb', { add: 'Decor', flat: 1, m: 'rug' }),
  blobmirror: T('Wavy black mirror', 24, 1.2, 38, '#1b1b1d', { add: 'Decor', kind: 'wall' }),
  leanmirror: T('Tall leaning mirror', 24, 4, 66, '#b79a72', { add: 'Decor', m: 'wmirror' }),
  bigposter: T('Large leaning poster', 24, 7, 36, '#1b1b1e', {}),
  doorleaf: T('Open door', 28, 1.6, 79, '#f4f3ef', {}),
  pctower: T('PC tower', 9, 18, 18, '#17181b', { surf: 1 }),
  miniTree: T('Small tree', 4, 4, 10, '#2f5a43', { stack: 1, round: 1 }),
  tablet: T('Alarm tablet', 8, 1.4, 6, '#f4f4f1', { kind: 'wall' }),
  medallion: T('Framed medallion', 16, 1.4, 20, '#17181a', { kind: 'wall' }),
  treesign: T('Red plaid tree sign', 9, 1, 44, '#b3202c', { kind: 'wall' }),
  wordsign: T('Framed word sign', 28, 1.2, 12, '#26231f', { kind: 'wall' }),
  holiday: T('Red and green sign', 7, 1, 44, '#8f2432', { kind: 'wall' }),
  stadium: T('Stadium panorama', 40, 1.2, 14, '#17181b', { kind: 'wall' }),
  redart: T('Red razorback painting', 32, 1.8, 26, '#b52330', { kind: 'wall' }),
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

// ---------- the main bedroom ----------
const MF = [
  ['bed', 'sleigh', 78.5, 148, 0],
  ['night', 'night', 25, 184.8, 0, { name: 'Maple nightstand', d: 17, h: 25 }],
  ['redcase', 'redcase', 151.4, 93.5, -90],
  ['stepcase', 'stepcase', 137, 188.4, 0],
  ['cabinet', 'glasscab', 127.8, 10.4, 180, { h: 84 }],
  ['rug', 'persian', 77, 62.5, 0],
  ['pad', 'floorpad', 78, 86, 0],
  ['foam', 'cushion', 146, 168.5, -12, { name: 'Grey foam cushion', w: 25, d: 21, h: 9, c: '#5d666d' }],
  ['pack', 'backpack', 147, 146, 60, { name: 'Black backpack', w: 17, d: 13, h: 9 }],
  ['bowl', 'steelbowl', 153, 131, 0],
  ['bigbowl', 'steelbowl', 9, 145, 0, { name: 'Large steel bowl', w: 15, d: 15, h: 5 }],
  ['massager', 'massager', 10, 115, 90],
  ['hamper', 'hamper', 11, 81, 90],
  ['purifier', 'slabair', 40, 17.5, 180],
  ['petfood', 'petfood', 57, 11, 180],
  ['mat', 'petmat', 152.5, 61.5, 90],
  ['case', 'strip', 141.6, 82, 90, { name: 'Black bar on the floor', w: 16, d: 2.5, h: 2, c: '#17181a' }],
  ['fan', 'fan', 80, 101, 0, { w: 52, d: 52, h: 26, z: 82 }],
  ['vent', 'vent', 22, 38, 90, { name: 'Large ceiling vent', w: 24, d: 20 }],
];
const MO = [
  ['pillowW', 'cushion', 'bed', -19, -33, 0, { name: 'White pillow' }],
  ['pillowG', 'cushion', 'bed', 14, -33, 0, { name: 'Light grey pillow', c: '#c9c8c8' }],
  ['wedge', 'cushion', 'bed', 21, -10, 8, { name: 'White wedge pillow', w: 27, d: 18, h: 4 }],
  ['pillowD', 'cushion', 'wedge', 0, -1, -4, { name: 'Dark grey pillow', w: 28, d: 18, c: '#58565a' }],
  ['pillowB', 'cushion', 'pillowD', -1, 0, 6, { name: 'Grey-green cushion', w: 23, d: 18, h: 4, c: '#65706c' }],
  ['cloth', 'throwb', 'pillowB', 3, 1, 20, { name: 'Cream cloth', w: 19, d: 16, h: 5, c: '#eee6d3' }],
  ['blanket', 'throwb', 'bed', -3, 13, 8, { name: 'Sage blanket', w: 48, d: 46, h: 2.6, c: '#bccdbf' }],
  ['lamp', 'tlamp', 'night', 5, -3.5, 0, { name: 'Nightstand lamp', w: 7, d: 7, h: 18, c: '#dcdad4' }],
  ['nbooks', 'book', 'night', -7, 0, 12, { name: 'Books and remote', w: 8, d: 6, h: 1.8, c: '#3b3a42' }],
  ['jar', 'candle', 'night', 1, 1.5, 0, { name: 'Red-lid jar', w: 3.4, d: 3.4, h: 4.5, c: '#c33a35' }],
  ['bluebook', 'book', 'night', 6, 4.5, -10, { name: 'Blue book', w: 9, d: 6, h: 1.6, c: '#2f4fa3' }],
  ['trophy', 'trophy', 'stepcase', 9, 0, 0, { z: 28, h: 8 }],
  ['tframe', 'easel', 'stepcase', 14, 0, 0, { name: 'Small frame', z: 28, c: '#e9e7e1' }],
  ['pencils', 'pencup', 'stepcase', 3.5, 0, 0, { name: 'Pencil cup', h: 6 }],
  ['sbooks', 'book', 'stepcase', -9, 0, 5, { name: 'Magazines', w: 9, d: 8, h: 1.6, c: '#d9d5cb' }],
  ['bagbottle', 'bottle', 'redcase', -11, 1, 0, { name: 'Blue and white bottle', w: 4, d: 4, h: 10, c: '#4b86bd' }],
  ['visor', 'cap', 'redcase', 5, 1, 0, { name: 'White cap', c: '#f1f1ef' }],
  ['topbox', 'box', 'redcase', 17, 0, 0, { name: 'Small box', w: 6, d: 4, h: 2, c: '#c9a57a' }],
  ['canvas1', 'easel', 'cabinet', 14, 6.8, 0, { name: 'Small canvas, warm', z: 35, w: 4, c: '#e2c98c' }],
  ['canvas2', 'easel', 'cabinet', 8, 6.8, 0, { name: 'Small canvas, blue', z: 35, w: 7 }],
  ['ctape', 'tape', 'cabinet', 3, 7, 0, { z: 35, w: 3, d: 3, h: 1.2, c: '#4d9a86' }],
  ['pen', 'remote', 'cabinet', -2, 7.4, 90, { name: 'Pen', z: 35, w: .5, d: 5, h: .5, c: '#26272b' }],
  ['matbowl', 'steelbowl', 'mat', 0, 0, 0, { name: 'Bowl on the mat' }],
];

// ---------- the living room, kitchen and dining area ----------
const LF = [
  ['rug', 'linerug', 70, 133, 0],
  ['shag', 'shag', 136, 175, 0, { name: 'Shaggy rug by the back door' }],
  ['sofa', 'recsofa', 65.5, 213.5, 0],
  ['love', 'reclove', 142.8, 129, -90],
  ['recliner', 'recliner', -6, 184, 42],
  ['tableW', 'tripod', 13.5, 220, 0, { name: 'Side table, left of sofa' }],
  ['tableE', 'tripod', 117.5, 217, 0, { name: 'Side table, right of sofa' }],
  ['ottoman', 'ottoman', 151, 83, 0],
  ['console', 'console', 155, 46.8, -90],
  ['cabinet', 'glasscab', 108.8, 9.3, 180],
  ['basket', 'basket', 102.4, 28.5, 0],
  ['dogbed', 'dogbed', 70.4, 27, 180],
  ['tree', 'xtree', 12.3, 32.5, 180, { w: 42, d: 42 }],
  ['armchair', 'accent', .4, 91.5, 118, { w: 26, d: 27 }],
  ['folding', 'folding', -.6, 122, 14],
  ['shoes', 'shoes', 117, 169, 100, { name: 'Black shoes', c: '#1a1a1c' }],
  ['bone', 'bone', 131, 74, 30],
  ['piano', 'piano', -6.6, -27.4, -90], ['pbench', 'pbench', -21, -27.4, -90], ['hallair', 'slabair', -50, -61.5, 0, { name: 'White air purifier by the green wall' }], ['rail', 'rail', 143, -39.6, 180, { d: 8 }], ['blackbag', 'backpack', -184, 36, 70, { name: 'Black bag', h: 11 }],
  // kitchen
  ['island', 'island', -40.25, 120.5, 90],
  ['fridge', 'fridge', -74.6, 219.4, 0],
  ['counterN', 'lower', -33, 222.4, 0, { name: 'Coffee counter', w: 46 }],
  ['counterL', 'lower', -140.4, 93.5, 90, { name: 'Counter, left of range', w: 32 }],
  ['range', 'range', -139.9, 125, 90],
  ['counterR', 'lower', -140.4, 157.5, 90, { name: 'Counter, right of range', w: 34 }],
  // dining
  ['drug', 'rug', -113, -26, 0, { name: 'Grey dining rug', w: 108, d: 88, c: '#8d9195' }],
  ['dining', 'dining', -113, -36, 0],
  ['dchair1', 'chair', -128, -5, -5, { name: 'Dining chair, front left', c: '#e3dcc8', h: 36 }],
  ['dchair2', 'chair', -99, -5, 5, { name: 'Dining chair, front right', c: '#e3dcc8', h: 36 }],
  ['dchair3', 'chair', -70, -37, -95, { name: 'Dining chair, end', c: '#e3dcc8', h: 36 }],
  ['dbed2', 'dogbed', -188, 4, 90, { name: 'Dog bed in the dining area', w: 36, d: 27, h: 8, c: '#3a4046' }],
  // ceiling
  ['can1', 'canlight', -45, 77, 0], ['can2', 'canlight', -45, 162, 0], ['can3', 'canlight', -113, 77, 0], ['can4', 'canlight', -113, 162, 0],
  ['disc1', 'disc', 122, 173, 0], ['disc2', 'disc', 121, 59, 0],
  ['ventE', 'vent', 138, 134, 90, { name: 'Ceiling vent, living' }], ['ventK', 'vent', -78, 128, 90, { name: 'Ceiling vent, kitchen' }],
  ['smoke1', 'smoke', 136, 19, 0, { name: 'Smoke detector, right' }], ['smoke2', 'smoke', 127, 21, 0, { name: 'Smoke detector, left' }],
];
const LO = [
  // sofa side: across + is east for things facing south
  ['sremote', 'remote', 'sofa', -39.5, 4, 0, { name: 'Sofa remote', w: 2, d: 6.5, z: 27 }],
  ['lampW', 'riblamp', 'tableW', 0, -2.5, 0, { name: 'Ribbed lamp, left' }],
  ['tools', 'box', 'tableW', -4.5, 4.5, 10, { name: 'Small box', w: 5, d: 4, h: 2.5, c: '#d9d4c9' }],
  ['tremote', 'remote', 'tableW', 3, 4.8, 70, { w: 2, d: 6 }],
  ['lampE', 'riblamp', 'tableE', 0, -2.5, 0, { name: 'Ribbed lamp, right' }],
  ['projector', 'projector', 'tableE', -3.5, 4.5, 0],
  ['coaster', 'cup', 'tableE', 4.5, 5, 0, { name: 'Coaster', h: .5, w: 4, d: 4, c: '#6a4a33' }],
  ['bookblanket', 'throwb', 'recliner', 0, -4, 0, { name: 'Book-print blanket', w: 22, d: 14, h: 21, c: '#a8505c' }],
  // loveseat faces west: across + is south
  ['laundry1', 'laundry', 'love', -19, 5, 0, { name: 'Laundry basket, left' }],
  ['laundry2', 'laundry', 'love', 20, 5, 0, { name: 'Laundry basket, right' }],
  ['santa', 'santa', 'love', 0, -5, 0, { z: 26 }],
  ['cap', 'cap', 'love', 0, 4, 0, { z: 26 }],
  ['redbooks', 'book', 'love', 33.5, 2, 4, { name: 'Books and red box', w: 7, d: 10, h: 4, c: '#a3212b', z: 27 }],
  ['bells', 'bells', 'love', 29, -15, 0, { z: 39 }],
  ['redthrow', 'throwb', 'ottoman', 0, 0, 20, { name: 'Red fabric', w: 13, d: 11, h: 5, c: '#c0262e' }],
  // console faces west too
  ['clampL', 'brasslamp', 'console', -14, -1, 0, { name: 'Brass lamp, left' }],
  ['clampR', 'brasslamp', 'console', 17, -1, 0, { name: 'Brass lamp, right' }],
  ['candle1', 'candle', 'console', -22, 2, 0], ['candle2', 'candle', 'console', 3, -2, 0, { name: 'Red candle', c: '#a3262c', h: 3 }],
  ['gadget1', 'tray', 'console', -4, 2, 0, { name: 'Trinket tray', w: 8, d: 6 }],
  ['gadget2', 'dock', 'console', 9, 2, 0, { name: 'Small gadget' }],
  ['gadget3', 'minipc', 'console', 23.5, 1, 0, { name: 'Black gadget' }],
  // cabinet and dog bed face north: across + is west
  ['bear', 'plush', 'cabinet', 7.5, -1, 0, { name: 'Red patterned bear', w: 14, d: 9, h: 14, c: '#a52a30' }],
  ['cabbox', 'box', 'cabinet', -7, -1, 0, { name: 'Black box', w: 14, d: 10, h: 5, c: '#1d1d20' }],
  ['mascot', 'plush', 'cabinet', 4, 7, 0, { name: 'Mascot plush', w: 6, d: 4, h: 9, c: '#8f2730', z: 35 }],
  ['bedthrow', 'throwb', 'dogbed', -5, 3, 8, { name: 'Pale blue blanket', w: 29, d: 24, h: 7 }],
  ['joy', 'joy', 'mantel', -17, 0, 0],
  ['flake1', 'snowflake', 'mantel', -5, 0, 0], ['flake2', 'snowflake', 'mantel', 7, 0, 0], ['flake3', 'snowflake', 'mantel', 18, 0, 0],
  // kitchen: the island's front faces east, across + is north
  ['plates', 'plates', 'island', -24, 5, 0], ['bowl', 'plates', 'island', -34, -3, 0, { name: 'Bowl', w: 9, d: 9, h: 3.5, c: '#cfd8d6' }],
  ['tray2', 'tray2', 'island', 2, 8, 0], ['pot', 'pot', 'island', 22, 4, 0], ['pan', 'pot', 'island', 34, -4, 0, { name: 'Small pan', w: 8, d: 8, h: 3 }],
  ['soap', 'bottle', 'island', 14, -14, 0, { name: 'Soap bottle', c: '#2b2c30', h: 8 }],
  ['coffee', 'coffeemkr', 'counterN', 13, -2, 0], ['ptowels', 'towels', 'counterN', -17, -2, 0], ['canister', 'canister', 'counterN', -8.5, -4, 0], ['bananas', 'bananas', 'counterN', -7, 6, 15],
  ['mixer', 'mixer', 'counterL', -8, -2, 0], ['kjar', 'canister', 'counterR', 8, -5, 0, { name: 'Utensil jar', c: '#b9b2a4', h: 7 }],
  ['redbag', 'softbag', 'dining', 18, -2, 0, { name: 'Red bag', w: 12, d: 9, h: 9 }], ['dlaptop', 'laptop', 'dining', -10, 3, 180, { name: 'Laptop on the dining table' }],
];
const LW = [
  ['tv', 'tv', 'B', 61.8, 0, 63, { name: '57-inch-wide TV', w: 57, h: 33 }],
  ['mantel', 'mantel', 'B', 60.8, 0, 47, { w: 53 }],
  ['fireplace', 'fireplace', 'B', 61.8, 0, 24],
  ['reindeer', 'reindeer', 'T1', 18, 0, 36], ['holiday', 'holiday', 'T1', 5.4, 0, 36], ['wordsign', 'wordsign', 'T0', 0, -27.4, 55], ['medallion', 'medallion', 'H1', -200, 0, 50], ['treesign', 'treesign', 'H1', -159.5, 0, 34], ['hallmirror', 'wmirror', 'Z', 143, 0, 34, { name: 'Black-framed mirror', w: 22, h: 40, c: '#1b1b1d' }],
  ['beach', 'beach', 'N', 71.5, 0, 54],
  ['abstract', 'abstract', 'E', 0, 29.5, 53],
  ...[['A', 120.5], ['E', 69]].flatMap(([k, y]) => [65, 55.5, 46].map((z, n) => ['ph' + k + n, 'photo', 'E', 0, y, z, { name: `Small frame, ${k === 'A' ? 'left' : 'right'} ${n + 1}`, w: 9.5, h: 8 }])),
  ...[['B', 107], ['C', 94.9], ['D', 81.9]].map(([k, y], n) => ['ph' + k + 1, 'photo', 'E', 0, y, 61, { name: `Silver frame ${n + 1}`, w: 10, h: 12, c: '#b4b6b8' }]),
  ['phB2', 'photo', 'E', 0, 106, 40.5, { name: 'Tall black frame, left', w: 11.5, h: 18.5 }], ['phC2', 'photo', 'E', 0, 94.2, 48.5, { name: 'Black frame', w: 10, h: 11 }], ['phD2', 'photo', 'E', 0, 82.4, 40.5, { name: 'Tall black frame, right', w: 11.5, h: 18.5 }],
  ['upN', 'upper', 'N', -33, 0, 54, { name: 'Cabinet over the coffee counter', w: 46 }], ['upF', 'upper', 'N', -74.6, 0, 71, { name: 'Cabinet over the fridge', w: 36.5, h: 21 }],
  ['upL', 'upper', 'W', 0, 93.5, 54, { name: 'Wall cabinet, left', w: 32, h: 36 }], ['upM', 'upper', 'W', 0, 125, 71, { name: 'Cabinet over the microwave', w: 31, h: 35 }], ['upR', 'upper', 'W', 0, 157.5, 54, { name: 'Wall cabinet, right', w: 33, h: 36 }],
  ['micro', 'microwave', 'W', 0, 125, 55],
  ['greenart', 'greenart', 'G', -130, 0, 46], ['print', 'photo', 'A', 0, -24, 50, { name: 'Framed print', w: 26, h: 21 }],
  ['laceL', 'lace', 'A', 0, -48, 53, { name: 'Lace panel, left' }], ['laceR', 'lace', 'A', 0, 1, 53, { name: 'Lace panel, right' }],
];

// Everything that differs between rooms. fields: [group, [room key, label] pairs]; M is always the main west wall.
export const ROOMS = {
  house: { name: 'Whole house', file: 'whole-house', house: 1, need: [] },
  office: { name: 'Home office', file: 'office', size: ROOM, need: ['W', 'L', 'S', 'c', 'H'], floor: F, on: O, wall: WL, newWall: ['W', .5],
    note: 'You measured the dragon, window and medal walls and the ceiling. The rest is worked out from those and your photos. Change any size here; the cross wall adjusts so the corners still meet.',
    fields: [['', [['S', 'Dragon wall'], ['H', 'Ceiling height'], ['W', 'Window wall'], ['L', 'Desk wall'], ['M', 'Medal wall'], ['c', 'Cross wall']]], ['Doorway', [['doorW', 'Width'], ['doorH', 'Height'], ['doorA', 'From cross wall']]], ['Window', [['winW', 'Width'], ['winH', 'Height'], ['winA', 'From desk wall'], ['winB', 'Up from floor']]]] },
  living: { name: 'Living room', file: 'living-room', size: LIV, need: ['W', 'L', 'H', 'kx', 'dd'], floor: LF, on: LO, wall: LW, newWall: ['E', .4], views: ['From the kitchen', 'From the sofa'],
    note: 'You measured the 9-foot ceiling, the 57-inch TV, the 61-inch fireplace section, the 98-inch range wall, 13 feet 6 from the open end of the TV wall to the back-door wall, 19 feet from the fireplace face to the sofa wall, the 12-foot-8 indent with the green picture, and the 7-inch depth of both indents. The rest is worked out from those and your photos. The kitchen and dining area are included because no wall divides them off.',
    fields: [['', [['W', 'TV wall end to back-door wall'], ['F', 'Fireplace face to sofa wall'], ['H', 'Ceiling height'], ['hN', 'Height at sofa wall'], ['M', 'Range wall'], ['kx', 'TV wall end to range wall'], ['dd', 'Dining past TV wall']]], ['Green picture wall', [['gw', 'Indented part'], ['gi', 'Indent depth']]], ['Fireplace wall', [['bW', 'Width'], ['bD', 'Sticks out'], ['bA', 'From open end'], ['gapW', 'Passage width']]], ['Back door', [['doorW', 'Width'], ['doorH', 'Height'], ['doorA', 'From sofa wall']]], ['Windows (all three)', [['winW', 'Width'], ['winH', 'Height'], ['winB', 'Up from floor'], ['winA', 'Right: from corner'], ['win2A', 'Left: from corner'], ['win3A', 'Side: from TV wall']]]] },
  main: { name: 'Main bedroom', file: 'main-bedroom', size: MAIN, need: ['W', 'L', 'H', 'hN', 'bathA', 'closA'], floor: MF, on: MO, wall: [], newWall: ['N', .5], views: ['From the bath', 'From the bed'],
    note: 'You measured the 9-foot ceiling, the 6 by 7.5 foot bed and the red bookcase, 3 feet 9 wide by 5 feet 9 tall. The rest is worked out from those and your photos, so check the bed wall and window wall with a tape if you need an exact fit. Change any size here.',
    fields: [['', [['W', 'Bed wall'], ['L', 'Window wall'], ['H', 'Ceiling height'], ['hN', 'Height at window wall'], ['slope', 'Sloped part, across']]], ['Bath door', [['bathW', 'Width'], ['bathA', 'From hall door wall']]], ['Hall door', [['closW', 'Width'], ['closA', 'From bath wall']]], ['Both doors', [['doorH', 'Height']]], ['Windows (both)', [['winW', 'Width'], ['winH', 'Height'], ['winB', 'Up from floor'], ['win2A', 'Left: from bed wall'], ['winA', 'Right: from bath wall']]]] },
  bedroom: { name: 'Bedroom', file: 'bedroom', size: BED, need: ['W', 'L', 'a', 'b', 'H'], floor: BF, on: BO, wall: BW, newWall: ['S', .5],
    note: 'You measured the bed wall to the door, the closet wall and the ceiling. The rest is worked out from those and your photos. Change any size here; the whiteboard wall, closet wall and nook always add up.',
    fields: [['', [['W', 'Window wall'], ['H', 'Ceiling height'], ['L', 'Whiteboard wall'], ['M', 'Closet wall'], ['b', 'Entry nook width'], ['a', 'Entry nook depth']]], ['Entry door', [['doorA', 'Bed corner to door'], ['doorW', 'Width'], ['doorH', 'Height']]], ['Closet door', [['closA', 'From window wall'], ['closW', 'Width'], ['closH', 'Height']]], ['Window', [['winW', 'Width'], ['winH', 'Height'], ['winA', 'From whiteboard wall'], ['winB', 'Up from floor']]]] },
  ...MORE
};

// Walls in order round the room (inside on the left). open: holes, s along the wall from a. part: does not span the whole room, so only its own stretch blocks.
export function shell(r) {
  if (r.parts) return houseShell(r);
  let P, names, titles; const bed = r.kind === 'bedroom', liv = r.kind === 'living', main = r.kind === 'main';
  const spec = r.spec && ROOMS[r.kind].plan(r); if (spec) ({ P, names, titles } = spec);
  else if (main) { P = [[r.W, 0], [r.W, r.L], [0, r.L], [0, 0]]; names = ['E', 'N', 'W', 'S']; titles = { E: 'window wall', N: 'bed wall', W: 'hall door wall', S: 'bath wall' }; }
  else if (liv) {
    const { W, L, kx, ky, dd, bA, bD, pd } = r, dx = kx + 56, b2 = bA + r.bW, q = W - r.gapW, j = r.gw - dx, f = r.gi - dd;
    P = [[W, -pd], [W, L], [-95, L], [-95, L - 28], [-128, L - 60], [-kx, L - 60], [-kx, ky], [-dx, ky], [-dx, -dd], [j, -dd], [j, f], [0, f], [0, 0], [bA, 0], [bA, bD], [b2, bD], [b2, 0], [q, 0], [q, -pd]];
    names = ['E', 'N', 'K1', 'P', 'K2', 'W', 'H1', 'A', 'G', 'G1', 'G2', 'T0', 'T1', 'B1', 'B', 'B2', 'T2', 'Q', 'Z'];
    titles = { E: 'back-door wall', N: 'sofa wall', K1: 'pantry side', P: 'pantry wall', K2: 'pantry side', W: 'range wall', H1: 'hallway wall', A: 'dining end wall', G: 'green picture wall', G1: 'side of the indent', G2: 'back hall opening', T0: 'end of the TV wall', T1: 'TV wall, tree side', B1: 'side of the fireplace', B: 'fireplace wall', B2: 'side of the fireplace', T2: 'TV wall, cabinet side', Q: 'passage opening', Z: 'end of the passage' };
  } else if (bed) { P = [[r.W, 0], [r.W, r.L], [0, r.L], [0, r.b], [-r.a, r.b], [-r.a, 0]]; names = ['E', 'N', 'W', 'C', 'A', 'S']; titles = { E: 'whiteboard wall', N: 'window wall', W: 'closet wall', C: 'nook wall', A: 'end wall of the nook', S: 'bed wall' }; }
  else {
    const k = Math.SQRT1_2, Dx = r.W - r.S, Cx = Dx - r.c * k, Cy = -r.c * k;
    P = [[r.W, 0], [r.W, r.L], [0, r.L], [0, Cy + Cx], [Cx, Cy], [Dx, 0]]; names = ['E', 'N', 'W', 'D', 'C', 'S']; titles = { E: 'desk wall', N: 'window wall', W: 'medal wall', D: 'doorway wall', C: 'cross wall', S: 'dragon wall' };
  }
  const walls = {};
  names.forEach((n, i) => {
    const a = P[i], b = P[(i + 1) % P.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], v = [-u[1], u[0]];
    walls[n] = { id: n, title: titles[n], a, b, len, u, n: v, rot: Math.atan2(v[0], -v[1]) * 180 / Math.PI, open: [], fix: [], h: r.H, part: spec ? spec.part.includes(n) : liv ? !['E', 'N', 'A', 'G'].includes(n) : (main ? [] : bed ? ['W', 'C'] : ['C', 'S', 'D']).includes(n) };
  });
  if (spec) {
    for (const [w, name, s0, q, o] of spec.open) walls[w].open.push({ kind: 'door', name, s0, s1: s0 + q, z0: 0, z1: r.doorH || 80, panels: 5, ajar: !!r.doorOpen, ...o });
    for (const [w, ...f] of spec.fix || []) walls[w].fix.push(f); for (const w of Object.values(walls)) w.open.sort((a, b) => a.s0 - b.s0);
  } else if (main) {
    const { E, W, S } = walls, win = s => E.open.push({ kind: 'window', name: 'Window', s0: s, s1: s + r.winW, z0: r.winB, z1: r.winB + r.winH }), door = (w, name, s0, s1, turn) => w.open.push({ kind: 'door', name, s0, s1, z0: 0, z1: r.doorH, panels: 5, flip: 1, ajar: !!r.doorOpen, turn });
    E.h = r.hN; win(r.winA); win(r.L - r.win2A - r.winW); door(W, 'Hall door', r.L - r.closA - r.closW, r.L - r.closA, .63); door(S, 'Bath door', r.bathA, r.bathA + r.bathW, .71);
    W.fix.push(['switch', r.L - r.closA - r.closW - 14, 44], ['outlet', r.L * .31, 14]); S.fix.push(['outlet', r.bathA * .48, 14]); E.fix.push(['outlet', r.winA + r.winW + 6, 14], ['outlet', r.L - r.win2A - r.winW - 10, 14]);
  } else if (liv) {
    const { E, N, A, Q, Z, H1, G2, P: pan } = walls, z = { z0: r.winB, z1: r.winB + r.winH }, win = (w, s, name) => w.open.push({ kind: 'window', name, s0: s, s1: s + r.winW, ...z }), d1 = E.len - r.doorA, p = pan.len / 2, y = r.pd;
    N.h = r.hN; Q.h = Z.h = r.hP; win(N, r.winA, 'Window'); win(N, r.win2A, 'Window'); win(E, y + r.win3A, 'Window');
    E.open.push({ kind: 'door', name: 'Back door', s0: d1 - r.doorW, s1: d1, z0: 0, z1: r.doorH, glass: 1, flip: 1, ajar: !!r.doorOpen }, { kind: 'door', name: 'Door', s0: 4, s1: y - 9, z0: 0, z1: 80, panels: 5, out: 1, ajar: true });
    pan.open.push({ kind: 'door', name: 'Pantry', s0: p - 14, s1: p + 14, z0: 0, z1: 80, panels: 5 });
    A.open.push({ kind: 'gap', name: 'Hallway', s0: 0, s1: r.ky - 24, z0: 0, z1: r.H }); Q.open.push({ kind: 'gap', name: 'Laundry', s0: Q.len - 36, s1: Q.len - 8, z0: 0, z1: 80 });
    if (H1.len > 44) H1.open.push({ kind: 'door', name: 'Closet', s0: 14, s1: 38, z0: 0, z1: 80, panels: 5 }); if (G2.len > 34) G2.open.push({ kind: 'gap', name: 'Back hall', s0: Math.max(4, G2.len - 43), s1: G2.len, z0: 0, z1: r.hP });
    E.fix.push(['switch', d1 - r.doorW - 8, 45], ['switch', y + 3, 45], ['outlet', y + 12, 13.7]); walls.T1.fix.push(['outlet', 8, 13.7]);
    for (const w of Object.values(walls)) w.open.sort((a, b) => a.s0 - b.s0);
  } else walls.N.open.push({ kind: 'window', name: 'Window', s0: r.winA, s1: r.winA + r.winW, z0: r.winB, z1: r.winB + r.winH });
  if (!liv && !main && !spec) { const D = bed ? walls.S : walls.D, d1 = D.len - r.doorA; D.open.push({ kind: bed ? 'door' : 'gap', name: bed ? 'Door' : 'Doorway', s0: d1 - r.doorW, s1: d1, z0: 0, z1: r.doorH, panels: 5, ajar: !!r.doorOpen });
  if (bed) { walls.W.open.push({ kind: 'door', name: 'Closet', s0: r.closA, s1: r.closA + r.closW, z0: 0, z1: r.closH, panels: 2 }); D.fix.push(['switch', d1 + 11, 42.5], ['outlet', d1 + 28.3, 13.7]); walls.C.fix.push(['outlet', walls.C.len * .62, 13.7]); }
  else walls.C.fix.push(['switch', walls.C.len * .44, 42.5]); }
  const T = 4.5; // wall thickness, mitred outward
  names.forEach((n, i) => {
    const w = walls[n], p = walls[names[(i + P.length - 1) % P.length]], m = (p, q) => { const d = 1 + p.n[0] * q.n[0] + p.n[1] * q.n[1]; return [-(p.n[0] + q.n[0]) * T / d, -(p.n[1] + q.n[1]) * T / d]; };
    const o = m(p, w); w.oa = [w.a[0] + o[0], w.a[1] + o[1]]; p.ob = w.oa;
  });
  return { P, walls, T };
}
// Wall lengths that depend on each other: one always follows from the others.
export function solve(room, k, v) {
  if (room.spec) return { ...room, [k]: v };
  const r = { ...room }, M = k === 'M' ? v : shell(room).walls.W.len, q = Math.SQRT2; if (k !== 'M') r[k] = v;
  if (r.kind === 'main') return r;
  if (r.kind === 'living') { if (k === 'M') r.ky = r.L - 60 - v; if (k === 'F') { delete r.F; r.L = v + r.bD; } if (k === 'bD') r.L += v - room.bD; return r; }
  if (r.kind === 'bedroom') { if (k === 'M' || k === 'b') r.L = M + r.b; else if (k === 'L') r.b = r.L - M; else if (k === 'W') r.doorA += v - room.W; }
  else if (k === 'c') r.L = M + r.W - r.S - q * r.c; else if (['W', 'L', 'S', 'M'].includes(k)) r.c = (M + r.W - r.S - r.L) / q;
  return r;
}
// Every opening of a room from the video has to stay on its own wall, clear of the corners and of the next opening.
const specFits = r => { const { P } = ROOMS[r.kind].plan(r), S = shell(r); return r.H >= 80 && ROOMS[r.kind].fits(r) && Object.values(S.walls).every(w => w.len > 2 && w.open.every((o, k) => o.s0 >= -.01 && o.s1 <= w.len + .01 && o.z1 <= w.h && (!k || o.s0 >= w.open[k - 1].s1))) && P.length > 3; };
export function fits(r) {
  if (r.spec) return specFits(r);
  const w = shell(r).walls;
  if (r.kind === 'living') return r.bA >= 4 && r.bD >= 1 && r.bA + r.bW + 4 < r.W - r.gapW && r.gapW >= 16 && r.hN <= r.H && r.kx >= 132 && r.dd >= 10 && r.gw >= 40 && r.gw <= r.kx + 52 && r.gi >= 1 && r.gi <= r.dd - 4 && r.L - 60 > r.ky + 40 && r.ky >= 40 && r.doorA > 2 && r.doorH <= r.H && r.winB + r.winH <= r.hN && r.winA > 1 && r.winA + r.winW < r.win2A && r.win2A + r.winW < r.W + 95 && r.win3A > 2 && r.win3A + r.winW + 2 < r.L - r.doorA - r.doorW;
  if (r.kind === 'main') return r.hN <= r.H && r.slope >= 4 && r.slope <= r.W - 40 && r.winB + r.winH <= r.hN && r.winA >= 1 && r.win2A >= 1 && r.winA + r.winW * 2 + r.win2A + 2 <= r.L && r.closA >= 2 && r.closA + r.closW + 2 <= r.L && r.bathA >= 2 && r.bathA + r.bathW + 2 <= r.W && r.doorH <= r.H;
  if (r.L < 60 || w.W.len < 10) return false;
  return r.kind === 'bedroom' ? r.b >= 12 && r.a >= 4 && r.doorA > 2 && r.doorA + r.doorW < w.S.len - .5 && r.closA + r.closW < w.W.len - .5 : r.c >= 4 && r.c <= 90 && r.W - r.S - r.c * Math.SQRT1_2 >= 16;
}
// The whole house: every room's own shell, turned and moved to where the walkthrough video puts it.
const spin = (p, [x, y, t]) => { const a = t * Math.PI / 180, c = Math.round(Math.cos(a)), s = Math.round(Math.sin(a)); return [x + p[0] * c - p[1] * s, y + p[0] * s + p[1] * c]; };
function houseShell(r) {
  const floors = [], walls = {}, all = [];
  for (const [id, room] of Object.entries(r.parts)) {
    const at = PLACE[id], S = shell(room), d = [0, 0, at[2]]; floors.push({ id, room, S, x: at[0], y: at[1], rot: at[2], P: S.P.map(p => spin(p, at)) }); all.push(...floors.at(-1).P);
    for (const w of Object.values(S.walls)) walls[id + '.' + w.id] = { ...w, open: id === 'living' ? w.open.map(o => o.name === 'Door' ? { ...o, kind: 'gap' } : o) : w.open, id: id + '.' + w.id, room: id, a: spin(w.a, at), b: spin(w.b, at), oa: spin(w.oa, at), ob: spin(w.ob, at), u: spin(w.u, d), n: spin(w.n, d), rot: w.rot + at[2] };
  }
  const X = all.map(p => p[0]), Y = all.map(p => p[1]), a = Math.min(...X), b = Math.max(...X), c = Math.min(...Y), e = Math.max(...Y);
  return { P: [[b, c], [b, e], [a, e], [a, c]], walls, floors, T: 4.5 };
}
export function house(states) { // states: room id -> its current layout
  const parts = {}, items = []; for (const id of Object.keys(PLACE)) parts[id] = states[id].room;
  for (const [id, s] of Object.entries(states)) if (PLACE[id]) for (const i of s.items) { const [x, y] = spin([i.x, i.y], PLACE[id]); items.push({ ...i, id: id + ':' + i.id, on: i.on && id + ':' + i.on, wall: i.wall && id + '.' + i.wall, x, y, rot: ((i.rot + PLACE[id][2] + 180) % 360 + 360) % 360 - 180 }); }
  return { v: 1, room: { kind: 'house', H: 108, W: 1, L: 1, parts }, items, inv: [] };
}
export function today(id = 'office') {
  const { size, floor: F, on: O, wall: WL } = ROOMS[id], room = { ...size }, S = shell(room), items = [], by = {};
  const put = (id, t, o) => { const q = TYPES[t], it = { id, t, name: q.name, w: q.w, d: q.d, h: q.h, c: q.c, x: 0, y: 0, rot: 0, z: 0, ...o }; items.push(it); return by[id] = it; };
  for (const [k, t, wall, x, y, z, o] of WL) {
    const w = S.walls[wall], d = o?.d || TYPES[t].d;
    const s = (x - w.a[0]) * w.u[0] * (Math.abs(w.u[0]) > .01) + (y - w.a[1]) * w.u[1] * (Math.abs(w.u[1]) > .01);
    put(k, t, { wall, s, z, x: w.a[0] + w.u[0] * s + w.n[0] * d / 2, y: w.a[1] + w.u[1] * s + w.n[1] * d / 2, rot: w.rot, ...o });
  }
  for (const [k, t, x, y, rot, o] of F) { const q = TYPES[t]; put(k, t, { x, y, rot, z: q.kind === 'ceil' ? room.H - q.h : 0, ...o }); }
  for (const [k, t, p, ax, fr, r, o] of O) {
    const P = by[p], a = P.rot * Math.PI / 180;
    put(k, t, { on: p, x: P.x + ax * Math.cos(a) + fr * Math.sin(a), y: P.y + ax * Math.sin(a) - fr * Math.cos(a), rot: ((P.rot + r + 180) % 360 + 360) % 360 - 180, z: P.z + (TYPES[P.t].top || P.h), ...o });
  }
  if (by.keyboard) { by.keyboard.z += .2; by.mouse.z += .2; }
  return { v: 1, room, items, inv: [] };
}

// Recommended layouts, shown in the Layouts tab. Each starts from today()'s room, then:
// on: id -> [parent, across, toward front, turn] puts it on other furniture; add: [id, type, x, y, rot] (ids start with idea-);
// move: id -> [x, y, rot], taking along whatever sits on it; wall: id -> [wall, s, z]; store: ids that go to the inventory.
const MON = { monitor: ['desk', 3, -5.5, 0], soundbar: ['dresser', 3, -3, 0], figure: ['dresser', -4, 4.5, 0], toolpack: ['dresser', 11, 4, 25], tumbler: ['desk', 17.5, 3, 0] };
const LOOSE = ['case', 'boxA', 'amz20', 'amz28', 'paperbag', 'shoes', 'parcel', 'kinders', 'cables', 'blackbag', 'pack2', 'backpack', 'leaning'];
export const IDEAS = {
  office: [
    { id: 'window-desk', name: 'Desk beside the window', why: 'Side light from the window with no glare on the screen, and the desk and dresser in one line. About 7 feet stays clear between the desk and the treadmill. The bike and loose boxes go to Inventory.',
      on: MON, move: { desk: [121.9, 97, -90], dresser: [122.2, 43.8, -90], chair: [95.5, 97, 80], tread: [12.5, 73, 90], cart: [76, 13.5, 180], speaker: [84, 121.5, 0] },
      store: ['bike', ...LOOSE] },
    { id: 'gym-window', name: 'Workout by the window', why: 'The treadmill and bike face the window, with the dumbbells, mats and ball across from the door. The desk sits under the race medals. The white table and its drawers go to Inventory.',
      on: MON, move: { tread: [120.5, 97, 90], bike: [93.5, 108, 180], rack: [120, 12, 135], cart: [76, 13.5, 180], dresser: [45.5, 120.3, 0], desk: [10.4, 78, 90], chair: [35, 78, -90], lamp: [7, 123.5, 0] },
      store: ['table', 'mapleL', 'mapleR', 'bin', 'roller', ...LOOSE] },
    { id: 'l-desk', name: 'L-desk under the dragons', why: 'Swaps the small desk for the Sauder L-desk, set in the dragon shelf corner. It is a tight fit: it reaches about 4 inches past the dragon wall toward the door. The old desk, black drawers and bike go to Inventory.',
      add: [['idea-palladia', 'palladia', 97.4, 32.7, -90]],
      on: { monitor: ['idea-palladia', -5, -28, 0], soundbar: ['idea-palladia', -5, -21.5, 0], mat: ['idea-palladia', -5, -12.5, 0], keyboard: ['idea-palladia', -7.5, -10.5, 0], mouse: ['idea-palladia', 4.5, -10, -10], tumbler: ['idea-palladia', -23, -17, 0], remotes: ['idea-palladia', -24, -25, 20], figure: ['idea-palladia', 15, -27, 0], toolpack: ['idea-palladia', 21, -20, 25], glasses: ['idea-palladia', 12, -13, 80] },
      move: { dresser: [122.2, 98, -90], chair: [86, 38, 90], tread: [12.5, 73, 90], cart: [94, 116.5, 0] },
      store: ['desk', 'cabinet', 'bike', 'speaker', ...LOOSE] }],
  bedroom: [
    { id: 'desk-window', name: 'Desk beside the window', why: 'The smallest change: the bed stays put and the desk turns to get side light. The whiteboard moves next to it. The music stand and bags go to Inventory.',
      move: { desk: [114.7, 96.8, -90], chair: [88, 97, 80], books: [63, 116.9, 0] }, wall: { whiteboard: ['N', 27, 37.8] },
      store: ['stand', 'floorbook', 'whitebag', 'redbag', 'canvas'] },
    { id: 'bed-window', name: 'Bed under the window', why: 'A reading spot by the window, with the desk on the wall by the door. The nightstand stays by the pillow. The music stand and bags go to Inventory.',
      move: { bed: [84.7, 102.6, -90], night: [115.5, 68, -90], desk: [99, 11.4, 180], chair: [94, 37, 170], books: [65, 6.2, 180] },
      store: ['stand', 'floorbook', 'whitebag', 'redbag', 'canvas'] },
    { id: 'bed-board', name: 'Bed along the whiteboard wall', why: 'Opens up the middle of the room and keeps the window clear for the music stand. The desk goes on the wall by the door and the bags go to Inventory.',
      move: { bed: [105.7, 41.3, 180], night: [115.5, 96.5, -90], desk: [60, 11.4, 180], chair: [54, 38, 170], books: [80, 116.9, 0], navy: [29.8, 6.3, 180], black: [16.8, 6.3, 180] },
      store: ['floorbook', 'whitebag', 'redbag', 'canvas'] }],
  living: [
    { id: 'tv-group', name: 'Gather around the TV',
      why: 'Brings the sofa from about 17 feet to about 12 feet from the TV. Leaves about 3 feet 7 by the island and 4 feet 2 behind the console. The recliner and folding table go to Inventory.',
      move: { sofa: [68, 151, 0], rug: [68, 93, 90], love: [142.8, 96, -90], console: [68, 177.5, 180], ottoman: [70, 102, 0], tableE: [133, 143, 0], armchair: [8, 211, 28], tableW: [33, 224, 0], shag: [137, 199, 0], shoes: [108, 223, 0], bone: [100, 60, 30] },
      store: ['recliner', 'folding'] },
    { id: 'tv-lounge', name: 'TV zone and lounge', why: 'Two areas: the sofa about 10 feet from the TV with the recliner beside it, and the loveseat by the back windows for reading or talking. The accent chair and folding table go to Inventory.',
      move: { sofa: [72, 122, 0], console: [72, 149, 180], rug: [72, 82, 90], ottoman: [72, 80, 0], recliner: [134, 80, -52], love: [68, 214, 0], tableW: [18, 220, 0], tableE: [117, 220, 0], shag: [137, 199, 0], shoes: [139, 176, 90], bone: [104, 60, 30] },
      store: ['armchair', 'folding'] },
    { id: 'open-floor', name: 'Open floor', why: 'Seating moves to the walls, which clears the middle for guests or play. The TV is farther away and at an angle for some seats. The console, accent chair and folding table go to Inventory.',
      move: { sofa: [142.7, 91, -90], love: [68, 214, 0], tableW: [18, 220, 0], tableE: [117, 220, 0], ottoman: [150, 145, 0], rug: [66, 118, 0], shag: [137, 199, 0], shoes: [139, 176, 90], bone: [100, 90, 30] },
      store: ['armchair', 'folding', 'console'] }],
  entry: [
    { id: 'garage-wall', name: 'Cabinets in one line', why: 'The white cabinet moves against the garage wall beside the shoe cabinet, long side to the wall. That leaves about 2 feet 9 inches clear all the way down the hall.',
      move: { shoecab: [58, 5.2, 180], cabinet: [91, 10.4, 90], runner: [96, 36, 0], gifts: [113, 6, 180] }, wall: { mirror: ['S', 20, 34], tablet: ['S', 58, 53] }, store: ['carton'] },
    { id: 'landing', name: 'Landing spot by the bedrooms', why: 'The white cabinet goes in the corner between the bath and bedroom doors, as a place to drop bags. The main walkway is then clear past the shoe cabinet.',
      move: { cabinet: [27.5, 99.2, 0], runner: [96, 28, 0] }, store: ['carton', 'gifts'] },
    { id: 'clear-hall', name: 'Open hall', why: 'Only the shoe cabinet, mirror and runner stay. The white cabinet, poster and loose boxes go to Inventory, so the whole width of the hall is clear.',
      move: { shoecab: [62, 5.2, 180], runner: [96, 29, 0] }, wall: { tablet: ['S', 62, 53] }, store: ['cabinet', 'poster', 'carton', 'gifts'] }],
  bed3: [
    { id: 'bed-corner', name: 'Bed in the toy corner', why: 'The bed moves to the far corner and the toy shelf goes under the window side of the room, so toys and play space are together by the daylight.',
      move: { bed: [38, 121, 90], night: [8.6, 92.5, 90], redcase: [8.6, 60, 90], cubes: [30, 8, 180], chest: [94, 131.6, 0], tote: [117, 104, -90], bin1: [8.5, 25, 90], bin2: [26, 24, 180], bin3: [42, 24, 180], rug: [70, 64, 90] }, store: ['bagA', 'bagB', 'purifier'] },
    { id: 'long-desk', name: 'Desk beside the toy shelf', why: 'The desk goes on the long wall next to the white shelf, so everything for homework and crafts is in one line. The oak chest fits beside the bookcase and the window side opens up. The paper bags and backpack go to Inventory.',
      move: { desk: [101.7, 128.8, 0], chair: [98, 101, 180], cubes: [49, 133.2, 0], chest: [9.4, 116.6, 90], tote: [96, 8.5, 180], bin1: [116.8, 7.6, 180], bin2: [116.8, 23, 180], bin3: [75.8, 7.6, 180], rug: [72, 72, 90] }, store: ['bagA', 'bagB', 'pack'] },
    { id: 'open-play', name: 'Open floor for play', why: 'Storage lines the edges and the middle of the room is clear. The paper bags, purifier and backpack go to Inventory.',
      move: { bin1: [66, 114, 0], bin2: [82, 114, 0], bin3: [8.5, 117, 90], rug: [76, 74, 90] }, store: ['bagA', 'bagB', 'pack', 'purifier'] }],
  bed4: [
    { id: 'desk-window', name: 'Desk under the window', why: 'The desk gets daylight and the bed goes along the red painting wall. The plain chair goes to Inventory.',
      move: { bed: [20.2, 38, 180], desk: [84, 11.6, 180], chair: [80, 40, 170], pc: [117, 11, 180], towers: [121.5, 60, -90], lamp: [47, 7, 0], purifier: [122, 107, -90] }, store: ['wchair'] },
    { id: 'bed-stadium', name: 'Bed under the stadium picture', why: 'The bed turns along the stadium wall, which opens the middle of the room and frees the window. The purifier and plain chair go to Inventory.',
      move: { bed: [109.8, 38, 180], lamp: [82, 7, 0], towers: [121.5, 86, -90] }, store: ['wchair', 'purifier'] },
    { id: 'game-wall', name: 'Bigger walkway', why: 'The bed and desk stay put and the dresser moves beside the bed as a nightstand, which clears the wall from the door to the closet. The drawer tower and plain chair go to Inventory.',
      move: { dresser: [119, 63, -90], lamp: [122, 91, 0], purifier: [122, 108, -90], pc: [12, 64, 90] }, store: ['wchair', 'towers'] }],
  main: [
    { id: 'clear-foot', name: 'Clear the foot of the bed', why: 'The bed stays put and the long cushion moves under the left window, which leaves about 8 and a half feet open between the bed and the bath wall. Food and water bowls gather under the right window. The foam cushion, backpack and floor bar go to Inventory.',
      move: { redcase: [151.4, 91.5, -90], pad: [145.4, 149, 90], rug: [78, 68, 0], mat: [152.5, 59, 90], bigbowl: [151, 41, 0], bowl: [138, 41, 0], petfood: [152, 27.5, -90] },
      store: ['foam', 'pack', 'case'] },
    { id: 'face-windows', name: 'Bed facing the windows', why: 'The headboard goes on the hall door wall, so you wake up looking at both windows. Leaves about 4 and a half feet between the bed and the red bookcase, and 29 inches beside the hall door. The long cushion and floor bar go to Inventory.',
      move: { bed: [45.8, 128.5, 90], night: [9.4, 180.4, 90], hamper: [9, 78, 90], massager: [50, 185, 0], bigbowl: [76, 184, 0], rug: [92, 112, 90] },
      store: ['pad', 'case'] },
    { id: 'reading-corner', name: 'Reading corner', why: 'Slides the bed 14 inches toward the hall door wall to fit an armchair and floor lamp by the left window, with the foot massager in front of the chair. The chair and lamp are new pieces to try. The foam cushion, backpack and floor bar go to Inventory.',
      add: [['idea-chair', 'armchair', 136, 156, -45], ['idea-lamp', 'lamp', 109.5, 187, 0]],
      move: { night: [14, 184.8, 0], bed: [64.5, 148, 0], pad: [64.5, 86, 0], massager: [115, 135, 135], bigbowl: [151, 41, 0] },
      store: ['foam', 'pack', 'case'] }],
};
export function ideaLayout(room, id) {
  const q = IDEAS[room].find(i => i.id === id), s = today(room), S = shell(s.room), at = k => s.items.find(i => i.id === k), norm = a => ((a + 180) % 360 + 360) % 360 - 180;
  const kids = i => s.items.filter(k => k.on === i.id).flatMap(k => [k, ...kids(k)]);
  for (const [key, t, x, y, rot] of q.add || []) { const p = TYPES[t]; s.items.push({ id: key, t, name: p.name, w: p.w, d: p.d, h: p.h, c: p.c, x, y, rot, z: 0 }); }
  for (const [key, [p, ax, fr, r]] of Object.entries(q.on || {})) {
    const P = at(p), a = P.rot * Math.PI / 180;
    Object.assign(at(key), { on: p, x: P.x + ax * Math.cos(a) + fr * Math.sin(a), y: P.y + ax * Math.sin(a) - fr * Math.cos(a), rot: norm(P.rot + r), z: P.z + (TYPES[P.t].top || P.h) + (/^(keyboard|mouse)$/.test(key) ? .2 : 0) });
  }
  for (const [key, [x, y, rot]] of Object.entries(q.move)) {
    const i = at(key), t = rot - i.rot, a = t * Math.PI / 180, c = Math.cos(a), n = Math.sin(a);
    for (const k of kids(i)) { const u = k.x - i.x, v = k.y - i.y; k.x = x + u * c - v * n; k.y = y + u * n + v * c; k.rot = norm(k.rot + t); }
    Object.assign(i, { x, y, rot });
  }
  for (const [key, [wall, d, z]] of Object.entries(q.wall || {})) { const w = S.walls[wall], i = at(key); Object.assign(i, { wall, s: d, z, x: w.a[0] + w.u[0] * d + w.n[0] * i.d / 2, y: w.a[1] + w.u[1] * d + w.n[1] * i.d / 2, rot: w.rot }); }
  for (const key of q.store) { const i = at(key); if (!i) continue; const out = new Set([i, ...kids(i)]); s.inv.push(...out); s.items = s.items.filter(k => !out.has(k)); }
  return s;
}
