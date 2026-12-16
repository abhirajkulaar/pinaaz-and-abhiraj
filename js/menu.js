'use strict';
/* ================= MENUS ================= */
SCENES.select = {
  init() {
    const d1done = (save.d1 || 0) >= 4;
    let tiles = '';
    for (let d = 1; d <= 8; d++) {
      const open = d === 1, done = d === 1 && d1done;
      const cls = done ? 'done' : open ? 'open' : 'locked';
      const body = done ? `<img src="${POTATO_URL}" alt="">` : open ? `<div class="dn">${d}</div>` : `<div class="dn">${d}</div><img src="${LOCK_URL}" alt="locked">`;
      tiles += `<button class="tile ${cls}" data-d="${d}"><div class="dl">DAY${done ? ' ' + d : ''}</div>${body}${done ? '<span class="check">✓</span>' : ''}</button>`;
    }
    ui.innerHTML = `<div class="titlebox"><div class="title">Pinaaz <span class="amp">&amp;</span><br>Abhiraj</div><div class="sub">~ 8 little days ~</div></div>
      <div class="grid">${tiles}</div>
      <div class="selhint">${d1done ? 'Day 2 unlocks soon...' : 'Tap DAY 1 to begin!'}</div>
      ${save.d1 ? '<button class="reset">reset</button>' : ''}`;
    ui.querySelectorAll('.tile').forEach(b => b.onclick = () => {
      if (+b.dataset.d === 1) { sfx.good(); startDay1(); return; }
      sfx.lock(); toast('LOCKED!', true);
      b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
    });
    const r = ui.querySelector('.reset');
    if (r) r.onclick = () => { delete save.d1; persist(); go('select'); };
  },
  update(dt) { if (Math.random() < dt * .8) spawn(90, 214, 1, 'heart', ['#e0457a', '#ff7aa8']); },
  draw() {
    ctx.drawImage(BG, 0, 0);
    drawPair(56, 92, 204, 2);
    if ((save.d1 || 0) >= 3) drawSprite(POT_A, 59, 232 + bob(0) * 2, 1);
  },
};
