// Draws the site's icons from the palette, with no dependencies: node scripts/make-icons.mjs
// The mark is a paper R on an accent square. It writes public/favicon.svg, public/favicon-32.png as the PNG fallback,
// and public/apple-touch-icon.png at 180 px, square and opaque, because iOS rounds the corners itself.
import { writeFileSync } from 'node:fs';
import { crc32, deflateSync } from 'node:zlib';

const PAPER = [0xf3, 0xf7, 0xfc];
const ACCENT = [0x7c, 0x5e, 0xc2];
const STROKE = 3.5;
const SHIFT = [-0.875, -0.25]; // Centers the R's box in the 32 unit square.
const PATH = 'M11 24.5V8h6.25a4.25 4.25 0 0 1 0 8.5H11M16.25 16.5l6.5 8';

const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#7c5ec2"/>` +
  `<path d="${PATH}" transform="translate(${SHIFT.join(' ')})" fill="none" stroke="#f3f7fc" stroke-width="${STROKE}" ` +
  `stroke-linecap="round" stroke-linejoin="round"/></svg>\n`;

// Distance from a point to the R's centerline, on the same 32 unit grid as PATH.
function segment(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy)));
  return Math.hypot(px - ax - t * vx, py - ay - t * vy);
}

function rightArc(px, py, cx, cy, r) {
  if (px >= cx) return Math.abs(Math.hypot(px - cx, py - cy) - r);
  return Math.min(Math.hypot(px - cx, py - cy + r), Math.hypot(px - cx, py - cy - r));
}

function onGlyph(x, y) {
  const px = x - SHIFT[0];
  const py = y - SHIFT[1];
  const d = Math.min(
    segment(px, py, 11, 24.5, 11, 8),
    segment(px, py, 11, 8, 17.25, 8),
    rightArc(px, py, 17.25, 12.25, 4.25),
    segment(px, py, 17.25, 16.5, 11, 16.5),
    segment(px, py, 16.25, 16.5, 22.75, 24.5),
  );
  return d <= STROKE / 2;
}

function inRoundedSquare(x, y, radius) {
  const qx = Math.abs(x - 16) - (16 - radius);
  const qy = Math.abs(y - 16) - (16 - radius);
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) <= radius;
}

// Renders the mark at size by size pixels with 8 by 8 samples per pixel. glyphScale shrinks the R toward the center.
function render(size, { radius, glyphScale }) {
  const rgba = Buffer.alloc(size * size * 4);
  const n = 8;
  for (let j = 0; j < size; j += 1) {
    for (let i = 0; i < size; i += 1) {
      let ground = 0;
      let mark = 0;
      for (let sj = 0; sj < n; sj += 1) {
        for (let si = 0; si < n; si += 1) {
          const u = ((i + (si + 0.5) / n) / size) * 32;
          const v = ((j + (sj + 0.5) / n) / size) * 32;
          if (radius && !inRoundedSquare(u, v, radius)) continue;
          ground += 1;
          if (onGlyph(16 + (u - 16) / glyphScale, 16 + (v - 16) / glyphScale)) mark += 1;
        }
      }
      const o = (j * size + i) * 4;
      const share = ground ? mark / ground : 0;
      for (let c = 0; c < 3; c += 1) rgba[o + c] = Math.round(ACCENT[c] + (PAPER[c] - ACCENT[c]) * share);
      rgba[o + 3] = Math.round((ground / (n * n)) * 255);
    }
  }
  return rgba;
}

function png(size, rgba) {
  const stride = size * 4;
  const raw = Buffer.alloc((stride + 1) * size);
  for (let y = 0; y < size; y += 1) rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const head = Buffer.alloc(4);
    head.writeUInt32BE(data.length);
    const tail = Buffer.alloc(4);
    tail.writeUInt32BE(crc32(body));
    return Buffer.concat([head, body, tail]);
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8; // Bit depth.
  header[9] = 6; // Color type: RGBA.
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const out = (name) => new URL(`../public/${name}`, import.meta.url);
writeFileSync(out('favicon.svg'), svg);
writeFileSync(out('favicon-32.png'), png(32, render(32, { radius: 7, glyphScale: 1 })));
writeFileSync(out('apple-touch-icon.png'), png(180, render(180, { radius: 0, glyphScale: 0.86 })));
console.log('Wrote public/favicon.svg, public/favicon-32.png and public/apple-touch-icon.png');
