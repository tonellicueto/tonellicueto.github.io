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
