// Checks the home page hero at six widths on the built site that npm run serve shows. Load this file on the home
// page, call window.heroChecks.run(), and read window.heroChecks.result once window.heroChecks.done is true.
// Each width loads the page twice in a same-origin iframe with hidden scrollbars, as on phones: once with the hero
// island held back, which shows the room the page reserves before the hero's script runs, and once mounted. For each
// width it reports the shift of the Work section, horizontal overflow, the hero's width and layout, its smallest text
// in screen pixels, the keyboard order through the hero and, under emulated reduced motion, whether the hero shows its
// Released still with the transport hidden. Every wait is an event or a promise, so it also runs in a background tab.
(function () {
  'use strict';
  var WIDTHS = [320, 360, 390, 760, 1220, 1920];
  var HEIGHT = 900;
  var HOLD = '<script>customElements.define(`hero-island`, class extends HTMLElement {});</' + 'script>';
  var BARS = '<style>html { scrollbar-width: none; }</style>';

  function round(n) {
    return Math.round(n * 100) / 100;
  }

  function frame(width, html) {
    return new Promise(function (resolve) {
      var f = document.createElement('iframe');
      f.style.cssText = 'position: fixed; left: 0; top: 0; border: 0; opacity: 0; pointer-events: none; width: ' + width + 'px; height: ' + HEIGHT + 'px;';
      f.addEventListener('load', function () { resolve(f); }, { once: true });
      f.srcdoc = html;
      document.body.append(f);
    });
  }

  function box(win, el) {
    if (!el) return null;
    var r = el.getBoundingClientRect();
    return { top: round(r.top + win.scrollY), width: round(r.width), height: round(r.height) };
  }

  function ownText(el) {
    return Array.from(el.childNodes).some(function (n) { return n.nodeType === 3 && n.textContent.trim() !== ''; });
  }

  function opacity(win, el, root) {
    var value = 1;
    for (var n = el; n && n !== root; n = n.parentElement) {
      var cs = win.getComputedStyle(n);
      if (cs.display === 'none') return 0;
      value *= parseFloat(cs.opacity);
    }
    return win.getComputedStyle(el).visibility === 'visible' ? round(value) : 0;
  }

  function smallest(win, root) {
    var svg = null;
    var html = null;
    var under = 0;
    root.querySelectorAll('svg text, svg tspan').forEach(function (t) {
      var m = t.getScreenCTM();
      if (ownText(t) === false || !m) return;
      var px = round(parseFloat(win.getComputedStyle(t).fontSize) * Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)));
      if (px < 14) under += 1;
      if (svg === null || px < svg.px) svg = { px: px, text: t.textContent.trim().slice(0, 40) };
    });
    root.querySelectorAll('*').forEach(function (el) {
      if (el.closest('svg') || ownText(el) === false) return;
      var r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      var px = round(parseFloat(win.getComputedStyle(el).fontSize));
      if (px < 14) under += 1;
      if (html === null || px < html.px) html = { px: px, text: el.textContent.trim().slice(0, 40) };
    });
    return { svg: svg, html: html, under14: under };
  }

  function order(win, doc, root) {
    var list = Array.from(doc.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')).filter(function (el) {
      var r = el.getBoundingClientRect();
      return el.tabIndex >= 0 && el.disabled !== true && r.width > 0 && r.height > 0 && win.getComputedStyle(el).visibility === 'visible';
    });
    var inside = list.map(function (el) { return root.contains(el); });
    var first = inside.indexOf(true);
    if (first === -1) return [];
    return list.slice(Math.max(0, first - 1), inside.lastIndexOf(true) + 2).map(function (el) {
      return (root.contains(el) ? 'hero ' : '') + (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40);
    });
  }

  function read(f) {
    var win = f.contentWindow;
    var doc = f.contentDocument;
    var slot = doc.querySelector('.hero-slot');
    var root = slot && slot.querySelector('[data-hero=flow]');
    var stage = root && root.querySelector('.hf-stage');
    var tp = root && root.querySelector('.hf-tp');
    var released = root && Array.from(root.querySelectorAll('svg text')).filter(function (t) { return t.textContent.trim() === 'Released'; })[0];
    return {
      win: win,
      doc: doc,
      root: root,
      state: slot ? slot.dataset.state : null,
      reduce: win.matchMedia('(prefers-reduced-motion: reduce)').matches,
      hero: box(win, root),
      stage: box(win, stage),
      svg: box(win, stage && stage.querySelector('svg')),
      work: box(win, doc.getElementById('work')),
      overflow: doc.documentElement.scrollWidth - doc.documentElement.clientWidth,
      transport: tp ? (tp.hidden || win.getComputedStyle(tp).display === 'none' ? 'hidden' : 'shown') : 'absent',
      released: released ? opacity(win, released, root) : null,
    };
  }

  async function check(width, html) {
    var at = html.indexOf('<head>');
    if (at === -1) throw new Error('No head tag');
    at += 6;
    var frames = await Promise.all([
      frame(width, html.slice(0, at) + BARS + HOLD + html.slice(at)),
      frame(width, html.slice(0, at) + BARS + html.slice(at)),
    ]);
    await Promise.all(frames.map(function (f) { return f.contentDocument.fonts.ready; }));
    var a = read(frames[0]);
    var b = read(frames[1]);
    var row = {
      width: width,
      reducedMotion: b.reduce,
      state: a.state + ' then ' + b.state,
      layout: b.root ? b.root.dataset.mode : null,
      run: b.root ? b.root.dataset.run : null,
      heroWidth: b.hero && b.hero.width,
      drawing: b.svg && b.svg.width + ' x ' + b.svg.height,
      stageHeight: [a.stage && a.stage.height, b.stage && b.stage.height],
      heroHeight: [a.hero && a.hero.height, b.hero && b.hero.height],
      workTop: [a.work && a.work.top, b.work && b.work.top],
      shift: a.work && b.work ? round(b.work.top - a.work.top) : null,
      overflow: [a.overflow, b.overflow],
      transport: b.transport,
      released: b.released,
      text: b.root ? smallest(b.win, b.root) : null,
      order: b.root ? order(b.win, b.doc, b.root) : [],
    };
    frames.forEach(function (f) { f.remove(); });
    return row;
  }

  window.heroChecks = {
    done: false,
    result: null,
    run: function () {
      var self = this;
      self.done = false;
      self.result = null;
      return fetch('/', { cache: 'no-store' })
        .then(function (response) { return response.text(); })
        .then(async function (html) {
          var rows = [];
          for (var i = 0; i < WIDTHS.length; i += 1) rows.push(await check(WIDTHS[i], html));
          return rows;
        })
        .then(function (rows) { self.result = rows; }, function (error) { self.result = String((error && error.stack) || error); })
        .then(function () { self.done = true; return self.result; });
    },
  };
})();
