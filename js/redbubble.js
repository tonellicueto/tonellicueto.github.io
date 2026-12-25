// The HTML contains the complete portfolio, including when JavaScript is off.
(function () {
  'use strict';
  const selection = document.getElementById('portfolio-selection');
  const more = document.getElementById('portfolio-more');
  const button = document.getElementById('toggle-portfolio');
  const designs = Array.from(selection.children);
  const count = 16;
  if (designs.length <= count) return;

  // Fisher–Yates. Each design occurs once and has the same chance of appearing.
  for (let i = designs.length - 1; i > 0; --i) {
    const j = Math.floor(Math.random() * (i + 1));
    [designs[i], designs[j]] = [designs[j], designs[i]];
  }
  designs.forEach(function (item, index) {
    (index < count ? selection : more).appendChild(item);
  });

  function showMore(open) {
    more.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? button.dataset.less : button.dataset.all;
  }

  button.addEventListener('click', function () { showMore(more.hidden); });
  showMore(false);
  button.hidden = false;
}());
