'use strict';
/* ================= DAY 2 · PART 1 — Road to Delhi ================= */
let D2_BATT = 64;   // car battery %, carried across the charger hunt

/* ---------- shared outdoor drawing ---------- */
function drawDaySky(groundY) {
  const cols = ['#7cc0ec', '#92cbef', '#a8d6f2', '#bfe1f5', '#d4ebf7'];
  cols.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(0, i * groundY / 5, W, Math.ceil(groundY / 5) + 1); });
}
function drawHighway(dist, signX, welcome) {
  drawDaySky(230);
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 3; i++) { const x = ((i * 80 - dist * .1) % 260 + 260) % 260 - 40; ctx.fillRect(x, 40 + i * 30, 30, 8); ctx.fillRect(x + 6, 35 + i * 30, 18, 6); }
  // far hills
  for (let x = 0; x < W; x++) { const h = 20 + Math.sin((x + dist * .2) / 25) * 8 + Math.sin((x + dist * .2) / 9) * 3; ctx.fillStyle = '#8fb08a'; ctx.fillRect(x, 200 - h, 1, h + 30); }
  ctx.fillStyle = '#7cbf5a'; ctx.fillRect(0, 200, W, 30);
  // trees
  for (let i = 0; i < 4; i++) {
    const x = ((i * 60 - dist * .6) % 240 + 240) % 240 - 30;
    ctx.fillStyle = '#5a3a20'; ctx.fillRect(x + 8, 196, 4, 28); ctx.fillStyle = '#3f8a3a'; ctx.fillRect(x, 176, 20, 22); ctx.fillStyle = '#56a84e'; ctx.fillRect(x + 3, 172, 14, 8);
  }
  if (signX !== null && signX !== undefined) drawDelhiSign(signX, welcome);
  ctx.fillStyle = '#8a8a8a'; ctx.fillRect(0, 224, W, 6);
  ctx.fillStyle = '#3b3b40'; ctx.fillRect(0, 230, W, 60);
  ctx.fillStyle = '#e8e8e8'; for (let x = -(dist % 40); x < W; x += 40) ctx.fillRect(x, 262, 20, 2);
  ctx.fillStyle = '#6aa84e'; ctx.fillRect(0, 290, W, 30);
}
// green Indian highway sign
function drawDelhiSign(x, welcome) {
  ctx.fillStyle = '#6a6a6a'; ctx.fillRect(x + 8, 150, 4, 76); ctx.fillRect(x + 66, 150, 4, 76);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(x, 112, 78, 44);
  ctx.fillStyle = '#1f7a3a'; ctx.fillRect(x + 2, 114, 74, 40);
  ctx.fillStyle = '#ffffff'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top';
  if (welcome) { ctx.fillText('WELCOME', x + 11, 120); ctx.fillText('TO DELHI', x + 7, 138); return; }
  ctx.fillText('DELHI', x + 8, 120);
  ctx.fillRect(x + 52, 123, 12, 2); ctx.fillRect(x + 60, 120, 2, 8); ctx.fillRect(x + 62, 121, 2, 6); ctx.fillRect(x + 64, 123, 1, 2);
  ctx.fillText('250km', x + 8, 138);
}

/* ---------- cargo ---------- */
function drawSuitcase(x, y) {
  ctx.fillStyle = '#1b2440'; ctx.fillRect(x + 6, y, 10, 3); ctx.fillStyle = '#e8e8e8'; ctx.fillRect(x + 8, y + 1, 6, 1);
  ctx.fillStyle = '#1b2440'; ctx.fillRect(x, y + 3, 22, 24);
  ctx.fillStyle = '#2f3e6b'; ctx.fillRect(x + 1, y + 4, 20, 22);
  ctx.fillStyle = '#24315a'; for (let i = 4; i < 20; i += 5) ctx.fillRect(x + i, y + 4, 1, 22);
  ctx.fillStyle = '#111'; ctx.fillRect(x + 2, y + 27, 3, 3); ctx.fillRect(x + 17, y + 27, 3, 3);
}
function drawCrate(x, y) {   // crate of Himalayan water bottles
  for (let i = 0; i < 6; i++) {
    const bx = x + 2 + (i % 3) * 8, by = y + (i < 3 ? 0 : 2);
    ctx.fillStyle = '#2a7fd4'; ctx.fillRect(bx + 2, by - 2, 3, 2);
    ctx.fillStyle = '#bfe4f7'; ctx.fillRect(bx, by, 7, 12);
    ctx.fillStyle = '#e94a6a'; ctx.fillRect(bx, by + 5, 7, 3);   // label
  }
  ctx.fillStyle = '#2f7a3a'; ctx.fillRect(x, y + 8, 26, 14);
  ctx.fillStyle = '#3f9a4a'; for (let i = 0; i < 26; i += 4) ctx.fillRect(x + i, y + 9, 2, 12);
  ctx.fillStyle = '#245f2d'; ctx.fillRect(x, y + 8, 26, 2); ctx.fillRect(x, y + 20, 26, 2);
}
function drawPurifier(x, y) {   // Coway air purifier: white tower, grey top grille, blue light
  ctx.fillStyle = '#9aa0a6'; ctx.fillRect(x, y, 16, 30);
  ctx.fillStyle = '#f4f4f2'; ctx.fillRect(x + 1, y + 1, 14, 28);
  ctx.fillStyle = '#6f747a'; ctx.fillRect(x + 1, y + 1, 14, 5);
  ctx.fillStyle = '#4a4e54'; for (let i = 2; i < 15; i += 2) ctx.fillRect(x + i, y + 2, 1, 3);
  ctx.fillStyle = '#4fb3ff'; ctx.fillRect(x + 6, y + 9, 4, 2);
  ctx.fillStyle = '#e2e2df'; for (let i = 14; i < 28; i += 3) ctx.fillRect(x + 2, y + i, 12, 1);
}
const CARGO = [
  { name: 'Luggage', w: 22, h: 30, draw: drawSuitcase, hx: 6, hy: 272 },
  { name: 'Himalayan water', w: 26, h: 22, draw: drawCrate, hx: 44, hy: 280 },
  { name: 'Coway purifier', w: 16, h: 30, draw: drawPurifier, hx: 92, hy: 272 },
  { name: 'Mr Potato', w: 28, h: 28, draw: (x, y) => drawSprite(POT_A, x, y + bob(0, 3) * 2, 2, { blink: blinking(.4) }), hx: 132, hy: 274 },
];

/* ---------- loading the boot ---------- */
const LOAD_CX = 34, LOAD_CY = 196, LOAD_S = 3;   // car position/scale in the driveway
function drawDriveway() {
  drawDaySky(254);
  // home
  ctx.fillStyle = '#e8d8c0'; ctx.fillRect(0, 100, W, 154);
  ctx.fillStyle = '#c9b494'; ctx.fillRect(0, 100, W, 4);
  ctx.fillStyle = '#9a6a3a'; ctx.fillRect(10, 150, 30, 56); ctx.fillStyle = '#7a4a24'; ctx.fillRect(12, 152, 26, 54);
  ctx.fillStyle = '#9fd0ee'; ctx.fillRect(70, 130, 40, 30); ctx.fillRect(130, 130, 40, 30);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(89, 130, 2, 30); ctx.fillRect(149, 130, 2, 30);
  // driveway
  ctx.fillStyle = '#a8a8a8'; ctx.fillRect(0, 254, W, H - 254);
  ctx.fillStyle = '#989898'; for (let x = 0; x < W; x += 20) ctx.fillRect(x, 254, 1, H - 254); for (let y = 274; y < H; y += 20) ctx.fillRect(0, y, W, 1);
}
function drawTailgate(x, y, s, open) {
  if (!open) return;
  ctx.fillStyle = '#1a1c20'; ctx.fillRect(x + 3 * s, y + 4 * s, 8 * s, 5 * s);   // open boot
  // lifted tailgate, hinged at the rear of the roof
  for (let i = 0; i <= 14; i++) {
    const px = x + (11 - i * .7) * s, py = y + (2 - i * .9) * s;
    ctx.fillStyle = i < 2 ? '#6f747a' : '#9ea3a8'; ctx.fillRect(Math.round(px), Math.round(py), 3 * s, s + 1);
    if (i > 4 && i < 12) { ctx.fillStyle = '#2f3a46'; ctx.fillRect(Math.round(px + s), Math.round(py), s, s + 1); }
  }
}
SCENES.d2_load = {
  init() {
    D2_BATT = 64;
    sc.items = CARGO.map(c => ({ ...c, x: c.hx, y: c.hy, placed: false }));
    sc.loaded = 0; sc.drag = null; sc.open = true; sc.carX = LOAD_CX; sc.abX = 2; sc.inCar = false;
    hud(`Load the boot <b>0/${CARGO.length}</b>`, 'Drag everything<br>into the boot!', 'select');
    ui.onpointerdown = e => {
      if (sc.loaded >= CARGO.length) return;
      const { x, y } = toCanvas(e);
      for (let i = sc.items.length - 1; i >= 0; i--) {
        const it = sc.items[i]; if (it.placed) continue;
        if (x > it.x - 6 && x < it.x + it.w + 6 && y > it.y - 6 && y < it.y + it.h + 6) {
          sc.items.splice(i, 1); sc.items.push(it); sc.drag = { it, dx: x - it.x, dy: y - it.y }; sfx.pop();
          ui.setPointerCapture && ui.setPointerCapture(e.pointerId); return;
        }
      }
    };
    ui.onpointermove = e => { if (!sc.drag) return; const { x, y } = toCanvas(e); sc.drag.it.x = x - sc.drag.dx; sc.drag.it.y = y - sc.drag.dy; };
    ui.onpointerup = ui.onpointercancel = () => {
      const d = sc.drag; if (!d) return; sc.drag = null;
      const cx = d.it.x + d.it.w / 2, cy = d.it.y + d.it.h / 2;
      if (cx > 10 && cx < LOAD_CX + 16 * LOAD_S && cy > 150 && cy < 250) {
        d.it.placed = true; sc.loaded++; sfx.good(); spawn(LOAD_CX + 6 * LOAD_S, LOAD_CY + 6 * LOAD_S, 10, 'spark', ['#fff', '#f5c518']);
        setGoal(`Load the boot <b>${sc.loaded}/${CARGO.length}</b>`);
        if (d.it.name === 'Mr Potato') sfx.sparkle();
        if (sc.loaded === CARGO.length) run(d2Depart);
      } else { sfx.tap(); d.it.x = d.it.hx; d.it.y = d.it.hy; }
    };
  },
  draw() {
    drawDriveway();
    drawCar(Math.round(sc.carX), LOAD_CY, LOAD_S, sc.carX / 20, sc.inCar ? 'A' : '');
    drawTailgate(Math.round(sc.carX), LOAD_CY, LOAD_S, sc.open);
    if (!sc.inCar) drawSprite(ABHIRAJ_D2, Math.round(sc.abX), 198 + (sc.walking ? bob(0, 8) * 2 : bob(1) * 2), 2, { blink: blinking(1.3) });
    for (const it of sc.items) if (!it.placed) it.draw(Math.round(it.x), Math.round(it.y));
  },
};
async function d2Depart() {
  const hint = ui.querySelector('.hint'); if (hint) hint.remove();
  await wait(500);
  sc.open = false; sfx.door();
  await wait(500);
  sc.walking = true; await tween(sc, { abX: 110 }, 1200, t => t); sc.walking = false;
  sc.inCar = true; sfx.door();
  await wait(600);
  sfx.vroom();
  await tween(sc, { carX: W + 20 }, 1800, t => t * t);
  go('d2_drive');
}

/* ---------- on the highway to Delhi ---------- */
SCENES.d2_drive = {
  init() { sc.dist = 0; sc.signX = W + 60; backBtn('select'); run(async () => { await until(() => sc.signX < -90); await wait(600); go('d2_burger'); }); },
  update(dt) { sc.dist += 90 * dt; if (sc.dist > 120) sc.signX -= 75 * dt; },
  draw() { drawHighway(sc.dist, sc.signX); drawCar(46, 200 + bob(0, 6), 2, sc.dist / 20, 'A'); },
};

/* ---------- burger break... and the battery warning ---------- */
function drawCarInterior(dist, alarm) {
  ctx.fillStyle = '#3a3d42'; ctx.fillRect(0, 0, W, H);
  // side window with the highway rushing past
  ctx.save(); ctx.beginPath(); ctx.rect(8, 30, 164, 100); ctx.clip();
  drawDaySky(110);
  ctx.fillStyle = '#7cbf5a'; ctx.fillRect(8, 105, 164, 25);
  for (let i = 0; i < 5; i++) { const x = ((i * 50 - dist * 1.5) % 250 + 250) % 250 - 30; ctx.fillStyle = '#5a3a20'; ctx.fillRect(x + 8, 92, 4, 20); ctx.fillStyle = '#3f8a3a'; ctx.fillRect(x, 74, 20, 20); }
  for (let x = -(dist * 3 % 60); x < W; x += 60) { ctx.fillStyle = '#ddd'; ctx.fillRect(x, 120, 30, 2); }
  ctx.restore();
  ctx.fillStyle = '#2a2c30'; ctx.fillRect(6, 28, 168, 3); ctx.fillRect(6, 130, 168, 4);
  // headrest + seat
  ctx.fillStyle = '#2a2c30'; ctx.fillRect(44, 78, 76, 110); ctx.fillStyle = '#34373c'; ctx.fillRect(48, 82, 68, 104);
  // dashboard
  ctx.fillStyle = '#22252a'; ctx.fillRect(0, 232, W, H - 232);
  ctx.fillStyle = '#2e3238'; ctx.fillRect(0, 232, W, 4);
  // screen with battery read-out
  const red = alarm && Math.floor(T * 4) % 2;
  ctx.fillStyle = '#0d1a24'; ctx.fillRect(46, 248, 88, 36);
  ctx.fillStyle = red ? '#e8473a' : alarm ? '#7a1f18' : '#6fbf5a';
  ctx.fillRect(56, 258, 30, 14); ctx.fillRect(86, 262, 3, 6);
  ctx.fillStyle = '#0d1a24'; ctx.fillRect(58, 260, 26, 10);
  ctx.fillStyle = red ? '#e8473a' : alarm ? '#7a1f18' : '#6fbf5a'; ctx.fillRect(58, 260, Math.max(1, Math.round(26 * D2_BATT / 100)), 10);
  ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top'; ctx.fillText(D2_BATT + '%', 94, 261);
  // steering wheel
  ctx.strokeStyle = '#15171a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(150, 250, 34, Math.PI * .95, Math.PI * 1.75); ctx.stroke();
}
SCENES.d2_burger = {
  init() { sc.dist = 0; sc.bites = 0; sc.alarm = false; sc.dropY = 0; backBtn('select'); run(d2BurgerScript); },
  update(dt) {
    sc.dist += 60 * dt;
    if (sc.alarm && Math.random() < dt * 6) spawn(118, 110, 1, 'spark', ['#9fd3ff'], 10);
  },
  draw() {
    drawCarInterior(sc.dist, sc.alarm);
    const ax = 50, ay = 92 + (sc.alarm ? Math.round(Math.sin(T * 50)) : bob(0, 2));
    drawSprite(ABHIRAJ_D2, ax, ay, 4, { to: 18, blink: !sc.alarm && blinking(1.3) });
    ctx.fillStyle = '#26282c'; for (let i = 0; i < 30; i++) ctx.fillRect(ax + 44 - i, ay + 52 + i, 4, 3);   // seat belt
    if (sc.alarm) { ctx.fillStyle = '#9fd3ff'; ctx.fillRect(ax + 56, ay + 10 + (T * 30 % 14 | 0), 4, 5); ctx.fillStyle = '#d3262b'; ctx.fillRect(ax + 28, ay - 22, 6, 12); ctx.fillRect(ax + 28, ay - 7, 6, 4); }
    // burger in hand, at his mouth
    if (sc.bites < 4) {
      const bx = ax + 34, by = ay + 34 + sc.dropY;
      ctx.fillStyle = '#c8102e'; ctx.fillRect(bx - 2, by + 14, 34, 14); ctx.fillStyle = '#f5c518'; ctx.fillRect(bx - 2, by + 18, 34, 2);
      const bitten = modRows(BURGER, (c, x, y) => x < sc.bites * 2 + (y === 0 || y === 7 ? 1 : 0) && y < 7 ? '.' : c);
      drawSprite(bitten, bx, by, 3);
      ctx.fillStyle = '#c98f6b'; ctx.fillRect(bx + 8, by + 22, 18, 10);
    }
    if (sc.alarm && Math.floor(T * 4) % 2) { ctx.fillStyle = 'rgba(232,71,58,.18)'; ctx.fillRect(0, 0, W, H); }
  },
};
async function d2BurgerScript() {
  await wait(900);
  for (let i = 0; i < 3; i++) { await wait(800); sc.bites++; sfx.pop(); spawn(92, 132, 5, 'spark', ['#d9963f', '#5fae3a'], 40); }
  await wait(700);
  sc.alarm = true; D2_BATT = 7;
  for (let i = 0; i < 6; i++) setTimeout(() => state === 'd2_burger' && beep(i % 2 ? 660 : 880, .18, 'square', .06), i * 260);
  const al = document.createElement('div'); al.className = 'alert'; al.innerHTML = '⚠ LOW BATTERY<br><b>7%</b><br><span>Find a charger!</span>';
  ui.appendChild(al);
  tween(sc, { dropY: 80 }, 600, t => t * t);
  await wait(2800);
  go('d2_charger', 1);
}

/* ---------- the charger hunt ---------- */
const STATIONS = ['EV POINT', 'CHARGE HUB', 'VOLT STOP', 'POWER UP'];
function drawStation(x, n, working) {
  ctx.fillStyle = '#d8d8d8'; ctx.fillRect(x, 120, 120, 8);
  ctx.fillStyle = '#2f8f4e'; ctx.fillRect(x, 128, 120, 6);
  ctx.fillStyle = '#888'; ctx.fillRect(x + 6, 134, 4, 92); ctx.fillRect(x + 110, 134, 4, 92);
  ctx.fillStyle = '#ffffff'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top';
  ctx.fillStyle = '#1b1b1b'; ctx.fillRect(x + 10, 104, 100, 16); ctx.fillStyle = '#9fe870'; ctx.fillText(STATIONS[n - 1], x + 60 - STATIONS[n - 1].length * 4, 108);
  // charger pillar
  ctx.fillStyle = '#2f8f4e'; ctx.fillRect(x + 84, 170, 18, 56); ctx.fillStyle = '#e8efe8'; ctx.fillRect(x + 86, 172, 14, 52);
  ctx.fillStyle = working === false ? '#e8473a' : '#0d1a24'; ctx.fillRect(x + 88, 176, 10, 8);
  ctx.fillStyle = '#333'; ctx.fillRect(x + 92, 190, 4, 18);
}
SCENES.d2_charger = {
  init(n) {
    sc.n = n; sc.carX = -100; sc.dist = 0;
    hud(`Charger ${n}/4 · <b>${D2_BATT}%</b>`, '', 'select');
    run(async () => { sfx.vroom(); await tween(sc, { carX: 26 }, 1600, t => 1 - (1 - t) * (1 - t)); await wait(500); go('d2_puzzle', n); });
  },
  update(dt) { sc.dist += (sc.carX < 20 ? 60 : 0) * dt; },
  draw() { drawHighway(sc.dist); drawStation(50, sc.n); drawCar(Math.round(sc.carX), 200, 2, sc.carX / 10, 'A'); },
};

/* ---------- connector puzzle: rotate tiles to route power to the plug ---------- */
const NB = [[-1, 0, 1, 4], [0, 1, 2, 8], [1, 0, 4, 1], [0, -1, 8, 2]];   // dr, dc, bit, opposite bit (N E S W)
const rotCW = m => ((m << 1) | (m >> 3)) & 15;
function genPuzzle(N) {
  for (;;) {
    const grid = Array.from({ length: N * N }, () => 0), seen = new Set();
    const r0 = Math.random() * N | 0; let r = r0, c = 0; const path = [[r, c]]; seen.add(r * N + c);
    while (true) {
      const opts = [];
      if (c < N - 1) opts.push([0, 1], [0, 1]);
      if (r > 0 && !seen.has((r - 1) * N + c)) opts.push([-1, 0]);
      if (r < N - 1 && !seen.has((r + 1) * N + c)) opts.push([1, 0]);
      if (c === N - 1 && (!opts.length || Math.random() < .5)) break;
      if (!opts.length) break;
      const [dr, dc] = opts[Math.random() * opts.length | 0];
      r += dr; c += dc; path.push([r, c]); seen.add(r * N + c);
    }
    if (c !== N - 1 || path.length < N + 1) continue;
    for (let i = 0; i < path.length - 1; i++) {
      const [ra, ca] = path[i], [rb, cb] = path[i + 1];
      const k = NB.findIndex(([dr, dc]) => dr === rb - ra && dc === cb - ca);
      grid[ra * N + ca] |= NB[k][2]; grid[rb * N + cb] |= NB[k][3];
    }
    grid[path[0][0] * N] |= 8; grid[r * N + N - 1] |= 2;
    const decoys = [5, 10, 3, 6, 12, 9, 7, 14];
    for (let i = 0; i < N * N; i++) if (!grid[i]) grid[i] = decoys[Math.random() * decoys.length | 0];
    const sol = grid.slice();   // the solved layout (handy for testing)
    for (let i = 0; i < N * N; i++) { const k = Math.random() * 4 | 0; for (let j = 0; j < k; j++) grid[i] = rotCW(grid[i]); }
    const pz = { N, grid, r0, r1: r, sol };
    if (!powered(pz).solved) return pz;
  }
}
function powered(pz) {
  const { N, grid, r0, r1 } = pz, on = new Set();
  if (grid[r0 * N] & 8) {
    const q = [r0 * N]; on.add(r0 * N);
    while (q.length) {
      const i = q.shift(), r = i / N | 0, c = i % N;
      for (const [dr, dc, bit, opp] of NB) {
        const nr = r + dr, nc = c + dc;
        if (!(grid[i] & bit) || nr < 0 || nc < 0 || nr >= N || nc >= N) continue;
        const j = nr * N + nc; if (!(grid[j] & opp) || on.has(j)) continue;
        on.add(j); q.push(j);
      }
    }
  }
  return { on, solved: on.has(r1 * N + N - 1) && (grid[r1 * N + N - 1] & 2) };
}
const FAILS = { 1: ['ERROR: OFFLINE', 'CHARGER OFFLINE!'], 2: ['FAULT!!', 'SHORT CIRCUIT!'], 3: ['OUT OF ORDER', 'OUT OF ORDER!'] };
SCENES.d2_puzzle = {
  init(n) {
    sc.n = n; sc.pz = genPuzzle(n < 4 ? 3 : 4); sc.on = powered(sc.pz).on; sc.status = 'CONNECT POWER'; sc.busy = false; sc.flash = -1; sc.bad = false;
    const N = sc.pz.N; sc.C = N === 3 ? 40 : 34; sc.gx = Math.round((W - N * sc.C) / 2); sc.gy = 118;
    hud(`Charger ${n}/4 · <b>${D2_BATT}%</b>`, 'Tap the connectors to<br>rotate them. Power the plug!', 'select');
    ui.onpointerdown = e => {
      if (sc.busy) return;
      const { x, y } = toCanvas(e), N = sc.pz.N;
      const c = Math.floor((x - sc.gx) / sc.C), r = Math.floor((y - sc.gy) / sc.C);
      if (r < 0 || c < 0 || r >= N || c >= N) return;
      const i = r * N + c; sc.pz.grid[i] = rotCW(sc.pz.grid[i]); sc.flash = i; sc.flashT = .12; sfx.tap(r + c);
      const p = powered(sc.pz); sc.on = p.on;
      if (p.solved) run(d2PuzzleSolved);
    };
  },
  update(dt) { if (sc.flashT > 0) sc.flashT -= dt; },
  draw() {
    // the charger's casing fills the screen
    ctx.fillStyle = '#cfd8cf'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#2f8f4e'; ctx.fillRect(10, 40, 160, 262);
    ctx.fillStyle = '#e8efe8'; ctx.fillRect(14, 44, 152, 254);
    ctx.fillStyle = '#0d1a24'; ctx.fillRect(24, 54, 132, 40);
    ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top';
    ctx.fillStyle = sc.bad ? (Math.floor(T * 4) % 2 ? '#e8473a' : '#7a1f18') : '#9fe870';
    ctx.fillText(STATIONS[sc.n - 1], 90 - STATIONS[sc.n - 1].length * 4, 62);
    ctx.fillText(sc.status, 90 - sc.status.length * 4, 78);
    const { N, grid, r0, r1 } = sc.pz, C = sc.C, gx = sc.gx, gy = sc.gy, t = Math.max(3, C / 5 | 0);
    ctx.fillStyle = '#1d2a24'; ctx.fillRect(gx - 4, gy - 4, N * C + 8, N * C + 8);
    // power source and plug
    ctx.fillStyle = '#f5c518'; ctx.fillRect(gx - 16, gy + r0 * C + C / 2 - 8, 10, 16);
    ctx.fillStyle = '#1d2a24'; ctx.fillRect(gx - 13, gy + r0 * C + C / 2 - 5, 3, 5); ctx.fillRect(gx - 12, gy + r0 * C + C / 2, 3, 5);
    const lit = sc.on.has(r1 * N + N - 1) && (grid[r1 * N + N - 1] & 2);
    ctx.fillStyle = lit ? '#6fbf5a' : '#6a6a6a'; ctx.fillRect(gx + N * C + 6, gy + r1 * C + C / 2 - 8, 10, 16);
    ctx.fillStyle = '#1d2a24'; ctx.fillRect(gx + N * C + 9, gy + r1 * C + C / 2 - 4, 2, 3); ctx.fillRect(gx + N * C + 9, gy + r1 * C + C / 2 + 1, 2, 3);
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const i = r * N + c, x = gx + c * C, y = gy + r * C, m = grid[i], on = sc.on.has(i);
      ctx.fillStyle = sc.flash === i && sc.flashT > 0 ? '#3e5a4c' : '#2a3a32'; ctx.fillRect(x + 1, y + 1, C - 2, C - 2);
      const col = on ? '#f5d020' : '#7d8a84', cx = x + C / 2 - t / 2, cy = y + C / 2 - t / 2;
      ctx.fillStyle = col; ctx.fillRect(cx, cy, t, t);
      if (m & 1) ctx.fillRect(cx, y, t, C / 2);
      if (m & 4) ctx.fillRect(cx, y + C / 2, t, C / 2);
      if (m & 8) ctx.fillRect(x, cy, C / 2, t);
      if (m & 2) ctx.fillRect(x + C / 2, cy, C / 2, t);
    }
  },
};
async function d2PuzzleSolved() {
  sc.busy = true; sc.status = 'CONNECTING...'; sfx.good();
  await wait(1000);
  if (sc.n < 4) {
    const [screen, msg] = FAILS[sc.n]; sc.status = screen; sc.bad = true; sfx.miss(); toast(msg, true);
    if (sc.n === 2) { sfx.boom(); flash = .5; spawn(150, 170, 16, 'spark', ['#f5c518', '#ff7a2a', '#fff'], 120); for (let i = 0; i < 6; i++) spawn(150, 170, 1, 'smoke', ['#666']); }
    D2_BATT = Math.max(1, D2_BATT - 2);
    await wait(2000);
    go('d2_charger', sc.n + 1);
  } else {
    sc.status = 'CHARGING!'; sfx.win(); toast('IT WORKS!');
    await wait(1400);
    go('d2_charge');
  }
}

/* ---------- finally: charging to 90% ---------- */
SCENES.d2_charge = {
  init() {
    sc.plug = true; sc.carX = 26; sc.dist = 0;
    backBtn('select');
    run(async () => {
      await wait(500);
      const t0 = D2_BATT; sc.b = t0;
      await tween(sc, { b: 90 }, 4500, t => t);
      sfx.ding(); toast('90%! LET\'S GO!');
      await wait(1300);
      sc.plug = false; sfx.door(); await wait(500);
      sfx.vroom(); await tween(sc, { carX: W + 20 }, 1800, t => t * t);
      completePart(1, 2);
    });
  },
  update(dt) {
    if (sc.b !== undefined) D2_BATT = Math.round(sc.b);
    if (sc.plug && Math.random() < dt * 10) spawn(130 + Math.random() * 6, 210, 1, 'spark', ['#f5d020', '#fff'], 20);
  },
  draw() {
    drawHighway(sc.dist); drawStation(50, 4, true);
    drawCar(Math.round(sc.carX), 200, 2, sc.carX / 10, 'A');
    if (sc.plug) {   // cable from the pillar to the charge port behind the front badge
      ctx.fillStyle = '#1b1b1b';
      for (let i = 0; i <= 20; i++) { const t = i / 20, x = 144 - (144 - 118) * t, y = 200 + Math.sin(t * Math.PI) * 14; ctx.fillRect(Math.round(x), Math.round(y), 3, 3); }
    }
    // big battery meter
    const b = D2_BATT, x = 44, y = 50;
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(x, y, 86, 40); ctx.fillRect(x + 86, y + 12, 6, 16);
    ctx.fillStyle = '#0d1a24'; ctx.fillRect(x + 3, y + 3, 80, 34);
    ctx.fillStyle = b < 20 ? '#e8473a' : b < 60 ? '#f5a623' : '#6fbf5a'; ctx.fillRect(x + 3, y + 3, Math.round(80 * b / 100), 34);
    ctx.fillStyle = '#ffffff'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top'; ctx.fillText(b + '%', x + 43 - String(b + '%').length * 4, y + 16);
  },
};
