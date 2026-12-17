'use strict';
/* ================= DAY 2 · end of Part 4 — Ghaziabad charge stop, Sector 52, good night ================= */

/* ---------- night drawing ---------- */
const STARS = Array.from({ length: 40 }, () => [rnd() * W | 0, rnd() * 150 | 0, rnd() < .3]);
function drawNightSky(groundY) {
  const cols = ['#0d1030', '#141a40', '#1c2450', '#27305c', '#343c68'];
  cols.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(0, i * groundY / 5, W, Math.ceil(groundY / 5) + 1); });
  for (const [x, y, big] of STARS) { ctx.fillStyle = (Math.floor(T * 2 + x) % 7) ? '#e8ecff' : '#8890b8'; ctx.fillRect(x, y, big ? 2 : 1, big ? 2 : 1); }
  ctx.fillStyle = '#fff6d0'; ctx.fillRect(140, 26, 14, 14); ctx.fillRect(138, 28, 18, 10); ctx.fillStyle = '#0d1030'; ctx.fillRect(146, 24, 12, 12);   // crescent moon
}
function drawNightRoad(dist) {
  drawNightSky(230);
  for (const b of CITY) {
    const x = ((b.x - dist * .15) % 216 + 216) % 216 - 18;
    ctx.fillStyle = '#1b2034'; ctx.fillRect(x, 224 - b.h, b.w, b.h);
    ctx.fillStyle = '#f5d36b'; for (let wy = 228 - b.h; wy < 218; wy += 7) for (let wx = 2; wx < b.w - 2; wx += 4) if ((wx * 7 + wy + b.x) % 5 < 2) ctx.fillRect(x + wx, wy, 2, 3);
  }
  for (let i = 0; i < 3; i++) {   // street lamps with a pool of light
    const x = ((i * 80 - dist * .6) % 240 + 240) % 240 - 30;
    ctx.fillStyle = '#3a3a44'; ctx.fillRect(x + 6, 170, 2, 56); ctx.fillRect(x + 6, 170, 10, 2);
    ctx.fillStyle = '#ffe9a0'; ctx.fillRect(x + 13, 172, 4, 2);
    ctx.fillStyle = 'rgba(255,233,160,.12)'; ctx.beginPath(); ctx.moveTo(x + 15, 174); ctx.lineTo(x - 5, 230); ctx.lineTo(x + 35, 230); ctx.fill();
  }
  ctx.fillStyle = '#4a4a52'; ctx.fillRect(0, 224, W, 6);
  ctx.fillStyle = '#25252b'; ctx.fillRect(0, 230, W, 60);
  ctx.fillStyle = '#9a9aa0'; for (let x = -(dist % 40); x < W; x += 40) ctx.fillRect(x, 262, 20, 2);
  ctx.fillStyle = '#3a3a40'; ctx.fillRect(0, 290, W, 30);
}
function drawNightCar(x, y, wheelT, heads) {
  ctx.fillStyle = 'rgba(255,246,200,.18)';   // headlight beam
  ctx.beginPath(); ctx.moveTo(x + 92, y + 19); ctx.lineTo(x + 170, y + 10); ctx.lineTo(x + 170, y + 40); ctx.fill();
  drawCar(x, y, 2, wheelT, heads);
}
// Bharat Petroleum station, yellow and blue, with an EV charger
function drawBPCL(x) {
  ctx.fillStyle = 'rgba(255,240,170,.18)'; ctx.fillRect(x, 126, 160, 100);
  ctx.fillStyle = '#f5c518'; ctx.fillRect(x, 104, 160, 22);
  ctx.fillStyle = '#1f4e9c'; ctx.fillRect(x, 110, 160, 12);
  ctx.fillStyle = '#ffffff'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top'; ctx.fillText('BHARAT PETROLEUM', x + 16, 112);
  ctx.fillStyle = '#d8d8d8'; ctx.fillRect(x + 8, 126, 5, 100); ctx.fillRect(x + 147, 126, 5, 100);
  ctx.fillStyle = '#ffffff'; for (let i = 20; i < 150; i += 26) ctx.fillRect(x + i, 126, 10, 2);   // canopy lights
  // EV charging pillar
  ctx.fillStyle = '#1f4e9c'; ctx.fillRect(x + 112, 168, 20, 58); ctx.fillStyle = '#e8efe8'; ctx.fillRect(x + 114, 172, 16, 26);
  ctx.fillStyle = '#1f4e9c'; ctx.fillText('EV', x + 115, 180);
  ctx.fillStyle = '#f5c518'; ctx.fillRect(x + 118, 204, 8, 12);
}
function drawHerBuildingNight() {
  drawHerBuilding();
  ctx.fillStyle = 'rgba(13,16,48,.62)'; ctx.fillRect(0, 0, W, H);
  for (let fy = 84; fy < 200; fy += 46) for (let fx = 12; fx < W; fx += 42) if ((fx + fy) % 3) { ctx.fillStyle = '#f5d36b'; ctx.fillRect(fx, fy, 24, 22); ctx.fillStyle = '#c9a24a'; ctx.fillRect(fx + 11, fy, 2, 22); }
  ctx.fillStyle = '#ffe9a0'; ctx.fillRect(138, 196, 6, 4); ctx.fillStyle = 'rgba(255,233,160,.15)'; ctx.fillRect(118, 196, 56, 60);   // gate light
  ctx.fillStyle = '#fff6d0'; ctx.fillRect(150, 20, 12, 12); ctx.fillStyle = 'rgba(13,16,48,1)'; ctx.fillRect(155, 18, 10, 10);
}

/* ---------- the night drives ---------- */
const NIGHT_LEGS = {
  bpcl: { sign: ['GHAZIABAD', ''], stopAt: 6, next: () => go('d2_bpcl'), dest: x => drawBPCL(x) },
  drop: { sign: ['SECTOR', '52'], stopAt: 70, next: () => go('d2_dropoff'), dest: () => {} },
};
SCENES.d2_night = {
  init(leg) {
    sc.leg = NIGHT_LEGS[leg]; sc.legName = leg; sc.dist = 0; sc.speed = 90; sc.signX = null; sc.bx = null;
    backBtn('select');
    run(async () => {
      await wait(600); sc.signX = W + 30;
      await until(() => sc.signX < -90);
      if (leg === 'drop') { await wait(500); go('d2_dropoff'); return; }
      sc.bx = W + 10; await until(() => sc.speed === 0); await wait(500); sc.leg.next();
    });
  },
  update(dt) {
    if (sc.bx !== null) { sc.bx -= sc.speed * dt; const s = sc.leg.stopAt; if (sc.bx <= s) { sc.bx = s; sc.speed = 0; } else sc.speed = Math.max(22, Math.min(90, (sc.bx - s) * 1.4)); }
    if (sc.signX !== null) sc.signX -= sc.speed * .9 * dt;
    sc.dist += sc.speed * dt;
  },
  draw() {
    drawNightRoad(sc.dist);
    if (sc.signX !== null) drawRoadSign(Math.round(sc.signX), sc.leg.sign[0], sc.leg.sign[1]);
    if (sc.bx !== null) sc.leg.dest(Math.round(sc.bx));
    drawNightCar(16, 200 + (sc.speed > 0 ? bob(0, 6) : 0), sc.dist / 20, 'AP');
  },
};

/* ---------- charging at Bharat Petroleum, Ghaziabad ---------- */
SCENES.d2_bpcl = {
  init() {
    sc.b = 41; sc.plug = true; sc.carX = 16; backBtn('select');
    run(async () => {
      await wait(500); sfx.pop();
      await tween(sc, { b: 86 }, 3600, t => t);
      sfx.ding(); toast('CHARGED!');
      await wait(1200); sc.plug = false; sfx.door();
      await wait(400); sfx.vroom(); await tween(sc, { carX: W + 20 }, 1600, t => t * t);
      go('d2_night', 'drop');
    });
  },
  update(dt) {
    if (sc.plug && Math.random() < dt * 8) spawn(118 + Math.random() * 6, 208, 1, 'spark', ['#f5d020', '#fff'], 20);
    if (Math.random() < dt * 1.5) spawn(16 + 60, 196, 1, 'heart', ['#e0457a', '#ff7aa8']);   // cosy in the car while it charges
  },
  draw() {
    drawNightRoad(0); drawBPCL(6);
    drawNightCar(Math.round(sc.carX), 200, sc.carX / 10, 'AP');
    if (sc.plug) { ctx.fillStyle = '#1b1b1b'; for (let i = 0; i <= 20; i++) { const t = i / 20, x = 124 - 14 * t, y = 206 + Math.sin(t * Math.PI) * 10; ctx.fillRect(Math.round(x), Math.round(y), 3, 3); } }
    const b = Math.round(sc.b), x = 44, y = 50;
    ctx.fillStyle = '#e8e8e8'; ctx.fillRect(x, y, 86, 40); ctx.fillRect(x + 86, y + 12, 6, 16);
    ctx.fillStyle = '#0d1a24'; ctx.fillRect(x + 3, y + 3, 80, 34);
    ctx.fillStyle = b < 60 ? '#f5a623' : '#6fbf5a'; ctx.fillRect(x + 3, y + 3, Math.round(80 * b / 100), 34);
    ctx.fillStyle = '#ffffff'; ctx.font = '8px "Press Start 2P", monospace'; ctx.textBaseline = 'top'; ctx.fillText(b + '%', x + 43 - String(b + '%').length * 4, y + 16);
  },
};

/* ---------- Sector 52: dropping her home, good night ---------- */
SCENES.d2_dropoff = {
  init() {
    Object.assign(sc, { ay: 0, bang: false, carX: W + 20, out: false, px: 100, pGone: false, wave: false, abOut: false });
    backBtn('select');
    run(async () => {
      sfx.vroom(); await tween(sc, { carX: -6 }, 1700, t => 1 - (1 - t) * (1 - t));
      await wait(300); sfx.door(); sc.out = true;   // only Pinaaz gets out; Abhiraj stays at the wheel
      await wait(600);
      await tween(cam, { x: 90, y: 196, z: 1.6 }, 900);
      await dialog([{ who: 'Abhiraj', text: 'Good night, Pinaaz!' }, { who: 'Pinaaz', text: 'Good night! See you soon.' }]);
      sc.wave = true; spawn(124, 170, 8, 'heart', ['#e0457a', '#ff7aa8']); sfx.sparkle();
      await wait(700);
      sfx.blip(); tween(sc, { ay: 1 }, 500, t => 1 - (1 - t) * (1 - t));   // someone is watching...
      await tween(cam, { x: 67, y: 142, z: 3 }, 700);
      await wait(300); sc.bang = true; sfx.ding();   // !
      await wait(1500);
      await tween(cam, { x: 90, y: 160, z: 1 }, 600);
      sc.walking = true; await tween(sc, { px: 210 }, 1900, t => t); sc.walking = false; sc.pGone = true;
      sfx.door(); await wait(900);
      go('d2_result', { win: true, night: true, title: 'GOOD NIGHT', text: 'Day 2<br><b>complete!</b>', next: () => completePart(4, 2) });
    });
  },
  update(dt) { if (sc.wave && Math.random() < dt * 2) spawn(50, 204, 1, 'heart', ['#e0457a', '#ff7aa8']); },
  draw() {
    drawHerBuildingNight();
    if (sc.ay > 0) {   // the aunty pops up in her window to watch
      const gx = 56, gy = 152 - Math.round(18 * sc.ay);
      ctx.save(); ctx.beginPath(); ctx.rect(54, 130, 24, 22); ctx.clip();
      ctx.fillStyle = '#f5d36b'; ctx.fillRect(54, 130, 24, 22);
      drawSprite(AUNTY, gx, gy, 1, { blink: blinking(.7) });
      ctx.restore();
      ctx.fillStyle = '#c9a24a'; ctx.fillRect(54, 150, 24, 2);   // sill
      if (sc.bang) {   // a bouncing "!" above her head
        const ex = gx + 9, ey = 120 + Math.round(Math.abs(Math.sin(T * 6)) * -2);
        ctx.fillStyle = '#1b1215'; ctx.fillRect(ex - 1, ey - 1, 4, 9); ctx.fillRect(ex - 1, ey + 9, 4, 4);
        ctx.fillStyle = '#ff3b3b'; ctx.fillRect(ex, ey, 2, 7); ctx.fillRect(ex, ey + 10, 2, 2);
      }
    }
    drawNightCar(Math.round(sc.carX), 218, 0, sc.out ? 'A' : 'AP');
    if (sc.out && !sc.pGone) {
      drawSprite(sc.wave ? PINAAZ_D2_SMILE : PINAAZ_D2, Math.round(sc.px), 172 + (sc.walking ? bob(0, 8) : bob(0)) * 3, 3, { blink: !sc.wave && blinking(0) });
      if (sc.wave && !sc.walking) { ctx.fillStyle = '#d9a07c'; ctx.fillRect(Math.round(sc.px) + 44, 196 + Math.round(Math.sin(T * 10) * 4), 6, 6); }   // waving
    }
  },
};
