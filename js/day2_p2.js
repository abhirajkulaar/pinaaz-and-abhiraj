'use strict';
/* ================= DAY 2 · PART 2 — Cold Shower ================= */

/* ---------- arriving in Delhi ---------- */
SCENES.d2_delhi = {
  init() { sc.dist = 0; sc.signX = W + 40; backBtn('select'); run(async () => { await until(() => sc.signX < -90); await wait(300); go('d2_unload'); }); },
  update(dt) { sc.dist += 90 * dt; if (sc.dist > 80) sc.signX -= 80 * dt; },
  draw() { drawHighway(sc.dist, sc.signX, true); drawCar(46, 200 + bob(0, 6), 2, sc.dist / 20, 'A'); },
};

/* ---------- quick! unload the car ---------- */
function drawDelhiFlat() {
  drawDaySky(254);
  ctx.fillStyle = '#d9b48a'; ctx.fillRect(0, 60, W, 194);
  ctx.fillStyle = '#c49a6c'; for (let y = 60; y < 254; y += 48) ctx.fillRect(0, y, W, 3);
  for (let fy = 72; fy < 230; fy += 48) for (let fx = 60; fx < W; fx += 44) {   // windows + little balconies
    ctx.fillStyle = '#5b7f99'; ctx.fillRect(fx, fy, 26, 22); ctx.fillStyle = '#ffffff'; ctx.fillRect(fx + 12, fy, 2, 22);
    ctx.fillStyle = '#6a6a6a'; ctx.fillRect(fx - 3, fy + 22, 32, 3); for (let i = 0; i < 32; i += 4) ctx.fillRect(fx - 3 + i, fy + 14, 1, 8);
  }
  ctx.fillStyle = '#7a4a24'; ctx.fillRect(6, 196, 26, 58); ctx.fillStyle = '#5a3418'; ctx.fillRect(8, 198, 22, 56);
  ctx.fillStyle = '#f5c518'; ctx.fillRect(26, 226, 2, 3);
  ctx.fillStyle = '#a8a8a8'; ctx.fillRect(0, 254, W, H - 254);
  ctx.fillStyle = '#989898'; for (let x = 0; x < W; x += 20) ctx.fillRect(x, 254, 1, H - 254);
}
SCENES.d2_unload = {
  init() {
    sc.out = 0; sc.flying = []; sc.done = false;
    hud(`Unload the car <b>0/${CARGO.length}</b>`, 'Tap fast to unload!', 'select');
    ui.onpointerdown = () => {
      if (sc.out >= CARGO.length) return;
      const it = CARGO[sc.out++]; sfx.pop();
      const f = { it, t: 0 }; sc.flying.push(f);
      setGoal(`Unload the car <b>${sc.out}/${CARGO.length}</b>`);
      if (sc.out === CARGO.length) run(async () => {
        await wait(900); sc.done = true;
        const al = document.createElement('div'); al.className = 'alert'; al.innerHTML = '⏱ 5 MINUTES<br><span>to take a bath!</span>';
        ui.appendChild(al); for (let i = 0; i < 3; i++) setTimeout(() => state === 'd2_unload' && beep(880, .12), i * 200);
        await wait(2000); go('d2_bath');
      });
    };
  },
  update(dt) { for (const f of sc.flying) f.t = Math.min(1, f.t + dt * 2.2); },
  draw() {
    drawDelhiFlat();
    drawCar(LOAD_CX, LOAD_CY, LOAD_S, 0, sc.done ? '' : '');
    drawTailgate(LOAD_CX, LOAD_CY, LOAD_S, true);
    // each item arcs from the boot to the front door
    sc.flying.forEach((f, i) => {
      const t = f.t, x0 = LOAD_CX + 18, y0 = 214, x1 = 8 + (i % 2) * 12, y1 = 226 - (i >> 1) * 4;
      const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * 50;
      f.it.draw(Math.round(x - f.it.w / 2), Math.round(y - f.it.h / 2));
    });
    if (!sc.done) drawSprite(ABHIRAJ_D2, 30, 198 + bob(0, 6) * 2, 2, { blink: blinking(1.3) });
  },
};

/* ---------- the freezing shower ---------- */
// sprite-space regions (cols / rows of ABHIRAJ_BATH) for each body part
const PARTS = {
  head: { label: 'HEAD', col: 7.5, row: 0, box: [3, 0, 10, 7], chill: .5 },
  body: { label: 'BODY', col: 7.5, row: 13, box: [1, 13, 14, 15], chill: .38 },   // the whole body: arms, chest, legs
};
const TOOLS = { soap: 'BODY<br>WASH', shampoo: 'SHAM-<br>POO', cond: 'CONDI-<br>TIONER', brush: 'BRUSH' };
const BX0 = 58, BY0 = 110, BS = 4, STREAM_X = 90, FLOOR_Y = 222, GAME_SECS = 300, TIME_SPEED = 6;   // 5 game-minutes ≈ 50 real seconds
const partX = p => STREAM_X - (BX0 + PARTS[p].col * BS + 2);   // body offset that puts part p under the water
const IDLE_OFF = 44;
const BUBBLES = Object.fromEntries(Object.entries(PARTS).map(([k, p]) => {
  const [c, r, w, h] = p.box, out = [];
  for (let i = 0; i < (k === 'body' ? 16 : 8); i++) out.push([(c + ((i * 37) % 97) / 97 * w), (r + ((i * 53) % 89) / 89 * h), 1 + (i % 3)]);
  return [k, out];
}));

SCENES.d2_bath = {
  init() {
    Object.assign(sc, { secs: GAME_SECS, cold: .1, off: IDLE_OFF, rinse: null, aim: 'head', inWater: false, drag: null, tool: null, frozen: 0, over: false, brushAnim: 0, brushN: 0,
      lather: {}, prog: {}, washed: {}, shampooDone: false, condDone: false, brushDone: false });
    ui.innerHTML = `<div class="hud"><button class="back">◀</button><div class="goal">⏱ <b>5:00</b></div></div>
      <div class="nerves cold"><span>COLD</span><div class="nbar"><i></i></div></div>
      <div class="checklist"></div>
      <button class="stepin">🚿 GET UNDER THE WATER</button>
      <div class="ctrls">
        ${Object.entries(TOOLS).map(([k, v]) => `<button class="ctrl tool" data-t="${k}">${v}</button>`).join('')}
        ${Object.entries(PARTS).map(([k, p]) => `<button class="ctrl part" data-p="${k}">${p.label}</button>`).join('')}
      </div>`;
    ui.querySelector('.back').onpointerdown = e => { e.stopPropagation(); go('select'); };
    sc.cbar = ui.querySelector('.cold i');
    ui.querySelectorAll('.tool').forEach(b => b.onpointerdown = e => { e.stopPropagation(); pickTool(b.dataset.t); });
    // body-part buttons choose which part faces the water; the big button (or dragging him left/right) steps in and out
    ui.querySelectorAll('.part').forEach(b => { b.onpointerdown = e => { e.stopPropagation(); e.preventDefault(); partDown(b.dataset.p); }; });
    sc.step = ui.querySelector('.stepin');
    sc.step.onpointerdown = e => { e.stopPropagation(); e.preventDefault(); setWater(!sc.inWater); };
    ui.onpointerdown = e => {
      const { x, y } = toCanvas(e);
      const cx = BX0 + sc.off + 32;
      if (y > 90 && y < FLOOR_Y + 4 && Math.abs(x - cx) < 44) { sc.drag = { x0: x }; ui.setPointerCapture && ui.setPointerCapture(e.pointerId); }
    };
    ui.onpointermove = e => {
      if (!sc.drag) return;
      const dx = toCanvas(e).x - sc.drag.x0;
      if (dx < -14 && !sc.inWater) { setWater(true); sc.drag.x0 += dx; }
      if (dx > 14 && sc.inWater) { setWater(false); sc.drag.x0 += dx; }
    };
    ui.onpointerup = ui.onpointercancel = () => { sc.drag = null; };
    bathUI(); markUnder();
  },
  update(dt) {
    if (sc.over) return;
    sc.secs -= dt * TIME_SPEED;
    if (sc.secs <= 0) { sc.secs = 0; bathOver(false); return; }
    if (sc.frozen > 0) { sc.frozen -= dt; if (sc.inWater) setWater(false); }
    if (sc.brushFoam > 0) sc.brushFoam -= dt * .5;
    if (sc.brushAnim > 0) sc.brushAnim -= dt;
    const target = sc.rinse ? partX(sc.rinse) : IDLE_OFF;
    sc.off += (target - sc.off) * Math.min(1, dt * 12);
    const hitting = sc.rinse && Math.abs(sc.off - target) < 3;
    if (hitting) {
      const p = sc.rinse;
      sc.cold += PARTS[p].chill * dt;
      // water on the head runs down and rinses the body too; aiming at the body keeps the hair dry
      const wet = p === 'head' ? ['head', 'body'] : [p];
      for (const q of wet) {
        if (!sc.lather[q]) continue;
        sc.prog[q] = Math.min(1, (sc.prog[q] || 0) + dt * 1.25);
        if (sc.prog[q] >= 1) rinsed(q);
      }
      if (Math.random() < dt * 20) spawn(STREAM_X + (Math.random() - .5) * 14, streamEnd(), 1, 'spark', ['#cfeaff', '#ffffff'], 50);
    } else sc.cold = Math.max(0, sc.cold - .1 * dt);
    if (sc.cold >= 1) {
      sc.cold = .7; sc.frozen = 2; setWater(false); sfx.miss(); toast('BRRRR!', true);
    }
    if (sc.cbar) sc.cbar.style.width = (sc.cold * 100) + '%';
    const g = ui.querySelector('.goal b'); if (g) { const s = Math.ceil(sc.secs); g.textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; }
  },
  draw() {
    // icy bathroom tiles
    ctx.fillStyle = '#d6e4ea'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#bccdd5'; for (let y = 0; y < FLOOR_Y; y += 16) ctx.fillRect(0, y, W, 1); for (let x = 0; x < W; x += 16) ctx.fillRect(x, 0, 1, FLOOR_Y);
    ctx.fillStyle = '#eef8ff'; for (let x = 0; x < W; x += 6) ctx.fillRect(x, 0, 3, 2 + (x * 7) % 5);   // frost
    ctx.fillStyle = '#6f8792'; ctx.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);
    ctx.fillStyle = '#5a707b'; for (let x = 0; x < W; x += 20) ctx.fillRect(x, FLOOR_Y, 1, H - FLOOR_Y);
    // shower head + pipe
    ctx.fillStyle = '#9aa3ab'; ctx.fillRect(STREAM_X - 1, 30, 3, 26); ctx.fillRect(STREAM_X - 1, 30, 40, 3);
    ctx.fillStyle = '#c9d1d8'; ctx.fillRect(STREAM_X - 10, 56, 21, 6); ctx.fillStyle = '#7d868e'; ctx.fillRect(STREAM_X - 8, 61, 17, 2);
    // ice-cold water
    const end = streamEnd();
    for (let i = 0; i < 9; i++) {
      const x = STREAM_X - 8 + i * 2, ph = (T * 220 + i * 37) % 24;
      for (let y = 64 + ph - 24; y < end; y += 24) { ctx.fillStyle = i % 2 ? '#a8d8f5' : '#e0f4ff'; ctx.fillRect(x, Math.max(64, y), 1, 10); }
    }
    // Abhiraj, shivering harder the colder he gets
    const shiver = (sc.cold * 2.5 + (sc.frozen > 0 ? 2 : 0)) * Math.sin(T * 70);
    const x = Math.round(BX0 + sc.off + shiver), y = BY0;
    drawSprite(ABHIRAJ_BATH, x, y, BS, { blink: blinking(1.3) });
    // goosebumps / blue tint on the part under the water
    if (sc.rinse) { const [c, r, w, h] = PARTS[sc.rinse].box; ctx.fillStyle = 'rgba(90,160,230,.28)'; ctx.fillRect(x + c * BS, y + r * BS, w * BS, h * BS); }
    // lather
    for (const p in sc.lather) {
      const a = 1 - (sc.prog[p] || 0); if (a <= 0) continue;
      ctx.globalAlpha = a;
      const col = sc.lather[p] === 'cond' ? '#fff1e0' : sc.lather[p] === 'shampoo' ? '#ffffff' : '#eaf6ff';
      for (const [bc, br, rr] of BUBBLES[p]) {
        disc(x + bc * BS, y + br * BS, rr + 1, '#c9d6de'); disc(x + bc * BS, y + br * BS, rr, col);
      }
      ctx.globalAlpha = 1;
    }
    // brushing teeth
    if (sc.brushAnim > 0 || (sc.brushDone && sc.brushFoam > 0)) {
      const bx = x + 9 * BS + Math.round(Math.sin(T * 40) * 3), by = y + 10 * BS;
      ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 6 * BS, y + 10 * BS, 4 * BS, BS);
      if (sc.brushAnim > 0) { ctx.fillStyle = '#3aa0ff'; ctx.fillRect(bx, by + 1, 30, 4); ctx.fillStyle = '#ffffff'; ctx.fillRect(bx, by - 2, 6, 3); }
    }
    // cold breath puffs + blue chill
    if (Math.random() < .03 + sc.cold * .06) spawn(x + 13 * BS, y + 9 * BS, 1, 'smoke', ['#eef8ff', '#dfeff8'], 20);   // cold breath, off to the side
    ctx.fillStyle = `rgba(120,180,255,${sc.cold * .22 + (sc.frozen > 0 ? .2 : 0)})`; ctx.fillRect(0, 0, W, H);
  },
};
function streamEnd() {
  const target = sc.rinse ? partX(sc.rinse) : IDLE_OFF;
  return sc.rinse && Math.abs(sc.off - target) < 3 ? BY0 + PARTS[sc.rinse].row * BS : FLOOR_Y;
}
function pickTool(t) {
  if (sc.over || sc.frozen > 0) return;
  if (t === 'brush') { brushTap(); return; }   // every tap on BRUSH is one scrub — no mode to get stuck in
  sc.tool = sc.tool === t ? null : t; sfx.tap(); bathUI();
}
function partDown(p) {
  if (sc.over || sc.frozen > 0) return;
  const t = sc.tool;
  if (t) {
    if (t === 'soap' && p === 'head') { toast('USE SHAMPOO!', true); return; }
    if ((t === 'shampoo' || t === 'cond') && p !== 'head') { toast('THAT\'S FOR HAIR!', true); return; }
    if (t === 'cond' && !sc.shampooDone) { toast('SHAMPOO FIRST!', true); return; }
    if (sc.lather[p]) { toast('RINSE FIRST!', true); return; }
    sc.lather[p] = t; sc.prog[p] = 0; sc.tool = null; sc.aim = p; markUnder(); sfx.pop();
    spawn(BX0 + sc.off + PARTS[p].col * BS, BY0 + PARTS[p].row * BS + 8, 8, 'spark', ['#ffffff', '#cfeaff'], 40);
    bathUI(); return;
  }
  sc.aim = p; sfx.tap(); setWater(sc.inWater);
}
// step in / out of the water with the currently aimed body part
function setWater(on) {
  if (on && (sc.frozen > 0 || sc.over)) return;
  sc.inWater = on; sc.rinse = on ? sc.aim : null;
  if (sc.rinse && !sc.lather[sc.rinse]) sc.prog[sc.rinse] = 0;
  markUnder();
}
function markUnder() {
  ui.querySelectorAll('.part').forEach(b => { b.classList.toggle('aim', b.dataset.p === sc.aim); b.classList.toggle('on', sc.inWater && b.dataset.p === sc.aim); });
  if (sc.step) { sc.step.classList.toggle('in', sc.inWater); sc.step.textContent = sc.inWater ? '🥶 STEP OUT' : '🚿 GET UNDER THE WATER'; }
}
function rinsed(p) {
  const what = sc.lather[p]; delete sc.lather[p]; sc.prog[p] = 0; sfx.good();
  if (what === 'shampoo') { sc.shampooDone = true; toast('HAIR CLEAN!'); }
  if (what === 'cond') { sc.condDone = true; toast('SO SOFT!'); }
  if (what === 'soap') { sc.washed[p] = true; toast(p.toUpperCase() + ' CLEAN!'); }
  bathUI(); checkBathDone();
}
function brushTap() {
  if (sc.brushDone) { toast('ALREADY FRESH!'); return; }
  sc.tool = null; sc.brushN++; sc.brushAnim = .35; sfx.tap(sc.brushN % 8);
  if (sc.brushN === 1) toast('KEEP TAPPING!');
  if (sc.brushN >= 14) { sc.brushDone = true; sc.brushFoam = 1; sfx.good(); toast('MINTY FRESH!'); bathUI(); checkBathDone(); }
  else bathUI();
}
function bathUI() {
  const row = (ok, txt, cls = '') => `<div class="${cls}${ok ? ' ok' : ''}">${ok ? '✓' : '·'} ${txt}</div>`;
  const cl = ui.querySelector('.checklist');
  if (cl) cl.innerHTML = row(sc.shampooDone, 'Shampoo') + row(sc.condDone, 'Conditioner') + row(!!sc.washed.body, 'Body wash') + row(sc.brushDone, sc.brushN && !sc.brushDone ? `Brush ${sc.brushN}/14` : 'Brush', 'brush');
  ui.querySelectorAll('.tool').forEach(b => b.classList.toggle('sel', b.dataset.t === sc.tool));
  const bb = ui.querySelector('.tool[data-t="brush"]'); if (bb) bb.innerHTML = sc.brushDone ? 'BRUSH ✓' : sc.brushN ? `BRUSH<br>${sc.brushN}/14` : 'BRUSH';
  ui.querySelectorAll('.part').forEach(b => b.classList.toggle('target', !!sc.tool));
}
function checkBathDone() {
  if (sc.shampooDone && sc.condDone && sc.brushDone && sc.washed.body) bathOver(true);
}
function bathOver(win) {
  if (sc.over) return; sc.over = true; sc.rinse = null; sc.inWater = false;
  const left = Math.ceil(sc.secs);
  run(async () => {
    if (win) { sfx.win(); toast('FRESH & CLEAN!'); } else { sfx.sad(); }
    await wait(1200);
    go('d2_bathend', { win, left });
  });
}
SCENES.d2_bathend = {
  init({ win, left }) {
    sc.win = win;
    ui.innerHTML = win
      ? `<div class="banner">READY!</div><div class="prizeTxt">Done with<br><b>${left / 60 | 0}:${String(left % 60).padStart(2, '0')}</b><br>to spare</div><button class="btn">Continue ▶</button>`
      : `<div class="banner">TIME'S UP!</div><div class="prizeTxt">Still freezing<br>and soapy...</div><button class="btn">Try again</button>`;
    ui.querySelector('.btn').onclick = () => win ? completePart(2, 2) : go('d2_bath');
    if (win) sc.cf = 0;
  },
  update(dt) { if (sc.win && (sc.cf += dt) > .12) { sc.cf = 0; spawn(Math.random() * W, -4, 2, 'confetti', ['#3aa0ff', '#ffffff', '#f5c518', '#cfeaff'], 40); } },
  draw() {
    if (sc.win) drawSunburst(90, 120, '#cfeaff', '#a8d8f5'); else { ctx.fillStyle = '#9fb8c8'; ctx.fillRect(0, 0, W, H); }
    drawSprite(sc.win ? ABHIRAJ_D2 : ABHIRAJ_BATH, 74, 214 + (sc.win ? Math.round(Math.abs(Math.sin(T * 5)) * -4) : Math.round(Math.sin(T * 60))), 2, { blink: blinking(1) });
  },
};
