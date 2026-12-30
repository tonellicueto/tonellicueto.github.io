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

  // Rank the N portraits from newest (n = 1) to oldest (n = N).
  // Higher numeric IDs are newer. Jazz is still in a separate template.
  const portraitNumber = image => Number(image.id.slice('profilepic'.length));
  portraits.sort((a, b) => portraitNumber(b) - portraitNumber(a));
  const N = portraits.length;
  const C = 4;
  const p = 1 / Math.log(C * N);

  // T1 ~ NegativeBinomial(N, p), counting all trials through the Nth success.
  // Sum N independent geometric waiting times, each including its success.
  // E[T1] = N ln(4N). With seven portraits the chance of seeing all seven
  // before Jazz is about 82% if the visitor keeps clicking.
  function firstJazzClick() {
    const logFailure = Math.log1p(-p);
    let trials = 0;
    for (let i = 0; i < N; i++) {
      trials += 1 + Math.floor(Math.log1p(-Math.random()) / logFailure);
    }
    return trials;
  }

  // T2 ~ 1 + Poisson(2), independently of T1. Knuth's Poisson sampler
  // normally subtracts one from the number of draws. Keeping that draw
  // gives the desired gap of at least one click, with mean three.
  function jazzGap() {
    const threshold = Math.exp(-2);
    let product = 1;
    let gap = 0;
    do {
      product *= Math.random();
      gap++;
    } while (product > threshold);
    return gap;
  }

  // Draw both times once per page load. The opening portrait is click zero.
  const T1 = firstJazzClick();
  const T2 = jazzGap();

  // Only the opening portrait is weighted. Given T1, rank n has weight
  // n^(-ln(T1)/ln(N)), so the newest is T1 times as likely as the oldest.
  function openingPortrait() {
    if (N === 1) return 0;
    const exponent = Math.log(T1) / Math.log(N);
    const weights = portraits.map((_, i) => Math.pow(i + 1, -exponent));
    let draw = Math.random() * weights.reduce((sum, weight) => sum + weight, 0);
    for (let i = 0; i < N - 1; i++) {
      if (draw < weights[i]) return i;
      draw -= weights[i];
    }
    return N - 1;
  }

  let clicks = 0;
  let current = openingPortrait();

  function show(selected) {
    for (const image of button.querySelectorAll('img')) {
      const display = image === selected ? 'block' : 'none';
      image.style.display = display;
      document.getElementById(image.id.replace('profilepic', 'copyrightimage')).style.display = display;
    }
  }

  template.replaceWith(template.content);

  // Prioritize the opening portrait, then load the rest (including Jazz)
  // at low priority. Let srcset and sizes choose one WebP per image.
  const opening = portraits[current];
  opening.fetchPriority = 'high';
  opening.loading = 'eager';
  show(opening);
  for (const image of button.querySelectorAll('img')) {
    if (image === opening) continue;
    image.fetchPriority = 'low';
    image.loading = 'eager';
  }

  button.addEventListener('click', function () {
    clicks++;
    if (clicks < T1 && N > 1) {
      // Each other portrait has probability 1/(N - 1). No immediate repeats.
      const offset = 1 + Math.floor(Math.random() * (N - 1));
      current = (current + offset) % N;
      show(portraits[current]);
    } else if (clicks === T1) {
      show(cats[0]);
    } else if (clicks === T1 + T2) {
      // The second picture of Jazz stays until the next page load.
      show(cats[1]);
    }
  });
  button.disabled = false;
}());
