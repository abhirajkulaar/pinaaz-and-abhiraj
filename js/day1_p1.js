'use strict';
/* ================= DAY 1 · PART 1 — Meet the Family ================= */

// wood-block wall + frosted glass, like the photo
const FAMILY_BG = (() => {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const tones = ['#7a4a2a', '#6b3f22', '#85532f', '#5e371d'];
  for (let by = 0; by < 200; by += 24) for (let bx = 0; bx < 126; bx += 24) {
    const k = (bx / 24 + by / 24 * 3) % 4;
    g.fillStyle = tones[k]; g.fillRect(bx, by, 24, 24);
    g.fillStyle = 'rgba(0,0,0,.16)';
    for (let i = 2; i < 24; i += 3 + (rnd() * 3 | 0)) (bx / 24 + by / 24) % 2 ? g.fillRect(bx, by + i, 24, 1) : g.fillRect(bx + i, by, 1, 24);
    g.fillStyle = '#3e2412'; g.fillRect(bx, by, 24, 1); g.fillRect(bx, by, 1, 24);
  }
  g.fillStyle = '#efece6'; g.fillRect(126, 0, 14, 200);
  g.fillStyle = '#cfc4b2'; g.fillRect(140, 0, 40, 200);
  for (let y = 6; y < 200; y += 14) for (let x = 146; x < 180; x += 12) { g.fillStyle = '#e4dccd'; g.fillRect(x + (y / 14 % 2) * 6, y, 3, 5); g.fillRect(x - 1 + (y / 14 % 2) * 6, y + 1, 5, 3); }
  g.fillStyle = '#4a2e1c'; g.fillRect(140, 0, 3, 200);
  g.fillStyle = '#d8cdbd'; g.fillRect(0, 200, W, H - 200);
  g.fillStyle = '#c4b8a6'; for (let y = 200; y < H; y += 20) g.fillRect(0, y, W, 1); for (let x = 0; x < W; x += 30) g.fillRect(x, 200, 1, H - 200);
  return c;
})();

/* ---------- shot 1: everyone around one table, seen from above ---------- */
// long rectangular table; Abhiraj sits mid-way down the left side, Pinaaz straight across from him on the right
const TCX = 90, TCY = 160, THW = 32, THH = 80;   // table centre + half-width / half-height
const P = (top, head, extra = {}) => ({ top, head, ...extra });
const SIDES = {
  top:    [P('#9a5a50', 'hair', { col: '#1b1215' }), P('#6fa0c8', 'hair', { col: '#1b1215', kid: true })],
  left:   [P('#f4f4f0', 'bald'), P('#e6dccb', 'turban', { col: '#e8794a', fold: '#b8532a' }), P('#efe6d2', 'messy', { col: '#16100f' }),
           P('#f0d6d6', 'hair', { col: '#1b1215' }), P('#c9b85a', 'hair', { col: '#9a9a9a', dup: '#a89a3e' })],
  right:  [P('#d9a3a0', 'hair', { col: '#1b1215', dup: '#c4807e' }), P('#d98a5a', 'hair', { col: '#1b1215', dup: '#b9612f' }),
           P('#efe6d2', 'hair', { col: '#1b1215', dup: '#f3efe6', print: true }), P('#dfe8f2', 'turban', { col: '#1f2a4a', fold: '#10162a' }),
           P('#f4dede', 'hair', { col: '#1b1215', dup: '#f2d4d4' })],
  bottom: [P('#1e1a1e', 'hair', { col: '#1b1215', dup: '#2e262c' })],
};
function seatPositions() {
  const out = [], d = 18;
  for (const [side, list] of Object.entries(SIDES)) list.forEach((p, k) => {
    const n = list.length, t = (k - (n - 1) / 2) * (oyOf(side) ? 28 : 31);
    const [ox, oy] = { top: [0, -1], bottom: [0, 1], left: [-1, 0], right: [1, 0] }[side];
    const x = TCX + (ox ? ox * (THW + d) : t), y = TCY + (oy ? oy * (THH + d) : t);
    out.push({ ...p, x, y, ox, oy });
  });
  return out;
}
const oyOf = side => side === 'top' || side === 'bottom';
const SEATS = seatPositions();
function disc(cx, cy, r, col) {
  for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y + r * .8)); ctx.fillStyle = col; ctx.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2 + 1, 1); }
}
function drawTopView() {
  ctx.fillStyle = '#d8cdbd'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#c9bca8'; for (let y = 0; y < H; y += 24) ctx.fillRect(0, y, W, 1); for (let x = 0; x < W; x += 24) ctx.fillRect(x, 0, 1, H);
  for (const p of SEATS) {
    const { x, y, ox, oy } = p;
    disc(x + ox * 6, y + oy * 6, 11, '#e9dcc6'); disc(x + ox * 6, y + oy * 6, 9, '#d9cbb0');   // chair
    const sr = p.kid ? 6 : 9;
    disc(x, y, sr, p.top);
    if (p.dup) {   // dupatta draped over the shoulders (not the head)
      ctx.fillStyle = p.dup;
      if (oy) ctx.fillRect(Math.round(x - sr), Math.round(y - 1), sr * 2 + 1, 3); else ctx.fillRect(Math.round(x - 1), Math.round(y - sr), 3, sr * 2 + 1);
      if (p.print) { ctx.fillStyle = '#2a2420'; for (let k = -sr; k < sr; k += 3) ctx.fillRect(Math.round(x + k), Math.round(y), 1, 1); }
    }
    const hx = x + ox * 2, hy = y + oy * 2, hr = p.kid ? 3 : 5;
    if (p.head === 'bald') { disc(hx, hy, hr, '#c4c4c4'); disc(hx, hy, hr - 2, '#d39a76'); }
    else if (p.head === 'turban') { disc(hx, hy, hr + 1, p.col); ctx.fillStyle = p.fold; for (let k = -hr; k <= hr; k += 2) ctx.fillRect(Math.round(hx + k), Math.round(hy - hr + Math.abs(k)), 1, 2); }
    else if (p.head === 'messy') { disc(hx, hy, hr, p.col); ctx.fillStyle = '#2e2320'; ctx.fillRect(Math.round(hx - 3), Math.round(hy - 6), 2, 2); ctx.fillRect(Math.round(hx + 2), Math.round(hy - 5), 2, 2); }
    else disc(hx, hy, hr, p.col);
  }
  // square table: wooden rim, glass top
  const x0 = TCX - THW, y0 = TCY - THH, tw = THW * 2, th = THH * 2;
  ctx.fillStyle = '#4a2a14'; ctx.fillRect(x0 - 4, y0 - 4, tw + 8, th + 8);
  ctx.fillStyle = '#6a3f22'; ctx.fillRect(x0 - 3, y0 - 3, tw + 6, th + 6);
  ctx.fillStyle = '#b9d0d0'; ctx.fillRect(x0, y0, tw, th);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 30; i++) ctx.fillRect(x0 + 6 + i, y0 + 4 + i, 2, 1);
  // food + gifts
  disc(TCX, TCY - 40, 13, '#c99a2e'); disc(TCX, TCY - 40, 11, '#f2c94c');
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; disc(TCX + Math.cos(a) * 6, TCY - 40 + Math.sin(a) * 6, 2, '#e8892b'); }
  ctx.fillStyle = '#d3262b'; ctx.fillRect(TCX - 13, TCY - 41, 26, 2); ctx.fillRect(TCX - 1, TCY - 53, 2, 26);
  disc(TCX, TCY + 20, 10, '#9aa0a6'); disc(TCX, TCY + 20, 8, '#d0d4d8'); disc(TCX - 3, TCY + 18, 2, '#e8892b'); disc(TCX + 3, TCY + 22, 2, '#f5c518');
  ctx.fillStyle = '#e9ddc6'; ctx.fillRect(TCX - 14, TCY - 12, 12, 10); ctx.fillRect(TCX + 2, TCY - 10, 12, 10);
  ctx.fillStyle = '#b8862e'; ctx.fillRect(TCX - 9, TCY - 12, 2, 10); ctx.fillRect(TCX + 7, TCY - 10, 2, 10);
  ctx.fillStyle = '#c8102e'; ctx.fillRect(TCX - 10, TCY + 46, 20, 8); ctx.fillStyle = '#f5c518'; for (let i = 0; i < 20; i += 4) ctx.fillRect(TCX - 9 + i, TCY + 48, 2, 2);
}

/* ---------- shot 2: pan across every face, ending on Pinaaz ---------- */
// faces in seat order around the table; the pan ends on Pinaaz. Abhiraj sits across from her.
const PAN = [...FAMILY_BACK.slice(0, 4), 'A', ...FAMILY_BACK.slice(4), FAM_PLAID, FAM_KID, FAM_BLACK, 'P'];
const REV = [FAMILY_BACK[1], 'A', FAMILY_BACK[4]];   // reverse shot: Abhiraj with his neighbours on that side
const FS = 4, PAN_GAP = 66, PAN_X0 = 20, FACE_Y = 140, TE = FACE_Y + 16 * FS, PIN_I = PAN.indexOf('P');  // FS: face scale, TE: table edge
const PAN_END = PAN_X0 + PIN_I * PAN_GAP - (W / 2 - 8 * FS);   // panX that centres Pinaaz
const ABH_X = W / 2 - 8 * FS;                               // Abhiraj's screen x in the reverse shot
function drawFacePan() {
  const tones = ['#7a4a2a', '#6b3f22', '#85532f', '#5e371d'], off = sc.panX * .5;
  for (let by = 0; by < TE; by += 24) for (let bx = -24 - (off % 24); bx < W + 24; bx += 24) {
    const k = ((Math.floor((bx + off) / 24) + by / 24 * 3) % 4 + 4) % 4;
    ctx.fillStyle = tones[k]; ctx.fillRect(Math.round(bx), by, 24, 24);
    ctx.fillStyle = '#3e2412'; ctx.fillRect(Math.round(bx), by, 24, 1); ctx.fillRect(Math.round(bx), by, 1, 24);
  }
  const row = sc.shot === 'rev' ? REV : PAN;
  row.forEach((p, i) => {
    const x = Math.round(sc.shot === 'rev' ? ABH_X + (i - 1) * PAN_GAP : PAN_X0 + i * PAN_GAP - sc.panX);
    if (x < -70 || x > W + 2) return;
    if (p === 'P') drawSprite(sc.pSmile ? PINAAZ_P1_SMILE : PINAAZ_P1, x, FACE_Y, FS, { to: 18, blink: !sc.pSmile && blinking(0) });
    else if (p === 'A') {
      const sh = sc.aShake ? Math.round(Math.sin(T * 60) * (1 + sc.aShakeAmt * 2)) : 0;
      if (sc.headless) drawSprite(ABHIRAJ_D1, x, FACE_Y, FS, { from: 13, to: 18 });
      else {
        drawSprite(ABHIRAJ_D1, x + sh, FACE_Y, FS, { to: 18, blink: blinking(1.3) });
        if (sc.aShake) {
          ctx.fillStyle = `rgba(230,50,50,${.3 + sc.aShakeAmt * .5})`;
          ctx.fillRect(x + sh + 16, FACE_Y + 32, 8, 4); ctx.fillRect(x + sh + 40, FACE_Y + 32, 8, 4);
          ctx.fillStyle = '#9fd3ff'; ctx.fillRect(x + sh + 56, FACE_Y + 12 + (T * 30 % 16 | 0), 4, 5);
        }
      }
    } else drawSprite(p, x, FACE_Y + (p === FAM_KID ? 18 : 0), FS, { blink: blinking(i * .9) });
  });
  // front edge of the table with the sweets sliding past
  ctx.fillStyle = '#5a341c'; ctx.fillRect(0, TE, W, 4);
  ctx.fillStyle = '#b9d0d0'; ctx.fillRect(0, TE - 2, W, 3);
  ctx.fillStyle = '#8a5530'; ctx.fillRect(0, TE + 4, W, H - TE - 4);
  ctx.fillStyle = '#6a3f22'; for (let x = -(sc.panX % 6); x < W; x += 6) ctx.fillRect(Math.round(x), TE + 10, 1, 50); ctx.fillRect(0, TE + 10, W, 1); ctx.fillRect(0, TE + 60, W, 1);
  ctx.fillStyle = '#5a341c'; ctx.fillRect(0, TE + 64, W, H);
  [[60, 'laddoo'], [300, 'gift'], [520, 'thali'], [740, 'bundle']].forEach(([wx, t]) => {
    const x = Math.round(wx - sc.panX); if (x < -40 || x > W) return;
    ctx.save(); ctx.translate(0, TE - 168);
    if (t === 'laddoo') { ctx.fillStyle = '#c99a2e'; ctx.fillRect(x, 160, 40, 6); for (let i = 0; i < 7; i++) { ctx.fillStyle = '#e8892b'; ctx.fillRect(x + 2 + i * 5, 155 - (i % 2) * 2, 4, 4); } ctx.fillStyle = '#d3262b'; ctx.fillRect(x + 18, 150, 4, 12); }
    if (t === 'gift') { ctx.fillStyle = '#e9ddc6'; ctx.fillRect(x, 152, 20, 14); ctx.fillStyle = '#b8862e'; ctx.fillRect(x + 9, 152, 2, 14); }
    if (t === 'thali') { ctx.fillStyle = '#9aa0a6'; ctx.fillRect(x, 161, 30, 5); ctx.fillStyle = '#e8892b'; ctx.fillRect(x + 8, 157, 4, 4); ctx.fillStyle = '#f5c518'; ctx.fillRect(x + 18, 156, 3, 5); }
    if (t === 'bundle') { ctx.fillStyle = '#c8102e'; ctx.fillRect(x, 156, 28, 10); ctx.fillStyle = '#f5c518'; for (let i = 0; i < 28; i += 4) ctx.fillRect(x + i + 1, 159, 2, 2); }
    ctx.restore();
  });
  if (sc.fade > 0) { ctx.fillStyle = `rgba(0,0,0,${sc.fade})`; ctx.fillRect(0, 0, W, H); }
}

SCENES.p1_family = {
  init() { sc.shot = 'top'; sc.panX = 0; sc.fade = 0; backBtn(); run(p1Script); },
  update(dt) {
    if (sc.camShake > 0) { sc.camShake -= dt; cam.sx = (Math.random() - .5) * 8 * sc.camShake; cam.sy = (Math.random() - .5) * 8 * sc.camShake; } else cam.sx = cam.sy = 0;
    if (sc.headless && Math.random() < dt * 8) spawn(ABH_X + 32, FACE_Y + 52, 1, 'smoke', ['#777', '#999', '#555']);
    if (sc.pSmile && sc.shot === 'pan' && Math.random() < dt * 4) spawn(W / 2 + (Math.random() - .5) * 30, FACE_Y + 4, 1, 'spark', ['#fff3a0', '#ffffff', '#ff9ec2'], 20);
  },
  draw() {
    if (sc.shot === 'top') { drawTopView(); if (sc.fade > 0) { ctx.fillStyle = `rgba(0,0,0,${sc.fade})`; ctx.fillRect(0, 0, W, H); } }
    else drawFacePan();
  },
};

async function p1Script() {
  // shot 1: top view, slow push in
  await tween(cam, { z: 1.12 }, 3000, t => t);
  await tween(sc, { fade: 1 }, 400);
  sc.shot = 'pan'; cam.z = 1;
  await tween(sc, { fade: 0 }, 400);
  // shot 2: pan across all the faces, settle on Pinaaz
  await tween(sc, { panX: PAN_END }, 5200, t => t < .85 ? t / .85 * .92 : .92 + (1 - Math.pow(1 - (t - .85) / .15, 2)) * .08);
  await wait(400);
  await tween(cam, { x: W / 2, y: FACE_Y + 28, z: 2.6 }, 1300);
  await wait(400);
  sc.pSmile = true; sfx.sparkle();
  for (let i = 0; i < 4; i++) setTimeout(() => spawn(W / 2 - 18 + i * 11, FACE_Y - 4, 1, 'heart', ['#e0457a', '#ff7aa8']), i * 250);
  await wait(1900);
  // cut across the table to Abhiraj... who can't handle it
  sc.shot = 'rev'; sc.panX = 300; Object.assign(cam, { x: ABH_X + 32, y: FACE_Y + 28, z: 2.6 });
  await wait(500);
  sc.aShake = true; sc.aShakeAmt = 0; sfx.rise();
  await tween(sc, { aShakeAmt: 1 }, 1300, t => t);
  sc.headless = true; sfx.boom(); flash = 1; sc.camShake = .8;
  spawn(ABH_X + 32, FACE_Y + 20, 18, 'brain', ['#f4a6bd', '#d46f8e', '#f9c6d4'], 140);
  spawn(ABH_X + 32, FACE_Y + 20, 14, 'spark', ['#f5c518', '#ff7a2a', '#fff'], 160);
  tween(cam, { x: 120, y: FACE_Y + 30, z: 1.4 }, 700);
  await wait(2000);
  go('p1_brain');
}
/* ---------- brain jigsaw ---------- */
const BRAIN = (() => {
  const bw = 84, bh = 64, cx = 42, cy = 29;
  const owner = new Int8Array(bw * bh).fill(-1), color = [];
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
    const inMain = ((x - cx) / 40) ** 2 + ((y - cy) / 27) ** 2 <= 1 && y < 54;
    const inCereb = ((x - 54) / 13) ** 2 + ((y - 51) / 8) ** 2 <= 1;
    const inStem = x >= 40 && x <= 47 && y >= 48 && y < 63;
    if (!inMain && !inCereb && !inStem) continue;
    const c = x < 28 + 2 * Math.sin(y * .5) ? 0 : x < 56 + 2 * Math.sin(y * .5 + 2) ? 1 : 2;
    const r = y < 30 + 2 * Math.sin(x * .45) ? 0 : 1;
    owner[y * bw + x] = r * 3 + c;
    let col = '#f4a6bd';
    if (inStem && !inMain) col = '#e58aa5';
    else if (inCereb && !inMain) col = (x + y) % 3 ? '#e89ab2' : '#c9607f';
    else if (Math.abs(Math.sin(x * .32 + Math.sin(y * .25) * 2.2) + Math.cos(y * .38 + x * .05)) < .28) col = '#d46f8e';
    else if (y < cy - 14) col = '#f9c6d4';
    if (inMain && (x === cx || x === cx - 1) && y < 50) col = '#b8506f';
    color[y * bw + x] = col;
  }
  const full = document.createElement('canvas'); full.width = bw; full.height = bh;
  const fg = full.getContext('2d');
  const pieces = [];
  for (let i = 0; i < 6; i++) {
    const cv2 = document.createElement('canvas'); cv2.width = bw; cv2.height = bh;
    const g = cv2.getContext('2d');
    let x0 = bw, y0 = bh, x1 = 0, y1 = 0;
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
      if (owner[y * bw + x] !== i) continue;
      const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const nx = x + dx, ny = y + dy; return nx < 0 || ny < 0 || nx >= bw || ny >= bh || owner[ny * bw + nx] !== i; });
      g.fillStyle = edge ? '#7a2e48' : color[y * bw + x]; g.fillRect(x, y, 1, 1);
      fg.fillStyle = color[y * bw + x]; fg.fillRect(x, y, 1, 1);
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
    }
    pieces.push({ cv: cv2, bb: { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 } });
  }
  return { bw, bh, full, pieces };
})();
const BX = 48, BY = 110;

SCENES.p1_brain = {
  init() {
    const spots = [[6, 44], [120, 46], [4, 236], [126, 236], [60, 262], [6, 140]].sort(() => Math.random() - .5);
    sc.pieces = BRAIN.pieces.map((p, i) => ({ ...p, ox: spots[i][0] - (BX + p.bb.x), oy: spots[i][1] - (BY + p.bb.y), placed: false }));
    sc.placed = 0; sc.drag = null;
    hud('Drag his brain back! <b>0/6</b>', '');
    ui.onpointerdown = e => {
      const { x, y } = toCanvas(e);
      for (let i = sc.pieces.length - 1; i >= 0; i--) {
        const p = sc.pieces[i]; if (p.placed) continue;
        const bx = BX + p.ox + p.bb.x, by = BY + p.oy + p.bb.y;
        if (x >= bx - 5 && x <= bx + p.bb.w + 5 && y >= by - 5 && y <= by + p.bb.h + 5) {
          sc.pieces.splice(i, 1); sc.pieces.push(p);
          sc.drag = { p, dx: x - p.ox, dy: y - p.oy }; sfx.pop();
          ui.setPointerCapture && ui.setPointerCapture(e.pointerId);
          return;
        }
      }
    };
    ui.onpointermove = e => { if (!sc.drag) return; const { x, y } = toCanvas(e); sc.drag.p.ox = x - sc.drag.dx; sc.drag.p.oy = y - sc.drag.dy; };
    ui.onpointerup = ui.onpointercancel = () => {
      const d = sc.drag; if (!d) return; sc.drag = null;
      if (Math.hypot(d.p.ox, d.p.oy) < 12) {
        d.p.ox = d.p.oy = 0; d.p.placed = true; sc.placed++; sfx.good();
        spawn(BX + d.p.bb.x + d.p.bb.w / 2, BY + d.p.bb.y + d.p.bb.h / 2, 10, 'spark', ['#fff', '#f5c518', '#f4a6bd']);
        setGoal(`Drag his brain back! <b>${sc.placed}/6</b>`);
        if (sc.placed === 6) run(async () => {
          sfx.knot(); toast('BRAIN REBOOTED!'); flash = .6; sc.done = true;
          await wait(1400); go('p1_meme');
        });
      } else sfx.tap();
    };
  },
  update(dt) { if (!sc.done && Math.random() < dt * 5) spawn(90, 176, 1, 'smoke', ['#666', '#888']); },
  draw() {
    ctx.fillStyle = '#2b1d2e'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { ctx.fillStyle = i % 3 ? '#3d2a42' : '#4d3654'; ctx.fillRect((i * 47) % W, (i * 89) % H, 1, 1); }
    drawSprite(ABHIRAJ_D1, 66, 140, 3, { from: 12 });
    ctx.globalAlpha = sc.done ? 1 : .2 + Math.sin(T * 3) * .05; ctx.drawImage(BRAIN.full, BX, BY); ctx.globalAlpha = 1;
    for (const p of sc.pieces) {
      if (sc.drag && sc.drag.p === p) { ctx.globalAlpha = .3; ctx.fillStyle = '#000'; ctx.drawImage(p.cv, BX + p.ox + 2, BY + p.oy + 3); ctx.globalAlpha = 1; }
      ctx.drawImage(p.cv, Math.round(BX + p.ox), Math.round(BY + p.oy - (sc.drag && sc.drag.p === p ? 2 : 0)));
    }
  },
};

/* ---------- send the meme ---------- */
SCENES.p1_meme = {
  init() { backBtn(); run(p1MemeScript); },
  draw() {
    ctx.drawImage(FAMILY_BG, 0, 0);
    ctx.fillStyle = 'rgba(30,15,10,.35)'; ctx.fillRect(0, 0, W, H);
    drawSprite(ABHIRAJ_D1, 66, 172, 3, { blink: blinking(.5) });
    for (let i = 0; i < 4; i++) {   // dizzy stars
      const a = T * 3 + i * Math.PI / 2;
      ctx.fillStyle = '#f5c518'; ctx.fillRect(90 + Math.cos(a) * 20 - 1, 170 + Math.sin(a) * 5 - 1, 3, 3);
    }
  },
};
async function p1MemeScript() {
  await wait(1200);
  const ph = document.createElement('div'); ph.className = 'phone';
  ph.innerHTML = `<div class="ph-top">● Pinaaz</div><div class="ph-chat"></div>
    <div class="ph-compose"><div class="memeslot"><img src="assets/meme.webp" alt="" onerror="this.parentNode.classList.add('empty')"><span>MEME<br>COMING<br>SOON</span></div>
    <button class="send">SEND ➤</button></div>`;
  ui.appendChild(ph);
  const chat = ph.querySelector('.ph-chat'), slot = ph.querySelector('.memeslot');
  await new Promise(r => ph.querySelector('.send').onclick = r);
  sfx.send();
  const b = document.createElement('div'); b.className = 'bubble me'; b.appendChild(slot.cloneNode(true)); chat.appendChild(b);
  ph.querySelector('.ph-compose').style.visibility = 'hidden';
  const st = document.createElement('div'); st.className = 'ph-status'; st.textContent = 'Delivered ✓'; chat.appendChild(st);
  await wait(3000);   // ...no reply
  completePart(1);
}
