/* Keyboard handling for the Bootstrap menu. CSS controls its layout. */
(function () {
  'use strict';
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
