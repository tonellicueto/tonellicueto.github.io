/* Each profilepicN has its own copyrightimageN in the footer. */
(function () {
  'use strict';
  const button = document.querySelector('.portrait-switch');
  // Only the default portrait needs to load when scripting is disabled.
  const extra = button.querySelector('template[data-portraits]');
  if (extra) extra.replaceWith(extra.content);
  const portraits = Array.from(button.querySelectorAll('img'));
  const template = button.querySelector('template');
  const cats = template.content.querySelectorAll('img');
  const limit = 4 * portraits.length;
  let clicks = 0;
  let current = Math.floor(Math.random() * portraits.length);

  function show(selected) {
    for (const image of button.querySelectorAll('img')) {
      const display = image === selected ? 'block' : 'none';
      image.style.display = display;
      document.getElementById(image.id.replace('profilepic', 'copyrightimage')).style.display = display;
    }
  }

  template.replaceWith(template.content);
  show(portraits[current]);
  button.addEventListener('click', function () {
    clicks++;
    if (clicks < limit) {
      // Choose uniformly among the other portraits, avoiding immediate repeats.
      const offset = 1 + Math.floor(Math.random() * (portraits.length - 1));
      current = (current + offset) % portraits.length;
      show(portraits[current]);
    } else if (clicks === limit) {
      show(cats[0]);
    } else if (clicks === limit + 10) {
      show(cats[1]);
    }
  });
  button.disabled = false;
}());
