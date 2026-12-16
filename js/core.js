'use strict';
/* ================= CORE: canvas, camera, sound, helpers, scenes ================= */
const W = 180, H = 320;
const game = document.getElementById('game');
const cv = document.getElementById('cv');
const scr = cv.getContext('2d');
const ui = document.getElementById('ui');
cv.width = W; cv.height = H;
// everything is drawn into a world buffer, then blitted through the camera
const buf = document.createElement('canvas'); buf.width = W; buf.height = H;
const ctx = buf.getContext('2d');

function fit() {
  const w = Math.floor(Math.min(innerWidth, innerHeight * W / H));
  game.style.width = w + 'px';
  game.style.height = Math.floor(w * H / W) + 'px';
  game.style.setProperty('--px', (w / W) + 'px');
  scr.imageSmoothingEnabled = false;
}
addEventListener('resize', fit); fit();
function toCanvas(e) {
  const r = cv.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
}

/* ---------- sound ---------- */
let AC = null;
function beep(f, d = .1, type = 'square', vol = .05, slide = 0) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime;
    o.type = type; o.frequency.setValueAtTime(f, n);
    if (slide) o.frequency.linearRampToValueAtTime(Math.max(20, f + slide), n + d);
    g.gain.setValueAtTime(vol, n); g.gain.exponentialRampToValueAtTime(.0001, n + d);
    o.connect(g).connect(AC.destination); o.start(n); o.stop(n + d);
  } catch (e) {}
}
const seq = (notes, gap = 80, d = .1) => notes.forEach((f, i) => setTimeout(() => beep(f, d), i * gap));
const sfx = {
  tap: (i = 0) => beep(520 + i * 40, .05),
  good: () => seq([784, 1046]),
  perfect: () => seq([784, 1046, 1318], 60),
  miss: () => beep(200, .22, 'sawtooth', .04, -90),
  knot: () => seq([523, 659, 784], 80, .12),
  win: () => seq([523, 659, 784, 1046, 784, 1046, 1318], 130, .16),
  blip: () => beep(880, .02, 'square', .02),
  lock: () => beep(140, .12, 'square', .04),
  boom: () => { beep(120, .5, 'sawtooth', .09, -100); beep(60, .6, 'square', .07, -30); },
  sparkle: () => seq([1318, 1568, 2093], 70, .08),
  rise: () => beep(200, 1.2, 'square', .04, 900),
  jump: () => beep(330, .12, 'square', .04, 300),
  step: () => beep(90, .05, 'triangle', .08),
  sad: () => seq([392, 370, 349, 330], 260, .25),
  heart: () => beep(70, .09, 'sine', .12),
  pop: () => beep(660, .06, 'square', .04, 200),
  send: () => beep(600, .15, 'sine', .06, 600),
  ding: () => seq([1046, 1318], 90, .15),
  door: () => beep(110, .15, 'square', .06, -40),
  vroom: () => beep(80, 1.5, 'sawtooth', .04, 160),
};

/* ---------- drawing helpers ---------- */
function drawSprite(sp, x, y, s = 1, o = {}) {
  const rows = sp.rows, w = rows[0].length, r0 = o.from || 0, r1 = o.to || rows.length;
  for (let r = r0; r < r1; r++) for (let c = 0; c < w; c++) {
    let ch = rows[r][c];
    if (ch === '.') continue;
    if (o.blink && ch === 'E') ch = 'S';
    ctx.fillStyle = o.tint || sp.pal[ch];
    let px = o.flip ? w - 1 - c : c, py = r;
    if (o.rot) { px = r; py = w - 1 - c; }
    ctx.fillRect(Math.round(x + px * s), Math.round(y + py * s), s, s);
  }
}
function spriteURL(sp, s) {
  const c = document.createElement('canvas'), rows = sp.rows;
  c.width = rows[0].length * s; c.height = rows.length * s;
  const g = c.getContext('2d');
  rows.forEach((row, r) => [...row].forEach((ch, i) => { if (ch !== '.') { g.fillStyle = sp.pal[ch]; g.fillRect(i * s, r * s, s, s); } }));
  return c.toDataURL();
}
function drawHeart(x, y, col, s = 1) {
  ctx.fillStyle = col;
  HEART.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === 'X') ctx.fillRect(Math.round(x + c * s), Math.round(y + r * s), s, s); }));
}
function drawSunburst(cx, cy, c1 = '#f7d77a', c2 = '#f2c14e') {
  ctx.fillStyle = c1; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = c2;
  for (let i = 0; i < 12; i++) {
    const a = T * .4 + i * Math.PI / 6;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 400, cy + Math.sin(a) * 400);
    ctx.lineTo(cx + Math.cos(a + .26) * 400, cy + Math.sin(a + .26) * 400);
    ctx.fill();
  }
}
const LOCK_URL = spriteURL(LOCK, 4), POTATO_URL = spriteURL(POTATO, 4);
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const BG = (() => {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#e9dcc5'; g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 2) { g.fillStyle = `rgba(90,55,20,${(y / H) * .14})`; g.fillRect(0, y, W, 2); }
  for (let i = 0; i < 260; i++) { g.fillStyle = 'rgba(120,90,50,.06)'; g.fillRect(rnd() * W | 0, rnd() * 262 | 0, 1, 1); }
  const board = (x, y, w, h, col, dark) => {
    g.fillStyle = dark; g.fillRect(x + w / 2 - 3, y - 7, 6, 8); g.fillStyle = col; g.fillRect(x + w / 2 - 2, y - 6, 4, 7);
    g.fillStyle = '#e9dcc5'; g.fillRect(x + w / 2 - 1, y - 5, 2, 2);
    g.fillStyle = dark; g.fillRect(x - 1, y - 1, w + 2, h + 2); g.fillStyle = col; g.fillRect(x, y, w, h);
    for (let i = 0; i < w; i += 2 + (rnd() * 3 | 0)) { g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x + i, y, 1, h); }
    g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(x, y, w, 1);
    g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(x + w + 1, y + 2, 2, h);
  };
  const round = (cx, cy, r, col, dark) => {
    for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) {
      const d = Math.hypot(x, y);
      if (d <= r + 1) { g.fillStyle = d > r ? dark : (rnd() < .25 ? dark + '55' : col); g.fillRect(cx + x, cy + y, 1, 1); }
    }
  };
  board(6, 196, 14, 40, '#8b5a33', '#5a3519');
  board(156, 200, 16, 30, '#a8743f', '#6a4422');
  round(160, 172, 9, '#7b4e2b', '#4f2f17');
  round(22, 176, 8, '#ddd5c6', '#a99c86');
  // pendant lamps
  [[18, 26], [162, 22]].forEach(([x, len]) => {
    g.fillStyle = '#5a4a3a'; g.fillRect(x, 0, 1, len);
    const grd = g.createRadialGradient(x, len + 6, 1, x, len + 6, 40);
    grd.addColorStop(0, 'rgba(255,220,150,.55)'); grd.addColorStop(1, 'rgba(255,220,150,0)');
    g.fillStyle = grd; g.fillRect(x - 40, len - 34, 80, 80);
    g.fillStyle = '#f4f0ea'; g.fillRect(x - 5, len + 2, 11, 3); g.fillRect(x - 6, len + 5, 13, 3); g.fillRect(x - 3, len, 7, 2);
    g.fillStyle = '#ffe9a8'; g.fillRect(x - 1, len + 8, 3, 2);
  });
  // floor
  g.fillStyle = '#4a2e1c'; g.fillRect(0, 258, W, 4);
  g.fillStyle = '#7a4c2b'; g.fillRect(0, 262, W, H - 262);
  for (let y = 262; y < H; y += 8) {
    g.fillStyle = '#6a3f22'; g.fillRect(0, y, W, 1);
    for (let x = (y / 8 % 2) * 20; x < W; x += 40) g.fillRect(x, y, 1, 8);
  }
  return c;
})();

/* ---------- state + save ---------- */
const save = JSON.parse(localStorage.getItem('pa_save') || '{}');
const persist = () => localStorage.setItem('pa_save', JSON.stringify(save));
const D1_PARTS = [
  { n: 1, name: 'Meet the Family', scene: 'p1_family' },
  { n: 2, name: 'Fries Date', scene: 'p2_drive' },
  { n: 3, name: 'The Khamni', scene: 'p3_intro' },
  { n: 4, name: 'Lost Potato', scene: 'p4_sofa' },
];
// parts are internal only: Day 1 flows straight from one to the next (?part=N jumps there for testing)
function completePart(n) {
  save.d1 = Math.max(save.d1 || 0, n); persist();
  go(n < 4 ? D1_PARTS[n].scene : 'select');
}
function startDay1() {
  const m = location.search.match(/part=(\d)/);
  go(D1_PARTS[Math.min(4, Math.max(1, m ? +m[1] : 1)) - 1].scene);
}

/* ---------- particles ---------- */
const parts = [];
function spawn(x, y, n, type, cols, spd = 60) {
  for (let i = 0; i < n; i++) parts.push({
    x, y, vx: (Math.random() - .5) * spd, vy: type === 'heart' ? -15 - Math.random() * 20 : type === 'smoke' ? -10 - Math.random() * 15 : -Math.random() * spd - 15,
    life: type === 'confetti' ? 2.5 : type === 'smoke' ? 1.4 : 1.1, type, col: cols[i % cols.length], s: type === 'brain' ? 3 : 2 });
}
function drawParticles(dt) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.life -= dt; if (p.life <= 0 || p.y > H + 10) { parts.splice(i, 1); continue; }
    if (p.type === 'heart') { p.x += Math.sin(T * 3 + i) * 10 * dt; p.y += p.vy * dt; drawHeart(p.x, p.y, p.col); }
    else if (p.type === 'confetti') { p.x += Math.sin(T * 4 + i) * 20 * dt; p.y += 40 * dt; ctx.fillStyle = p.col; ctx.fillRect(p.x | 0, p.y | 0, 2, (T * 8 + i) % 2 > 1 ? 3 : 1); }
    else if (p.type === 'smoke') { p.x += p.vx * .3 * dt; p.y += p.vy * dt; const s = Math.round(2 + (1.4 - p.life) * 4); ctx.fillStyle = p.col; ctx.globalAlpha = Math.min(1, p.life); ctx.fillRect(p.x - s / 2 | 0, p.y - s / 2 | 0, s, s); ctx.globalAlpha = 1; }
    else { p.vy += 140 * dt; p.x += p.vx * dt; p.y += p.vy * dt; ctx.fillStyle = p.col; ctx.fillRect(p.x | 0, p.y | 0, p.s, p.s); }
  }
}

/* ---------- UI helpers ---------- */
function toast(txt, bad) {
  const d = document.createElement('div'); d.className = 'toast' + (bad ? ' bad' : ''); d.textContent = txt;
  ui.appendChild(d); setTimeout(() => d.remove(), 900);
}
// dialog([{who, text}]) -> Promise. who '' = narrator
function dialog(lines) {
  return new Promise(res => {
    const wrap = document.createElement('div'); wrap.className = 'dlg';
    wrap.innerHTML = '<div class="box"><div class="name"></div><div class="txt"></div><div class="next">▼</div></div>';
    ui.appendChild(wrap);
    const box = wrap.querySelector('.box'), nm = wrap.querySelector('.name'), tx = wrap.querySelector('.txt');
    let i = 0, timer = null;
    const show = () => {
      const L = lines[i]; sc.speaker = L.who;
      nm.textContent = L.who; nm.style.display = L.who ? '' : 'none';
      nm.className = 'name ' + (L.who.toLowerCase().replace(/[^a-z]/g, '') || 'mystery');
      box.classList.toggle('narr', !L.who);
      let ch = 0; tx.textContent = ''; clearInterval(timer);
      timer = setInterval(() => {
        tx.textContent = L.text.slice(0, ++ch); if (ch % 3 === 0) sfx.blip();
        if (ch >= L.text.length) { clearInterval(timer); timer = null; }
      }, 30);
    };
    wrap.onpointerdown = e => {
      e.stopPropagation();
      if (timer) { clearInterval(timer); timer = null; tx.textContent = lines[i].text; return; }
      if (++i >= lines.length) { wrap.remove(); sc.speaker = null; res(); } else show();
    };
    show();
  });
}
function hud(goal, hint, back = 'select') {
  ui.innerHTML = `<div class="hud"><button class="back">◀</button><div class="goal">${goal}</div></div>${hint ? `<div class="hint">${hint}</div>` : ''}`;
  ui.querySelector('.back').onpointerdown = e => { e.stopPropagation(); go(back); };
}
const setGoal = h => { const g = ui.querySelector('.goal'); if (g) g.innerHTML = h; };
function backBtn(to = 'select') {
  const b = document.createElement('button'); b.className = 'back solo'; b.textContent = '◀';
  b.onpointerdown = e => { e.stopPropagation(); go(to); }; ui.appendChild(b);
}

/* ---------- scenes, timing, camera ---------- */
const SCENES = {};
let state = null, S = null, sc = {}, T = 0, sceneId = 0, flash = 0;
const cam = { x: W / 2, y: H / 2, z: 1, sx: 0, sy: 0 };
function go(name, arg) {
  sceneId++; state = name; S = SCENES[name]; sc = {}; parts.length = 0; flash = 0;
  ui.innerHTML = ''; ui.onpointerdown = ui.onpointermove = ui.onpointerup = ui.onpointercancel = null;
  Object.assign(cam, { x: W / 2, y: H / 2, z: 1, sx: 0, sy: 0 });
  S.init && S.init(arg);
}
// promises that silently stop if the player leaves the scene
const wait = ms => { const id = sceneId; return new Promise(r => setTimeout(() => { if (id === sceneId) r(); }, ms)); };
function tween(obj, props, ms, ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) {
  const id = sceneId, from = {}; for (const k in props) from[k] = obj[k];
  const t0 = performance.now();
  return new Promise(r => {
    (function step() {
      if (id !== sceneId) return;
      const t = Math.min(1, (performance.now() - t0) / ms), e = ease(t);
      for (const k in props) obj[k] = from[k] + (props[k] - from[k]) * e;
      t < 1 ? requestAnimationFrame(step) : r();
    })();
  });
}
const until = async (fn, step = 50) => { while (!fn()) await wait(step); };
const run = fn => fn().catch(e => console.error(e));

const bob = (ph = 0, sp = 2) => Math.floor(T * sp + ph) % 2;
const blinking = ph => ((T + ph) % 3.4) < .12;
function drawPair(px, ax, y, s, d1) {
  drawSprite(d1 ? PINAAZ_D1 : PINAAZ, px, y + bob(0) * s, s, { blink: blinking(0) });
  drawSprite(d1 ? ABHIRAJ_D1 : ABHIRAJ, ax, y + bob(1) * s, s, { blink: blinking(1.3) });
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
  if (S && S.update) S.update(dt);
  ctx.clearRect(0, 0, W, H);
  if (S && S.draw) S.draw(dt);
  drawParticles(dt);
  const z = cam.z, vw = W / z, vh = H / z;
  const sx = Math.max(0, Math.min(W - vw, cam.x - vw / 2)) + cam.sx, sy = Math.max(0, Math.min(H - vh, cam.y - vh / 2)) + cam.sy;
  scr.fillStyle = '#000'; scr.fillRect(0, 0, W, H);
  scr.drawImage(buf, sx, sy, vw, vh, 0, 0, W, H);
  if (flash > 0) { scr.fillStyle = `rgba(255,255,255,${Math.min(1, flash)})`; scr.fillRect(0, 0, W, H); flash -= dt * 2.5; }
  requestAnimationFrame(frame);
}
function start() { go('select'); requestAnimationFrame(frame); }
