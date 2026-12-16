'use strict';
/* ================= DAY 1 · PART 3 — The Khamni ================= */
// two rounds: first Abhiraj's dad ties Pinaaz (short, one knot), then Papa (Pinaaz's dad) ties Abhiraj
let KR = 1, WRAPS = 3, KNOTS = 1;
function setRound(r) { KR = r; WRAPS = r === 1 ? 3 : 5; KNOTS = r === 1 ? 1 : 3; }
const ARM_SKIN = { 1: ['#d9a07c', '#ecb894', '#c08463'], 2: ['#d39a76', '#e6b38f', '#b98060'] };
function drawTable() {
  ctx.fillStyle = '#5a341c'; ctx.fillRect(0, 94, W, 4);
  ctx.fillStyle = '#8a5530'; ctx.fillRect(0, 98, W, H - 98);
  ctx.fillStyle = '#a5683c'; ctx.fillRect(0, 98, W, 2);
  for (let y = 112; y < H; y += 22) { ctx.fillStyle = '#74441f'; ctx.fillRect(0, y, W, 1); }
  for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(60,30,10,.18)'; ctx.fillRect((i * 53) % W, 100 + (i * 37) % 220, 5 + i % 6, 1); }
  // red silicone baking mat (like the one in the photo)
  ctx.fillStyle = '#b8322a'; ctx.fillRect(8, 108, 164, 98);
  ctx.fillStyle = '#5b3b2c'; ctx.fillRect(12, 112, 156, 90);
  ctx.fillStyle = 'rgba(255,255,255,.05)';
  for (let x = 12; x < 168; x += 3) ctx.fillRect(x, 112, 1, 90);
  for (let y = 112; y < 202; y += 3) ctx.fillRect(12, y, 156, 1);
}

function drawArm(sx) {
  const [SK, HI, SH] = ARM_SKIN[KR], OL = '#6b3f2c';
  // sleeve
  ctx.fillStyle = OL; ctx.fillRect(sx - 1, 123, 60, 54);
  ctx.fillStyle = '#efe6d2'; ctx.fillRect(sx, 124, 58, 52);
  ctx.fillStyle = '#d9cdb2'; for (let x = 0; x < 50; x += 2) ctx.fillRect(sx + x, 124, 1, 52); // corduroy ridges
  ctx.fillStyle = '#fbf6ea'; ctx.fillRect(sx, 124, 50, 2);
  ctx.fillStyle = '#bfae8e'; ctx.fillRect(sx, 170, 50, 6);
  ctx.fillStyle = '#7a6a50'; ctx.fillRect(sx + 49, 120, 11, 60);
  ctx.fillStyle = '#e2d6bd'; ctx.fillRect(sx + 50, 121, 9, 58);
  ctx.fillStyle = '#cdbfa3'; for (let x = 51; x < 59; x += 2) ctx.fillRect(sx + x, 121, 1, 58);
  ctx.fillStyle = '#c9a24a'; ctx.fillRect(sx + 53, 145, 3, 3); // cuff button
  // forearm (tapering to the wrist)
  for (let x = 59; x < 130; x++) {
    const t = (x - 59) / 71, top = Math.round(129 + t * 5), bot = Math.round(171 - t * 5);
    ctx.fillStyle = OL; ctx.fillRect(sx + x, top - 1, 1, bot - top + 2);
    ctx.fillStyle = SK; ctx.fillRect(sx + x, top, 1, bot - top);
    ctx.fillStyle = HI; ctx.fillRect(sx + x, top, 1, 3);
    ctx.fillStyle = SH; ctx.fillRect(sx + x, bot - 4, 1, 4);
  }
  // fist
  ctx.fillStyle = OL; ctx.fillRect(sx + 127, 127, 32, 44); ctx.fillRect(sx + 125, 129, 36, 40);
  ctx.fillStyle = SK; ctx.fillRect(sx + 128, 128, 30, 42); ctx.fillRect(sx + 126, 130, 34, 38);
  ctx.fillStyle = HI; ctx.fillRect(sx + 128, 128, 28, 3);
  ctx.fillStyle = SH; ctx.fillRect(sx + 126, 164, 34, 4); ctx.fillRect(sx + 156, 130, 4, 36);
  for (let i = 0; i < 4; i++) { ctx.fillStyle = OL; ctx.fillRect(sx + 148, 138 + i * 8, 12, 1); }
  // thumb
  ctx.fillStyle = OL; ctx.fillRect(sx + 131, 121, 20, 9);
  ctx.fillStyle = SK; ctx.fillRect(sx + 132, 122, 18, 7);
  ctx.fillStyle = HI; ctx.fillRect(sx + 132, 122, 16, 2);
  ctx.fillStyle = '#f0c4a8'; ctx.fillRect(sx + 146, 123, 3, 4);
}

function drawThread(sx, wraps, knots) {
  // wraps around the wrist (red mauli with a yellow strand), slightly diagonal
  for (let i = 0; i < wraps; i++) {
    const bx = sx + 104 + i * 4;
    for (let y = 133; y < 167; y++) {
      const dx = Math.floor((y - 133) / 12);
      const edge = y < 136 || y > 163;
      ctx.fillStyle = edge ? '#8a0b20' : '#c8102e'; ctx.fillRect(bx + dx, y, 2, 1);
      ctx.fillStyle = edge ? '#b08000' : '#f5c518'; ctx.fillRect(bx + dx + 2, y, 1, 1);
    }
  }
  if (state === 'p3_wrap' && wraps < WRAPS) {
    // loose thread coming down from the hand of whoever is tying it
    const tx = sx + 104 + wraps * 4;
    for (let y = 70; y < 133; y++) {
      const x = tx + Math.round(Math.sin(y / 6 + T * 4) * 2 * (1 - (y - 70) / 63));
      ctx.fillStyle = '#c8102e'; ctx.fillRect(x, y, 2, 1);
      ctx.fillStyle = '#f5c518'; ctx.fillRect(x + 2, y, 1, 1);
    }
  }
  if (wraps >= WRAPS) {
    // two loose ends hanging below the wrist
    for (let y = 166; y < 186; y++) {
      const sw = Math.round(Math.sin(y / 4 + T * 3) * 1);
      ctx.fillStyle = '#c8102e'; ctx.fillRect(sx + 110 + sw, y, 2, 1); ctx.fillRect(sx + 116 - sw, y, 2, 1);
      ctx.fillStyle = '#f5c518'; ctx.fillRect(sx + 112 + sw, y, 1, 1);
    }
    for (let k = 0; k < knots; k++) {
      const kx = sx + 107 + k * 5, ky = 160 + k * 1;
      ctx.fillStyle = '#6a0818'; ctx.fillRect(kx - 1, ky - 1, 6, 6);
      ctx.fillStyle = '#c8102e'; ctx.fillRect(kx, ky, 4, 4);
      ctx.fillStyle = '#f5c518'; ctx.fillRect(kx + 1, ky + 1, 2, 1);
    }
  }
}

function drawBar() {
  const x0 = 20, w = 140, y = 224;
  ctx.fillStyle = '#2a170d'; ctx.fillRect(x0 - 3, y - 3, w + 6, 18);
  ctx.fillStyle = '#4a2c1a'; ctx.fillRect(x0, y, w, 12);
  const zx = x0 + (sc.zc - sc.zw / 2) * w, zw = sc.zw * w;
  ctx.fillStyle = '#e0a83a'; ctx.fillRect(zx, y, zw, 12);
  ctx.fillStyle = '#f5c518'; ctx.fillRect(zx + 1, y + 1, zw - 2, 10);
  ctx.fillStyle = '#fff3a0'; ctx.fillRect(x0 + (sc.zc - sc.zw / 14) * w, y + 1, sc.zw / 7 * w, 10);
  const mx = Math.round(x0 + sc.p * w);
  ctx.fillStyle = '#fff'; ctx.fillRect(mx - 1, y - 1, 2, 14);
  ctx.fillStyle = '#2a170d'; ctx.fillRect(mx - 4, y - 10, 8, 2); ctx.fillRect(mx - 3, y - 8, 6, 2); ctx.fillRect(mx - 2, y - 6, 4, 2);
  ctx.fillStyle = '#fff'; ctx.fillRect(mx - 3, y - 9, 6, 1); ctx.fillRect(mx - 2, y - 7, 4, 1); ctx.fillRect(mx - 1, y - 5, 2, 2);
  // wrap progress dots
  for (let i = 0; i < WRAPS; i++) {
    ctx.fillStyle = '#2a170d'; ctx.fillRect(64 + i * 11, 244, 8, 8);
    ctx.fillStyle = i < sc.wraps ? '#c8102e' : '#8a5530'; ctx.fillRect(65 + i * 11, 245, 6, 6);
  }
}

function drawMeter() {
  const x0 = 20, w = 140, y = 222, s = sc.squeeze > 0 ? 1 : 0;
  ctx.fillStyle = '#2a170d'; ctx.fillRect(x0 - 3 - s, y - 3 - s, w + 6 + s * 2, 20 + s * 2);
  ctx.fillStyle = '#4a2c1a'; ctx.fillRect(x0, y, w, 14);
  const fw = Math.round(sc.k * w);
  ctx.fillStyle = sc.k > .75 ? '#f5c518' : '#c8102e'; ctx.fillRect(x0, y, fw, 14);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x0, y, fw, 3);
  for (let i = 0; i < KNOTS; i++) {
    ctx.fillStyle = '#2a170d'; ctx.fillRect(72 + i * 13, 244, 10, 10);
    ctx.fillStyle = i < sc.knots ? '#f5c518' : '#8a5530'; ctx.fillRect(73 + i * 13, 245, 8, 8);
  }
}


function drawTrio(y, s, xs) {   // Pinaaz, Papa (her dad), Abhiraj
  drawSprite(PINAAZ_D1, xs[0], y + bob(0) * s, s, { blink: blinking(0) });
  drawSprite(PAPA, xs[1], y - (PAPA.rows.length - 28) * s + bob(.5) * s, s, { blink: blinking(2.1) });  // he's a bit taller
  drawSprite(ABHIRAJ_D1, xs[2], y + bob(1) * s, s, { blink: blinking(1.3) });
}
function drawKhamniScene(dt) {
  ctx.drawImage(BG, 0, 0);
  if (KR === 2) drawTrio(40, 2, [6, 94, 144]);   // round 2: Papa ties Abhiraj
  else {   // round 1: Abhiraj's dad ties Pinaaz
    drawSprite(ABHIRAJ_D1, 6, 40 + bob(1) * 2, 2, { blink: blinking(1.3) });
    drawSprite(DAD_A, 94, 40 + bob(.5) * 2, 2, { blink: blinking(2.1) });
    drawSprite(PINAAZ_D1, 144, 40 + bob(0) * 2, 2, { blink: blinking(0) });
  }
  drawTable();
  const sx = sc.shake > 0 ? Math.round(Math.sin(T * 80) * 2) : 0;
  drawArm(sx);
  drawThread(sx, state === 'p3_wrap' ? sc.wraps : WRAPS, state === 'p3_wrap' ? 0 : state === 'p3_knot' ? sc.knots : KNOTS);
}

SCENES.p3_intro = {
  init() { setRound(1); backBtn(); run(async () => {
    await wait(2000);
    go('p3_wrap');
  }); },
  draw() {
    ctx.drawImage(BG, 0, 0);
    drawSprite(ABHIRAJ_D1, 4, 176 + bob(1) * 3, 3, { blink: blinking(1.3) });
    drawSprite(DAD_A, 66, 176 + bob(.5) * 3, 3, { blink: blinking(2.1) });
    drawSprite(PINAAZ_D1, 128, 176 + bob(0) * 3, 3, { blink: blinking(0) });
    drawHeart(150, 160 + bob(0, 3), '#e0457a');
  },
};

SCENES.p3_wrap = {
  init() {
    Object.assign(sc, { p: 0, dir: 1, speed: .75, zc: .5, zw: .24, wraps: 0, shake: 0, busy: false });
    hud(`Wrap the khamni <b>0/${WRAPS}</b>`, 'Tap when the arrow<br>is inside the gold zone!');
    ui.onpointerdown = () => {
      if (sc.busy) return;
      const off = Math.abs(sc.p - sc.zc);
      if (off <= sc.zw / 2) {
        const perfect = off <= sc.zw / 7;
        sc.wraps++; perfect ? sfx.perfect() : sfx.good(); toast(perfect ? 'PERFECT!' : 'NICE!');
        spawn(112, 150, perfect ? 14 : 8, 'spark', ['#f5c518', '#c8102e', '#fff']);
        setGoal(`Wrap the khamni <b>${sc.wraps}/${WRAPS}</b>`);
        if (sc.wraps >= WRAPS) { sc.busy = true; run(async () => { await wait(800); go('p3_knot'); }); }
        else { sc.speed += .2; sc.zw = Math.max(.11, sc.zw - .028); sc.zc = .18 + Math.random() * .64; }
      } else { sfx.miss(); toast('OOPS!', true); sc.shake = .3; }
    };
  },
  update(dt) {
    if (!sc.busy) { sc.p += sc.dir * sc.speed * dt; if (sc.p > 1) { sc.p = 1; sc.dir = -1; } if (sc.p < 0) { sc.p = 0; sc.dir = 1; } }
    if (sc.shake > 0) sc.shake -= dt;
  },
  draw() { drawKhamniScene(); drawBar(); },
};

SCENES.p3_knot = {
  init() {
    Object.assign(sc, { k: 0, knots: 0, drain: .14, busy: false, squeeze: 0, wraps: WRAPS });
    hud(`Tie the knot${KNOTS > 1 ? "s" : ""} <b>0/${KNOTS}</b>`, 'Keep tapping to<br>pull the knot tight!');
    ui.onpointerdown = () => {
      if (sc.busy) return;
      sc.k += .14; sc.squeeze = .1; sfx.tap(Math.floor(sc.k * 10));
      if (sc.k >= 1) {
        sc.k = 0; sc.knots++; sc.drain += .04; sfx.knot(); toast(sc.knots === KNOTS ? 'TIED!' : 'KNOT!');
        spawn(112, 132, 16, 'spark', ['#f5c518', '#c8102e', '#fff']);
        setGoal(`Tie the knot${KNOTS > 1 ? "s" : ""} <b>${sc.knots}/${KNOTS}</b>`);
        if (sc.knots >= KNOTS) { sc.busy = true; run(async () => { await wait(900); go(KR === 1 ? 'p3_swap' : 'p3_win'); }); }
      }
    };
  },
  update(dt) { if (!sc.busy) sc.k = Math.max(0, sc.k - sc.drain * dt); if (sc.squeeze > 0) sc.squeeze -= dt; },
  draw() { drawKhamniScene(); drawMeter(); },
};

// switch over: now Papa (Pinaaz's dad) ties one on Abhiraj
SCENES.p3_swap = {
  init() { backBtn(); setRound(2); run(async () => { await wait(1800); go('p3_wrap'); }); },
  draw() {
    ctx.drawImage(BG, 0, 0);
    drawTrio(176, 3, [4, 66, 128]);
    drawHeart(150, 160 + bob(0, 3), '#e0457a');
  },
};

SCENES.p3_win = {
  init() {
    spawn(140, 60, 10, 'heart', ['#e0457a', '#ff7aa8']);
    run(async () => {
      await wait(2200);
      go('p3_prize');
    });
  },
  update(dt) { if (Math.random() < dt * 3) spawn(100 + Math.random() * 40, 120, 1, 'heart', ['#e0457a', '#ff7aa8']); },
  draw() { drawKhamniScene(); },
};

SCENES.p3_prize = {
  init() {
    sfx.win();
    ui.innerHTML = `<div class="banner">SURPRISE!</div>
      <div class="prizeTxt">Pinaaz won<br><b>MR POTATO!</b></div>
      <button class="btn">Continue ▶</button>`;
    ui.querySelector('.btn').onclick = () => completePart(3);
  },
  update(dt) {
    if ((sc.cf = (sc.cf || 0) + dt) > .12) { sc.cf = 0; spawn(Math.random() * W, -4, 2, 'confetti', ['#c8102e', '#f5c518', '#40613b', '#d6457a', '#fff'], 40); }
  },
  draw() {
    drawSunburst(90, 112);
    ctx.drawImage(BG, 0, 258, W, 62, 0, 258, W, 62);
    const by = Math.round(Math.abs(Math.sin(T * 3)) * -6);
    ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fillRect(36, 172, 72, 4);
    drawSprite(POTATO, 24, 50 + by, 6);
    drawSprite(PINAAZ_D1, 52, 204 + Math.round(Math.abs(Math.sin(T * 5)) * -4), 2, { blink: blinking(0) });
    drawSprite(ABHIRAJ_D1, 98, 204 + Math.round(Math.abs(Math.sin(T * 5 + 1)) * -4), 2, { blink: blinking(1) });
  },
};
