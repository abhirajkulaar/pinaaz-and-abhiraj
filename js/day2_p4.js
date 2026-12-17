'use strict';
/* ================= DAY 2 · PART 4 — Spice Test at Nando's ================= */

/* ---------- arriving at Mall of India ---------- */
function drawMallFront(x) {
  ctx.fillStyle = '#c9ccd0'; ctx.fillRect(x, 70, 170, 154);
  ctx.fillStyle = '#7fb0d0'; for (let gy = 104; gy < 210; gy += 14) for (let gx = 6; gx < 164; gx += 14) ctx.fillRect(x + gx, gy, 12, 12);
  ctx.fillStyle = '#2a2a2a'; ctx.fillRect(x, 76, 170, 22);
  ctx.fillStyle = '#f5c518'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top'; ctx.fillText('MALL OF INDIA', x + 33, 83);
  ctx.fillStyle = '#4a5560'; ctx.fillRect(x + 66, 186, 38, 38); ctx.fillStyle = '#9fd0ee'; ctx.fillRect(x + 68, 188, 16, 36); ctx.fillRect(x + 86, 188, 16, 36);
}
SCENES.d2_mall = {
  init() { sc.dist = 0; sc.speed = 90; sc.bx = null; backBtn('select'); run(async () => { await wait(1200); sc.bx = W + 10; await until(() => sc.speed === 0); await wait(700); go('d2_order'); }); },
  update(dt) {
    if (sc.bx !== null) { sc.bx -= sc.speed * dt; if (sc.bx <= 6) { sc.bx = 6; sc.speed = 0; } else sc.speed = Math.max(22, Math.min(90, (sc.bx - 6) * 1.4)); }
    sc.dist += sc.speed * dt;
  },
  draw() { drawCityRoad(sc.dist); if (sc.bx !== null) drawMallFront(Math.round(sc.bx)); drawCab(16, 200 + (sc.speed > 0 ? bob(0, 6) : 0), 2, sc.dist / 20, 'AP'); },
};

/* ---------- Nando's ---------- */
function drawNandos() {
  ctx.fillStyle = '#f1e3cf'; ctx.fillRect(0, 0, W, H);
  // blue-and-white tiles up top
  for (let y = 0; y < 60; y += 12) for (let x = 0; x < W; x += 12) { ctx.fillStyle = (x + y) % 24 ? '#ffffff' : '#e8f0f8'; ctx.fillRect(x, y, 12, 12); ctx.fillStyle = '#2f5ea8'; ctx.fillRect(x + 5, y + 2, 2, 8); ctx.fillRect(x + 2, y + 5, 8, 2); }
  ctx.fillStyle = '#b8322a'; ctx.fillRect(0, 100, W, 80);
  ctx.fillStyle = '#9a2a22'; for (let x = 0; x < W; x += 10) ctx.fillRect(x, 100, 1, 80);
  ctx.fillStyle = '#1b1b1b'; ctx.fillRect(40, 64, 100, 22); ctx.fillStyle = '#f4efe6'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top'; ctx.fillText("NANDO'S", 62, 71);
  ctx.fillStyle = '#ffd98a'; ctx.fillRect(18, 0, 2, 20); ctx.fillRect(160, 0, 2, 20); ctx.fillStyle = '#c8102e'; ctx.fillRect(13, 20, 12, 6); ctx.fillRect(155, 20, 12, 6);
}
function drawChilli(x, y) { ctx.fillStyle = '#d3262b'; ctx.fillRect(x, y + 1, 6, 3); ctx.fillRect(x + 5, y + 2, 2, 2); ctx.fillStyle = '#3f8a3a'; ctx.fillRect(x - 2, y, 2, 2); }
SCENES.d2_order = {
  init() {
    backBtn('select');
    run(async () => {
      await wait(800); sc.pick = true; sfx.pop(); toast('EXTRA HOT!');
      await wait(1800); go('d2_spice');
    });
  },
  draw() {
    drawNandos();
    // menu board
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(30, 112, 120, 62);
    ctx.fillStyle = '#f4efe6'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top';
    ctx.fillText('RICE BOWL', 54, 120);
    ctx.fillStyle = sc.pick && Math.floor(T * 4) % 2 ? '#f5c518' : '#ff6a4a'; ctx.fillText('EXTRA HOT', 54, 136);
    for (let i = 0; i < 3; i++) drawChilli(68 + i * 14, 156);
    drawSprite(ABHIRAJ_D2, 20, 196 + bob(1) * 2, 2, { blink: blinking(1.3) });
    drawSprite(PINAAZ_D2, 128, 196 + bob(0) * 2, 2, { blink: blinking(0) });
    if (sc.pick) { ctx.fillStyle = '#c98f6b'; ctx.fillRect(50, 214, 18, 4); }   // pointing at the menu
  },
};

/* ---------- the spice meter: eat, and look at Pinaaz to cool down ---------- */
const BITES = 12;
const BOWL = Array.from({ length: BITES }, (_, i) => ({ x: 67 + (i % 6) * 8 + (i >> 1) % 2, y: 210 + (i / 6 | 0) * 6, c: ['#f4efe6', '#e8892b', '#f4efe6', '#a8462a', '#f2d06b', '#f4efe6'][i % 6] }));
SCENES.d2_spice = {
  init() {
    Object.assign(sc, { spice: 0, bites: 0, look: false, stare: 0, awk: 0, over: false, chew: 0, wx: null, wink: 0 });
    ui.innerHTML = `<div class="hud"><button class="back">◀</button><div class="goal">Finish the bowl <b>0/${BITES}</b></div></div>
      <div class="nerves spice"><span>SPICE</span><div class="nbar"><i></i></div></div>
      <div class="ctrls two"><button class="ctrl eat">EAT</button><button class="ctrl look">LOOK AT<br>PINAAZ</button></div>`;
    ui.querySelector('.back').onpointerdown = e => { e.stopPropagation(); go('select'); };
    sc.bar = ui.querySelector('.spice i');
    const eat = ui.querySelector('.eat'), look = ui.querySelector('.look');
    eat.onpointerdown = e => {
      e.stopPropagation();
      if (sc.over || sc.look || sc.chew > 0) return;
      sc.bites++; sc.chew = .35; sc.spice += .15 + Math.random() * .05; sfx.pop();
      spawn(90, 206, 4, 'spark', ['#ff6a4a', '#f5c518'], 30);
      setGoal(`Finish the bowl <b>${sc.bites}/${BITES}</b>`);
      if (sc.spice >= 1) spiceOver(false); else if (sc.bites >= BITES) spiceOver(true);
    };
    look.onpointerdown = e => { e.stopPropagation(); if (!sc.over) { sc.look = true; look.classList.add('on'); } };
    look.onpointerup = look.onpointerleave = look.onpointercancel = () => { sc.look = false; sc.stare = 0; look.classList.remove('on'); };
  },
  update(dt) {
    if (sc.chew > 0) sc.chew -= dt;
    // a waiter in a turban strolls past behind Pinaaz, stops, winks at Abhiraj, and moves on
    if (sc.wx === null && sc.bites >= 4) sc.wx = -50;
    if (sc.wx !== null && sc.wx < W + 60) {
      if (sc.wink > 0) { sc.wink -= dt; if (sc.wink <= 0) sc.wx += 1; }
      else if (sc.wx < 118 && sc.wx + 40 * dt >= 118 && !sc.winked) { sc.wx = 118; sc.wink = 1.2; sc.winked = true; sfx.blip(); setTimeout(() => state === 'd2_spice' && sfx.sparkle(), 150); spawn(118 + 34, 104, 6, 'spark', ['#fff3a0', '#ffffff'], 30); }
      else sc.wx += 40 * dt;
    }
    if (!sc.over) {
      if (sc.look) {
        sc.stare += dt;
        if (sc.stare > 2.5 && sc.awk <= 0) { sc.awk = 1.5; toast('STOP STARING!', true); sfx.lock(); }
        if (sc.awk <= 0) { sc.spice = Math.max(0, sc.spice - .22 * dt); if (Math.random() < dt * 3) spawn(90 + (Math.random() - .5) * 30, 96, 1, 'heart', ['#e0457a', '#ff7aa8']); }
      } else if (sc.bites > 0) sc.spice += .04 * dt;   // the after-burn creeps up
      if (sc.awk > 0) sc.awk -= dt;
      if (sc.spice >= 1) spiceOver(false);
    }
    // camera drifts to Pinaaz while he looks at her
    const tx = 90, ty = sc.look ? 118 : 160, tz = sc.look ? 2.4 : 1;
    cam.x += (tx - cam.x) * Math.min(1, dt * 6); cam.y += (ty - cam.y) * Math.min(1, dt * 6); cam.z += (tz - cam.z) * Math.min(1, dt * 6);
    if (sc.bar) { sc.bar.style.width = Math.min(100, sc.spice * 100) + '%'; }
    if (sc.spice > .5 && Math.random() < dt * 4) spawn(10 + Math.random() * 26, 228, 1, 'smoke', ['#ffffff', '#ffe0d0'], 10);   // steam off his head
    if (sc.spice > .8 && Math.random() < dt * 8) spawn(152, 226, 1, 'spark', ['#ff6a2a', '#f5c518', '#d3262b'], 50);
  },
  draw() {
    // sitting across the table: Pinaaz faces us, we see the back of Abhiraj's head
    drawNandos();
    if (sc.wx !== null && sc.wx < W + 60) {   // the winking waiter, walking behind her
      const wx = Math.round(sc.wx), wy = 84 + (sc.wink > 0 ? 0 : bob(0, 6) * 3);
      drawSprite(WAITER_SIKH, wx, wy, 3, { blink: false });
      if (sc.wink > 0) { ctx.fillStyle = '#d39a76'; ctx.fillRect(wx + 27, wy + 18, 3, 3); ctx.fillStyle = '#1b1215'; ctx.fillRect(wx + 26, wy + 20, 5, 1); }
    }
    const smile = sc.look && sc.awk <= 0;
    drawSprite(smile ? PINAAZ_D2_SMILE : PINAAZ_D2, 66, 92 + bob(0) * 3, 3, { to: 18, blink: !smile && blinking(0) });
    if (sc.awk > 0) { ctx.fillStyle = '#1b1215'; ctx.fillRect(78, 98, 8, 2); ctx.fillStyle = '#f5c518'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top'; ctx.fillText('?!', 116, 82); }
    // the table between them
    ctx.fillStyle = '#5a341c'; ctx.fillRect(0, 144, W, 5); ctx.fillStyle = '#7a4a2a'; ctx.fillRect(0, 149, W, H - 149);
    ctx.fillStyle = '#6a3f22'; for (let y = 170; y < H; y += 26) ctx.fillRect(0, y, W, 1);
    ctx.fillStyle = '#e8e8e8'; ctx.fillRect(68, 154, 44, 7); ctx.fillStyle = '#f2d06b'; ctx.fillRect(74, 150, 32, 5);   // her (mild) plate
    // his extra-hot rice bowl
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(62, 204, 56, 18); ctx.fillRect(68, 222, 44, 5);
    for (let i = sc.bites; i < BITES; i++) { const b = BOWL[i]; ctx.fillStyle = b.c; ctx.fillRect(b.x, b.y - 6, 7, 6); }
    if (sc.bites < BITES - 2) { drawChilli(76, 198); drawChilli(98, 200); }
    // back of Abhiraj's head + shoulder, bottom-left
    const hy = 248 + (sc.chew > 0 ? Math.round(Math.sin(T * 40)) : 0);
    ctx.fillStyle = '#efe6d2'; ctx.fillRect(-4, hy + 14, 66, 30); ctx.fillStyle = '#cdbfa3'; ctx.fillRect(-4, hy + 14, 66, 2);
    ctx.fillStyle = '#c98f6b'; ctx.fillRect(14, hy + 4, 18, 12);
    disc(22, hy - 4, 20, '#16100f'); disc(14, hy - 14, 6, '#2a1d18');
    ctx.fillStyle = sc.spice > .5 ? '#e04a3a' : '#c98f6b'; ctx.fillRect(40, hy - 4, 5, 8);   // ear, going red
    // little portrait of his face, so you can watch the spice hit
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(126, 186, 52, 52); ctx.fillStyle = '#f1e3cf'; ctx.fillRect(128, 188, 48, 48);
    drawSprite(ABHIRAJ_D2, 128, 194 + (sc.chew > 0 ? Math.round(Math.sin(T * 40)) : 0), 3, { to: 14, blink: blinking(1.3) && sc.spice < .6 });
    ctx.fillStyle = `rgba(230,40,30,${Math.min(.6, sc.spice * .6)})`; ctx.fillRect(140, 206, 24, 24);
    if (sc.spice > .35) { ctx.fillStyle = '#9fd3ff'; ctx.fillRect(168, 200 + (T * 30 % 14 | 0), 3, 4); }
    ctx.fillStyle = '#1b1b1b'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top'; ctx.fillText('YOU', 140, 176);
  },
};
function spiceOver(win) {
  if (sc.over) return; sc.over = true; sc.look = false;
  run(async () => {
    if (win) { sfx.win(); toast('BOWL DONE!'); await wait(1400); go('d2_result', { win: true, title: 'SPICE KING!', text: 'Extra hot,<br><b>no problem!</b>', next: () => go('d2_night', 'bpcl') }); }
    else {
      sfx.boom(); flash = .7; toast('TOO SPICY!', true);
      for (let i = 0; i < 30; i++) setTimeout(() => state === 'd2_spice' && spawn(152, 226, 2, 'spark', ['#ff6a2a', '#f5c518', '#d3262b'], 120), i * 30);
      await wait(1800); go('d2_result', { win: false, title: 'ON FIRE!', text: 'Way too spicy.<br>Look at her more!', retry: 'd2_spice' });
    }
  });
}
