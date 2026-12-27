// tv-nav.js — D-pad / keyboard navigation + focus management for TV remotes
(function () {
  'use strict';
  const SELECTORS = [
    'a', 'button', 'input', 'select', '[tabindex]:not([tabindex="-1"])',
    '.mobile-nav-btn', '.nav-item', '.bottom-nav-item', '.mobile-page-btn',
    '.mobile-card', '.mobile-category-card'
  ].join(',');

  function focusables() {
    return Array.from(document.querySelectorAll(SELECTORS))
      .filter(el => el.offsetParent !== null || el.getClientRects().length);
  }

  function move(dir) {
    const els = focusables();
    const idx = els.indexOf(document.activeElement);
    if (idx === -1) { els[0] && els[0].focus(); return; }
    const cur = els[idx].getBoundingClientRect();
    const cx = cur.left + cur.width / 2;
    const cy = cur.top + cur.height / 2;
    let best = null, bestDist = Infinity;
    els.forEach((el, i) => {
      if (i === idx) return;
      const r = el.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const dx = x - cx, dy = y - cy;
      let ok = false;
      if (dir === 'left' && dx < -5 && Math.abs(dy) < cur.height) ok = true;
      if (dir === 'right' && dx > 5 && Math.abs(dy) < cur.height) ok = true;
      if (dir === 'up' && dy < -5 && Math.abs(dx) < cur.width) ok = true;
      if (dir === 'down' && dy > 5 && Math.abs(dx) < cur.width) ok = true;
      if (ok) {
        const d = Math.hypot(dx, dy);
        if (d < bestDist) { bestDist = d; best = el; }
      }
    });
    if (best) best.focus();
  }

  document.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'ArrowLeft': e.preventDefault(); move('left'); break;
      case 'ArrowRight': e.preventDefault(); move('right'); break;
      case 'ArrowUp': e.preventDefault(); move('up'); break;
      case 'ArrowDown': e.preventDefault(); move('down'); break;
      case 'Enter': case ' ': {
        const a = document.activeElement;
        if (a && a.click) { e.preventDefault(); a.click(); }
        break;
      }
      case 'Escape': case 'Backspace': {
        const back = document.querySelector('.mobile-back-btn');
        if (back) { e.preventDefault(); back.click(); }
        break;
      }
    }
  });

  // Focus first interactive element when a section becomes active
  const observer = new MutationObserver(() => {
    const active = document.querySelector('.mobile-section.active');
    if (active) {
      const first = active.querySelector(SELECTORS);
      if (first) setTimeout(() => first.focus(), 50);
    }
  });
  observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
})();
