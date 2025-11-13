/* FOSSA IUIU — Lightbox (minimal) */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  let overlay;

  function ensureOverlay () {
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.className = 'lb-overlay';
    overlay.innerHTML = `
      <div class="lb-inner" style="display:grid;place-items:center;padding:20px;">
        <img class="lb-media" alt="" />
        <div class="lb-caption"></div>
      </div>
    `;
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });
    document.body.appendChild(overlay);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
    return overlay;
  }

  function open (src, caption) {
    const o = ensureOverlay();
    const img = $('.lb-media', o);
    const cap = $('.lb-caption', o);
    img.src = src;
    img.alt = caption || '';
    cap.textContent = caption || '';
    requestAnimationFrame(() => o.classList.add('show'));
  }

  function close () {
    if (!overlay) return;
    overlay.classList.remove('show');
    setTimeout(() => {
      const img = overlay.querySelector('.lb-media');
      if (img) img.src = '';
    }, 200);
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-lightbox]');
    if (!link) return;
    e.preventDefault();
    const src = link.getAttribute('href') || link.dataset.src;
    if (!src) return;
    const cap = link.getAttribute('data-caption') || link.getAttribute('title') || link.querySelector('img')?.alt || '';
    open(src, cap);
  });
})();
