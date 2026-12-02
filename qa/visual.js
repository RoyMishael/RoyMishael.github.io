// Visual QA for the built site. Serve dist with the QA mounts, for example:
//   QA=1 REF_ROOT=../roymishael.github.io node scripts/serve.mjs
// then, in a browser page on http://127.0.0.1:4400/, load /__qa/visual.js and await window.SiteQA.run().
// Each page is measured in same-origin frames at 1440x900 and 390x844, so the window size does not matter.
// Checks: horizontal overflow, the smallest visible text, text contrast (4.5:1, or 3:1 for large text), contrast of
// meaningful graphics (3:1), no text on accent-2 or signal, the fonts in use and the hero slot. With REF_ROOT set it
// also compares the boxes, text and type of matching elements with the approved f-merged page and lists every
// difference. Elements below the hero are compared after removing any difference in the hero slot's height.
(() => {
  const SIZES = [[1440, 900], [390, 844]];
  const HOME = ['.top', '.name', '.profiles a', '.intro', '.role', '.daily', '.tools', '#hero-slot', '.work', '.work-title', '.index > li', '.entry-art', '.entry-title', '.entry-line', '.entry-kind', '.preview', '.work-note', '.foot', '.before', '.foot-links a'];
  const PAGES = [
    { name: 'home', url: '/', ref: '/__ref/prototypes/f-merged/?hero=b-drawing&clean', map: HOME, belowHero: HOME.slice(HOME.indexOf('.work')) },
    { name: '404', url: '/404.html', ref: null, map: [], belowHero: [] },
  ];
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function load(url, width, height) {
    return new Promise((resolve) => {
      const frame = document.createElement('iframe');
      frame.setAttribute('aria-hidden', 'true');
      frame.tabIndex = -1;
      frame.style.cssText = `position:fixed;left:-30000px;top:0;border:0;width:${width}px;height:${height}px`;
      frame.onload = async () => {
        try {
          await frame.contentDocument.fonts.ready;
        } catch {}
        await wait(1500);
        resolve(frame);
      };
      frame.src = url;
      document.body.appendChild(frame);
    });
  }

  function tools(w) {
    const d = w.document;
    const style = (el, pseudo) => w.getComputedStyle(el, pseudo);
    const parse = (c) => {
      const m = /rgba?\(([^)]+)\)/.exec(c || '');
      if (!m) return null;
      const p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat);
      return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    };
    const channel = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    const lum = (c) => 0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b);
    const ratio = (a, b) => {
      const x = lum(a);
      const y = lum(b);
      return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    };
    const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
    const opacity = (el) => {
      let o = 1;
      for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
        const s = style(n);
        if (s.display === 'none' || s.visibility === 'hidden') return 0;
        o *= parseFloat(s.opacity) || 0;
      }
      return o;
    };
    const quiet = (el) => el.closest('.visually-hidden, .hb-vh, .skip-link, script, style, template, title, noscript, [hidden]');
    const htmlBg = (el) => {
      for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
        if (n.ownerSVGElement) continue;
        const c = parse(style(n).backgroundColor);
        if (c && c.a > 0.5) return c;
      }
      return { r: 255, g: 255, b: 255, a: 1 };
    };
    // The fill behind a point of an SVG element: the first filled shape under it, else the HTML background.
    const svgBg = (el) => {
      let b = el.getBoundingClientRect();
      if (b.top < 0 || b.bottom > w.innerHeight) {
        w.scrollBy(0, b.top - w.innerHeight / 2);
        b = el.getBoundingClientRect();
      }
      for (const n of d.elementsFromPoint(b.left + b.width / 2, b.top + b.height / 2)) {
        if (n === el || el.contains(n) || n.contains(el) || n.closest?.('text')) continue;
        if (n.ownerSVGElement && n instanceof w.SVGGeometryElement) {
          const s = style(n);
          const c = parse(s.fill);
          if (!(c && c.a > 0.5 && parseFloat(s.fillOpacity) > 0.5 && opacity(n) > 0.5)) continue;
          if (n.ownerSVGElement === el.ownerSVGElement && el.compareDocumentPosition(n) & 4) return null;
          return c;
        }
        if (n.ownerSVGElement || n instanceof w.SVGSVGElement || opacity(n) < 0.1) continue;
        const own = parse(style(n).backgroundColor);
        if (own && own.a > 0.5) return null;
      }
      return htmlBg(el.ownerSVGElement || el);
    };
    const tokens = {};
    for (const k of ['paper', 'ink', 'ink-2', 'accent', 'accent-2', 'signal']) {
      tokens[k] = style(d.documentElement).getPropertyValue(`--${k}`).trim().toLowerCase();
    }
    return { d, style, parse, ratio, hex, opacity, quiet, htmlBg, svgBg, tokens };
  }

  function textChecks(w) {
    const t = tools(w);
    const pairs = {};
    const failures = [];
    const onFill = [];
    let smallest = null;
    const sx = w.scrollX;
    const sy = w.scrollY;
    const done = new Set();
    const walker = t.d.createTreeWalker(t.d.body, w.NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const el = node.parentElement;
      if (!el || done.has(el) || !node.nodeValue.trim()) continue;
      done.add(el);
      if (t.quiet(el)) continue;
      const box = el.getBoundingClientRect();
      let o = t.opacity(el);
      if (box.width <= 1 || box.height <= 1 || o < 0.1) continue;
      const s = t.style(el);
      const svg = el.ownerSVGElement;
      let size = parseFloat(s.fontSize);
      const viewBox = svg?.viewBox?.baseVal;
      if (viewBox?.width) size *= svg.getBoundingClientRect().width / viewBox.width;
      const sample = node.nodeValue.trim().slice(0, 40);
      if (!smallest || size < smallest.px) smallest = { px: Math.round(size * 100) / 100, sample };
      let fg = t.parse(svg ? s.fill : s.color);
      if (!fg) continue;
      const bg = svg ? t.svgBg(el) : t.htmlBg(el);
      if (!bg) continue;
      o *= fg.a;
      if (o < 1) fg = { r: fg.r * o + bg.r * (1 - o), g: fg.g * o + bg.g * (1 - o), b: fg.b * o + bg.b * (1 - o), a: 1 };
      const bold = parseInt(s.fontWeight, 10) >= 700;
      const need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
      const r = Math.round(t.ratio(fg, bg) * 100) / 100;
      const key = `${t.hex(fg)} on ${t.hex(bg)}`;
      const pair = pairs[key] || (pairs[key] = { pair: key, ratio: r, need, count: 0, sample });
      pair.count += 1;
      pair.need = Math.max(pair.need, need);
      if (r < need) failures.push(`${sample}: ${key} is ${r}, needs ${need}`);
      if (t.hex(bg) === t.tokens['accent-2'] || t.hex(bg) === t.tokens.signal) onFill.push(`${sample}: ${key}`);
    }
    w.scrollTo(sx, sy);
    return { smallest, pairs: Object.values(pairs).sort((a, b) => a.ratio - b.ratio), failures, onFill };
  }

  function graphicChecks(w) {
    const t = tools(w);
    const out = { checked: 0, lowest: null, failures: [] };
    const consider = (paint, label, bg) => {
      const c = t.parse(paint);
      if (!c || c.a < 0.5) return;
      const r = t.ratio(c, bg);
      if (r < 1.05) return; // A surface the same color as what is behind it carries no mark.
      out.checked += 1;
      const v = Math.round(r * 100) / 100;
      if (!out.lowest || v < out.lowest.ratio) out.lowest = { ratio: v, what: label, pair: `${t.hex(c)} on ${t.hex(bg)}` };
      if (r < 3) out.failures.push(`${label}: ${t.hex(c)} on ${t.hex(bg)} is ${v}`);
    };
    for (const el of t.d.querySelectorAll('svg *')) {
      if (!(el instanceof w.SVGGeometryElement) || el.closest('symbol, [hidden], text') || t.opacity(el) < 0.5) continue;
      const box = el.getBoundingClientRect();
      if (box.width < 1 && box.height < 1) continue;
      const s = t.style(el);
      const label = `${el.tagName}.${el.getAttribute('class') || ''}`;
      // A glyph drawn on the mark before it (a tick on a circle) is measured against that mark.
      const prev = el.previousElementSibling;
      const prevFill = prev instanceof w.SVGGeometryElement ? t.parse(t.style(prev).fill) : null;
      const bg = prevFill && prevFill.a > 0.5 && t.style(el).fill === 'none' ? prevFill : t.htmlBg(el.ownerSVGElement);
      if (s.fill !== 'none' && parseFloat(s.fillOpacity) > 0.5) consider(s.fill, `${label} fill`, bg);
      if (s.stroke !== 'none' && parseFloat(s.strokeWidth) > 0 && parseFloat(s.strokeOpacity) > 0.5) consider(s.stroke, `${label} stroke`, bg);
    }
    for (const el of t.d.querySelectorAll('.track > *')) {
      if (t.opacity(el) < 0.5) continue;
      const bg = t.htmlBg(el.parentElement);
      for (const pseudo of [null, '::before', '::after']) {
        const s = t.style(el, pseudo);
        if (pseudo && s.content === 'none') continue;
        const label = `gate ${el.getAttribute('class')}${pseudo || ''}`;
        consider(s.backgroundColor, label, bg);
        if (parseFloat(s.borderTopWidth) > 0) consider(s.borderTopColor, `${label} border`, bg);
      }
    }
    return out;
  }

  function snapshot(w, selectors) {
    const out = {};
    for (const sel of selectors) {
      out[sel] = [...w.document.querySelectorAll(sel)].map((el) => {
        const b = el.getBoundingClientRect();
        const s = w.getComputedStyle(el);
        const raw = el.innerText ?? el.textContent ?? '';
        return {
          text: raw.replace(/\s+/g, ' ').trim().slice(0, 70),
          key: raw.replace(/\s+/g, ''),
          x: Math.round(b.left),
          y: Math.round(b.top + w.scrollY),
          w: Math.round(b.width),
          h: Math.round(b.height),
          type: `${s.fontWeight} ${s.fontStretch} ${s.fontSize}/${s.lineHeight} ${s.letterSpacing} ${s.fontFamily.split(',')[0].replace(/["']/g, '')}`,
          color: s.color,
          bg: s.backgroundColor,
        };
      });
    }
    return out;
  }

  function compare(built, ref, belowHero) {
    const diffs = [];
    const shift = (built['.work']?.[0]?.y ?? 0) - (ref['.work']?.[0]?.y ?? 0);
    for (const sel of Object.keys(built)) {
      const a = built[sel];
      const b = ref[sel] || [];
      if (a.length !== b.length) diffs.push(`${sel}: ${a.length} here, ${b.length} in f-merged`);
      for (let i = 0; i < Math.min(a.length, b.length); i += 1) {
        const x = a[i];
        const y = b[i];
        const tag = a.length > 1 ? `${sel} ${i + 1}` : sel;
        const dy = belowHero.includes(sel) ? shift : 0;
        // Rendered text without whitespace: compressed HTML drops spaces between blocks that never showed.
        if (sel !== '#hero-slot' && x.key !== y.key) diffs.push(`${tag}: text "${x.text}" vs "${y.text}"`);
        if (Math.abs(x.x - y.x) > 1) diffs.push(`${tag}: x ${x.x} vs ${y.x}`);
        if (Math.abs(x.y - dy - y.y) > 1) diffs.push(`${tag}: y ${x.y - dy} vs ${y.y}`);
        if (Math.abs(x.w - y.w) > 1) diffs.push(`${tag}: width ${x.w} vs ${y.w}`);
        if (Math.abs(x.h - y.h) > 1) diffs.push(`${tag}: height ${x.h} vs ${y.h}`);
        if (x.type !== y.type) diffs.push(`${tag}: type ${x.type} vs ${y.type}`);
        if (x.color !== y.color) diffs.push(`${tag}: color ${x.color} vs ${y.color}`);
        if (x.bg !== y.bg) diffs.push(`${tag}: background ${x.bg} vs ${y.bg}`);
      }
    }
    return { shiftBelowHero: shift, diffs };
  }

  async function run({ reference = true, sizes = SIZES, pages = PAGES.map((p) => p.name) } = {}) {
    const report = { generated: new Date().toISOString(), reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches, pages: {} };
    for (const page of PAGES.filter((p) => pages.includes(p.name))) {
      for (const [width, height] of sizes) {
        const frame = await load(page.url, width, height);
        const w = frame.contentWindow;
        const d = frame.contentDocument;
        const outside = [];
        for (const el of d.body.querySelectorAll('*')) {
          if (outside.length >= 5 || el.closest('.visually-hidden, .skip-link, [hidden]') || el.ownerSVGElement) continue;
          const b = el.getBoundingClientRect();
          if (b.width && (b.right > w.innerWidth + 0.5 || b.left < -0.5)) outside.push(el.getAttribute('class') || el.tagName.toLowerCase());
        }
        const slot = d.getElementById('hero-slot');
        const entry = {
          overflowX: d.documentElement.scrollWidth - d.documentElement.clientWidth,
          outside,
          fonts: [...d.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family.replace(/["']/g, '')} ${f.weight} ${f.stretch}`),
          heroSlot: slot ? { state: slot.dataset.state, height: Math.round(slot.getBoundingClientRect().height) } : null,
          gateButtons: d.querySelectorAll('.lane-button').length,
          text: textChecks(w),
          graphics: graphicChecks(w),
        };
        const snap = snapshot(w, page.map);
        frame.remove();
        if (reference && page.ref) {
          const refFrame = await load(page.ref, width, height);
          entry.comparison = compare(snap, snapshot(refFrame.contentWindow, page.map), page.belowHero);
          const refSlot = refFrame.contentDocument.getElementById('hero-slot');
          if (refSlot) entry.comparison.refHeroSlotHeight = Math.round(refSlot.getBoundingClientRect().height);
          refFrame.remove();
        }
        report.pages[`${page.name} ${width}x${height}`] = entry;
      }
    }
    return report;
  }

  window.SiteQA = { run };
})();
