// Swaps in a build of the hero component flow in one step, from the folder where the hero is made.
// Run from the repository root: npm run hero:swap -- <hero folder> --expect <script>,<css>,<index.html>
// It reads index.html, assets/hero-flow.js and assets/hero-flow.css once and checks them before it writes anything:
// the three SHA-256 prefixes (the first 16 hex digits) with --expect; that the stylesheet loads no files, so the font
// the demo page loads for itself is not needed; and that the script's three drawings, where it switches between them
// and the widest each may grow match the room src/styles/lead.css keeps for the hero until it mounts. Then it copies
// the script and the stylesheet byte for byte into public/hero/flow/ and writes src/components/hero/FlowHero.astro:
// the section from index.html, holding the markup the component writes when it mounts, with the path choice, the
// transport and the stage hidden until then. A failed check writes nothing. It never changes the hero folder.
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const ASSETS = 'public/hero/flow';
const COMPONENT = 'src/components/hero/FlowHero.astro';
const ROOM = 'src/styles/lead.css';
const STAGE = ".js .hero-slot[data-state='loading'] [data-hero='flow'] .hf-stage[hidden]::before";

const args = process.argv.slice(2);
const at = args.indexOf('--expect');
const expected = at >= 0 ? (args[at + 1] || '').toLowerCase().split(',') : null;
const from = args.find((arg, i) => !arg.startsWith('--') && !(at >= 0 && i === at + 1));
const fail = (message) => {
  console.error('FAIL: ' + message);
  process.exit(1);
};
if (!from) fail('name the hero folder: npm run hero:swap -- <hero folder> --expect <script>,<css>,<index.html>');

const prefix = (data) => createHash('sha256').update(data).digest('hex').slice(0, 16);
const source = {
  script: await readFile(join(from, 'assets', 'hero-flow.js')),
  css: await readFile(join(from, 'assets', 'hero-flow.css')),
  html: await readFile(join(from, 'index.html')),
};
const got = { script: prefix(source.script), css: prefix(source.css), html: prefix(source.html) };
console.log('Source: script ' + got.script + ', CSS ' + got.css + ', index.html ' + got.html);
if (expected) {
  const differ = ['script', 'css', 'html'].filter((key, i) => expected[i] !== got[key]);
  if (differ.length) fail('expected ' + expected.join(', ') + ', but ' + differ.join(', ') + ' differ. Nothing was written.');
}

// The hero's words use the page's --font-text, --font-label and --font-mono, and the site serves Archivo itself.
const css = source.css.toString('utf8');
if (['@font-face', '@import', 'url('].some((text) => css.includes(text))) fail('the hero stylesheet now loads files of its own, so its fonts need a look by hand. Nothing was written.');
for (const name of await readdir(join(from, 'assets', 'fonts')).catch(() => [])) {
  console.log('Not copied, nothing on the site loads it: assets/fonts/' + name + ' ' + prefix(await readFile(join(from, 'assets', 'fonts', name))));
}

// The component, run without a page to read its markup and its drawings; only its registration line is extended.
const code = source.script.toString('utf8');
const hook = 'window.HeroLab.flow = { mount: mount };';
if (!code.includes(hook)) fail('the script registers window.HeroLab.flow differently now, so it needs a look by hand. Nothing was written.');
const view = {};
new Function('window', code.replace(hook, hook + ' window.__swap = { markup: markup, DATA: DATA };'))(view);
const { markup, DATA } = view.__swap;

// Braces and line breaks come from character codes, so the patterns below match the text of each file exactly.
const LB = String.fromCharCode(123);
const RB = String.fromCharCode(125);
const NL = String.fromCharCode(10);
const QQ = String.fromCharCode(34);
// The number that follows a mark in a text.
const after = (text, mark) => {
  const i = String(text).indexOf(mark);
  return i < 0 ? NaN : parseFloat(String(text).slice(i + mark.length));
};

// Each drawing's size, from its view box, and the widest the stylesheet lets it grow.
const drawing = (key, name, start) => {
  const box = 'viewBox=' + QQ + '0 0 ';
  const width = after(DATA[key], box);
  const height = after(DATA[key], box + width + ' ');
  const max = after(css, '.hf-' + key + ' ' + LB + ' max-width: ');
  if ([start, width, height, max].some((n) => Number.isNaN(n))) fail('the ' + name + ' drawing, its size or where it starts is missing. Nothing was written.');
  return { name, from: start, max, width, height };
};

// Where the script switches drawings: wide from its first threshold, middle from its second, tall below.
const layouts = [
  drawing('t', 'tall', 0),
  drawing('m', 'middle', after(code, "? 'w' : w >= ")),
  drawing('w', 'wide', after(code, 'function pick(w) ' + LB + ' return w >= ')),
];
// The component picks by its root's clientWidth, which is rounded, so each query in lead.css switches half a pixel earlier.
const rule = (l) => (l.from
  ? '@container (min-width: ' + (l.from - 0.5) + 'px) ' + LB + NL + '  ' + STAGE + ' ' + LB + ' max-width: ' + l.max + 'px; aspect-ratio: ' + l.width + ' / ' + l.height + '; ' + RB + NL + RB
  : STAGE + ' ' + LB + " content: ''; display: block; width: 100%; max-width: " + l.max + 'px; margin: 0 auto; aspect-ratio: ' + l.width + ' / ' + l.height + '; ' + RB);
const room = await readFile(ROOM, 'utf8');
if (layouts.some((l) => room.indexOf(rule(l)) < 0)) {
  fail('the room ' + ROOM + ' keeps for the hero does not match its drawings. Set these rules there, then run this again. Nothing was written.' + NL + layouts.map(rule).join(NL));
}

// The section from index.html, holding what the component writes when it mounts: every word of the section must still
// be in it, and the path choice, the transport and the stage are hidden until it mounts.
const html = source.html.toString('utf8');
const opens = html.split('<section').slice(1).map((rest) => '<section' + rest.slice(0, rest.indexOf('>') + 1));
const open = opens.find((tag) => tag.includes("data-hero='flow'") || tag.includes('data-hero=' + QQ + 'flow' + QQ));
if (!open) fail('index.html has no section with data-hero flow. Nothing was written.');
const openEnd = html.indexOf(open) + open.length;
const closeAt = html.indexOf('</section>', openEnd);
if (closeAt < 0) fail('the hero section in index.html is never closed. Nothing was written.');
const words = html.slice(openEnd, closeAt).replace(/<[^>]+>/g, NL).split(NL);
let shell = markup('healthy');
for (const line of words.map((text) => text.split(' ').filter(Boolean).join(' ').trim()).filter(Boolean)) {
  if (shell.indexOf(line) < 0) fail('the hero section in index.html says ' + QQ + line + QQ + ', which the component no longer writes. Nothing was written.');
}
for (const name of ['hf-pick', 'hf-tp', 'hf-stage']) {
  const tag = 'class=' + QQ + name + QQ + ' ';
  if (shell.split(tag).length !== 2) fail('the markup no longer holds one element of class ' + name + '. Nothing was written.');
  shell = shell.replace(tag, tag + 'hidden ');
}
const labelAt = open.indexOf('aria-labelledby=');
const label = labelAt < 0 ? '' : open.slice(labelAt + 17).split(open.charAt(labelAt + 16))[0];
if (label && shell.indexOf('id=' + QQ + label + QQ) < 0) fail('the section is labelled by ' + label + ', which the markup no longer holds. Nothing was written.');
if (shell.includes('<h1') || shell.indexOf('<h2') < 0) fail('the hero heading must be an h2 under the page h1. Nothing was written.');
if (shell.includes('<script') || shell.includes(LB) || shell.includes(RB)) fail('the hero markup holds a script or a brace, which Astro would run. Nothing was written.');

const component = [
  '---',
  '// The hero component flow: the section from its standalone page, holding the markup the component writes when it',
  '// mounts, with the path choice, the transport and the stage hidden until then; src/styles/lead.css keeps their room.',
  '// Written by scripts/hero-swap.mjs; a new build comes in through npm run hero:swap (QA.md, Hero Swap).',
  '// Made from script ' + got.script + ', CSS ' + got.css + ' and index.html ' + got.html + '.',
  '---',
  open + shell + '</section>',
  '',
].join(NL);

// Each file is written beside its target, then renamed over it, so a run that fails keeps the last build.
await mkdir(ASSETS, { recursive: true });
const targets = [[ASSETS + '/hero-flow.js', source.script], [ASSETS + '/hero-flow.css', source.css], [COMPONENT, component]];
for (const [path, data] of targets) await writeFile(path + '.swap', data);
for (const [path] of targets) await rename(path + '.swap', path);
const copied = [prefix(await readFile(ASSETS + '/hero-flow.js')), prefix(await readFile(ASSETS + '/hero-flow.css'))];
if (copied.join(',') !== got.script + ',' + got.css) fail('a copied file does not match its source.');
const sizes = layouts.map((l) => l.name + ' ' + l.width + 'x' + l.height + ' up to ' + l.max + ' px' + (l.from ? ' from ' + l.from + ' px' : '')).join(', ');
console.log('PASS: script ' + got.script + ' and CSS ' + got.css + ' copied to ' + ASSETS + '/ and ' + COMPONENT + ' written from index.html ' + got.html + '; the room in ' + ROOM + ' matches the drawings: ' + sizes + '.');
