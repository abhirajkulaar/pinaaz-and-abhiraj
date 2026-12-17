'use strict';
/* ================= DAY 2 · PART 3 — Coffee & Cab ================= */
const GROUND2 = 256;

/* ---------- shared drawing ---------- */
function drawCab(x, y, s, wheelT, heads, black) {
  drawCar(x, y, s, wheelT, heads, black ? CAB_BLACK : CAB);
  ctx.fillStyle = '#1b1b1b'; ctx.fillRect(x + 19 * s, y - s, 6 * s, s + 1);   // roof light
  ctx.fillStyle = '#f5c518'; ctx.fillRect(x + 20 * s, y - s, 4 * s, s);
}
const CITY = Array.from({ length: 12 }, (_, i) => ({ x: i * 18, w: 12 + (rnd() * 8 | 0), h: 40 + (rnd() * 60 | 0) }));
function drawCityRoad(dist) {
  drawDaySky(230);
  for (const b of CITY) {
    const x = ((b.x - dist * .15) % 216 + 216) % 216 - 18;
    ctx.fillStyle = '#a9b4bf'; ctx.fillRect(x, 224 - b.h, b.w, b.h);
    ctx.fillStyle = '#d7e3ec'; for (let wy = 228 - b.h; wy < 218; wy += 7) for (let wx = 2; wx < b.w - 2; wx += 4) ctx.fillRect(x + wx, wy, 2, 3);
  }
  ctx.fillStyle = '#8a8a8a'; ctx.fillRect(0, 224, W, 6);
  ctx.fillStyle = '#3b3b40'; ctx.fillRect(0, 230, W, 60);
  ctx.fillStyle = '#e8e8e8'; for (let x = -(dist % 40); x < W; x += 40) ctx.fillRect(x, 262, 20, 2);
  ctx.fillStyle = '#8a8a8a'; ctx.fillRect(0, 290, W, 30);
}
function drawRoadSign(x, l1, l2) {
  ctx.fillStyle = '#6a6a6a'; ctx.fillRect(x + 8, 150, 4, 76); ctx.fillRect(x + 66, 150, 4, 76);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(x, 112, 78, 44);
  ctx.fillStyle = '#1f7a3a'; ctx.fillRect(x + 2, 114, 74, 40);
  ctx.fillStyle = '#ffffff'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top';
  ctx.fillText(l1, x + 39 - l1.length * 4, 120); ctx.fillText(l2, x + 39 - l2.length * 4, 138);
}

/* ---------- picking Pinaaz up ---------- */
function drawHerBuilding() {
  drawDaySky(GROUND2);
  ctx.fillStyle = '#f0d8d0'; ctx.fillRect(0, 70, W, GROUND2 - 70);
  ctx.fillStyle = '#e2c2b8'; for (let y = 70; y < GROUND2; y += 46) ctx.fillRect(0, y, W, 3);
  for (let fy = 84; fy < 200; fy += 46) for (let fx = 12; fx < W; fx += 42) { ctx.fillStyle = '#7fa8c0'; ctx.fillRect(fx, fy, 24, 22); ctx.fillStyle = '#ffffff'; ctx.fillRect(fx + 11, fy, 2, 22); ctx.fillStyle = '#3f8a3a'; ctx.fillRect(fx - 2, fy + 22, 28, 4); }
  ctx.fillStyle = '#2a2a2a'; ctx.fillRect(118, 206, 56, 3); for (let x = 118; x < 174; x += 6) ctx.fillRect(x, 206, 2, 50);
  ctx.fillStyle = '#b8b0a8'; ctx.fillRect(0, GROUND2, W, H - GROUND2);
  ctx.fillStyle = '#a8a098'; for (let x = 0; x < W; x += 24) ctx.fillRect(x, GROUND2, 1, H - GROUND2);
}
SCENES.d2_pickup = {
  init() { Object.assign(sc, { px: W + 10, pSmile: false, heart: 0, cabX: W + 40, inCab: false, walking: false, carX: -110, abOut: false }); backBtn('select'); run(pickupScript); },
  update(dt) { if (sc.heart > 0) sc.heart += dt; },
  draw() {
    drawHerBuilding();
    drawCar(Math.round(sc.carX), 218, 2, sc.carX / 10, sc.abOut ? '' : 'A');   // his grey ZS EV, parked
    if (!sc.inCab) {
      if (sc.abOut) drawSprite(ABHIRAJ_D2, 20, 172 + bob(1) * 3, 3, { blink: blinking(1.3) });
      if (sc.px < W) drawSprite(sc.pSmile ? PINAAZ_D2_SMILE : PINAAZ_D2, Math.round(sc.px), 172 + (sc.walking ? bob(0, 8) : bob(0)) * 3, 3, { blink: !sc.pSmile && blinking(0) });
      if (sc.heart > 0) {   // heart pounding out of his chest
        const big = Math.floor(sc.heart * 3) % 2, s = big ? 4 : 3;
        drawHeart(44 - 2.5 * s, 214 - 2.5 * s, '#e0457a', s);
        ctx.fillStyle = 'rgba(230,60,60,.5)'; ctx.fillRect(28, 196, 6, 3); ctx.fillRect(52, 196, 6, 3);
      }
    }
    if (sc.cabX < W + 30) drawCab(Math.round(sc.cabX), 218, 2, sc.cabX / 10, sc.inCab ? 'AP' : 'A', true);   // black cab
  },
};
async function pickupScript() {
  // he drives up in his own car and parks
  sfx.vroom(); await tween(sc, { carX: -6 }, 1600, t => 1 - (1 - t) * (1 - t));
  await wait(300); sfx.door(); sc.abOut = true;
  await wait(600);
  sc.walking = true; await tween(sc, { px: 100 }, 1700, t => t); sc.walking = false;
  await wait(300);
  await tween(cam, { x: 124, y: 196, z: 3 }, 1100);
  sc.pSmile = true; sfx.sparkle();
  for (let i = 0; i < 4; i++) setTimeout(() => spawn(110 + i * 9, 170, 1, 'heart', ['#e0457a', '#ff7aa8']), i * 220);
  await wait(1600);
  await tween(cam, { x: 44, y: 212, z: 2.6 }, 450);
  sc.heart = .001;
  for (let i = 0; i < 7; i++) setTimeout(() => state === 'd2_pickup' && (sfx.heart(), setTimeout(() => sfx.heart(), 140)), i * 340);
  await wait(2500);
  sc.heart = 0;
  await tween(cam, { x: 90, y: 160, z: 1 }, 500);
  sfx.vroom(); await tween(sc, { cabX: 84 }, 1400, t => 1 - (1 - t) * (1 - t));   // black cab pulls up beside his parked car
  await wait(300); sc.inCab = true; sfx.door();
  await wait(500); sfx.vroom(); await tween(sc, { cabX: W + 20 }, 1500, t => t * t);
  go('d2_cab1');
}

/* ---------- cab to Balli ---------- */
function drawBalliFront(x) {
  ctx.fillStyle = '#9a8a7a'; ctx.fillRect(x - 6, 120, 76, 104);
  ctx.fillStyle = '#2f4a3a'; ctx.fillRect(x, 140, 64, 84);
  ctx.fillStyle = '#efe2c4'; ctx.fillRect(x + 4, 126, 56, 18); ctx.fillStyle = '#5a3418'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top'; ctx.fillText('BALLI', x + 12, 131);
  ctx.fillStyle = '#ffd98a'; ctx.fillRect(x + 6, 154, 26, 30);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 12, 172, 5, 5); ctx.fillRect(x + 21, 172, 5, 5); ctx.fillStyle = '#5a3418'; ctx.fillRect(x + 13, 172, 3, 2); ctx.fillRect(x + 22, 172, 3, 2);
  ctx.fillStyle = '#5a3418'; ctx.fillRect(x + 38, 160, 20, 64); ctx.fillStyle = '#f5c518'; ctx.fillRect(x + 53, 190, 2, 2);
}
SCENES.d2_cab1 = {
  init() { sc.dist = 0; sc.speed = 90; sc.bx = null; backBtn('select'); run(async () => { await wait(1800); sc.bx = W + 10; await until(() => sc.speed === 0); await wait(500); go('d2_balli'); }); },
  update(dt) {
    if (sc.bx !== null) { sc.bx -= sc.speed * dt; if (sc.bx <= 100) { sc.bx = 100; sc.speed = 0; } else sc.speed = Math.max(22, Math.min(90, (sc.bx - 100) * 1.4)); }
    sc.dist += sc.speed * dt;
  },
  draw() { drawCityRoad(sc.dist); if (sc.bx !== null) drawBalliFront(Math.round(sc.bx)); drawCab(16, 200 + (sc.speed > 0 ? bob(0, 6) : 0), 2, sc.dist / 20, 'AP', true); },
};

/* ---------- Balli: tiny place, strong coffee ---------- */
function drawCup(x, y) {
  ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y, 10, 9); ctx.fillRect(x + 10, y + 2, 3, 4);
  ctx.fillStyle = '#d8d8d8'; ctx.fillRect(x + 11, y + 3, 1, 2);
  ctx.fillStyle = '#3a1f10'; ctx.fillRect(x + 1, y + 1, 8, 2);
  ctx.fillStyle = '#e8e8e8'; ctx.fillRect(x - 2, y + 9, 14, 2);
}
SCENES.d2_balli = {
  init() {
    Object.assign(sc, { sips: 0, sipT: 0, buzz: 0, busy: false });
    hud('Sip the coffee <b>0/3</b>', 'Tap to sip together!', 'select');
    ui.onpointerdown = () => {
      if (sc.busy || sc.sipT > 0) return;
      sc.sipT = 1; sfx.pop();
      setTimeout(() => {
        if (state !== 'd2_balli') return;
        sc.sips++; sc.buzz = Math.min(1, sc.buzz + .35); sfx.good();
        toast(['STRONG!', 'WOW!', 'LOVE IT!'][sc.sips - 1]);
        spawn(44, 120, 4, 'heart', ['#e0457a', '#ff7aa8']); spawn(136, 120, 3, 'heart', ['#e0457a', '#ff7aa8']);
        setGoal(`Sip the coffee <b>${sc.sips}/3</b>`);
        if (sc.sips >= 3) { sc.busy = true; run(async () => { await wait(1800); go('d2_cab2'); }); }
      }, 450);
    };
  },
  update(dt) {
    if (sc.sipT > 0) sc.sipT = Math.max(0, sc.sipT - dt * 1.1);
    if (sc.sipT === 0 && Math.random() < dt * 3) spawn(108 + Math.random() * 6, 150, 1, 'smoke', ['#f4efe6'], 10);
    if (sc.sipT === 0 && Math.random() < dt * 3) spawn(66 + Math.random() * 6, 150, 1, 'smoke', ['#f4efe6'], 10);
  },
  draw() {
    // cosy little café: warm wall, brick, chalkboard, espresso machine
    ctx.fillStyle = '#e9d2b0'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#b5603e'; ctx.fillRect(0, 110, W, 60);
    ctx.fillStyle = '#9a4e30'; for (let y = 112; y < 170; y += 6) for (let x = (y / 6 % 2) * 6; x < W; x += 12) ctx.fillRect(x, y, 1, 5);
    ctx.fillStyle = '#2a2a2a'; ctx.fillRect(10, 30, 70, 50); ctx.fillStyle = '#4a3a2a'; ctx.fillRect(8, 28, 74, 2); ctx.fillRect(8, 80, 74, 2);
    ctx.fillStyle = '#f4efe6'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top'; ctx.fillText('BALLI', 24, 38);
    ctx.fillStyle = '#f5c518'; ctx.fillText('STRONG', 21, 54); ctx.fillText('COFFEE', 21, 66);
    ctx.fillStyle = '#9aa0a6'; ctx.fillRect(120, 60, 44, 36); ctx.fillStyle = '#c9cdd1'; ctx.fillRect(122, 62, 40, 10); ctx.fillStyle = '#2a2a2a'; ctx.fillRect(132, 80, 4, 10); ctx.fillRect(148, 80, 4, 10);
    ctx.fillStyle = '#ffd98a'; ctx.fillRect(150, 14, 10, 6); ctx.fillStyle = '#5a4a3a'; ctx.fillRect(154, 0, 2, 14);
    // the two of them
    const sh = Math.round(Math.sin(T * 50) * sc.buzz * 1.5);
    drawSprite(ABHIRAJ_D2, 20 + sh, 108, 3, { to: 18, blink: blinking(1.3) && sc.buzz < .5 });
    drawSprite(PINAAZ_D2, 112, 108 + bob(0) * 3, 3, { to: 18, blink: blinking(0) });
    if (sc.buzz > .5) { ctx.fillStyle = '#ffffff'; ctx.fillRect(20 + sh + 15, 108 + 18, 3, 3); ctx.fillRect(20 + sh + 30, 108 + 18, 3, 3); }   // wide awake!
    // tiny table
    ctx.fillStyle = '#5a341c'; ctx.fillRect(10, 162, 160, 5); ctx.fillStyle = '#7a4a2a'; ctx.fillRect(10, 167, 160, 40); ctx.fillStyle = '#5a341c'; ctx.fillRect(80, 207, 20, 60);
    // both cups rise together — they're both drinking
    const t = Math.sin(sc.sipT * Math.PI);
    drawCup(Math.round(64 - 22 * t), Math.round(153 - 20 * t));
    drawCup(Math.round(104 + 14 * t), Math.round(153 - 20 * t));
  },
};

/* ---------- cab to Mall of India... and the smell ---------- */
SCENES.d2_cab2 = {
  init() { sc.dist = 0; sc.signX = W + 40; backBtn('select'); run(async () => { await until(() => sc.signX < -90); await wait(300); go('d2_smell'); }); },
  update(dt) { sc.dist += 90 * dt; if (sc.dist > 80) sc.signX -= 80 * dt; },
  draw() { drawCityRoad(sc.dist); drawRoadSign(Math.round(sc.signX), 'MALL OF', 'INDIA'); drawCab(46, 200 + bob(0, 6), 2, sc.dist / 20, 'AP'); },
};

// the stink goes for both of them: Abhiraj (left) and Pinaaz (right)
const RIDE_SECS = 24, NOSES = [{ x: 42, y: 141 }, { x: 136, y: 141 }], NOSE = NOSES[0];
// where a stink cloud comes in from: either window, the AC vents up front, or the floor vent
function smellSource() {
  const k = Math.random();
  if (k < .3) return [-10, 96 + Math.random() * 76];
  if (k < .6) return [W + 10, 96 + Math.random() * 76];
  if (k < .8) return [Math.random() < .5 ? 67 : 113, 48];
  return [76 + Math.random() * 28, 232];
}
SCENES.d2_smell = {
  init() {
    Object.assign(sc, { t: 0, smell: 0, o2: 1, hold: false, gasp: 0, clouds: [], next: 1.2, over: false, dist: 0 });
    ui.innerHTML = `<div class="hud"><button class="back">◀</button><div class="goal">Survive the smell <b>${RIDE_SECS}s</b></div></div>
      <div class="nerves stink"><span>SMELL</span><div class="nbar"><i></i></div></div>
      <div class="nerves air"><span>BREATH</span><div class="nbar"><i></i></div></div>
      <div class="hint smellhint">Tap clouds to wave them away</div>
      <button class="breathe hold">HOLD<br>BREATH</button>`;
    ui.querySelector('.back').onpointerdown = e => { e.stopPropagation(); go('select'); };
    sc.sbar = ui.querySelector('.stink i'); sc.abar = ui.querySelector('.air i');
    const hb = ui.querySelector('.hold');
    hb.onpointerdown = e => { e.stopPropagation(); if (sc.gasp <= 0) { sc.hold = true; hb.classList.add('on'); } };
    hb.onpointerup = hb.onpointerleave = hb.onpointercancel = () => { sc.hold = false; hb.classList.remove('on'); };
    sc.hb = hb;
    ui.onpointerdown = e => {
      if (sc.over) return;
      const { x, y } = toCanvas(e);
      for (const c of sc.clouds) if (c.state === 'in' && Math.hypot(c.x - x, c.y - y) < c.r + 8) { c.state = 'waft'; const ox = c.x - 90, oy = c.y - 150, l = Math.hypot(ox, oy) || 1; c.vx = ox / l * 120; c.vy = oy / l * 120; sfx.pop(); return; }
    };
  },
  update(dt) {
    if (sc.over) return;
    sc.t += dt; sc.dist += 70 * dt;
    if (sc.t >= RIDE_SECS) { smellOver(true); return; }
    // breathing
    if (sc.gasp > 0) { sc.gasp -= dt; sc.hold = false; }
    if (sc.hold) { sc.o2 -= .22 * dt; if (sc.o2 <= 0) { sc.o2 = 0; sc.gasp = 1.2; sc.hold = false; sc.hb.classList.remove('on'); toast('GASP!', true); sfx.miss(); } }
    else sc.o2 = Math.min(1, sc.o2 + .45 * dt);
    // stink clouds drift in through the open window
    sc.next -= dt;
    if (sc.next <= 0) {
      const wave = 1 + Math.min(2, sc.t / 7 | 0);
      for (let i = 0; i < wave; i++) {
        const [x, y] = smellSource(), sneaky = Math.random() < .2;
        sc.clouds.push({ n: NOSES[Math.random() < .5 ? 0 : 1], x, y, r: sneaky ? 5 + Math.random() * 2 : 8 + Math.random() * 5, state: 'in', life: 1,
          sp: (28 + Math.random() * 14 + sc.t * .8) * (sneaky ? 1.5 : 1), wob: 10 + Math.random() * 18, ph: Math.random() * 6, age: 0, swap: Math.random() < .25 });
      }
      sc.next = 1.5 + Math.random() * 1.1 - Math.min(.5, sc.t / 40);
    }
    for (const c of sc.clouds) {
      if (c.state === 'waft') { c.x += c.vx * dt; c.y += c.vy * dt; c.life -= dt * 1.5; continue; }
      const dx = c.n.x - c.x, dy = c.n.y - c.y, d = Math.hypot(dx, dy);
      c.age += dt;
      if (c.swap && c.age > .8 && d > 40) { c.n = c.n === NOSES[0] ? NOSES[1] : NOSES[0]; c.swap = false; }
      if (d > 6) {
        const wob = Math.sin(c.age * 3 + c.ph) * c.wob * Math.min(1, d / 60);   // sideways drift, calming as it nears the nose
        c.x += (dx / d * c.sp + -dy / d * wob) * dt; c.y += (dy / d * c.sp + dx / d * wob) * dt;
      }
      if (d < 16) {   // at his nose
        c.life -= (sc.hold ? .9 : .6) * dt;
        if (!sc.hold) sc.smell += .55 * dt;
      }
    }
    sc.clouds = sc.clouds.filter(c => c.life > 0 && c.x > -60 && c.x < W + 60 && c.y > -60 && c.y < H + 60);
    sc.smell = Math.max(0, sc.smell - .04 * dt);
    if (sc.smell >= 1) { sc.smell = 1; smellOver(false); }
    if (sc.sbar) sc.sbar.style.width = (sc.smell * 100) + '%';
    if (sc.abar) sc.abar.style.width = (sc.o2 * 100) + '%';
    const g = ui.querySelector('.goal b'); if (g) g.textContent = Math.ceil(RIDE_SECS - sc.t) + 's';
  },
  draw() {
    // back seat of the cab
    ctx.fillStyle = '#3a3d42'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.beginPath(); ctx.rect(30, 50, 120, 50); ctx.clip(); ctx.translate(0, -150); drawCityRoad(sc.dist * 2); ctx.restore();   // rear window: the road behind
    ctx.fillStyle = '#2a2c30'; ctx.fillRect(28, 48, 124, 3); ctx.fillRect(28, 99, 124, 3);
    ctx.fillStyle = '#9fd0ee'; ctx.fillRect(0, 86, 12, 92); ctx.fillStyle = '#5a7a3a'; ctx.fillRect(0, 150, 12, 28);   // open side window
    ctx.fillStyle = '#26282c'; ctx.fillRect(12, 84, 4, 96);
    ctx.fillStyle = '#9fd0ee'; ctx.fillRect(W - 12, 86, 12, 92); ctx.fillStyle = '#5a7a3a'; ctx.fillRect(W - 12, 150, 12, 28);   // other window, also open
    ctx.fillStyle = '#26282c'; ctx.fillRect(W - 16, 84, 4, 96);
    ctx.fillStyle = '#1b1c1f'; ctx.fillRect(56, 44, 22, 6); ctx.fillRect(102, 44, 22, 6); ctx.fillStyle = '#4a4d52'; for (let i = 0; i < 22; i += 3) { ctx.fillRect(56 + i, 45, 2, 4); ctx.fillRect(102 + i, 45, 2, 4); }   // AC vents
    ctx.fillStyle = '#1b1c1f'; ctx.fillRect(70, 228, 40, 6); ctx.fillStyle = '#4a4d52'; for (let i = 0; i < 40; i += 4) ctx.fillRect(70 + i, 229, 2, 4);   // floor vent
    ctx.fillStyle = '#2f3238'; ctx.fillRect(14, 108, 152, 110);   // seat
    const green = sc.smell, hold = sc.hold;
    const ax = 18, ay = 120 + (sc.over && !sc.win ? 0 : bob(1)) * 3;
    drawSprite(ABHIRAJ_D2, ax, ay, 3, { to: 18, blink: blinking(1.3) || hold });
    ctx.fillStyle = `rgba(110,170,40,${green * .55})`; ctx.fillRect(ax + 12, ay + 12, 24, 24);   // turning green
    if (hold) { ctx.fillStyle = '#d39a76'; ctx.fillRect(ax + 6, ay + 24, 5, 6); ctx.fillRect(ax + 37, ay + 24, 5, 6); ctx.fillStyle = '#1f1512'; ctx.fillRect(ax + 21, ay + 30, 6, 3); }
    if (sc.gasp > 0) { ctx.fillStyle = '#3a1010'; ctx.fillRect(ax + 21, ay + 29, 6, 6); }
    const px = 112, py = 120 + bob(0) * 3;
    drawSprite(PINAAZ_D2, px, py, 3, { to: 18, blink: blinking(0) || hold });
    ctx.fillStyle = `rgba(110,170,40,${green * .55})`; ctx.fillRect(px + 12, py + 12, 24, 24);   // she's turning green too
    if (hold) { ctx.fillStyle = '#d9a07c'; ctx.fillRect(px + 6, py + 24, 5, 6); ctx.fillRect(px + 37, py + 24, 5, 6); ctx.fillStyle = '#b04a4f'; ctx.fillRect(px + 21, py + 25, 6, 2); }
    if (sc.gasp > 0) { ctx.fillStyle = '#3a1010'; ctx.fillRect(px + 21, py + 24, 6, 5); }
    // the clouds
    for (const c of sc.clouds) {
      ctx.globalAlpha = Math.max(0, Math.min(.85, c.life));
      disc(c.x, c.y, c.r, '#8fae3a'); disc(c.x - c.r * .6, c.y + 2, c.r * .7 | 0, '#a4c24a'); disc(c.x + c.r * .5, c.y - 2, c.r * .6 | 0, '#7c9a30');
      ctx.fillStyle = '#5a7020'; for (let k = 0; k < 3; k++) ctx.fillRect(c.x - 4 + k * 4, c.y - c.r - 4 + Math.round(Math.sin(T * 8 + k) * 2), 1, 4);
      ctx.globalAlpha = 1;
    }
    if (sc.smell > .6) { ctx.fillStyle = `rgba(120,160,40,${(sc.smell - .6) * .4})`; ctx.fillRect(0, 0, W, H); }
    if (sc.faint) { ctx.fillStyle = `rgba(0,0,0,${sc.faint})`; ctx.fillRect(0, 0, W, H); }
  },
};
function smellOver(win) {
  if (sc.over) return; sc.over = true; sc.win = win; sc.hold = false;
  run(async () => {
    if (win) { sfx.win(); toast('MADE IT!'); await wait(1400); go('d2_result', { win: true, title: 'MADE IT!', text: 'Still conscious.<br><b>Mall of India!</b>', next: () => completePart(3, 2) }); }
    else { sfx.sad(); toast('UGHHH...', true); await tween(sc, { faint: 1 }, 1200); go('d2_result', { win: false, title: 'FAINTED!', text: 'The smell got<br>both of you...', retry: 'd2_smell', bothDown: true }); }
  });
}

/* ---------- shared win / lose card ---------- */
SCENES.d2_result = {
  init(o) {
    sc.o = o; sc.cf = 0;
    ui.innerHTML = `<div class="banner">${o.title}</div><div class="prizeTxt">${o.text}</div><button class="btn">${o.win ? 'Continue ▶' : 'Try again'}</button>`;
    ui.querySelector('.btn').onclick = () => o.win ? o.next() : go(o.retry);
  },
  update(dt) { if (sc.o.win && (sc.cf += dt) > .12) { sc.cf = 0; spawn(Math.random() * W, -4, 2, 'confetti', ['#c8102e', '#f5c518', '#40613b', '#d6457a', '#fff'], 40); } },
  draw() {
    if (sc.o.night) { drawNightSky(H); ctx.fillStyle = '#25252b'; ctx.fillRect(0, 262, W, H - 262); }
    else if (sc.o.win) drawSunburst(90, 120); else { ctx.fillStyle = '#6a7a5a'; ctx.fillRect(0, 0, W, H); }
    const j = sc.o.win ? Math.round(Math.abs(Math.sin(T * 5)) * -4) : 0;
    if (sc.o.bothDown) drawSprite(PINAAZ_D2, 30, 236, 2, { rot: true });
    else drawSprite(PINAAZ_D2, 52, 214 + j, 2, { blink: blinking(0) });
    if (sc.o.win) drawSprite(ABHIRAJ_D2, 98, 214 + Math.round(Math.abs(Math.sin(T * 5 + 1)) * -4), 2, { blink: blinking(1) });
    else drawSprite(ABHIRAJ_D2, 92, 236, 2, { rot: true });   // flat out on the floor
  },
};
