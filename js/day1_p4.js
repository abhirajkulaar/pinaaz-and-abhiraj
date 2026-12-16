'use strict';
/* ================= DAY 1 · PART 4 — Lost Potato ================= */
const GROUND = 250, RUN_LEN = 1100, EXIT_X = 800, RUN_SPEED = 85;

function drawSofa(x) {
  ctx.fillStyle = '#3a2414'; ctx.fillRect(x + 6, 242, 5, 8); ctx.fillRect(x + 100, 242, 5, 8);
  ctx.fillStyle = '#b8a888'; ctx.fillRect(x + 9, 174, 94, 44);
  ctx.fillStyle = '#efe4d0'; ctx.fillRect(x + 10, 176, 92, 42);
  ctx.fillStyle = '#d9cbb0'; ctx.fillRect(x + 40, 178, 1, 38); ctx.fillRect(x + 71, 178, 1, 38);
  ctx.fillStyle = '#f8f0e2'; ctx.fillRect(x + 10, 176, 92, 2);
  ctx.fillStyle = '#e6d9c2'; ctx.fillRect(x + 6, 216, 100, 16);
  ctx.fillStyle = '#d4c4a8'; ctx.fillRect(x + 6, 230, 100, 12);
  ctx.fillStyle = '#e9dcc6'; ctx.fillRect(x, 198, 14, 44); ctx.fillRect(x + 98, 198, 14, 44);
  ctx.fillStyle = '#f8f0e2'; ctx.fillRect(x, 198, 14, 3); ctx.fillRect(x + 98, 198, 14, 3);
  ctx.fillStyle = '#c9b99c'; ctx.fillRect(x + 12, 198, 2, 44); ctx.fillRect(x + 98, 198, 2, 44);
}
function drawRunBG(dist) {
  const split = Math.max(0, Math.min(W, EXIT_X - dist));
  if (split > 0) {
    ctx.fillStyle = '#efe3cf'; ctx.fillRect(0, 0, split, GROUND);
    ctx.fillStyle = '#a87a4a'; ctx.fillRect(0, 204, split, 46);
    ctx.fillStyle = '#8f6439'; ctx.fillRect(0, 204, split, 2);
    for (let x = -(dist % 20); x < split; x += 20) ctx.fillRect(x, 206, 1, 44);
    for (let wx = Math.floor(dist / 160) * 160 + 60; wx < dist + W; wx += 160) {   // picture frames
      const x = wx - dist; if (x > split - 26 || wx > EXIT_X - 60) continue;
      ctx.fillStyle = '#4a2e1c'; ctx.fillRect(x, 100, 26, 20);
      ctx.fillStyle = ['#9fc8e8', '#f2c14e', '#d6457a'][(wx / 160 | 0) % 3]; ctx.fillRect(x + 3, 103, 20, 14);
      ctx.fillStyle = '#3f6b3a'; ctx.fillRect(x + 3, 112, 20, 5);
    }
    ctx.fillStyle = '#d8cdbd'; ctx.fillRect(0, GROUND, split, H - GROUND);
    ctx.fillStyle = '#c4b8a6'; ctx.fillRect(0, GROUND, split, 1);
    for (let x = -(dist % 30); x < split; x += 30) ctx.fillRect(x, GROUND, 1, H - GROUND);
    ctx.fillRect(0, GROUND + 24, split, 1);
  }
  if (split < W) {
    ctx.fillStyle = '#9fd0ee'; ctx.fillRect(split, 0, W - split, GROUND);
    ctx.fillStyle = '#ffffff'; for (let i = 0; i < 3; i++) { const x = ((i * 90 - dist * .2) % 270 + 270) % 270 - 40; if (x + 30 > split) { ctx.fillRect(Math.max(split, x), 60 + i * 25, 30, 8); ctx.fillRect(Math.max(split, x + 6), 55 + i * 25, 18, 6); } }
    ctx.fillStyle = '#7cbf5a'; ctx.fillRect(split, 190, W - split, GROUND - 190);
    for (let wx = EXIT_X + 80; wx < RUN_LEN + 400; wx += 110) {
      const x = wx - dist; if (x < split - 10 || x > W) continue;
      ctx.fillStyle = '#5a3a20'; ctx.fillRect(x + 8, 176, 5, 30); ctx.fillStyle = '#3f8a3a'; ctx.fillRect(x, 150, 22, 28); ctx.fillStyle = '#56a84e'; ctx.fillRect(x + 3, 146, 16, 8);
    }
    ctx.fillStyle = '#6a6a70'; ctx.fillRect(split, GROUND, W - split, H - GROUND);
    ctx.fillStyle = '#e8e8e8'; for (let x = -(dist % 40); x < W; x += 40) if (x > split) ctx.fillRect(x, GROUND + 30, 20, 2);
  }
  // exit door frame
  const dx = EXIT_X - dist;
  if (dx > -12 && dx < W + 4) { ctx.fillStyle = '#4a2e1c'; ctx.fillRect(dx - 8, 140, 8, GROUND - 140); ctx.fillRect(dx - 8, 136, 24, 6); }
}
function drawObstacle(o, x) {
  const g = GROUND;
  switch (o.t) {
    case 'cushion': ctx.fillStyle = '#b8a888'; ctx.fillRect(x, g - 11, 16, 11); ctx.fillStyle = '#efe4d0'; ctx.fillRect(x + 1, g - 10, 14, 9); ctx.fillStyle = '#d9cbb0'; ctx.fillRect(x + 7, g - 10, 1, 9); break;
    case 'slipper': ctx.fillStyle = '#111'; ctx.fillRect(x, g - 5, 16, 5); ctx.fillStyle = '#333'; ctx.fillRect(x + 4, g - 7, 9, 3); break;
    case 'box': ctx.fillStyle = '#c8102e'; ctx.fillRect(x, g - 12, 12, 12); ctx.fillStyle = '#f5c518'; ctx.fillRect(x + 5, g - 12, 2, 12); ctx.fillRect(x, g - 7, 12, 2); ctx.fillRect(x + 3, g - 15, 6, 3); break;
    case 'shoe': ctx.fillStyle = '#ddd'; ctx.fillRect(x, g - 8, 14, 8); ctx.fillStyle = '#fff'; ctx.fillRect(x + 1, g - 8, 8, 4); ctx.fillStyle = '#888'; ctx.fillRect(x, g - 2, 14, 2); break;
    case 'books': ['#3b4f7a', '#c86b4a', '#40613b', '#f2c14e'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(x + (i % 2), g - 4 - i * 4, 12, 4); }); break;
    case 'plant': ctx.fillStyle = '#b5603e'; ctx.fillRect(x + 1, g - 9, 10, 9); ctx.fillStyle = '#3f8a3a'; ctx.fillRect(x - 1, g - 18, 6, 9); ctx.fillRect(x + 6, g - 19, 6, 10); ctx.fillStyle = '#56a84e'; ctx.fillRect(x + 3, g - 16, 6, 7); break;
  }
}
const OBS = { cushion: [16, 11], slipper: [16, 7], box: [12, 15], shoe: [14, 8], books: [13, 16], plant: [12, 19] };

/* ---------- forgotten on the sofa ---------- */
SCENES.p4_sofa = {
  init() {
    sc.px = 120; sc.potY = 188; sc.potX = 44; sc.walking = false;
    backBtn(); run(async () => {
      await wait(1200);
      sc.walking = true;
      for (let i = 0; i < 8; i++) setTimeout(() => state === 'p4_sofa' && sfx.step(), i * 260);
      await tween(sc, { px: 200 }, 2100, t => t);
      sfx.door(); sc.walking = false;
      await wait(900);
      sc.alert = true; sfx.pop();
      await dialog([{ who: 'Mr Potato', text: 'Wait!! Pinaaz!' }]);
      sc.alert = false; sfx.jump();
      await tween(sc, { potY: GROUND - 28, potX: 36 }, 450);
      go('p4_run');
    });
  },
  draw() {
    drawRunBG(0);
    drawSofa(8);
    drawSprite(POT_A, sc.potX, sc.potY, 2, { blink: blinking(.7) });
    if (sc.alert) { ctx.fillStyle = '#d3262b'; ctx.fillRect(sc.potX + 12, sc.potY - 16, 4, 9); ctx.fillRect(sc.potX + 12, sc.potY - 5, 4, 3); }
    if (sc.px < W) drawSprite(PINAAZ_D1, sc.px, 194 + (sc.walking ? bob(0, 8) * 2 : bob(0) * 2), 2, { blink: blinking(0) });
  },
};

/* ---------- the chase ---------- */
SCENES.p4_run = {
  init() {
    Object.assign(sc, { dist: 0, y: GROUND - 28, vy: 0, ground: true, stumble: 0, hits: 0, ending: false, carX: RUN_LEN + 40, carV: 0, lie: false, dim: 0, mx: null, picked: false });
    sc.obs = []; let x = 260; const types = Object.keys(OBS);
    while (x < RUN_LEN - 200) { sc.obs.push({ x, t: types[Math.random() * types.length | 0], hit: false }); x += 105 + Math.random() * 70; }
    hud('Catch up to Pinaaz!', 'Tap to jump!');
    ui.onpointerdown = () => { if (sc.ending) return; if (sc.ground) { sc.vy = -235; sc.ground = false; sfx.jump(); } };
  },
  update(dt) {
    if (!sc.ending) {
      const sp = sc.stumble > 0 ? 30 : RUN_SPEED;
      sc.dist += sp * dt;
      if (sc.stumble > 0) sc.stumble -= dt;
      if (sc.dist >= RUN_LEN) { sc.dist = RUN_LEN; sc.ending = true; run(p4Ending); }
    }
    sc.vy += 620 * dt; sc.y += sc.vy * dt;
    if (sc.y >= GROUND - 28) { sc.y = GROUND - 28; sc.vy = 0; sc.ground = true; }
    // collisions
    const px0 = 36 + 3, px1 = 36 + 25, py1 = sc.y + 28, py0 = sc.y + 4;
    for (const o of sc.obs) {
      if (o.hit) continue;
      const ox = o.x - sc.dist, [w, h] = OBS[o.t];
      if (ox < px1 && ox + w > px0 && py1 > GROUND - h + 2 && py0 < GROUND) { o.hit = true; sc.stumble = .8; sc.hits++; sfx.miss(); toast('OUCH!', true); }
    }
    // the car with Pinaaz drives off just as Mr Potato arrives
    if (sc.dist > RUN_LEN - 70) { sc.carV += 110 * dt; sc.carX += sc.carV * dt; }
  },
  draw() {
    drawRunBG(sc.dist);
    drawSofa(8 - sc.dist);
    for (const o of sc.obs) { const x = o.x - sc.dist; if (x > -20 && x < W + 4) drawObstacle(o, Math.round(x)); }
    const cx = sc.carX - sc.dist; if (cx < W + 4) drawCar(Math.round(cx), GROUND - 38, 2, T * 3 * (sc.carV > 0 ? 1 : 0));
    // Mr Potato
    if (sc.mx !== null) {
      drawSprite(MYSTERY, Math.round(sc.mx), GROUND - 56, 2);
      ctx.fillStyle = '#fff'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top'; ctx.fillText('?', sc.mx + 12, GROUND - 70 + bob(0, 3));
    }
    if (sc.picked) drawSprite(POT_SAD, Math.round(sc.mx) + 22, GROUND - 40, 2, { rot: true });
    else if (sc.lie) drawSprite(POT_SAD, 36, GROUND - 28, 2, { rot: true });
    else if (!(sc.stumble > 0 && Math.floor(T * 12) % 2)) drawSprite(Math.floor(T * 8) % 2 && sc.ground && !sc.ending ? POT_B : POT_A, 36, Math.round(sc.y), 2);
    if (sc.dim > 0) { ctx.fillStyle = `rgba(20,15,40,${sc.dim})`; ctx.fillRect(0, 0, W, H); if (sc.mx !== null) { drawSprite(MYSTERY, Math.round(sc.mx), GROUND - 56, 2); if (sc.picked) drawSprite(POT_SAD, Math.round(sc.mx) + 22, GROUND - 40, 2, { rot: true }); } }
    // progress bar: potato -> Pinaaz
    if (!sc.ending) {
      const p = sc.dist / RUN_LEN;
      ctx.fillStyle = '#2a170d'; ctx.fillRect(20, 40, 140, 4); ctx.fillStyle = '#f5c518'; ctx.fillRect(20, 40, 140 * p, 4);
      drawSprite(POT_A, 14 + 140 * p, 32, 1);
      ctx.fillStyle = '#1b1215'; ctx.fillRect(160, 34, 8, 12); ctx.fillStyle = '#d9a07c'; ctx.fillRect(162, 37, 4, 5);
    }
  },
};
async function p4Ending() {
  ui.querySelector('.hint') && ui.querySelector('.hint').remove();
  await until(() => sc.carX - sc.dist > W + 10);
  await dialog([{ who: 'Mr Potato', text: 'PINAAAZ!! WAAAIT!!' }]);
  await wait(300);
  sc.lie = true; sfx.sad();
  await wait(1500);
  await tween(sc, { dim: .55 }, 1200);
  await wait(600);
  sc.mx = -40;
  for (let i = 0; i < 10; i++) setTimeout(() => state === 'p4_run' && sfx.step(), i * 300);
  await tween(sc, { mx: 14 }, 2800, t => t);
  await wait(900);
  sc.picked = true; sfx.pop();
  await wait(700);
  await tween(sc, { mx: -60 }, 2400, t => t);
  go('p4_tbc');
}

/* ---------- to be continued ---------- */
SCENES.p4_tbc = {
  init() {
    run(async () => {
      sfx.sad(); await wait(700);
      ui.innerHTML = `<div class="tbc">TO BE<br>CONTINUED...</div><button class="btn">Back to Days</button>`;
      ui.querySelector('.btn').onclick = () => completePart(4);
    });
  },
  draw() {
    drawRunBG(RUN_LEN);   // the empty spot where Mr Potato was: he's already been carried off
    ctx.globalCompositeOperation = 'color'; ctx.fillStyle = '#a0784a'; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(40,25,10,.35)'; ctx.fillRect(0, 0, W, H);
  },
};
