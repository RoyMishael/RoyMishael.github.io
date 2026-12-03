// Checks the motion rules of DESIGN.md (Motion) that code can show, so a slip fails npm run qa. Exits 1 on failure.
// - Hover: every :hover style sits inside @media (hover: hover) and (pointer: fine), in src/styles and in the hero's
//   stylesheet as the site ships it, so a tap never leaves a hover look behind.
// - Timing: no transition names all, and nothing eases in, which starts slow at the moment someone is watching.
// - Keyframes in src/styles move only transform and opacity.
// - Every class in the stylesheets that every page loads, the ones src/layouts/Base.astro imports, is named in a
//   source file, so the styles of a retired drawing do not ship. A class put together at runtime from parts would
//   need its full name written somewhere in the source.
// Run from the repository root: node scripts/check-motion.mjs
import { readFile, readdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const NL = String.fromCharCode(10);
const BLANK = new Set([' ', NL, String.fromCharCode(9), String.fromCharCode(12), String.fromCharCode(13)]);
const SPACES = new RegExp('[' + [...BLANK].join('') + ']+', 'g');
const SOURCE_TYPES = new Set(['.astro', '.ts', '.js', '.mjs', '.md']);
const KEYFRAME_OK = new Set(['transform', 'opacity', 'animation-timing-function']);
const failures = [];

// Drops comments but keeps their line breaks, so line numbers stay true.
function uncomment(css) {
  let out = '';
  let from = 0;
  for (;;) {
    const start = css.indexOf('/*', from);
    if (start < 0) return out + css.slice(from);
    const end = css.indexOf('*/', start + 2);
    const stop = end < 0 ? css.length : end + 2;
    out += css.slice(from, start) + NL.repeat(css.slice(start, stop).split(NL).length - 1);
    from = stop;
  }
}

// Calls visit(prelude, declarations, parents, line) as each block closes, innermost first.
function walk(css, visit) {
  const stack = [];
  let text = '';
  let line = 1;
  let startLine = 1;
  for (const ch of css) {
    if (ch === '{') {
      stack.push({ prelude: text.trim(), line: startLine, declarations: [] });
      text = '';
    } else if (ch === ';' || ch === '}') {
      const declaration = text.trim();
      if (declaration && stack.length) stack[stack.length - 1].declarations.push(declaration);
      text = '';
      if (ch === '}' && stack.length) {
        const block = stack.pop();
        visit(block.prelude, block.declarations, stack.map((parent) => parent.prelude), block.line);
      }
    } else {
      if (!BLANK.has(ch) && !text.trim()) startLine = line;
      text += ch;
    }
    if (ch === NL) line += 1;
  }
}

const squash = (text) => text.replace(SPACES, '').toLowerCase();
const gated = (parents) =>
  parents.some((parent) => {
    const query = squash(parent);
    return query.startsWith('@media') && query.includes('(hover:hover)') && query.includes('(pointer:fine)');
  });

const styles = (await readdir(join(ROOT, 'src/styles'))).filter((name) => name.endsWith('.css')).sort();
const sheets = [...styles.map((name) => 'src/styles/' + name), 'public/hero/flow/hero-flow.css'];

for (const file of sheets) {
  const css = uncomment(await readFile(join(ROOT, file), 'utf8'));
  const ownSheet = file.startsWith('src/styles/');
  walk(css, (prelude, declarations, parents, line) => {
    const where = file + ':' + line;
    if (!prelude.startsWith('@') && prelude.includes(':hover') && !gated(parents)) {
      failures.push(where + ': ' + prelude.replace(SPACES, ' ') + ' is a :hover style outside @media (hover: hover) and (pointer: fine)');
    }
    const frames = parents.find((parent) => parent.startsWith('@keyframes'));
    for (const declaration of declarations) {
      const colon = declaration.indexOf(':');
      if (colon < 0) continue;
      const property = declaration.slice(0, colon).trim().toLowerCase();
      const value = declaration.slice(colon + 1).replace(SPACES, ' ').trim().toLowerCase();
      if ((property === 'transition' || property === 'transition-property') && /(^|[ ,])all([ ,]|$)/.test(value)) {
        failures.push(where + ': ' + property + ' names all; list the properties that move');
      }
      if (/(^|[^a-z-])ease-in([^a-z-]|$)/.test(value)) failures.push(where + ': ' + property + ' eases in, which starts slow');
      if (frames && ownSheet && !KEYFRAME_OK.has(property)) {
        failures.push(where + ': ' + frames + ' moves ' + property + '; keyframes move only transform and opacity');
      }
    }
  });
}

const layout = await readFile(join(ROOT, 'src/layouts/Base.astro'), 'utf8');
const shared = [...layout.matchAll(/import '[.][.][/]styles[/]([a-z0-9-]+[.]css)'/g)].map((match) => match[1]);
const source = [await readFile(join(ROOT, 'public/hero/flow/hero-flow.js'), 'utf8')];
async function gather(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await gather(path);
    else if (SOURCE_TYPES.has(extname(entry.name))) source.push(await readFile(path, 'utf8'));
  }
}
await gather(join(ROOT, 'src'));
const named = source.join(NL);

for (const sheet of shared) {
  const file = 'src/styles/' + sheet;
  const first = new Map();
  walk(uncomment(await readFile(join(ROOT, file), 'utf8')), (prelude, _declarations, parents, line) => {
    if (prelude.startsWith('@') || parents.some((parent) => parent.startsWith('@keyframes'))) return;
    for (const match of prelude.replace(/"[^"]*"|'[^']*'/g, '').matchAll(/[.]([a-zA-Z_][a-zA-Z0-9_-]*)/g)) {
      if (!first.has(match[1]) || first.get(match[1]) > line) first.set(match[1], line);
    }
  });
  for (const [name, line] of first) {
    if (!named.includes(name)) failures.push(file + ':' + line + ': .' + name + ' is named in no source file, so every page ships a style nothing uses');
  }
}

if (failures.length) {
  for (const failure of failures) console.error(`FAIL: ${failure}`);
  process.exit(1);
}
console.log(
  `PASS: in ${sheets.length} stylesheets every :hover sits inside (hover: hover) and (pointer: fine), no transition names all, nothing eases in and keyframes in src/styles move only transform and opacity; every class in the ${shared.length} stylesheets every page loads is named in a source file.`,
);
