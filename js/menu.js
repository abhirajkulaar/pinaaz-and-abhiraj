'use strict';
/* ================= MENUS ================= */
SCENES.select = {
  init() {
    const d1done = dayDone(1);
    let tiles = '';
    for (let d = 1; d <= 8; d++) {
      const open = d <= 2, done = open && dayDone(d);
      const cls = done ? 'done' : open ? 'open' : 'locked';
      const body = done ? `<img src="${d === 2 ? CIGS_URL : POTATO_URL}" alt="">` : open ? `<div class="dn">${d}</div>` : `<div class="dn">${d}</div><img src="${LOCK_URL}" alt="locked">`;
      tiles += `<button class="tile ${cls}" data-d="${d}"><div class="dl">DAY${done ? ' ' + d : ''}</div>${body}${done ? '<span class="check">✓</span>' : ''}</button>`;
    }
    ui.innerHTML = `<div class="titlebox"><div class="title">Pinaaz <span class="amp">&amp;</span><br>Abhiraj</div><div class="sub">~ 8 little days ~</div></div>
      <div class="grid">${tiles}</div>
      <div class="selhint">Tap a day to play!</div>
      ${save.d1 || save.d2 ? '<button class="reset">reset</button>' : ''}`;
    ui.querySelectorAll('.tile').forEach(b => b.onclick = () => {
      if (+b.dataset.d <= 2) { sfx.good(); startDay(+b.dataset.d); return; }
      sfx.lock(); toast('LOCKED!', true);
      b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
    });
    const r = ui.querySelector('.reset');
    if (r) r.onclick = () => { delete save.d1; delete save.d2; persist(); go('select'); };
  },
  update(dt) { if (Math.random() < dt * .8) spawn(90, 214, 1, 'heart', ['#e0457a', '#ff7aa8']); },
  draw() {
    ctx.drawImage(BG, 0, 0);
    drawPair(56, 92, 204, 2);
    if ((save.d1 || 0) >= 3) drawSprite(POT_A, 59, 232 + bob(0) * 2, 1);
  },
};
