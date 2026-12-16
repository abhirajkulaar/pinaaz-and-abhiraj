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

/* ---------- grey MG ZS EV (side view, facing right) 46x19 ---------- */
const CAR = (() => {
  const w = 46, h = 19, g = mkGrid(w, h), { put, rect } = painter(g);
  rect(10, 2, 24, 7, 'G');
  for (let i = 0; i < 5; i++) { rect(22, 3 + i, 12 + i, 1, 'W'); rect(34 + i, 3 + i, 2, 1, 'G'); }
  for (let i = 0; i < 5; i++) rect(9 - i, 4 + i, i + 1, 1, 'G');
  rect(11, 1, 21, 1, 'g');
  rect(12, 3, 8, 5, 'W'); rect(20, 3, 2, 5, 'g');
  rect(3, 8, 40, 6, 'G'); rect(1, 9, 44, 4, 'G'); rect(36, 8, 8, 1, 'G');
  rect(4, 9, 37, 1, 'l');
  rect(11, 8, 23, 1, 'g');
  rect(21, 9, 1, 4, 'g'); rect(17, 10, 2, 1, 'k'); rect(27, 10, 2, 1, 'k');
  rect(1, 13, 44, 2, 'k');
  rect(42, 9, 3, 2, 'Y'); rect(1, 9, 2, 2, 'R');
  for (const cx of [11, 35]) {
    for (let dy = -6; dy <= 5; dy++) for (let dx = -6; dx <= 6; dx++) {
      const d = Math.hypot(dx, dy), x = cx + dx, y = 14 + dy;
      if (d <= 5.4 && d > 4.3 && dy <= 1) put(x, y, 'k');
      if (d <= 4.2) put(x, y, 'K');
      if (d <= 2.2) put(x, y, 'H');
    }
    put(cx, 14, 'h');
  }
  return { pal: { G: '#9ea3a8', g: '#6f747a', l: '#c8ccd0', W: '#2f3a46', k: '#2a2d31', K: '#151515', H: '#c9ccd0', h: '#555a60', Y: '#fff3b0', R: '#d3262b' },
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
