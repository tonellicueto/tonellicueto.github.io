/* Keyboard handling for the Bootstrap menu. CSS controls its layout. */
(function () {
  'use strict';
  // Keep the menu accessible if jQuery or Bootstrap fails to load.
  if (typeof window.jQuery?.fn?.collapse !== 'function') {
    const fallback = document.createElement('link');
    fallback.rel = 'stylesheet';
    fallback.href = 'css/no-js.css?v=20270102';
    document.documentElement.classList.add('menu-fallback');
    document.head.append(fallback);
    return;
  }

  const header = document.querySelector('.fixed-top');
  const toggle = header.querySelector('.navbar-toggler');
  const menu = jQuery('#navbarsExampleDefault');

  function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true' && toggle.getClientRects().length > 0;
  }

  function closeMenu() {
    if (!isOpen()) return;
    // Bootstrap cannot hide the menu while it is still opening.
    if (menu.hasClass('collapsing')) {
      menu.one('shown.bs.collapse', closeMenu);
    } else {
      menu.collapse('hide');
    }
  }

  // Keep native fragment navigation and Tab order when selecting a section.
  header.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (event.target.closest('#navbarCV a[href^="#"]')) closeMenu();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) {
      event.preventDefault();
      closeMenu();
      toggle.focus();
    }
  });

  document.addEventListener('focusin', function (event) {
    if (!header.contains(event.target)) closeMenu();
  });
}());

// Opening the gallery hides its summary. Keep keyboard focus on the first new photo.
document.getElementById('botonfotos')?.addEventListener('click', function (event) {
  if (event.detail !== 0) return;
  requestAnimationFrame(() => {
    if (this.parentElement.open) document.querySelector('#extrapictures a[href]')?.focus();
  });
});

// Both translations use the same permanent entry IDs, even if the order differs.
(function () {
  'use strict';
  const language = document.querySelector('.fixed-top .r-auto .nav-item:not(.active) a');
  if (!language) return;

  const main = document.querySelector('main');
  const base = language.getAttribute('href');
  const key = 'language-switch-position';

  function readingPoint() {
    // Use the collapsed header offset even while the menu is open.
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
    let entry = null;
    let top = -Infinity;
    for (const item of main.querySelectorAll('[id]')) {
      if (item.matches('button, [id^="profilepic"], mjx-container *, #arxivcontainer,' +
                       ' #portfolio-selection, #portfolio-more, #extrapictures')) continue;
      const rect = item.getBoundingClientRect();
      if (!rect.height) continue;
      const line = padding + parseFloat(getComputedStyle(item).scrollMarginTop);
      // A linked item may share a row or be too near the end to reach the top.
      if (item.matches(':target') && (Math.abs(rect.top - line) <= 2 ||
          (bottom && rect.top >= line - 2 && rect.top < innerHeight))) return item;
      if (scrollY > 0 && rect.top <= line + 2 && rect.top > top) {
        entry = item;
        top = rect.top;
      }
    }
    return entry;
  }

  // Older CV anchors are empty spans immediately before a line break and entry.
  function entryBox(item) {
    if (item.matches('span:empty') && item.nextElementSibling?.matches('br')) {
      item = item.nextElementSibling.nextElementSibling || item;
    }
    return item.getBoundingClientRect();
  }

  function switchLanguage(event) {
    if (event.defaultPrevented) return;
    const item = readingPoint();
    if (!item) return;
    // Keep ordinary link behaviour, including Enter and opening in another tab.
    language.hash = item.id;
    setTimeout(() => language.setAttribute('href', base), 0);
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    // Only the extra progress inside a long entry needs temporary tab storage.
    const box = entryBox(item);
    if (box.height > innerHeight && box.top < 0 && box.bottom > 0 &&
        (item.matches('p, li, .cv') || !item.querySelector('[id]'))) {
      try {
        sessionStorage.setItem(key, JSON.stringify({
          url: language.href, fraction: -box.top / box.height, time: Date.now()
        }));
      } catch (_) { /* The permanent link works with storage disabled. */ }
    }
  }
  language.addEventListener('click', switchLanguage);
  language.addEventListener('auxclick', switchLanguage);

  // A shared link can also point into collapsed photos, quotes or portfolio items.
  function reveal(target) {
    const details = target.closest('details');
    if (details && !target.matches('summary')) details.open = true;
    const panel = target.closest('#portfolio-more') || target;
    const button = main.querySelector(
      'button[aria-controls~="' + CSS.escape(panel.id) + '"][aria-expanded="false"]'
    );
    if (button) button.click();
  }

  // A deferred script can run before the browser applies :target.
  function fragment() {
    const item = document.getElementById(location.hash.slice(1));
    return item && item !== main && main.contains(item) ? item : null;
  }

  window.addEventListener('hashchange', function () {
    const target = fragment();
    if (target && !target.getClientRects().length) {
      reveal(target);
      target.scrollIntoView();
    }
  });

  if (!location.hash) return;
  const initial = location.href;
  document.addEventListener('DOMContentLoaded', function () {
    const target = fragment();
    if (target) reveal(target);
  });

  // Let the browser restore Back/Forward. Never pull a reader back after input.
  if (performance.getEntriesByType('navigation')[0]?.type !== 'navigate') return;
  let interrupted = false;
  function cancel() { interrupted = true; }
  for (const event of ['pointerdown', 'wheel', 'touchstart', 'keydown']) {
    window.addEventListener(event, cancel, { once: true, passive: true });
  }
  window.addEventListener('load', async function () {
    const target = fragment();
    if (!target || initial !== location.href) return;
    try { await window.MathJax?.startup?.promise; } catch (_) { /* Plain TeX is still readable. */ }
    await document.fonts.ready;
    if (interrupted || initial !== location.href) return;
    target.scrollIntoView();
    try {
      const saved = JSON.parse(sessionStorage.getItem(key));
      sessionStorage.removeItem(key);
      if (saved && saved.url === initial && Date.now() - saved.time < 30000) {
        const box = entryBox(target);
        scrollBy(0, box.top + box.height * saved.fraction);
      }
    } catch (_) { /* No optional progress available. */ }
  });
}());
