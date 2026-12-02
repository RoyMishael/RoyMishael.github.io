// Reports what each built page costs on a first visit, and fails when a page is over its budget.
// Every resource counts once per page. Text counts gzipped at level 9, an estimate of the compressed transfer: the
// HTML with its inline scripts, styles and SVG, the stylesheets, the scripts with their static imports and any SVG
// image. Fonts and PNG images are already compressed and count as stored. Fonts are the preloaded files and every
// font the CSS declares. Images are every <img> and every image a stylesheet names, so the LinkedIn mark counts once
// although it appears twice. Icons: a browser fetches one of the page's two favicons, so the total counts the larger.
// apple-touch-icon.png is fetched only when the page is saved to a home screen, and the Open Graph image only by link
// previews, so neither counts. Run after a build: node scripts/page-weight.mjs [--json]
import { readFile, readdir } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Budgets per page in KiB, set on 1 December 2026 from that day's weights (QA.md, Performance): each page's weight
// rounded up to a whole KiB plus 3 KiB for copy, and on the home page the hero's ceiling of 45 KiB on top.
const BUDGETS = [
  { name: 'the home page', test: (page) => page === '/', kib: 108 },
  { name: 'work pages', test: (page) => page.startsWith('/work/'), kib: 62 },
  { name: 'other pages', test: () => true, kib: 60 },
];

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const KIB = 1024;
const STORED = new Set(['.woff2', '.woff', '.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif']);
const kib = (bytes) => `${(bytes / KIB).toFixed(1)} KiB`;
const gz = (data) => gzipSync(data, { level: 9 }).length;
const fileOf = (pathname) => join(DIST, decodeURIComponent(pathname));
const resolve = (ref, from) => new URL(ref, `https://site${from}`).pathname;
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

async function sizeOf(pathname) {
  const data = await readFile(fileOf(pathname));
  return STORED.has(extname(pathname).toLowerCase()) ? data.length : gz(data);
}

async function sum(paths) {
  let bytes = 0;
  for (const path of paths) bytes += await sizeOf(path);
  return { files: paths.length, bytes };
}

async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    files.push(...(entry.isDirectory() ? await walk(path) : [path]));
  }
  return files;
}

async function addModule(pathname, seen) {
  if (seen.has(pathname)) return;
  seen.add(pathname);
  const code = await readFile(fileOf(pathname), 'utf8');
  for (const [, spec] of code.matchAll(/(?:\bimport|\bexport)\s*(?:[\w*{}\s,]*\sfrom\s*)?["']([^"']+)["']/g)) {
    if (spec.startsWith('.') || spec.startsWith('/')) await addModule(resolve(spec, pathname), seen);
  }
}

// The files that url() values in CSS name, resolved against the CSS, leaving out data: URLs and fragments.
const urlsIn = (css, from) =>
  [...css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)]
    .map((match) => match[1].trim())
    .filter((ref) => !ref.startsWith('data:') && !ref.startsWith('#'))
    .map((ref) => resolve(ref, from));

const rows = [];
for (const file of (await walk(DIST)).filter((path) => path.endsWith('.html')).sort()) {
  const page = '/' + relative(DIST, file).split(sep).join('/').replace(/(^|\/)index\.html$/, '$1');
  const html = await readFile(file);
  const text = html.toString('utf8');
  const links = [...text.matchAll(/<link\b[^>]*>/g)]
    .map(([tag]) => ({ rel: (attr(tag, 'rel') || '').toLowerCase().split(/\s+/), as: attr(tag, 'as'), href: attr(tag, 'href') }))
    .filter((link) => link.href);
  const css = new Set(links.filter((link) => link.rel.includes('stylesheet')).map((link) => resolve(link.href, page)));
  const modules = new Set();
  for (const [tag] of text.matchAll(/<script\b[^>]*>/g)) {
    const src = attr(tag, 'src');
    if (src) await addModule(resolve(src, page), modules);
  }
  for (const link of links.filter((l) => l.rel.includes('modulepreload'))) await addModule(resolve(link.href, page), modules);
  const fonts = new Set(links.filter((l) => l.rel.includes('preload') && l.as === 'font').map((l) => resolve(l.href, page)));
  const images = new Set();
  const place = (path) => (/\.(woff2?|ttf|otf)$/i.test(path) ? fonts : images).add(path);
  for (const sheet of css) urlsIn(await readFile(fileOf(sheet), 'utf8'), sheet).forEach(place);
  for (const [, style] of text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)) urlsIn(style, page).forEach(place);
  for (const [tag] of text.matchAll(/<img\b[^>]*>/g)) {
    const src = attr(tag, 'src');
    if (src && !src.startsWith('data:')) images.add(resolve(src, page));
  }
  let icon = { path: null, bytes: 0 };
  for (const link of links.filter((l) => l.rel.includes('icon'))) {
    const path = resolve(link.href, page);
    const bytes = await sizeOf(path);
    if (bytes > icon.bytes) icon = { path, bytes };
  }
  const inline = [...text.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter(([, attrs]) => !/\ssrc=/.test(attrs) && !/application\/ld\+json/.test(attrs))
    .map(([, , code]) => code)
    .join('\n');
  const row = {
    page,
    html: { bytes: gz(html), inlineScript: inline.trim() ? gz(inline) : 0 },
    css: await sum([...css]),
    js: await sum([...modules]),
    fonts: await sum([...fonts]),
    images: await sum([...images]),
    icon,
  };
  row.total = row.html.bytes + row.css.bytes + row.js.bytes + row.fonts.bytes + row.images.bytes + row.icon.bytes;
  const budget = BUDGETS.find((b) => b.test(page));
  row.budget = { name: budget.name, kib: budget.kib };
  rows.push(row);
}

const over = rows.filter((row) => row.total > row.budget.kib * KIB);
if (process.argv.includes('--json')) {
  console.log(JSON.stringify(rows, null, 2));
} else {
  const files = (n) => `${n} file${n === 1 ? '' : 's'}`;
  const table = [['Page', 'HTML', 'CSS', 'JavaScript', 'Fonts', 'Images', 'Icon', 'Total', 'Budget']];
  for (const r of rows) {
    table.push([
      r.page,
      r.html.inlineScript ? `${kib(r.html.bytes)} (inline script ${kib(r.html.inlineScript)})` : kib(r.html.bytes),
      `${kib(r.css.bytes)} (${files(r.css.files)})`,
      `${kib(r.js.bytes)} (${files(r.js.files)})`,
      `${kib(r.fonts.bytes)} (${files(r.fonts.files)})`,
      `${kib(r.images.bytes)} (${files(r.images.files)})`,
      kib(r.icon.bytes),
      kib(r.total),
      `${r.budget.kib} KiB`,
    ]);
  }
  const widths = table[0].map((_, i) => Math.max(...table.map((row) => row[i].length)));
  const line = (row) => `| ${row.map((cell, i) => cell.padEnd(widths[i])).join(' | ')} |`;
  console.log(line(table[0]));
  console.log(`| ${widths.map((w) => '-'.repeat(w)).join(' | ')} |`);
  for (const row of table.slice(1)) console.log(line(row));
  if (!over.length) console.log(`PASS: all ${rows.length} pages are within their budgets.`);
}
for (const row of over) {
  console.error(`FAIL: ${row.page} weighs ${kib(row.total)}, over the ${row.budget.kib} KiB budget for ${row.budget.name}.`);
}
if (over.length) process.exitCode = 1;
