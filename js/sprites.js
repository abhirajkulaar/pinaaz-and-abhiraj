/* ================= SPRITES (drawn from the photo) ================= */
// Pinaaz: long dark centre-parted hair, white knit sweater, brown crossbody strap
const PINAAZ = { pal: { K: '#1b1215', k: '#3a2a2c', S: '#d9a07c', s: '#c08463', E: '#24160f', M: '#b04a4f',
  W: '#f4efe6', w: '#d6cdbf', B: '#6a3d24', P: '#3b4a6b', O: '#2a2a2a', C: '#e89a9a' }, rows: [
  '......KKKK......',
  '....KKKKKKKK....',
  '...KKKkKKKKKK...',
  '..KKKKSSSSKKKK..',
  '..KKKSSSSSSKKK..',
  '..KKSSSSSSSSKK..',
  '..KKSEESSEESKK..',
  '..KKSSSSSSSSKK..',
  '..KKSSSMMSSSKK..',
  '..KKKsSSSSsKKK..',
  '.KKKKKKSSKKKKKK.',
  '.KKKWWWWWWWWKKK.',
  '.KKWWWWWWWWWBKK.',
  '.KKWWWWWWWWBWKK.',
  '.KKWWWWWWWBWWKK.',
  '.KWWWWWWWBWWWWK.',
  '..WWWWWWBWWWWW..',
  '..WwWWWBWWWWwW..',
  '..WwWWBWWWWWwW..',
  '..SwWBWWWWWWwS..',
  '..BBBwwwwwww....',
  '..BBBPPPPPPP....',
  '..BBBPPPPPPP....',
  '....PPP..PPP....',
  '....PPP..PPP....',
  '....PPP..PPP....',
  '....OOO..OOO....',
  '...OOOO..OOOO...',
] };
// Abhiraj: santa hat, thin glasses, beard + big smile, green knit sweater
const ABHIRAJ = { pal: { R: '#d3262b', r: '#a51b20', H: '#fbfbfb', K: '#1b1215', S: '#d39a76', s: '#b98060',
  L: '#a7b0ba', E: '#24160f', D: '#2a1b15', T: '#ffffff', G: '#40613b', g: '#2d4729', P: '#2f2f3a', O: '#222222' }, rows: [
  '.......RRRRRHH..',
  '.....RRRRRrRHH..',
  '....RRRRRRRR....',
  '...HHHHHHHHHH...',
  '...KKSSSSSSKK...',
  '...KSSSSSSSSK...',
  '...SLLLSSLLLS...',
  '...SLELLLLELS...',
  '...SSSSssSSSS...',
  '...DSSSSSSSSD...',
  '...DDDTTTTDDD...',
  '....DDDDDDDD....',
  '.....DDSSDD.....',
  '...GGGGGGGGGG...',
  '..GGGGGGGGGGGG..',
  '.GGGGGGGGGGGGGG.',
  '.GGgGGGGGGGGgGG.',
  '.GGgGGGGGGGGgGG.',
  '.GGgGGGGGGGGgGG.',
  '.SSgGGGGGGGGgSS.',
  '...gggggggggg...',
  '...PPPPPPPPPP...',
  '...PPPPPPPPPP...',
  '...PPPP..PPPP...',
  '...PPPP..PPPP...',
  '...PPPP..PPPP...',
  '...OOOO..OOOO...',
  '..OOOOO..OOOOO..',
] };
// ---- Day 1 outfits: matching cream corduroy jackets ----
// Pinaaz: cream button jacket, dark-brown top, belt, blue jeans
const PINAAZ_D1 = { pal: { ...PINAAZ.pal, C: '#efe6d2', c: '#cdbfa3', T: '#4a2e22', b: '#2a1a12', o: '#c9a24a', J: '#3b4f7a' }, rows: [
  ...PINAAZ.rows.slice(0, 11),
  '.KKKCCCTTCCCKKK.',
  '.KKCCCCTTCCCCKK.',
  '.KKCCCcTTcCCCKK.',
  '.KKCCCoTTcCCCKK.',
  '.KCCCCcTTcCCCCK.',
  '..CCCCobbcCCCC..',
  '..CcCCcTTcCCcC..',
  '..CcCSSSSSSCcC..',
  '..CcCCcJJcCCcC..',
  '..CCCCJJJJCCCC..',
  '....JJJJJJJJ....',
  '....JJJJJJJJ....',
  '....JJJ..JJJ....',
  '....JJJ..JJJ....',
  '....JJJ..JJJ....',
  '....OOO..OOO....',
  '...OOOO..OOOO...',
] };
// Abhiraj: no hat/glasses, messy black hair, beard, cream corduroy shirt-jacket over brown tee, black trousers
const ABHIRAJ_D1 = { pal: { K: '#16100f', S: '#c98f6b', s: '#a8724f', E: '#1b1215', D: '#1f1512', M: '#7a3e34',
  C: '#efe6d2', c: '#cdbfa3', T: '#5a3a2a', P: '#1d1d22', O: '#2a1d16' }, rows: [
  '....KK.KKK......',
  '...KKKKKKKKK....',
  '..KKKKKKKKKKKK..',
  '..KKKKSKKKKKKK..',
  '...KKSSSSSSKK...',
  '...KSSSSSSSSK...',
  '...SKKSSSSKKS...',
  '...SSESSSSESS...',
  '...SSSSssSSSS...',
  '...DSSSSSSSSD...',
  '...DDDDMMDDDD...',
  '....DDDDDDDD....',
  '.....DDDDDD.....',
  '...CCCcTTcCCC...',
  '..CCCCcTTcCCCC..',
  '.CCCCCcTTcCCCCC.',
  '.CcCCCcTTcCCCcC.',
  '.CcCCCcTTcCCCcC.',
  '.CcCCCcTTcCCCcC.',
  '.CcCCSSSSSSCCcC.',
  '.CcCCSSSSSSCCcC.',
  '..CCCCcPPcCCCC..',
  '...PPPPPPPPPP...',
  '...PPPP..PPPP...',
  '...PPPP..PPPP...',
  '...PPPP..PPPP...',
  '...OOOO..OOOO...',
  '..OOOOO..OOOOO..',
] };
// Prize: brown crochet soft-toy buddy with stubby arms, holding a white crochet flower
const POTATO = { pal: { o: '#3a2414', B: '#6b4a2e', b: '#553820', h: '#866243', E: '#111111', M: '#111111',
  W: '#fafafa', w: '#d8d8d8', G: '#b7c93a', g: '#8a9a22' }, rows: [
  '...............WW.....',
  '.............WWWWWW...',
  '............WWWWGWWW..',
  '.............wWWGWWw..',
  '................G.....',
  '......oooooo....G.....',
  '.....oBBBBBBo...G.....',
  '....oBBhhBBBBo..G.....',
  '....oBhBBBBBBo..g.....',
  '...oBBBBBBBBBBo.G.....',
  '...oBBEBBBBEBBo.G.....',
  '.oooBBEBBBBEBBooGoo...',
  'obbBBBBBBBBBBBbbGbo...',
  '.oooBBBMBBMBBBooGo....',
  '...oBBBBMMBBBBo.g.....',
  '...oBBBBBBBBBBo.G.....',
  '...obBBBBBBBBbo.g.....',
  '...obbBBBBBBbbo..g....',
  '....obbbbbbbbo........',
  '.....oooooooo.........',
] };
const LOCK = { pal: { K: '#3a2418', Y: '#f2b705', y: '#c98f00' }, rows: [
  '..KKKK..',
  '.K....K.',
  '.K....K.',
  'KKKKKKKK',
  'KYYKKYYK',
  'KYYKKYYK',
  'KyyyyyyK',
  'KKKKKKKK',
] };
const HEART = ['.X.X.', 'XXXXX', 'XXXXX', '.XXX.', '..X..'];

/* ---------- sprite helpers ---------- */
const mkGrid = (w, h) => [...Array(h)].map(() => Array(w).fill('.'));
function painter(g) {
  const h = g.length, w = g[0].length;
  const put = (x, y, c) => { if (x >= 0 && y >= 0 && x < w && y < h) g[y][x] = c; };
  const rect = (x, y, ww, hh, c) => { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) put(x + i, y + j, c); };
  return { put, rect };
}
const modRows = (sp, fn, pal) => ({ pal: { ...sp.pal, ...(pal || {}) }, rows: sp.rows.map((r, y) => [...r].map((c, x) => fn(c, x, y)).join('')) });

// big happy smile for Pinaaz
const withSmile = sp => modRows(sp, (c, x, y) =>
  y === 8 && (x === 5 || x === 10) ? 'M' : y === 8 && (x === 7 || x === 8) ? 'S' : y === 9 && x >= 6 && x <= 9 ? 'M' : c);
// Part 1 look: cream jacket + white dupatta with black print draped over her shoulders (not her head)
const PINAAZ_P1 = modRows(PINAAZ_D1, (c, x, y) =>
  c === 'K' && y >= 11 && y <= 15 && (x <= 2 || x >= 13) ? ((x + y) % 3 === 0 ? 'd' : 'D') : c,
  { D: '#f3efe6', d: '#2a2420' });
const PINAAZ_P1_SMILE = withSmile(PINAAZ_P1);

/* ---------- family busts (16x18) built from the photo ---------- */
function bust(o) {
  const g = mkGrid(16, 18), { put, rect } = painter(g);
  rect(3, 12, 10, 6, 'T'); rect(2, 13, 12, 5, 'T');
  if (o.pattern === 'check') for (let y = 12; y < 18; y++) for (let x = 2; x < 14; x++) if (g[y][x] === 'T' && (x % 3 === 0 || y % 3 === 0)) g[y][x] = 't';
  if (o.pattern === 'emb') for (let y = 12; y < 18; y++) for (let x = 2; x < 14; x++) if (g[y][x] === 'T' && (x * 7 + y * 3) % 11 === 0) g[y][x] = 't';
  if (o.apron) { rect(5, 13, 6, 5, 'W'); put(4, 12, 'W'); put(11, 12, 'W'); }
  if (o.collar) { put(6, 12, 'W'); put(9, 12, 'W'); put(7, 13, 'W'); put(8, 13, 'W'); }
  rect(6, 10, 4, 2, 'S');
  rect(4, 3, 8, 7, 'S'); rect(5, 2, 6, 1, 'S'); rect(5, 10, 6, 1, 'S');
  put(4, 9, 's'); put(11, 9, 's');
  const h = o.hair;
  if (h === 'short') { rect(4, 1, 8, 2, 'H'); rect(5, 0, 6, 1, 'H'); put(4, 3, 'H'); put(11, 3, 'H'); }
  if (h === 'bald') { rect(5, 1, 6, 1, 'H'); put(4, 2, 'H'); put(11, 2, 'H'); put(4, 3, 'H'); put(11, 3, 'H'); }
  if (h === 'long') { rect(4, 1, 8, 2, 'H'); rect(5, 0, 6, 1, 'H'); rect(3, 2, 2, 12, 'H'); rect(11, 2, 2, 12, 'H'); put(4, 3, 'H'); }
  if (h === 'bun') { rect(4, 1, 8, 2, 'H'); rect(5, 0, 6, 1, 'H'); rect(3, 2, 1, 6, 'H'); rect(12, 2, 1, 6, 'H'); put(4, 3, 'H'); put(11, 3, 'H'); }
  if (o.turban) {
    rect(3, 0, 10, 4, 'U'); rect(2, 1, 12, 3, 'U'); put(2, 1, '.'); put(13, 1, '.');
    [[7, 0], [8, 0], [6, 1], [9, 1], [5, 2], [10, 2], [4, 3], [11, 3]].forEach(([x, y]) => put(x, y, 'u'));   // folds rise to a peak
    put(7, 4, 'U'); put(8, 4, 'U');   // dastar point over the forehead (no hair showing)
  }
  put(6, 6, 'E'); put(9, 6, 'E');
  if (o.glasses) { rect(5, 5, 3, 1, 'L'); rect(8, 5, 3, 1, 'L'); put(5, 6, 'L'); put(7, 6, 'L'); put(8, 6, 'L'); put(10, 6, 'L'); }
  put(7, 7, 's');
  if (o.beard) { rect(4, 8, 8, 2, 'B'); rect(5, 10, 6, 1, 'B'); rect(6, 11, 4, 1, 'B'); }
  put(7, 9, 'M'); put(8, 9, 'M');
  if (o.dupatta) { rect(4, 0, 8, 1, 'D'); rect(3, 1, 10, 2, 'D'); rect(2, 2, 2, 12, 'D'); rect(12, 2, 2, 12, 'D'); }
  if (o.stole) { rect(2, 12, 3, 6, 'D'); rect(11, 12, 3, 6, 'D'); for (let y = 12; y < 18; y++) put(5 + ((y - 12) >> 1), y, 'D'); }
  return { pal: { S: o.skin || '#d39a76', s: '#b07a58', E: '#1b1215', M: '#8a3a30', H: o.hairCol || '#1b1215', U: o.turbanCol || '#000',
    u: o.turbanShade || '#000', B: o.beardCol || '#1b1215', L: '#9aa3ad', T: o.top, t: o.top2 || '#00000033', D: o.dup || '#fff', W: '#ffffff' },
    rows: g.map(r => r.join('')) };
}
// back row, left -> right (as in the photo)
const FAMILY_BACK = [
  bust({ hair: 'bald', hairCol: '#c4c4c4', beard: true, beardCol: '#ececec', top: '#f4f4f0' }),
  bust({ turban: true, turbanCol: '#e8794a', turbanShade: '#b8532a', beard: true, beardCol: '#f0f0f0', top: '#e6dccb' }),
  bust({ hair: 'bun', hairCol: '#9a9a9a', top: '#c9b85a', stole: true, dup: '#a89a3e' }),
  bust({ hair: 'bun', top: '#d9a3a0', stole: true, dup: '#c4807e' }),
  bust({ hair: 'short', beard: true, top: '#f0d6d6', pattern: 'check', top2: '#d39c9c' }),
  bust({ turban: true, turbanCol: '#1f2a4a', turbanShade: '#141b30', beard: true, beardCol: '#f0f0f0', top: '#dfe8f2' }),
  bust({ hair: 'bun', stole: true, dup: '#f2d4d4', glasses: true, top: '#f4dede' }),
  bust({ hair: 'bun', glasses: true, top: '#d98a5a', stole: true, dup: '#b9612f' }),
];
const FAM_PLAID = bust({ hair: 'short', beard: true, top: '#9a5a50', pattern: 'check', top2: '#5e3530' });
const FAM_KID = bust({ hair: 'short', top: '#6fa0c8', pattern: 'check', top2: '#3f6f98', skin: '#e0b090' });
const FAM_BLACK = bust({ hair: 'long', top: '#1e1a1e', stole: true, dup: '#2e262c', pattern: 'emb', top2: '#d98aa8' });
const WAITER = bust({ hair: 'long', top: '#2b2b2b', apron: true });   // the server at Caper (a woman, hair down)

/* ---------- Mr Potato, small running frames (14x14) ---------- */
const POT_PAL = { o: '#3a2414', B: '#6b4a2e', b: '#553820', h: '#866243', E: '#111111', M: '#111111' };
const POT_BODY = [
  '....oooooo....',
  '...oBBBBBBo...',
  '..oBhhBBBBBo..',
  '..oBhBBBBBBo..',
  '.oBBEBBBBEBBo.',
  '.oBBEBBBBEBBo.',
  'ooBBBBBBBBBBoo',
  'obBBBMBBMBBBbo',
  '.oBBBBMMBBBBo.',
  '.oBBBBBBBBBBo.',
  '.obBBBBBBBBbo.',
  '..obbbbbbbbo..',
];
const POT_A = { pal: POT_PAL, rows: [...POT_BODY, '...oo....oo...', '..ooo....ooo..'] };
const POT_B = { pal: POT_PAL, rows: [...POT_BODY, '....oo..oo....', '....oo..oo....'] };
const POT_SAD = { pal: POT_PAL, rows: [
  '....oooooo....',
  '...oBBBBBBo...',
  '..oBhhBBBBBo..',
  '..oBhBBBBBBo..',
  '.oBBBBBBBBBBo.',
  '.oBEEBBBBEEBo.',
  'ooBBBBBBBBBBoo',
  'obBBBBMMBBBBbo',
  '.oBBBMBBMBBBo.',
  '.oBBBBBBBBBBo.',
  '.obBBBBBBBBbo.',
  '..obbbbbbbbo..',
  '...oo....oo...',
  '..ooo....ooo..',
] };

/* ---------- mystery person (silhouette) ---------- */
const MYSTERY = { pal: { X: '#141018', w: '#ffffff' }, rows: [
  '.....XXXXXX.....',
  '....XXXXXXXX....',
  '...XXXXXXXXXX...',
  '...XXXXXXXXXX...',
  '...XXXXXXXXXX...',
  '...XXwXXXXwXX...',
  '...XXXXXXXXXX...',
  '....XXXXXXXX....',
  '.....XXXXXX.....',
  '...XXXXXXXXXX...',
  '..XXXXXXXXXXXX..',
  '.XXXXXXXXXXXXXX.',
  '.XXXXXXXXXXXXXX.',
  '.XXXXXXXXXXXXXX.',
  '.XXXXXXXXXXXXXX.',
  '.XXXXXXXXXXXXXX.',
  '.XXXXXXXXXXXXXX.',
  '.XXXXXXXXXXXXXX.',
  '.XX.XXXXXXXX.XX.',
  '.XX.XXXXXXXX.XX.',
  '...XXXXXXXXXX...',
  '...XXXX..XXXX...',
  '...XXXX..XXXX...',
  '...XXXX..XXXX...',
  '...XXXX..XXXX...',
  '...XXXX..XXXX...',
  '...XXXX..XXXX...',
  '..XXXXX..XXXXX..',
] };

/* ---------- grey MG ZS EV (side view, facing right) 48x20 — based on the photo ---------- */
const CAR = (() => {
  const w = 48, h = 20, g = mkGrid(w, h), { put, rect } = painter(g);
  // body side (high beltline SUV)
  rect(3, 8, 42, 6, 'G'); rect(2, 9, 45, 4, 'G'); rect(39, 8, 6, 1, 'G'); rect(44, 9, 3, 1, 'G');
  rect(4, 9, 38, 1, 'l');                          // shoulder highlight
  rect(3, 12, 42, 1, 'd');                         // lower body shade
  // greenhouse: black window surround with tinted glass
  rect(12, 2, 20, 1, 'G');                         // roof
  for (let i = 0; i < 6; i++) rect(11 - i, 3 + i, i, 1, 'G');               // sloping tailgate
  rect(5, 7, 6, 1, 'G'); rect(4, 8, 2, 1, 'G');
  rect(11, 3, 22, 5, 'k');                         // window band (black pillars/frames)
  for (let i = 0; i < 6; i++) rect(33, 3 + i, i + 1, 1, 'k');               // A-pillar base for windshield
  rect(12, 3, 4, 4, 'W'); rect(17, 3, 7, 4, 'W'); rect(25, 3, 7, 4, 'W');   // quarter, rear-door, front-door glass
  for (let i = 0; i < 4; i++) rect(32, 3 + i, i + 1, 1, 'W');               // windshield seen edge-on
  rect(12, 3, 2, 1, 'w'); rect(17, 3, 3, 1, 'w'); rect(25, 3, 3, 1, 'w');   // glass glare
  for (let i = 0; i < 6; i++) rect(34 + i, 3 + i, 2, 1, 'G');               // windshield frame / bonnet line
  rect(13, 1, 18, 1, 'r'); put(13, 2, 'r'); put(30, 2, 'r');              // silver roof rails
  rect(9, 2, 4, 1, 'k');                           // rear spoiler
  rect(32, 7, 3, 1, 'k'); put(33, 6, 'G'); put(34, 6, 'G');                 // wing mirror
  // door shut lines + handles
  rect(16, 8, 1, 5, 'd'); rect(24, 8, 1, 5, 'd'); rect(32, 8, 1, 4, 'd');
  rect(19, 9, 2, 1, 'k'); rect(27, 9, 2, 1, 'k');
  put(35, 10, 'b'); put(36, 10, 'b');              // blue "electric" badge
  // front: slim LED headlight, grille with the MG badge (charge port behind it)
  rect(41, 9, 5, 1, 'Y'); put(46, 9, 'Y'); rect(40, 10, 3, 1, 'y');
  rect(45, 10, 2, 3, 'k'); put(46, 11, 'c');
  // rear light
  rect(2, 8, 3, 2, 'R');
  // black cladding + chrome sill
  rect(2, 13, 45, 2, 'k'); rect(15, 13, 16, 1, 'c');
  // wheels: black tyre, two-tone aero alloy
  for (const cx of [11, 37]) {
    for (let dy = -6; dy <= 5; dy++) for (let dx = -6; dx <= 6; dx++) {
      const d = Math.hypot(dx, dy), x = cx + dx, y = 15 + dy, a = Math.atan2(dy, dx);
      if (d <= 5.6 && d > 4.6 && dy <= 0) put(x, y, 'k');
      if (d <= 4.5) put(x, y, 'K');
      if (d <= 3.4) put(x, y, Math.floor((a + Math.PI) / (Math.PI / 3)) % 2 ? 'H' : 'h');
      if (d <= 1.2) put(x, y, 'H');
    }
  }
  return { pal: { G: '#70767c', l: '#959ba1', d: '#585d62', k: '#1e2124', W: '#2b333c', w: '#5a6672', r: '#c9cdd1',
    K: '#121314', H: '#cfd3d7', h: '#3a3e43', Y: '#eaf4ff', y: '#9fb3c8', c: '#d0d4d8', R: '#b3202a', b: '#3aa0ff' },
    rows: g.map(r => r.join('')) };
})();

/* ---------- Pinaaz's dad: navy turban, white beard, light-blue shirt, dark trousers ---------- */
const PAPA = { pal: { U: '#1f2a4a', u: '#10162a', h: '#34457a', w: '#c8c8c8', S: '#c08a68', s: '#a5704f', E: '#1b1215', B: '#eeeeee', M: '#8a3a30',
  T: '#dfe8f2', t: '#b8c6d6', b: '#2a1a12', o: '#c9a24a', P: '#1d1d26', O: '#1a1410' }, rows: [
  '....UUUUUUUU....',
  '...UhhUuuUUUU...',
  '..UUUUuUUuUUUU..',
  '..UUUuUUUUuUUU..',
  '..UUuUUUUUUuUU..',
  '..UuUUUUUUUUuU..',
  '...UUUUUUUUUU...',
  '...SSSSUUSSSS...',
  '...SSSSSSSSSS...',
  '...SSESSSSESS...',
  '...SSSSssSSSS...',
  '...BSSSSSSSSB...',
  '...BBBMMMMBBB...',
  '....BBBBBBBB....',
  '.....BBBBBB.....',
  '......SSSS......',
  '...TTTtTTtTTT...',
  '..TTTTTTtTTTTT..',
  '.TTTTTTTtTTTTTT.',
  '.TTtTTTTtTTTtTT.',
  '.TTtTTTTtTTTtTT.',
  '.TTtTTTTtTTTtTT.',
  '.SStTTTTtTTTtSS.',
  '...bbbbobbbbb...',
  '...PPPPPPPPPP...',
  '...PPPPPPPPPP...',
  '...PPPP..PPPP...',
  '...PPPP..PPPP...',
  '...PPPP..PPPP...',
  '...OOOO..OOOO...',
  '..OOOOO..OOOOO..',
] };

/* ---------- Abhiraj's dad: short black hair, full black beard, pink check shirt, beige trousers, tan loafers ---------- */
const DAD_A = { pal: { K: '#16100f', S: '#c48a64', s: '#a5704f', E: '#1b1215', D: '#1a1210', M: '#7a3e34',
  T: '#f5e8ea', t: '#d9a3b0', b: '#5a3a22', o: '#c9a24a', P: '#e6dcc4', p: '#cbbfa5', O: '#a8622a' }, rows: [
  '....KKKKKKK.....',
  '...KKKKKKKKKK...',
  '...KKKKKKKKKK...',
  '...KSSSSSSSSK...',
  '...SSSSSSSSSS...',
  '...SKKSSSSKKS...',
  '...SSESSSSESS...',
  '...SSSSssSSSS...',
  '...DSSSSSSSSD...',
  '...DDDDMMDDDD...',
  '...DDDDDDDDDD...',
  '....DDDDDDDD....',
  '.....DDDDDD.....',
  '...TTTtTTtTTT...',
  '..TtTTtTTtTTtT..',
  '.TTTTTTTTTTTTTT.',
  '.TtTTtTTtTTtTTt.',
  '.TTTTTTTTTTTTTT.',
  '.TtTTtTTtTTtTTt.',
  '.SStTTTTTTTTtSS.',
  '...bbbbobbbbb...',
  '...PPPPPPPPPP...',
  '...PPPPPPPPPP...',
  '...PPPp..pPPP...',
  '...PPPp..pPPP...',
  '...PPPp..pPPP...',
  '...OOOO..OOOO...',
  '..OOOOO..OOOOO..',
] };

/* ---------- burger (10x8) ---------- */
const BURGER = { pal: { b: '#b8742a', B: '#d9963f', w: '#fff3d6', g: '#5fae3a', y: '#f5c518', p: '#5a3420' }, rows: [
  '..bbbbbb..',
  '.bBBBBBBb.',
  'bBwBBBwBBb',
  'gggggggggg',
  'yyyyyyyyy.',
  'pppppppppp',
  '.BBBBBBBB.',
  '..bbbbbb..',
] };

/* ---------- Abhiraj in the shower: towel round the waist ---------- */
const ABHIRAJ_BATH = { pal: { ...ABHIRAJ_D1.pal, B: '#3b7fc4', b: '#2c5f96' }, rows: [
  ...ABHIRAJ_D1.rows.slice(0, 13),
  '...SSSSSSSSSS...',
  '..SSSSSSSSSSSS..',
  '.SSSsSSSSSSsSSS.',
  '.SS.SSSSSSSS.SS.',
  '.SS.SSsSSsSS.SS.',
  '.SS.SSSSSSSS.SS.',
  '.SS.SSSSSSSS.SS.',
  '.SS.BBBBBBBB.SS.',
  '....BBBBBBBB....',
  '....BbBBBBbB....',
  '....SSS..SSS....',
  '....SSS..SSS....',
  '....SSS..SSS....',
  '....SSS..SSS....',
  '...SSSS..SSSS...',
] };

/* ---------- Day 2 extras ---------- */
const PINAAZ_SMILE = withSmile(PINAAZ);
// white Delhi cab: the ZS EV body shape, repainted
const CAB = { pal: { ...CAR.pal, G: '#ececec', l: '#ffffff', d: '#c9c9c9' }, rows: CAR.rows };
// black cab (first ride, to Balli)
const CAB_BLACK = { pal: { ...CAR.pal, G: '#2b2d31', l: '#4a4e55', d: '#1c1d20', r: '#8a8f96' }, rows: CAR.rows };
// Nando's waiter: red dastar, black beard, black shirt + apron
const WAITER_SIKH = bust({ turban: true, turbanCol: '#b8202a', turbanShade: '#8a1720', beard: true, beardCol: '#1b1215', top: '#1b1b1b', apron: true });

/* ---------- Day 2 outfits ---------- */
// Pinaaz: oversized fuzzy cream sweater (ribbed neck, cuffs and hem), blue jeans, white sneakers
const PINAAZ_D2 = { pal: { ...PINAAZ.pal, W: '#f3eadb', w: '#e5dac8', r: '#e4d8c3', J: '#5b7fae', j: '#45668f', O: '#f7f7f4', o: '#bdbdb8' }, rows: [
  ...PINAAZ.rows.slice(0, 11),
  '.KKKWWrrrrWWKKK.',
  '.KKWWWWWWWWWWKK.',
  '.KKWWwWWWWWwWKK.',
  '.KKWWWWWwWWWWKK.',
  '.KWWWwWWWWWWWWK.',
  '..WWWWWWWWwWWW..',
  '..WwWWwWWWWWwW..',
  '..WwWWWWWwWWwW..',
  '..rwWWWWWWWWwr..',
  '..SrrrrrrrrrrS..',
  '....JJJJJJJJ....',
  '....JJJjjJJJ....',
  '....JJJ..JJJ....',
  '....JjJ..JjJ....',
  '....JJJ..JJJ....',
  '....OOO..OOO....',
  '...oOOO..OOOo...',
] };
const PINAAZ_D2_SMILE = withSmile(PINAAZ_D2);
// Abhiraj: thin clear glasses, beard, dark olive zip jacket over a grey tee, blue jeans, white shoes, hands in pockets
const ABHIRAJ_D2 = { pal: { ...ABHIRAJ_D1.pal, L: '#b9b2a4', J: '#353a33', j: '#23271f', z: '#8f8f8a', T: '#55575e',
  P: '#5b7fae', p: '#45668f', O: '#f7f7f4', o: '#bdbdb8' }, rows: [
  ...ABHIRAJ_D1.rows.slice(0, 6),
  '...SLLLSSLLLS...',
  '...SLELLLLELS...',
  ...ABHIRAJ_D1.rows.slice(8, 13),
  '...JJjTTTTjJJ...',
  '..JJJJjTTjJJJJ..',
  '.JJJJJJzJJJJJJJ.',
  '.JjJJJJzJJJJJjJ.',
  '.JjJJJJzJJJJJjJ.',
  '.JjJjJJzJJjJJjJ.',
  '.JjJJJJzJJJJJjJ.',
  '.JjJJJJzJJJJJjJ.',
  '..jJJJJzJJJJJj..',
  '...PPPPPPPPPP...',
  '...PPPP..PPPP...',
  '...PpPP..PPpP...',
  '...PPPP..PPPP...',
  '...OOOO..OOOO...',
  '..oOOOO..OOOOo..',
] };

/* ---------- Day 2 icon: an open box of cigarettes ---------- */
const CIGS = { pal: { K: '#2a1a14', W: '#f7f4ee', w: '#d9d3c8', R: '#c8262c', r: '#951b20', F: '#e39a4a', f: '#b86f2a', g: '#c9a24a' }, rows: [
  '..FF.FF.FF..',
  '.KffKffKffK.',
  '.KRRRRRRRRK.',
  '.KRrrrrrrRK.',
  '.KggggggggK.',
  '..FF.FF.FF..',
  '.KWWRRRRWwK.',
  '.KWRRRRRRwK.',
  '.KWWRRRRWwK.',
  '..FF.FF.FF..',
  '..FF.FF.FF..',
  '.KWwwwwwwwK.',
  '..KKKKKKKK..',
] };

/* ---------- nosy aunty at the window ---------- */
const AUNTY = { pal: { H: '#a0a0a0', h: '#767676', S: '#c99070', s: '#a8724f', k: '#5a5a5a', E: '#1b1215', r: '#c8262c',
  M: '#6a2a24', D: '#b0306a', d: '#7f2050', o: '#e0b84a' }, rows: [
  '........HHHH........',
  '.......HHhHHH.......',
  '.....HHHHHHHHHH.....',
  '....HHHhHHHHhHHH....',
  '....HHSSSSSSSSHH....',
  '....HSSSSSrSSSSH....',
  '....HSkkSSSSkkSH....',
  '....HSEESSSSEESH....',
  '....HSSSSssSSSSH....',
  '....HSSSSMMSSSSH....',
  '....HSSSSMMSSSSH....',
  '....HHSSSSSSSSHH....',
  '.....HsSSSSSSsH.....',
  '......sSSSSSSs......',
  '...DDDDDoSSoDDDDD...',
  '..DDDDDDDooDDDDDDD..',
  '..DDdDDDDDDDDDDdDD..',
  '..DDdDDDDDDDDDDdDD..',
] };
