// The easter egg at the end of the home page. Confetti throws pieces in the release's two colors, purple and teal,
// from its button across the whole page: they fan out over its full width, up to near the top of the screen, then
// flutter down to the bottom of the page and stay there until the next press, which clears them first. Wider screens
// get more pieces, one for every 10 px of width, from 60 to 140. Only transform and opacity move, for at most 2.5 s.
// With reduced motion the pieces appear at once where they would have landed, still.
const button = document.querySelector('[data-confetti]');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

const STEPS = 40;
const DRAG = 3;
const SHAPES = [
  { name: '', w: 7, h: 11 },
  { name: ' is-strip', w: 4, h: 14 },
  { name: ' is-square', w: 8, h: 8 },
];
/** @type {HTMLDivElement | null} */
let layer = null;
let throws = 0;

const between = (min, max) => min + Math.random() * (max - min);
const tenth = (n) => Math.round(n * 10) / 10;

// How far below its start a piece is t seconds after it leaves the button upward at speed px/s: drag slows the rise,
// then it falls at up to fall px/s. Negative while the piece is above its start.
const below = (speed, fall, t) => fall * t - ((speed + fall) * (1 - Math.exp(-DRAG * t))) / DRAG;

// How high above its start a piece climbs when it leaves at speed px/s, and how many seconds that takes.
const climb = (speed, fall) => speed / DRAG - (fall / DRAG) * Math.log(1 + speed / fall);
const peakAt = (speed, fall) => Math.log(1 + speed / fall) / DRAG;

// The point between low and high where test turns true, for a test that stays true once it is.
function solve(low, high, test) {
  for (let i = 0; i < 40; i += 1) {
    const mid = (low + high) / 2;
    if (test(mid)) high = mid;
    else low = mid;
  }
  return (low + high) / 2;
}

// One piece's flight in the layer's pixels: from the button up to a peak between a quarter of the way and all of the
// way to the top of the screen, then down to rest on the layer's bottom edge, the bottom of the page, anywhere across
// its width. It sways, spins and tumbles on the way and lands flat. Keyframes sit closer together at the start, where
// it moves fastest. Each piece is placed from the layer's bottom edge, so y counts from there.
function flight(start, box, fall) {
  const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  const aim = between(0.25, 1) * Math.max(80, start.y - 24);
  const speed = solve(0, 50 * fall, (v) => climb(v, fall) >= aim);
  const peak = peakAt(speed, fall);
  const drop = box.height - shape.h / 2 - between(1, 8) - start.y;
  const time = solve(peak, peak + 20, (t) => below(speed, fall, t) >= drop);
  const land = between(12, Math.max(12, box.width - 12));
  const sway = between(5, 14);
  const swing = between(6, 10);
  const phase = between(0, 2 * Math.PI);
  const swayAt = (t) => sway * (Math.sin(swing * t + phase) - Math.sin(phase)) * Math.min(1, t / 0.6);
  const drift = ((land - start.x - swayAt(time)) * DRAG) / (1 - Math.exp(-DRAG * time));
  const turn = between(0, 360);
  const spin = between(-600, 600);
  const tumble = between(8, 15);
  const frames = [];
  for (let i = 0; i <= STEPS; i += 1) {
    const offset = (i / STEPS) ** 1.5;
    const t = time * offset;
    const settle = Math.max(0, (offset - 0.85) / 0.15);
    const flat = settle * settle * (3 - 2 * settle);
    const x = start.x + (drift * (1 - Math.exp(-DRAG * t))) / DRAG + swayAt(t) - shape.w / 2;
    const y = start.y + below(speed, fall, t) + shape.h / 2 - box.height;
    const r = turn + (spin * (1 - Math.exp(-1.2 * t))) / 1.2;
    const s = Math.cos(tumble * t) * (1 - flat) + flat;
    frames.push({
      offset,
      transform: `translate(${tenth(x)}px, ${tenth(y)}px) rotate(${tenth(r)}deg) scaleY(${s.toFixed(2)})`,
      opacity: Math.min(1, t / 0.06),
    });
  }
  return { name: 'confetti-bit' + (Math.random() < 0.5 ? ' is-ok' : '') + shape.name, frames, time };
}

function toss() {
  if (!button) return;
  const control = button;
  if (!layer) {
    layer = document.createElement('div');
    layer.className = 'confetti';
    layer.setAttribute('aria-hidden', 'true');
    document.body.append(layer);
  }
  const still = reduce.matches;
  for (const old of Array.from(layer.children)) {
    const gone = () => old.remove();
    if (still) gone();
    else old.animate([{ opacity: 0 }], { duration: 220, fill: 'forwards' }).finished.then(gone, gone);
  }
  // The layer's bottom is the page's. Its top moves to the top of the screen, so the pieces can reach all of it.
  const page = document.documentElement.getBoundingClientRect();
  layer.style.height = `${Math.max(320, Math.round(page.bottom))}px`;
  const ring = (control.querySelector('.preview-icon') || control).getBoundingClientRect();
  const area = layer.getBoundingClientRect();
  const start = { x: ring.left + ring.width / 2 - area.left, y: ring.top + ring.height / 2 - area.top };
  const box = { width: area.width, height: area.height };
  const fall = box.height / 1.4;
  const count = Math.round(Math.min(140, Math.max(60, box.width / 10)));
  const landings = [];
  for (let i = 0; i < count; i += 1) {
    const { name, frames, time } = flight(start, box, fall);
    const bit = document.createElement('span');
    bit.className = name;
    layer.append(bit);
    if (still) bit.style.transform = frames[frames.length - 1].transform;
    else landings.push(bit.animate(frames, { duration: time * 1000, delay: between(0, 150), fill: 'both' }).finished);
  }
  if (!landings.length) return;
  const run = (throws += 1);
  control.classList.add('is-playing');
  Promise.allSettled(landings).then(() => {
    if (run === throws) control.classList.remove('is-playing');
  });
}

button?.addEventListener('click', toss);
reduce.addEventListener('change', () => {
  if (reduce.matches && layer) for (const move of layer.getAnimations({ subtree: true })) move.finish();
});
