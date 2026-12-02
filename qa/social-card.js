// Builds the site's social image on the built home page: the hero's desktop drawing at its Released still, 1120 px
// wide and centered on a 1200 x 630 card in paper, with no caption or controls. It mounts its own copy of the hero, so
// the page's hero is left as it is. Run it on the home page that npm run serve shows and save #social-card at its CSS
// size as public/og-image.png, for example from Playwright in a Chromium browser:
//   await page.addScriptTag({ path: 'qa/social-card.js' });
//   await page.waitForFunction(() => window.socialCard && window.socialCard.ready);
//   await page.locator('#social-card').screenshot({ path: 'public/og-image.png', scale: 'css' });
// Then npm run qa builds the site with the new image.
(function () {
  'use strict';
  var WIDTH = 1200;
  var HEIGHT = 630;
  var SIDE = 40;
  var DRAWING = [1305, 520];
  var scale = (WIDTH - 2 * SIDE) / DRAWING[0];
  var old = document.getElementById('social-card');
  if (old) old.remove();
  var card = document.createElement('div');
  card.id = 'social-card';
  card.innerHTML =
    '<style>' +
    '#social-card { position: fixed; left: 0; top: 0; z-index: 2147483647; width: ' + WIDTH + 'px; height: ' + HEIGHT + 'px; overflow: hidden; background: var(--paper); }' +
    '#social-card .social-drawing { position: absolute; left: ' + SIDE + 'px; top: ' + (HEIGHT - DRAWING[1] * scale) / 2 + 'px; width: ' + DRAWING[0] + 'px; transform: scale(' + scale + '); transform-origin: 0 0; }' +
    '#social-card .hf-bar { display: none; }' +
    '#social-card .hf-stage { margin-top: 0; }' +
    '</style><div class="social-drawing"><section class="hero" data-hero="flow"></section></div>';
  document.body.append(card);
  window.socialCard = { ready: false };
  function draw() {
    var root = card.querySelector('[data-hero="flow"]');
    var handle = window.HeroLab.flow.mount(root);
    handle.still();
    window.socialCard = { ready: true, mode: root.getAttribute('data-mode'), run: root.getAttribute('data-run'), handle: handle };
  }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
    if (window.HeroLab && window.HeroLab.flow) draw();
    else window.addEventListener('load', draw, { once: true });
  });
})();
