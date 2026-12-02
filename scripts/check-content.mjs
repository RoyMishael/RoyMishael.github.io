// Scans the built site, and the repository's own text, for content the site must never carry. Exits 1 on failure.
// - Colors: only the seven palette tokens, each declared with its approved value. Any other color in CSS, inline styles,
//   SVG paint attributes or scripts fails, except system colors inside @media (forced-colors: active). The black
//   LinkedIn mark is a PNG, the one color outside the seven. A token's var() may fall back on that token's own
//   approved value, as the hero's stylesheet does for --accent-3; any other color in a fallback fails.
// - En and em dashes, as characters or entities, in the site and in the repository's text.
// - Email addresses, phone numbers, mailto and tel links, and invitations to make contact.
// - Banned words and internal codenames, matched against hashes in banned-words.json so the list is not published.
// - Outside URLs other than the LinkedIn profile, internal IDs, and leftovers of the review build. Namespace names,
//   which are never fetched, are not links.
// - Package sources: every package in package-lock.json resolves on https://registry.npmjs.org/, an .npmrc names no
//   other registry and holds no credential, and no file carries a registry mirror's URL.
// Run after a build: node scripts/check-content.mjs
import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const DIST = join(ROOT, 'dist');
const TEXT = new Set(['.html', '.css', '.js', '.mjs', '.xml', '.txt', '.json', '.md', '.astro', '.ts', '.yml', '.yaml', '.svg']);
const SKIP = new Set(['node_modules', 'dist', '.astro', '.git', 'package-lock.json']);
const TOKENS = { '--paper': '#f3f7fc', '--ink': '#1c1923', '--ink-2': '#5a5564', '--accent': '#7c5ec2', '--accent-2': '#039694', '--signal': '#d64b30', '--accent-3': '#0c66b7' };
const SYSTEM = new Set('canvas canvastext graytext highlight highlighttext linktext visitedtext activetext buttonface buttontext buttonborder field fieldtext mark marktext selecteditem selecteditemtext accentcolor accentcolortext'.split(' '));
const NAMED = new Set('aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen'.split(' '));
const NOT_COLOR = /^(--|font-family$|font$|content$|grid-template-areas$|animation|transition|will-change$|counter-)/;
const COLOR_FUNCTION = /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|light-dark)\(/i;
const HEX = /#[0-9a-f]{3,8}\b/gi;
const TOKEN_FALLBACK = /var[(][ ]*(--[a-z0-9-]+)[ ]*,[ ]*(#[0-9a-f]{3,8})[ ]*[)]/gi;
const PAINT_OK = /^(none|currentcolor|transparent|inherit|url\(#[^)]+\)|var\(--(paper|ink|ink-2|accent|accent-2|accent-3|signal)\))$/i;
const DASHES = /[\u2013\u2014]|&[nm]dash;|&#(?:8211|8212|x201[34]);/gi;
const EMAIL = /[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}\b/gi;
const PHONE = /\+?\d[\d ().-]{7,}\d/g;
const CONTACT = /\b(?:contact|get in touch|reach out|reach me|e-?mail me|write to me|drop me a line|hire me|let[\u2019']s talk|say hello|message me|dm me|book a call)\b/i;
const GUID = /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i;
const URL_TEXT = /https?:\/\/[^\s"'<>)\\]+/g;
const ALLOWED_URLS = [/^https:\/\/roymishael\.github\.io(\/|$)/, /^https:\/\/www\.linkedin\.com\/in\/roy-mishael\/?$/, /^https:\/\/schema\.org\/?$/];
// Namespace names identify a vocabulary and are never fetched: xmlns attributes in markup, and the SVG namespace
// wherever it stands whole, as in a script that creates SVG elements or carries SVG markup in its strings.
const NAMESPACES = /\sxmlns(?::\w+)?=(?:"[^"]*"|'[^']*')|http:\/\/www\.w3\.org\/2000\/svg(?![\w/.#-])/g;
const LICENSE_FILES = new Set(['fonts/OFL.txt']);
const LEFTOVERS = [/noindex/i, /for review only/i, /[?&](?:hero|palette|clean|qa|still|seek)=/, /\bqa\.js\b/, /three(?:\.min)?\.js/, /data-review/, /hero-templates/];

const banned = JSON.parse(await readFile(new URL('./banned-words.json', import.meta.url), 'utf8'));
const hash = (value) => createHash('sha256').update(value.toLowerCase()).digest('hex').slice(0, 16);
const bannedTokens = new Set(banned.tokens);

const failures = [];
const fail = (where, what) => failures.push(`${where}: ${what}`);
const seenTokens = [];
const counts = { files: 0, repoFiles: 0, declarations: 0, paints: 0, styles: 0, resolved: 0, npmrc: 0 };

// Files under dir, skipping the names in skip; by default only text files.
async function walk(dir, skip = new Set(), keep = (name) => TEXT.has(extname(name))) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path, skip, keep)));
    else if (keep(entry.name)) files.push(path);
  }
  return files;
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '\u2019', lsquo: '\u2018', rdquo: '\u201d', ldquo: '\u201c' };
const decode = (text) =>
  text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, code) => {
    if (code[0] !== '#') return ENTITIES[code.toLowerCase()] ?? all;
    return String.fromCodePoint(code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10));
  });
const visibleText = (html) =>
  decode(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');

// Every declaration as [property, value], skipping selectors and at-rule preludes.
function declarations(css) {
  const out = [];
  let buffer = '';
  for (const char of css) {
    if (char === '{') {
      buffer = '';
    } else if (char === ';' || char === '}') {
      const colon = buffer.indexOf(':');
      if (colon > 0) out.push([buffer.slice(0, colon).trim().toLowerCase(), buffer.slice(colon + 1).trim()]);
      buffer = '';
    } else {
      buffer += char;
    }
  }
  return out;
}

// Splits off @media (forced-colors: active) blocks, where system colors are allowed.
function forcedColors(css) {
  const blocks = [];
  const start = /@media\s*\(\s*forced-colors\s*:\s*active\s*\)\s*\{/i;
  let rest = css;
  for (let m = start.exec(rest); m; m = start.exec(rest)) {
    let depth = 1;
    let i = m.index + m[0].length;
    for (; i < rest.length && depth; i += 1) {
      if (rest[i] === '{') depth += 1;
      else if (rest[i] === '}') depth -= 1;
    }
    blocks.push(rest.slice(m.index + m[0].length, i - 1));
    rest = rest.slice(0, m.index) + rest.slice(i);
  }
  return { rest, blocks };
}

function checkValue(where, prop, value, system = false) {
  // A token's var() may fall back on that token's own approved value; any other color in a fallback still fails.
  const bare = value.replace(TOKEN_FALLBACK, (all, name, color) => (TOKENS[name] === color.toLowerCase() ? 'var(' + name + ')' : all));
  if ((bare.match(HEX) ?? []).length) fail(where, `${prop}: ${value} (a color outside the tokens)`);
  if (COLOR_FUNCTION.test(value)) fail(where, `${prop}: ${value} (a color function)`);
  if (NOT_COLOR.test(prop)) return;
  // Custom property names such as --highlight are roles, not colors: drop var() references before reading words.
  const plain = value.replace(/var\(\s*--[\w-]+\s*(?:,[^)]*)?\)/g, ' ').toLowerCase();
  for (const word of plain.match(/[a-z]+/g) ?? []) {
    if (NAMED.has(word)) fail(where, `${prop}: ${value} (the named color ${word})`);
    else if (SYSTEM.has(word) && !system) fail(where, `${prop}: ${value} (a system color outside forced colors)`);
  }
}

function checkCss(where, css) {
  const { rest, blocks } = forcedColors(css.replace(/\/\*[\s\S]*?\*\//g, ''));
  for (const [prop, value] of declarations(rest)) {
    counts.declarations += 1;
    if (prop in TOKENS) seenTokens.push([where, prop, value.toLowerCase()]);
    else checkValue(where, prop, value);
  }
  for (const block of blocks) {
    for (const [prop, value] of declarations(block)) {
      counts.declarations += 1;
      checkValue(where, prop, value, true);
    }
  }
}

function checkScript(where, code) {
  for (const found of code.match(HEX) ?? []) fail(where, `a color in a script: ${found}`);
  if (COLOR_FUNCTION.test(code)) fail(where, 'a color function in a script');
}

function checkWords(where, text) {
  for (const token of text.match(/[A-Za-z0-9]+/g) ?? []) {
    if (bannedTokens.has(hash(token))) fail(where, `an internal codename: ${token}`);
    const lower = token.toLowerCase();
    for (const { length, hash: target } of banned.words) {
      for (let i = 0; i + length <= lower.length; i += 1) {
        if (hash(lower.slice(i, i + length)) === target) fail(where, `a banned word in "${token}"`);
      }
    }
  }
}

function checkShared(where, text) {
  for (const found of text.match(DASHES) ?? []) fail(where, `a dash character (${JSON.stringify(found)})`);
  for (const found of text.match(EMAIL) ?? []) fail(where, `an email address: ${found}`);
  if (GUID.test(text)) fail(where, `an ID: ${text.match(GUID)[0]}`);
  checkWords(where, text);
}

// The built site.
for (const file of await walk(DIST)) {
  const where = relative(DIST, file).split(sep).join('/');
  const text = await readFile(file, 'utf8');
  counts.files += 1;
  checkShared(`dist/${where}`, text);
  if (!LICENSE_FILES.has(where)) {
    const urls = text.replace(NAMESPACES, '').match(URL_TEXT) ?? [];
    for (const url of urls) if (!ALLOWED_URLS.some((allowed) => allowed.test(url))) fail(`dist/${where}`, `an outside URL: ${url}`);
  }
  for (const pattern of LEFTOVERS) if (pattern.test(text)) fail(`dist/${where}`, `a review-only leftover (${pattern})`);
  if (where.endsWith('.css')) checkCss(`dist/${where}`, text);
  if (where.endsWith('.js') || where.endsWith('.mjs')) checkScript(`dist/${where}`, text);
  if (where.endsWith('.svg')) {
    // A standalone SVG, such as the favicon, cannot read the page's tokens, so it may use their values only.
    const allowed = new Set(Object.values(TOKENS));
    for (const found of text.match(HEX) ?? []) if (!allowed.has(found.toLowerCase())) fail(`dist/${where}`, `a color outside the tokens: ${found}`);
    for (const [, attr, a, b] of text.matchAll(/\s(fill|stroke|color|stop-color)=(?:"([^"]*)"|'([^']*)')/g)) {
      counts.paints += 1;
      const value = (a ?? b).trim().toLowerCase();
      if (!PAINT_OK.test(value) && !allowed.has(value)) fail(`dist/${where}`, `${attr}="${value}" (a paint outside the tokens)`);
    }
  }
  if (where.endsWith('.html')) {
    for (const [, , css] of text.matchAll(/<style\b([^>]*)>([\s\S]*?)<\/style>/gi)) checkCss(`dist/${where} <style>`, css);
    for (const [, attrs, code] of text.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (!/application\/ld\+json/.test(attrs)) checkScript(`dist/${where} <script>`, code);
    }
    for (const [, a, b] of text.matchAll(/\sstyle=(?:"([^"]*)"|'([^']*)')/g)) {
      counts.styles += 1;
      for (const [prop, value] of declarations(`${a ?? b};`)) checkValue(`dist/${where} style`, prop, value);
    }
    for (const [, attr, a, b] of text.matchAll(/\s(fill|stroke|color|stop-color|flood-color|lighting-color)=(?:"([^"]*)"|'([^']*)')/g)) {
      counts.paints += 1;
      const value = (a ?? b).trim();
      if (!PAINT_OK.test(value)) fail(`dist/${where}`, `${attr}="${value}" (a paint outside the tokens)`);
    }
    for (const [, href] of text.matchAll(/\shref=(?:"([^"]*)"|'([^']*)')/g)) {
      if (/^(mailto|tel):/i.test(href ?? '')) fail(`dist/${where}`, `a ${href.split(':')[0]} link`);
    }
    const visible = visibleText(text);
    for (const found of visible.match(PHONE) ?? []) {
      if ((found.match(/\d/g) ?? []).length >= 9) fail(`dist/${where}`, `a phone number: ${found}`);
    }
    if (CONTACT.test(visible)) fail(`dist/${where}`, `an invitation to make contact: "${visible.match(CONTACT)[0]}"`);
    if (/\bprototype\b/i.test(visible)) fail(`dist/${where}`, 'prototype-only copy');
  }
}

for (const [prop, value] of Object.entries(TOKENS)) {
  const found = seenTokens.filter(([, p]) => p === prop);
  if (!found.length) fail('tokens', `${prop} is never declared`);
  for (const [where, , v] of found) if (v !== value) fail(where, `${prop} is ${v}, not the approved ${value}`);
}

// The repository's own text: docs, sources, scripts and config. None of it may carry a registry mirror's URL.
for (const file of await walk(ROOT, SKIP)) {
  const where = relative(ROOT, file).split(sep).join('/');
  const text = await readFile(file, 'utf8');
  counts.repoFiles += 1;
  checkShared(where, text);
  for (const url of text.match(URL_TEXT) ?? []) if (url.includes('/npm/registry/')) fail(where, `a registry mirror URL: ${url}`);
}

// Package sources. GitHub's runner installs from the public registry, and a mirror's address is never published: every
// package in the lockfile resolves on registry.npmjs.org, its only other URLs are the packages' funding links, and an
// .npmrc may name no other registry and hold no credential. scripts/public-lockfile.mjs rewrites the lockfile to match.
const REGISTRY = 'https://registry.npmjs.org/';
const lockText = await readFile(join(ROOT, 'package-lock.json'), 'utf8');
const funding = new Set();
(function collect(value, key) {
  if (key === 'funding') {
    for (const item of [value].flat()) {
      const url = typeof item === 'string' ? item : item?.url;
      if (typeof url === 'string') funding.add(url);
    }
  } else if (value && typeof value === 'object') {
    for (const [name, inner] of Object.entries(value)) collect(inner, name);
  }
})(JSON.parse(lockText));
for (const [, url] of lockText.matchAll(/"resolved"\s*:\s*"([^"]*)"/g)) {
  counts.resolved += 1;
  if (!url.startsWith(REGISTRY)) fail('package-lock.json', `a package resolved outside ${REGISTRY}: ${url}`);
}
for (const url of lockText.match(URL_TEXT) ?? []) {
  if (!url.startsWith(REGISTRY) && !funding.has(url)) fail('package-lock.json', `a URL that is neither the registry nor a funding link: ${url}`);
}
for (const file of await walk(ROOT, SKIP, (name) => name === '.npmrc')) {
  const where = relative(ROOT, file).split(sep).join('/');
  const text = await readFile(file, 'utf8');
  counts.npmrc += 1;
  for (const url of text.match(URL_TEXT) ?? []) if (!url.startsWith(REGISTRY)) fail(where, `a registry other than ${REGISTRY}: ${url}`);
  if (/_auth|_password|token/i.test(text)) fail(where, 'a registry credential');
}

console.log(
  `Scanned ${counts.files} built files and ${counts.repoFiles} repository files: ${counts.declarations} CSS declarations, ` +
    `${counts.styles} inline styles and ${counts.paints} SVG paint attributes; ${seenTokens.length} token declarations; ` +
    `${counts.resolved} resolved packages in package-lock.json and ${counts.npmrc} .npmrc files.`,
);
if (failures.length) {
  for (const failure of failures) console.error(`FAIL ${failure}`);
  process.exit(1);
}
console.log(
  'PASS: only the seven token colors, no dashes, no contact details or invitations, no banned words or codenames, no outside ' +
    'URLs beyond the LinkedIn profile, no review leftovers, and every package resolves on registry.npmjs.org.',
);
