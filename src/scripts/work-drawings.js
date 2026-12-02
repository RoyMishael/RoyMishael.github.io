// Work drawings: one plays at a time, on hover, focus, a tap on the drawing or its Play Preview button.
// The still is the outcome, so with reduced motion nothing plays and every drawing still explains itself.
// Starting one also holds a running hero, as the hero's own Pause does; only the hero's own button resumes it.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = null;
let endTimer = 0;

function play(entry, again) {
  if (reduce.matches) return;
  if (!again && entry === current) return;
  const island = /** @type {(HTMLElement & { pause?: () => void }) | null} */ (document.querySelector('hero-island'));
  island?.pause?.();
  if (current) current.classList.remove('is-playing');
  window.clearTimeout(endTimer);
  entry.classList.remove('is-playing');
  entry.getBoundingClientRect();
  entry.classList.add('is-playing');
  current = entry;
  endTimer = window.setTimeout(() => {
    entry.classList.remove('is-playing');
    current = null;
  }, 1900);
}

for (const entry of document.querySelectorAll('[data-entry]')) {
  const art = entry.querySelector('.entry-art');
  const button = entry.querySelector('[data-preview]');
  entry.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') play(entry, false);
  });
  entry.addEventListener('focusin', () => play(entry, false));
  art?.addEventListener('click', () => play(entry, true));
  button?.addEventListener('click', () => play(entry, true));
}
