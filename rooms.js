// Rooms added from the walkthrough video. Each has its own outline: x runs west to east, y south to north, inches, from its south-west corner.
// plan(r): P = corners with the inside on the left, names = the wall that starts at each corner, open = [wall, name, start, width, options].
// A door between two rooms has its leaf in the room it swings into and a plain opening in the other.
const gap = { kind: 'gap' }, base = { spec: 1, doorOpen: true, doorH: 80 };
const win = r => ({ kind: 'window', z0: r.winB, z1: r.winB + r.winH });
const rect = r => [[r.W, 0], [r.W, r.L], [0, r.L], [0, 0]], ENWS = ['E', 'N', 'W', 'S'];
const est = 'These sizes are estimates from your walkthrough video, using doors and the rooms you measured as the scale. Measure a wall and type it in here to correct it.';
const tubBath = (kind, name, short, file, { size, ...extra }) => ({ name, short, file, need: ['W', 'L', 'H'], note: est, views: ['From the door', 'From the tub'], newWall: ['W', .5],
  size: { ...base, kind, W: 60, H: 96, doorW: 28, ...size }, fields: [['', [['W', 'Width'], ['L', 'Length'], ['H', 'Ceiling height']]], ['Door', [['doorA', 'From side wall'], ['doorW', 'Width'], ['doorH', 'Height']]]],
  fits: r => r.W >= 48 && r.L >= 70 && r.doorA >= 1 && r.doorA + r.doorW <= r.W - 1, ...extra });

export const MORE = {
  entry: { name: 'Entry hall', short: 'Entry hall', file: 'entry-hall', need: ['W', 'L', 'H', 'hw'], note: est, views: ['From the front door', 'From the dining area'], newWall: ['S', .4],
    size: { ...base, kind: 'entry', W: 157.5, L: 113, H: 108, hw: 53, st: 17, fd: 49, nb: 14.2, frontW: 36, garA: 5, garW: 32 },
    fields: [['', [['W', 'Front door to dining'], ['hw', 'Hall width'], ['L', 'Garage wall to bath door'], ['H', 'Ceiling height']]], ['Front door', [['frontW', 'Width']]], ['Garage door', [['garA', 'From dining end'], ['garW', 'Width']]], ['Doors', [['doorH', 'Height']]]],
    fits: r => r.hw >= 36 && r.L - r.hw >= 57 && r.fd < r.L - 58 && r.W - r.nb - (r.L - r.hw) > r.st + 44 && r.frontW + 5 <= r.fd,
    plan: r => { const k = r.W - r.nb, n = k - (r.L - r.hw), D = Math.SQRT2 * (r.L - r.hw);
      return { P: [[r.W, 0], [r.W, r.hw], [k, r.hw], [n, r.L], [r.st, r.L], [r.st, r.fd], [0, r.fd], [0, 0]], names: ['E', 'N', 'D', 'V', 'B', 'C', 'F', 'S'], part: ['N', 'D', 'V', 'B', 'C', 'F'],
        titles: { E: 'dining opening', N: 'hall wall', D: 'office doorway wall', V: 'bath door wall', B: 'bedroom door wall', C: 'front door side', F: 'front door wall', S: 'garage wall' },
        open: [['E', 'Dining area', 0, r.hw, { ...gap, z1: r.H }], ['D', 'Office', D - 54, 50, { ...gap, z1: 88 }], ['V', 'Hall bath', n - r.st - 52, 28, gap], ['B', 'Bedroom', 28, 26.4, gap],
          ['F', 'Front door', (r.fd - r.frontW) / 2 - 2.5, r.frontW, { panels: 2, lite: 1, ajar: false }], ['S', 'Garage door', r.W - r.garA - r.garW, r.garW, { ajar: false }]],
        fix: [['S', 'switch', 46, 45], ['S', 'outlet', 104, 14]] }; },
    eyes: { door: [[14, 24, 62], [150, 27, 42]], desk: [[153, 27, 62], [18, 34, 42]] },
    floor: [
      ['runner', 'runner', 96, 26, 0], ['shoecab', 'shoecab', 78, 5.2, 180], ['cabinet', 'whitecab', 84, 31, 90], ['poster', 'bigposter', 129.9, 61, -45], ['gifts', 'softbag', 104, 6, 180, { name: 'Red gift bag', w: 9, d: 7, h: 13 }],
      ['carton', 'box', 28, 104, 0, { name: 'Open carton', w: 15, d: 12, h: 14 }], ['light', 'disc', 92, 26, 0], ['smoke', 'smoke', 48, 82, 0]],
    on: [['tree1', 'miniTree', 'shoecab', 13, 0, 0, { name: 'Silver tree', c: '#c9ced0' }], ['tree2', 'miniTree', 'shoecab', -14, 0, 0, { name: 'Wood tree', w: 5, d: 4, h: 12, c: '#b98d5a' }], ['frame', 'book', 'shoecab', 5.5, 0, 0, { name: 'Small print', w: 5, d: 2, h: 8 }],
      ['believe', 'joy', 'shoecab', -2.5, 1, 0, { name: 'Holiday word sign', w: 9, d: 2, h: 9, c: '#7d2331' }], ['snow', 'candle', 'shoecab', -8.7, 1, 0, { name: 'Snowman', c: '#f4f3ee' }],
      ['wrap', 'parcel', 'cabinet', 0, 1, 12, { name: 'Brown paper parcel', w: 15, d: 13, h: 4, c: '#b98a5f' }], ['round', 'basket', 'cabinet', -1, 1, 0, { name: 'Round tin', w: 8, d: 8, h: 3, z: 38, c: '#d8d2ba' }]],
    wall: [['mirror', 'wmirror', 'S', 27, 0, 34, { name: 'Gold mirror', w: 24, h: 40, c: '#b5722e' }], ['tablet', 'tablet', 'S', 78, 0, 53]] },

  hallbath: tubBath('hallbath', 'Front hall bath', 'Hall|bath', 'hall-bath', {
    size: { L: 93.5, doorA: 24 }, eyes: { door: [[36, 3, 62], [26, 60, 32]], desk: [[34, 62, 60], [30, 4, 34]] },
    plan: r => ({ P: rect(r), names: ENWS, titles: { E: 'towel wall', N: 'tub wall', W: 'vanity wall', S: 'door wall' }, part: [], open: [['S', 'Door', r.doorA, r.doorW, { flip: 1 }]] }),
    floor: [['tub', 'tub', 30, 78.4, 0], ['toilet', 'toilet', 14.3, 47, 90], ['vanity', 'vanity', 10.6, 19.5, 90], ['vent', 'vent', 32, 46, 0], ['light', 'disc', 32, 24, 0]],
    on: [['t1', 'miniTree', 'vanity', 11, -7, 0, { name: 'Tall green tree', h: 11 }], ['t2', 'miniTree', 'vanity', 15.4, -7.5, 0, { name: 'Short green tree', h: 8 }], ['t3', 'miniTree', 'vanity', 14, -3, 0, { name: 'Small green tree', h: 7 }]],
    wall: [['mirror', 'wmirror', 'W', 0, 19.5, 41, { w: 34, h: 42 }], ['bar', 'towelbar', 'E', 0, 46, 44, { name: 'Towel bar', w: 20, c: '#f0efeb' }]] }),

  hall2: { name: 'Back hall', short: 'Back|hall', file: 'back-hall', need: ['W', 'L', 'H'], note: est, views: ['From the dining area', 'From the bath door'], newWall: ['W', .1],
    size: { ...base, kind: 'hall2', W: 43, L: 49.5, H: 96, doorW: 28 }, fields: [['', [['W', 'Width'], ['L', 'Length'], ['H', 'Ceiling height']]], ['Doors', [['doorH', 'Height']]]], fits: r => r.W >= 36 && r.L >= 47,
    plan: r => ({ P: rect(r), names: ENWS, titles: { E: 'bedroom 4 door wall', N: 'dining opening', W: 'bedroom 3 door wall', S: 'bath door wall' }, part: [],
      open: [['E', 'Bedroom 4', 8, 28, gap], ['N', 'Dining area', 0, r.W, { ...gap, z1: r.H }], ['W', 'Bedroom 3', r.L - 32, 28, gap], ['S', 'Bath 2', 5, 28, gap]] }),
    eyes: { door: [[21, 78, 62], [21, 0, 46]], desk: [[21, 4, 62], [18, 60, 48]] },
    floor: [['smoke', 'smoke', 21.5, 30, 0]], on: [], wall: [] },

  bath2: tubBath('bath2', 'Bath 2', 'Bath 2', 'bath-2', {
    size: { L: 94, doorA: 5 }, eyes: { door: [[22, 91, 62], [32, 32, 32]], desk: [[26, 34, 60], [30, 90, 34]] },
    plan: r => ({ P: rect(r), names: ENWS, titles: { E: 'vanity wall', N: 'door wall', W: 'towel wall', S: 'tub wall' }, part: [], open: [['N', 'Door', r.W - r.doorA - r.doorW, r.doorW, { flip: 1 }]] }),
    floor: [['tub', 'tub', 30, 15.1, 180, { open: 'left', flip: 1, c: '#7d93ab', name: 'Tub with blue curtain' }], ['toilet', 'toilet', 45.7, 45, -90], ['vanity', 'vanity', 49.4, 73, -90], ['vent', 'vent', 28, 48, 0], ['light', 'disc', 28, 70, 0]],
    on: [['soap1', 'bottle', 'vanity', 5, -7, 0, { name: 'Soap bottle', h: 7, c: '#3a2a22' }], ['soap2', 'bottle', 'vanity', 8, -6, 0, { name: 'Small bottle', h: 5, c: '#22252a' }], ['bits', 'handheld', 'vanity', 11.5, -2, 15, { name: 'Bathroom bits', w: 7, d: 4, h: 2, c: '#3b6fb0' }], ['roll', 'cup', 'vanity', 15.6, -6, 0, { name: 'Paper roll', h: 4, c: '#fafaf8' }]],
    wall: [['mirror', 'wmirror', 'E', 0, 73, 41, { w: 34, h: 42 }], ['bar', 'towelbar', 'W', 0, 45, 46, { name: 'Empty towel bar', w: 20, h: 3, c: '#8d8a84' }]] }),

  bed3: { name: 'Bedroom 3', short: 'Bedroom 3', file: 'bedroom-3', need: ['W', 'L', 'H', 'ny', 'nd'], note: est, views: ['From the door', 'From the window'], newWall: ['N', .4],
    size: { ...base, kind: 'bed3', W: 125, L: 141, H: 96, ny: 92, nd: 47, doorW: 28, closA: 34, closW: 28, winA: 77, winW: 35, winB: 25, winH: 54 },
    fields: [['', [['W', 'Window wall'], ['L', 'Bookcase wall'], ['H', 'Ceiling height'], ['ny', 'Mirror wall'], ['nd', 'Entry nook depth']]], ['Closet door', [['closA', 'From window wall'], ['closW', 'Width']]], ['Window', [['winW', 'Width'], ['winH', 'Height'], ['winA', 'From bookcase wall'], ['winB', 'Up from floor']]], ['Door', [['doorH', 'Height']]]],
    fits: r => r.W >= 90 && r.L - r.ny >= 40 && r.nd >= 6 && r.closA >= 2 && r.closA + r.closW + 2 <= r.ny && r.winA >= 1 && r.winA + r.winW + 1 <= r.W,
    plan: r => ({ P: [[r.W, 0], [r.W, r.ny], [r.W + r.nd, r.ny], [r.W + r.nd, r.L], [0, r.L], [0, 0]], names: ['E', 'C', 'A', 'N', 'W', 'S'], part: ['E', 'C', 'A'], titles: { E: 'mirror wall', C: 'nook wall', A: 'door wall', N: 'toy shelf wall', W: 'bookcase wall', S: 'window wall' },
      open: [['A', 'Door', 10.5, r.doorW, { flip: 1 }], ['E', 'Closet', r.closA, r.closW, { ajar: false }], ['S', 'Window', r.winA, r.winW, win(r)]], fix: [['E', 'outlet', 74, 14], ['C', 'switch', 26, 45], ['S', 'outlet', 66, 14]] }),
    eyes: { door: [[160, 116, 62], [30, 60, 34]], desk: [[112, 14, 64], [40, 110, 30]] },
    floor: [
      ['bed', 'twinbed', 38, 35.5, 90, { name: 'Twin bed, white floral' }], ['night', 'night', 8.6, 7.6, 90, { name: 'Black nightstand', w: 14, d: 16, h: 22, c: '#26272a' }], ['redcase', 'redcase', 8.6, 79, 90],
      ['cubes', 'cubes', 30, 133.2, 0], ['chest', 'drawers', 75, 131.6, 0, { name: 'Oak chest', w: 29, d: 18, h: 38, c: '#c9a273' }], ['tote', 'lidtote', 104, 131.5, 0], ['rug', 'vintage', 72, 80, 90],
      ['bin1', 'softbin', 26, 117, 0, { name: 'Teal bin' }], ['bin2', 'softbin', 42, 117, 0, { name: 'Striped bin', c: '#e9e9e6' }], ['bin3', 'softbin', 9, 117, 90, { name: 'Teal bin by the bookcase' }], ['purifier', 'purifier', 28, 81, 90],
      ['desk', 'deskb', 99.8, 12.3, 180], ['chair', 'greychair', 94, 40.5, 190], ['bagA', 'bag', 70.5, 7, 180, { name: 'Paper bag, left' }], ['bagB', 'bag', 101, 9, 180, { name: 'Paper bag, right', h: 12 }], ['pack', 'backpack', 118, 76, -90, { name: 'Black backpack' }],
      ['fan', 'fan', 66, 74, 0, { w: 50, d: 50, h: 19 }], ['vent', 'vent', 70, 112, 0], ['smoke', 'smoke', 140, 114, 0]],
    on: [['lamp', 'tlamp', 'night', -3, -2, 0, { w: 7, d: 7, h: 14 }], ['books', 'book', 'night', 3, 2, 0, { name: 'Stack of books', w: 7, d: 9, h: 6 }], ['greybin', 'tote', 'cubes', 19, 0, 0, { name: 'Grey bin', w: 18, d: 13, h: 11, c: '#7f8790' }], ['sketch', 'book', 'cubes', -19, 1, 20, { name: 'Sketch pads', w: 9, d: 11, h: 3 }], ['case', 'tray', 'cubes', 1, 0, 10, { name: 'Black case', w: 5, d: 3, h: 1, c: '#1d1d20' }],
      ['p1', 'plush', 'chest', -10, 0, 0, { name: 'Green plush', c: '#56c24a' }], ['p2', 'plush', 'chest', -1, -3, 0, { name: 'Purple plush', h: 11, c: '#8d77c9' }], ['p3', 'plush', 'chest', 1, 5, 0, { name: 'Teal plush', c: '#63b9a8' }], ['p4', 'plush', 'chest', 10, 0, 0, { name: 'Checked plush', h: 11, c: '#a79ad0' }],
      ['mags', 'book', 'tote', 0, 0, 25, { name: 'Books and cards', w: 14, d: 9, h: 2, c: '#4a3640' }], ['paper1', 'papers', 'desk', -5, 1, 12, { name: 'Papers' }], ['paper2', 'papers', 'desk', 10, 3, -8, { name: 'Drawing', w: 11, d: 8.5 }], ['paper3', 'book', 'desk', -17, -2, 5, { name: 'Notebooks', h: 3 }]],
    wall: [['mirror', 'blobmirror', 'E', 0, 79, 36]] },

  bed4: { name: 'Bedroom 4', short: 'Bedroom 4', file: 'bedroom-4', need: ['W', 'L', 'H', 'ny', 'nd'], note: est, views: ['From the door', 'From the bed'], newWall: ['W', .5],
    size: { ...base, kind: 'bed4', W: 130, L: 141.5, H: 96, ny: 98.5, nd: 17, doorW: 28, closA: 16, closW: 28, winA: 74, winW: 35, winB: 25, winH: 54 },
    fields: [['', [['W', 'Window wall'], ['L', 'Stadium picture wall'], ['H', 'Ceiling height'], ['ny', 'Red painting wall'], ['nd', 'Entry nook depth']]], ['Closet door', [['closA', 'From stadium wall'], ['closW', 'Width']]], ['Window', [['winW', 'Width'], ['winH', 'Height'], ['winA', 'From painting wall'], ['winB', 'Up from floor']]], ['Door', [['doorH', 'Height']]]],
    fits: r => r.W >= 90 && r.L - r.ny >= 36 && r.nd >= 3 && r.closA >= 2 && r.closA + r.closW + 2 <= r.W && r.winA >= 1 && r.winA + r.winW + 1 <= r.W && r.ny >= 40,
    plan: r => ({ P: [[r.W, 0], [r.W, r.L], [-r.nd, r.L], [-r.nd, r.ny], [0, r.ny], [0, 0]], names: ['E', 'N', 'A', 'C', 'W', 'S'], part: ['A', 'C', 'W'], titles: { E: 'stadium picture wall', N: 'closet wall', A: 'door wall', C: 'nook wall', W: 'red painting wall', S: 'window wall' },
      open: [['A', 'Door', 7, r.doorW], ['N', 'Closet', r.closA, r.closW, { ajar: false, flip: 1 }], ['S', 'Window', r.winA, r.winW, win(r)]], fix: [['C', 'switch', 9, 45], ['E', 'outlet', 112, 14], ['W', 'outlet', 40, 14]] }),
    eyes: { door: [[-8, 122, 62], [100, 50, 36]], desk: [[116, 22, 60], [16, 96, 36]] },
    floor: [
      ['bed', 'twinbed', 91.8, 20.2, -90, { name: 'Twin bed, blue plaid', c: '#4a6a93' }], ['desk', 'hutch', 11.6, 26, 90, { name: 'Desk with shelf tower', w: 48 }], ['chair', 'drafting', 38.5, 25, -90], ['pc', 'pctower', 12, 60, 90],
      ['dresser', 'drawers', 61, 131.2, 0, { name: 'Oak dresser', w: 40, d: 20, h: 30, c: '#c9a273' }], ['towers', 'towers', 121.5, 82, -90], ['purifier', 'purifier', 122, 107, -90], ['lamp', 'lamp', 123, 67, 0, { h: 46, name: 'Lamp' }], ['wchair', 'plainchair', 118, 52, -90],
      ['fan', 'fan', 64, 74, 0, { w: 52, d: 52, h: 21 }], ['vent', 'vent', 76, 34, 0], ['smoke', 'smoke', -6, 120, 0]],
    on: [['shelf', 'cubes', 'dresser', 12, -3, 0, { name: 'White desktop shelf', w: 15, d: 11, h: 14 }], ['papers', 'book', 'shelf', 0, 0, 0, { name: 'Papers and magazines', w: 13, d: 10, h: 3 }], ['crate', 'box', 'dresser', -1, -4, 0, { name: 'Box of books', w: 10, d: 9, h: 9, c: '#2e5a49' }], ['novels', 'book', 'crate', 0, 0, 10, { name: 'Books', h: 4, w: 8, d: 7, c: '#d8c9b4' }],
      ['mags', 'book', 'dresser', -13, 2, 8, { name: 'Magazines', w: 9, d: 12, h: 3 }], ['toy1', 'plush', 'dresser', -15, -6, 0, { name: 'Pink toy', w: 5, d: 5, h: 5 }], ['toy2', 'plush', 'dresser', -9, -7, 0, { name: 'Blue toy', w: 5, d: 5, h: 5, c: '#2d5fb8' }], ['can', 'tumbler', 'dresser', 1, 4, 0, { name: 'Red can', h: 9, c: '#c22b2f' }], ['cup', 'tumbler', 'dresser', 5.4, 3, 0, { name: 'Purple cup', h: 8, c: '#8b7ac0' }],
      ['kb2', 'keyboard', 'dresser', 14, 7, 70, { name: 'Spare keyboard', w: 14, d: 5 }], ['mouse2', 'mouse', 'dresser', 5, 8, 0, { name: 'Spare mouse', c: '#1d1d20' }],
      ['monitor', 'monitor', 'desk', -7, 0, 0, { w: 22, h: 18 }], ['kb', 'keyboard', 'desk', -4, 7.4, 0, { w: 16, d: 6 }], ['mouse', 'mouse', 'desk', 9, 7, 0], ['mug', 'tumbler', 'desk', -19, 6, 0, { name: 'White tub', w: 4.5, d: 4.5, h: 5, c: '#f3f3f0' }]],
    wall: [['stadium', 'stadium', 'E', 0, 92, 48], ['redart', 'redart', 'W', 0, 68, 42]] },

  laundry: { name: 'Laundry room', short: 'Laundry', file: 'laundry', need: ['W', 'L', 'H'], note: est, views: ['From the door', 'From the washer'], newWall: ['S', .5],
    size: { ...base, kind: 'laundry', W: 88, L: 70, H: 96, doorA: 5, doorW: 28 }, fields: [['', [['L', 'Washer and dryer wall'], ['W', 'Length to the door'], ['H', 'Ceiling height']]], ['Door', [['doorA', 'From side wall'], ['doorW', 'Width'], ['doorH', 'Height']]]],
    fits: r => r.W >= 50 && r.L >= 58 && r.doorA >= 1 && r.doorA + r.doorW <= r.L - 1,
    plan: r => ({ P: rect(r), names: ENWS, titles: { E: 'door wall', N: 'switch wall', W: 'washer wall', S: 'hamper wall' }, part: [], open: [['E', 'Door', r.L - r.doorA - r.doorW, r.doorW]], fix: [['N', 'switch', 26, 45], ['W', 'outlet', 35, 42]] }),
    eyes: { door: [[84, 52, 62], [10, 32, 42]], desk: [[34, 44, 62], [84, 28, 24]] },
    floor: [
      ['washer', 'washer', 18, 19, 90], ['dryer', 'dryer', 18, 48.5, 90], ['h1', 'lidhamper', 46, 9, 180, { name: 'White hamper 1' }], ['h2', 'lidhamper', 61, 9, 180, { name: 'White hamper 2' }], ['h3', 'lidhamper', 46, 27, 180, { name: 'White hamper 3' }], ['h4', 'lidhamper', 61, 27, 180, { name: 'White hamper 4' }],
      ['round', 'laundry', 78.5, 13, 90, { name: 'Tall laundry basket', w: 17, d: 14, h: 20 }], ['rack', 'dryrack', 50, 66, 0], ['slippers', 'shoes', 47, 53, 30, { name: 'Slippers', c: '#d6cf9a' }], ['light', 'disc', 44, 35, 0]],
    on: [['jug1', 'bottle', 'h2', -3, 3, 0, { name: 'Detergent jug', w: 5, d: 4, h: 10, c: '#f1efe8' }], ['jug2', 'bottle', 'h2', 3, 3, 0, { name: 'Softener jug', w: 5, d: 4, h: 11, c: '#f1efe8' }], ['stain', 'box', 'h2', 0, -4, 0, { name: 'Box of stain remover', w: 8, d: 3, h: 7, c: '#58a5c9' }], ['cloth', 'throwb', 'dryer', 1, 2, 15, { name: 'Folded cloth', w: 9, d: 7, h: 2, c: '#dfe6ea' }], ['can', 'canister', 'dryer', 4, -5, 0, { name: 'Red canister', h: 7, c: '#7d2331' }],
      ['s1', 'canister', 'rodshelf', -25, 0, 0, { name: 'Orange tub', h: 8, c: '#d8641f' }], ['s2', 'canister', 'rodshelf', -11, 0, 0, { name: 'Spray bottles', w: 9, h: 9, c: '#e8ebef' }], ['s3', 'canister', 'rodshelf', -2, 0, 0, { name: 'Blue tub', w: 6, d: 6, h: 8, c: '#2f6fb3' }], ['s4', 'bottle', 'rodshelf', 6, 0, 0, { name: 'White jug', w: 5, d: 5, h: 11, c: '#f4f4f0' }], ['s5', 'box', 'rodshelf', 28, 0, 0, { name: 'Small black box', w: 8, d: 7, h: 9, c: '#1f2b27' }]],
    wall: [['rodshelf', 'rodshelf', 'W', 0, 35, 60, { w: 69 }]] },

  mainbath: { name: 'Main bathroom', short: 'Main bath', file: 'main-bath', need: ['W', 'L', 'H', 'sw', 'nw', 'tl'], note: est + ' The small room with the toilet is part of this plan.', views: ['From the door', 'From the shower'], newWall: ['W', .5],
    size: { ...base, kind: 'mainbath', W: 102, L: 140, H: 96, sw: 60, sd: 34, nw: 36, pt: 48, tl: 64, tw: 36, doorA: 8, doorW: 29, closA: 14, closW: 28 },
    fields: [['', [['W', 'Vanity wall to closet wall'], ['L', 'Door wall to shower back'], ['H', 'Ceiling height']]], ['Shower and linen shelves', [['sw', 'Shower width'], ['pt', 'Wall beside shower'], ['nw', 'Linen nook width']]], ['Toilet room', [['tl', 'Length'], ['tw', 'Width']]], ['Door', [['doorA', 'From closet wall'], ['doorW', 'Width'], ['doorH', 'Height']]], ['Closet door', [['closA', 'From toilet room'], ['closW', 'Width']]]],
    fits: r => r.sw >= 30 && r.nw >= 14 && r.sw + r.nw <= r.W - 3 && r.pt >= 36 && r.pt <= r.L - 60 && r.tw >= 33 && r.tl >= 44 && r.L - r.tw - 2 > r.closA + r.closW + 20 && r.doorA + r.doorW <= r.W - 2 && r.closA >= 2,
    plan: r => { const { W, L, tl, tw, nw, pt } = r, x = W - r.sw, n = (tw - 28) / 2, t = 4.5;
      return { P: [[W, 0], [W, L], [0, L], [0, L - n], [-t, L - n], [-t, L], [-t - tl, L], [-t - tl, L - tw], [-t, L - tw], [-t, L - tw + n], [0, L - tw + n], [0, 0], [nw, 0], [nw, pt], [x, pt], [x, 0]],
        names: ['E', 'N', 'J1', 'J2', 'J3', 'TN', 'TW', 'TS', 'J4', 'J5', 'W', 'LS', 'P1', 'P2', 'P3', 'S'], part: ['J1', 'J2', 'J3', 'TN', 'TW', 'TS', 'J4', 'J5', 'W', 'LS', 'P1', 'P2', 'P3', 'S'],
        titles: { E: 'vanity wall', N: 'door wall', J1: 'toilet room doorway', J2: 'toilet room doorway', J3: 'toilet room doorway', TN: 'toilet room side', TW: 'toilet wall', TS: 'toilet room side', J4: 'toilet room doorway', J5: 'toilet room doorway', W: 'closet wall', LS: 'linen shelves', P1: 'linen side', P2: 'end of the partition', P3: 'shower side', S: 'shower wall' },
        open: [['N', 'Bedroom', W - r.doorA - r.doorW, r.doorW, gap], ['W', 'Closet', r.closA + r.tw - n - 32 + 4, r.closW, { ajar: false }]], fix: [['TS', 'switch', 54, 45]] }; },
    eyes: { door: [[24, 136, 62], [66, 40, 36]], desk: [[70, 44, 62], [28, 132, 38]] },
    floor: [
      ['vanity', 'vanity', 91.3, 106, -90, { name: 'Double vanity', w: 61, d: 21 }], ['shower', 'shower', 72, 17.2, 180], ['linens', 'linens', 18, 8.2, 180], ['bench', 'slatbench', 94.5, 57, -90], ['toilet', 'toilet', -54, 122, 90], ['lean', 'leanmirror', 56, 137.6, 0],
      ['mat1', 'bathmat', 66, 104, 90, { name: 'Bath mat by the vanity' }], ['mat2', 'bathmat', 70, 45, 0, { name: 'Bath mat by the shower' }], ['bin', 'canister', -62, 135.4, 0, { name: 'Trash can', w: 8, d: 8, h: 12, c: '#3a3634' }], ['tbrush', 'canister', -63, 108.6, 0, { name: 'Toilet brush', w: 4, d: 4, h: 15, c: '#26272a' }], ['leaf', 'doorleaf', -20.5, 134, 180, { name: 'Toilet room door' }],
      ['can1', 'canlight', 72, 120, 0], ['can2', 'canlight', 72, 92, 0], ['can3', 'canlight', 72, 20, 0], ['can4', 'canlight', 20, 34, 0], ['vent', 'vent', -36, 124, 90, { w: 9, d: 9 }]],
    on: [['boots', 'box', 'vanity', 20, 2, 0, { name: 'Black shoe box', w: 13, d: 10, h: 6, c: '#1f1f22' }], ['v1', 'bottle', 'vanity', -5, -7, 0, { name: 'Dark bottle', h: 7, c: '#22252a' }], ['v2', 'cup', 'vanity', 0, -6, 0, { name: 'Glass' }], ['v3', 'tray', 'vanity', 5, -4, 0, { name: 'Teal dishes', w: 6, d: 4, h: 2, c: '#2f9d94' }], ['v4', 'bottle', 'vanity', 26, -7, 0, { name: 'Soap bottle', h: 7, c: '#d9b8bd' }],
      ['shoes', 'shoes', 'bench', 0, 0, 0, { name: 'Shoes', c: '#2a2b30', w: 20, d: 10 }]],
    wall: [['mirror', 'wmirror', 'E', 0, 106, 42, { name: 'Large vanity mirror', w: 58, h: 42 }], ['bar', 'towelbar', 'E', 0, 60, 38, { name: 'Towels', w: 24, c: '#e8837c' }], ['robe', 'hooks', 'N', 84, 0, 44, { name: 'Robe hook', w: 9, h: 22 }], ['poster', 'frame', 'TW', 0, 122, 42, { name: 'Framed poster', w: 18, h: 24, c: '#17181a' }]] },

  closet: { name: 'Walk-in closet', short: 'Closet', file: 'closet', need: ['W', 'L', 'H'], note: est, views: ['From the door', 'From the shelves'], newWall: ['E', .3],
    size: { ...base, kind: 'closet', W: 64, L: 99.5, H: 96, doorA: 9.5, doorW: 28 }, fields: [['', [['W', 'Door to shelves'], ['L', 'Rod wall to rod wall'], ['H', 'Ceiling height']]], ['Door', [['doorA', 'From hook wall'], ['doorW', 'Width'], ['doorH', 'Height']]]],
    fits: r => r.W >= 45 && r.L >= 60 && r.doorA >= 1 && r.doorA + r.doorW <= r.L - 1,
    plan: r => ({ P: rect(r), names: ENWS, titles: { E: 'door wall', N: 'hook wall', W: 'shelf wall', S: 'far rod wall' }, part: [], open: [['E', 'Bathroom', r.L - r.doorA - r.doorW, r.doorW, gap]] }),
    eyes: { door: [[61, 74, 62], [6, 40, 40]], desk: [[14, 50, 62], [62, 70, 40]] },
    floor: [['rodN', 'hanging', 24, 88, 0, { name: 'Clothes rod, hook side', w: 47 }], ['rodS', 'hanging', 32, 11.6, 180, { name: 'Clothes rod, far side', w: 63 }], ['shelves', 'shelves', 7.2, 50, 90], ['bag1', 'softbag', 26, 34, 20, { name: 'Colorful bag', w: 14, d: 10, h: 14, c: '#2b8f9c' }], ['bag2', 'softbag', 46, 34, -10, { name: 'Grey bag', w: 14, d: 11, h: 12, c: '#8d9094' }], ['light', 'disc', 34, 52, 0]],
    on: [], wall: [['hooks', 'hooks', 'N', 55.8, 0, 36, { name: 'Hooks with hats and a tote', w: 15 }]] }
};

// Where each room's own south-west corner (its x 0, y 0) sits in the house, and how far it is turned. The living room is the reference.
export const PLACE = {
  living: [0, 0, 0], entry: [-371, 24, 0], office: [-289.5, 116, 0], hallbath: [-354, 141.5, 0], bedroom: [-358.5, 109, 90], hall2: [-43, -122, 0], bath2: [-43, -220.5, 0], bed3: [-219.5, -220.5, 0], bed4: [21.5, -220.5, 0],
  laundry: [33.5, -74.5, 0], main: [166.5, -76, 0], mainbath: [224.5, -220.5, 0], closet: [156, -220.5, 0]
};
export const LABEL = { living: [30, 120], entry: [-262, 52], main: [246, 20], mainbath: [272, -120] };
export const EYES = { door: [[-355, 48, 64], [-150, 52, 44]], desk: [[-120, 20, 66], [120, 150, 34]] };
