'use strict';
/* ================= DAY 1 · PART 2 — Fries Date ================= */

// heads: which people show in the front window ('A' Abhiraj, 'P' Pinaaz)
function drawCar(x, y, s = 2, wheelT = 0, heads = 'AP', sprite = CAR) {
  drawSprite(sprite, x, y, s);
  // heads in the front window: Abhiraj (driving) + Pinaaz
  const hx = (cx, cy, hair, skin, beard) => {
    ctx.fillStyle = hair; ctx.fillRect(x + cx * s, y + cy * s, 4 * s, 2 * s); ctx.fillRect(x + cx * s, y + (cy + 2) * s, 2 * s, 3 * s);
    ctx.fillStyle = skin; ctx.fillRect(x + (cx + 2) * s, y + (cy + 2) * s, 2 * s, 2 * s);
    if (beard) { ctx.fillStyle = beard; ctx.fillRect(x + (cx + 2) * s, y + (cy + 4) * s, 2 * s, 1 * s); }
  };
  if (heads.includes('A')) hx(25, 3, '#16100f', '#c98f6b', '#1f1512');
  if (heads.includes('P')) hx(29, 3, '#1b1215', '#d9a07c');
  // spinning wheel spokes
  for (const wx of [11, 37]) {
    const a = wheelT * 8;
    ctx.fillStyle = '#555a60';
    ctx.fillRect(x + (wx + Math.round(Math.cos(a) * 2)) * s, y + (15 + Math.round(Math.sin(a) * 2)) * s, s, s);
  }
}

const SKY = (() => {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const cols = ['#2d2a5a', '#4a3a78', '#7a4a8a', '#c0608a', '#f08a7a', '#f7b87a'];
  for (let i = 0; i < 6; i++) { g.fillStyle = cols[i]; g.fillRect(0, i * 34, W, i === 5 ? 80 : 34); }
  g.fillStyle = '#fff7d0'; g.fillRect(130, 120, 14, 14); g.fillStyle = '#ffe9a0'; g.fillRect(128, 122, 18, 10);
  return c;
})();
const SKYLINE = Array.from({ length: 12 }, (_, i) => ({ x: i * 18, w: 12 + (rnd() * 8 | 0), h: 30 + (rnd() * 50 | 0) }));

SCENES.p2_drive = {
  init() { sc.dist = 0; sc.speed = 90; sc.bx = null; backBtn(); sfx.vroom(); run(p2DriveScript); },
  update(dt) {
    if (sc.bx !== null) {
      sc.bx -= sc.speed * dt;
      if (sc.bx <= 70) { sc.bx = 70; sc.speed = 0; } else sc.speed = Math.max(22, Math.min(90, (sc.bx - 70) * 1.4));
    }
    sc.dist += sc.speed * dt;
  },
  draw() {
    ctx.drawImage(SKY, 0, 0);
    // skyline (far)
    for (const b of SKYLINE) {
      const x = ((b.x - sc.dist * .15) % 216 + 216) % 216 - 18;
      ctx.fillStyle = '#3a2a50'; ctx.fillRect(x, 210 - b.h, b.w, b.h);
      ctx.fillStyle = '#f5d36b'; for (let wy = 214 - b.h; wy < 204; wy += 7) for (let wx = 2; wx < b.w - 2; wx += 4) if ((wx * 7 + wy) % 5 < 2) ctx.fillRect(x + wx, wy, 2, 2);
    }
    // street lamps + trees (mid)
    for (let i = 0; i < 4; i++) {
      const x = ((i * 60 - sc.dist * .6) % 240 + 240) % 240 - 30;
      if (i % 2) { ctx.fillStyle = '#2a3a2a'; ctx.fillRect(x + 4, 196, 4, 28); ctx.fillStyle = '#3f6b3a'; ctx.fillRect(x - 4, 180, 20, 18); ctx.fillStyle = '#4f8248'; ctx.fillRect(x - 2, 178, 14, 6); }
      else { ctx.fillStyle = '#444'; ctx.fillRect(x + 6, 176, 2, 48); ctx.fillRect(x + 6, 176, 8, 2); ctx.fillStyle = '#ffe9a0'; ctx.fillRect(x + 12, 178, 4, 2); }
    }
    // café building arrives
    if (sc.bx !== null) drawCafeFront(sc.bx);
    // road
    ctx.fillStyle = '#8a8a8a'; ctx.fillRect(0, 224, W, 6);
    ctx.fillStyle = '#3b3b40'; ctx.fillRect(0, 230, W, 60);
    ctx.fillStyle = '#e8e8e8'; for (let x = -(sc.dist % 40); x < W; x += 40) ctx.fillRect(x, 262, 20, 2);
    ctx.fillStyle = '#3f6b3a'; ctx.fillRect(0, 290, W, 30);
    const by = sc.speed > 0 ? bob(0, 6) : 0;
    drawCar(46, 200 + by, 2, sc.dist / 20);
  },
};
function drawCafeFront(x) {
  ctx.fillStyle = '#b5603e'; ctx.fillRect(x, 120, 100, 104);
  ctx.fillStyle = '#9a4e30'; for (let y = 124; y < 224; y += 6) for (let bx = (y / 6 % 2) * 6; bx < 100; bx += 12) ctx.fillRect(x + bx, y, 1, 5);
  for (let i = 0; i < 10; i++) { ctx.fillStyle = i % 2 ? '#f3ead8' : '#c8102e'; ctx.fillRect(x + i * 10, 150, 10, 10); }
  ctx.fillStyle = '#ffd98a'; ctx.fillRect(x + 8, 166, 30, 30); ctx.fillRect(x + 62, 166, 30, 30);
  ctx.fillStyle = '#4a2e1c'; ctx.fillRect(x + 42, 170, 16, 54); ctx.fillStyle = '#f5c518'; ctx.fillRect(x + 54, 196, 2, 2);
  ctx.fillStyle = '#2a170d'; ctx.fillRect(x + 20, 126, 60, 18);
  ctx.fillStyle = '#ffe9a0'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top'; ctx.fillText('CAPER', x + 30, 131);
}
async function p2DriveScript() {
  await wait(2500);
  sc.bx = W + 10;
  await until(() => sc.speed === 0);
  await wait(800);
  go('p2_order');
}

/* ---------- ordering ---------- */
SCENES.p2_order = {
  init() { backBtn(); run(async () => {
    await wait(400);
    await dialog([{ who: 'Abhiraj', text: 'F-f-fries, please!' }]);
    go('p2_fries');
  }); },
  draw() {
    ctx.drawImage(BG, 0, 0);
    drawPair(24, 70, 40, 2, true);
    drawSprite(WAITER, 128, 40 + bob(.5) * 2, 2, { blink: blinking(.8) });
    ctx.fillStyle = '#fff'; ctx.fillRect(150, 70, 8, 10); ctx.fillStyle = '#999'; ctx.fillRect(151, 72, 6, 1); ctx.fillRect(151, 75, 6, 1);
    ctx.fillStyle = '#5a341c'; ctx.fillRect(0, 94, W, 4);
    ctx.fillStyle = '#8a5530'; ctx.fillRect(0, 98, W, H - 98);
    ctx.fillStyle = '#a5683c'; ctx.fillRect(0, 98, W, 2);
    for (let y = 112; y < H; y += 22) { ctx.fillStyle = '#74441f'; ctx.fillRect(0, y, W, 1); }
    if (sc.speaker === 'Abhiraj') { ctx.fillStyle = '#9fd3ff'; ctx.fillRect(98, 46 + (T * 20 % 8 | 0), 2, 3); }
  },
};

/* ---------- fries vs nerves ---------- */
const FRY_GOAL = 8, PCX = 90, PCY = 156, PR = 64;
function newFry(list) {
  const dirs = [[1, 0], [0, 1], [1, 1], [1, -1]];
  for (let k = 0; k < 40; k++) {
    const a = Math.random() * Math.PI * 2, r = Math.random() * 46;
    const f = { x: PCX + Math.cos(a) * r, y: PCY + Math.sin(a) * r, d: dirs[Math.random() * 4 | 0], len: 9 + (Math.random() * 5 | 0) };
    if (list.every(o => Math.hypot(o.x - f.x, o.y - f.y) > 11)) return f;
  }
  return { x: PCX, y: PCY, d: [1, 0], len: 10 };
}
SCENES.p2_fries = {
  init() {
    sc.fries = []; for (let i = 0; i < 14; i++) sc.fries.push(newFry(sc.fries));
    Object.assign(sc, { n: .25, got: 0, breath: false, arm: 0, ax: 0, ay: 0, hb: 0, busy: false, shx: 0, shy: 0 });
    hud(`Grab the fries <b>0/${FRY_GOAL}</b>`, '');
    const br = document.createElement('button'); br.className = 'breathe'; br.innerHTML = 'HOLD TO<br>BREATHE';
    br.onpointerdown = e => { e.stopPropagation(); sc.breath = true; br.classList.add('on'); };
    br.onpointerup = br.onpointerleave = br.onpointercancel = () => { sc.breath = false; br.classList.remove('on'); };
    ui.appendChild(br);
    const nv = document.createElement('div'); nv.className = 'nerves'; nv.innerHTML = '<span>NERVES</span><div class="nbar"><i></i></div>';
    ui.appendChild(nv); sc.nbar = nv.querySelector('i');
    ui.onpointerdown = e => {
      if (sc.busy || sc.breath) return;
      const { x, y } = toCanvas(e);
      sc.arm = .25; sc.ax = x; sc.ay = y;
      let best = null, bd = 7;
      for (const f of sc.fries) {
        const hx = f.d[0] * f.len / 2, hy = f.d[1] * f.len / 2;
        const x1 = f.x - hx + sc.shx, y1 = f.y - hy + sc.shy, x2 = f.x + hx + sc.shx, y2 = f.y + hy + sc.shy;
        const L2 = (x2 - x1) ** 2 + (y2 - y1) ** 2, t = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / L2));
        const d = Math.hypot(x - (x1 + t * (x2 - x1)), y - (y1 + t * (y2 - y1)));
        if (d < bd) { bd = d; best = f; }
      }
      if (!best) { sc.n = Math.min(1, sc.n + .07); sfx.tap(); return; }
      if (Math.random() < Math.max(0, (sc.n - .45) * 1.5)) {
        Object.assign(best, newFry(sc.fries.filter(o => o !== best)));
        sc.n = Math.min(1, sc.n + .08); sfx.miss(); toast('FUMBLE!', true); return;
      }
      sc.fries.splice(sc.fries.indexOf(best), 1); sc.got++; sfx.good();   // grabbing a fry does not calm the nerves; only breathing does
      spawn(best.x + sc.shx, best.y + sc.shy, 6, 'spark', ['#f7d36b', '#fff']);
      setGoal(`Grab the fries <b>${sc.got}/${FRY_GOAL}</b>`);
      if (sc.got >= FRY_GOAL) run(async () => {
        sc.busy = true; toast('YUM!'); sfx.win(); await wait(1800);
        completePart(2);
      });
    };
  },
  update(dt) {
    if (!sc.busy) sc.n = Math.max(0, Math.min(1, sc.n + (sc.breath ? -.45 : .085) * dt));
    const a = sc.n * sc.n * 7;
    sc.shx = Math.sin(T * 37) * a + (Math.random() - .5) * a * .6;
    sc.shy = Math.cos(T * 29) * a + (Math.random() - .5) * a * .6;
    if (sc.arm > 0) sc.arm -= dt;
    sc.hb -= dt; if (sc.hb <= 0) { sc.hb = 1.1 - sc.n * .7; sfx.heart(); sc.pulse = .12; }
    if (sc.pulse > 0) sc.pulse -= dt;
    if (sc.nbar) { sc.nbar.style.width = (sc.n * 100) + '%'; sc.nbar.style.background = sc.n > .66 ? '#e8473a' : sc.n > .33 ? '#f5a623' : '#6fbf5a'; }
  },
  draw() {
    ctx.fillStyle = '#8a5530'; ctx.fillRect(0, 0, W, H);
    for (let y = 8; y < H; y += 22) { ctx.fillStyle = '#74441f'; ctx.fillRect(0, y, W, 1); }
    const ox = Math.round(sc.shx), oy = Math.round(sc.shy);
    // ketchup + plate
    ctx.fillStyle = '#ddd'; ctx.fillRect(140 + ox, 238 + oy, 26, 18); ctx.fillStyle = '#b5121b'; ctx.fillRect(143 + ox, 241 + oy, 20, 12);
    for (let y = -PR; y <= PR; y++) {
      const w = Math.floor(Math.sqrt(PR * PR - y * y));
      ctx.fillStyle = Math.abs(y) > PR - 3 || w < 3 ? '#cfc8bc' : '#f4f1ea'; ctx.fillRect(PCX - w + ox, PCY + y + oy, w * 2, 1);
      const w2 = Math.floor(Math.sqrt(Math.max(0, (PR - 10) ** 2 - y * y)));
      if (w2) { ctx.fillStyle = '#e8e3d8'; ctx.fillRect(PCX - w2 + ox, PCY + y + oy, 1, 1); ctx.fillRect(PCX + w2 + ox, PCY + y + oy, 1, 1); }
    }
    for (const f of sc.fries) {
      for (let pass = 0; pass < 2; pass++) for (let i = 0; i < f.len; i++) {
        const px = Math.round(f.x + f.d[0] * (i - f.len / 2)) + ox, py = Math.round(f.y + f.d[1] * (i - f.len / 2)) + oy;
        if (pass === 0) { ctx.fillStyle = '#c98a2a'; ctx.fillRect(px - 1, py - 1, 4, 4); }
        else { ctx.fillStyle = i === 0 || i === f.len - 1 ? '#d9a040' : '#f7d36b'; ctx.fillRect(px, py, 2, 2); }
      }
    }
    // reaching arm
    if (sc.arm > 0) {
      const sx = 150, sy = H + 4, steps = 30;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps, x = sx + (sc.ax - sx) * t, y = sy + (sc.ay - sy) * t;
        ctx.fillStyle = t > .8 ? '#d9a07c' : '#efe6d2'; ctx.fillRect(Math.round(x) - 4, Math.round(y) - 4, 9, 9);
      }
      ctx.fillStyle = '#d9a07c'; ctx.fillRect(Math.round(sc.ax) - 3, Math.round(sc.ay) - 5, 6, 6);
    }
    // heartbeat vignette
    if (sc.pulse > 0 && sc.n > .5) { ctx.fillStyle = `rgba(200,30,40,${(sc.n - .5) * .5})`; ctx.fillRect(0, 0, W, 4); ctx.fillRect(0, H - 4, W, 4); ctx.fillRect(0, 0, 4, H); ctx.fillRect(W - 4, 0, 4, H); }
    if (sc.breath) { ctx.fillStyle = 'rgba(160,210,255,.12)'; ctx.fillRect(0, 0, W, H); }
  },
};
