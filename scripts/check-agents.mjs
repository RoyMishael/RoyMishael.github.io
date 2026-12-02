// Checks the agent layer: AGENTS.md, the one-line pointer files, SOURCES.md and the skills in .agents/skills/.
// Every skill is a folder with a SKILL.md whose frontmatter follows the open Agent Skills format: a name of 1 to 64
// lowercase letters, digits and single hyphens that matches its folder, and a description of 1 to 1,024 characters.
// Every relative link and @ import in these files resolves. In every Markdown doc, a hex color written beside a palette
// token must be the value tokens.css gives it, and AGENTS.md and the skills use no other hex colors. Exits 1 on failure.
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SKILLS = join(ROOT, '.agents', 'skills');
const NL = String.fromCharCode(10);
const CR = String.fromCharCode(13);
const QUOTES = [String.fromCharCode(34), String.fromCharCode(39)];
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const BLOCK = /^[>|][-+]?$/;
const HEX = /#[0-9a-f]{6}(?!(?:[0-9a-f]))/gi;
const SCHEME = /^[a-z][a-z0-9+.-]*:/i;

const failures = [];
const fail = (where, what) => failures.push(`${where}: ${what}`);
const show = (path) => relative(ROOT, path).split(sep).join('/');
const exists = (path) => stat(path).then(() => true, () => false);
const counts = { skills: 0, files: 0, links: 0, docs: 0, colors: 0 };
const SKIP = new Set(['node_modules', 'dist', '.astro', '.git']);

const tokens = {};
const tokenText = await readFile(join(ROOT, 'src', 'styles', 'tokens.css'), 'utf8');
for (const [, name, value] of tokenText.matchAll(/(--[a-z0-9-]+)[ ]*:[ ]*(#[0-9a-f]{6})/gi)) tokens[name] = value.toLowerCase();
const TOKEN = new RegExp(`(${Object.keys(tokens).sort((a, b) => b.length - a.length).join('|')})(?!(?:[a-z0-9-]))`, 'g');

// The frontmatter's top-level fields, including folded or literal block values; null when there is none.
function frontmatter(text) {
  const lines = text.split(NL).map((line) => line.split(CR).join(''));
  if (lines[0] !== '---') return null;
  const end = lines.indexOf('---', 1);
  if (end < 0) return null;
  const fields = {};
  for (let i = 1; i < end; i += 1) {
    const line = lines[i];
    const at = line.indexOf(':');
    if (line.startsWith(' ') || at < 1) continue;
    let value = line.slice(at + 1).trim();
    if (BLOCK.test(value)) {
      const parts = [];
      while (i + 1 < end && (lines[i + 1].startsWith(' ') || lines[i + 1].trim() === '')) parts.push(lines[(i += 1)].trim());
      value = parts.join(' ').trim();
    } else if (value.length > 1 && QUOTES.includes(value[0]) && value.at(-1) === value[0]) {
      value = value.slice(1, -1);
    }
    fields[line.slice(0, at).trim()] = value;
  }
  return fields;
}

// Inline link targets, reference definitions and whole-line @ imports.
function targets(text) {
  const found = [];
  for (let at = text.indexOf(']('); at >= 0; at = text.indexOf('](', at + 2)) {
    const close = text.indexOf(')', at + 2);
    if (close > at) found.push(text.slice(at + 2, close).trim().split(' ')[0]);
  }
  for (const line of text.split(NL)) {
    const trimmed = line.trim();
    if (trimmed.startsWith('@') && trimmed.length > 1 && trimmed.includes(' ') === false) found.push(trimmed.slice(1));
    const def = trimmed.indexOf(']: ');
    if (trimmed.startsWith('[') && def > 0) found.push(trimmed.slice(def + 3).trim().split(' ')[0]);
  }
  return found;
}

async function checkLinks(file, text) {
  for (const raw of targets(text)) {
    const target = raw.startsWith('<') && raw.endsWith('>') ? raw.slice(1, -1) : raw;
    if (target === '' || target.startsWith('#') || SCHEME.test(target)) continue;
    counts.links += 1;
    const path = decodeURIComponent(target.split('#')[0].split('?')[0]);
    if ((await exists(join(dirname(file), path))) === false) fail(show(file), `a link to ${raw} that does not resolve`);
  }
}

// A line that names palette tokens and as many hex colors pairs them in order, and each pair must match tokens.css.
// In AGENTS.md and the skills (strict), every hex color must also be a token's value.
function checkColors(file, text, strict) {
  const values = Object.values(tokens);
  for (const line of text.split(NL)) {
    const hexes = (line.match(HEX) ?? []).map((value) => value.toLowerCase());
    const named = line.match(TOKEN) ?? [];
    if (strict) {
      for (const value of hexes) if (values.includes(value) === false) fail(show(file), `${value} is not a token value in tokens.css`);
    }
    if (named.length === 0 || named.length !== hexes.length) continue;
    named.forEach((name, i) => {
      counts.colors += 1;
      if (tokens[name] !== hexes[i]) fail(show(file), `${name} is ${tokens[name]} in tokens.css, not ${hexes[i]}`);
    });
  }
}

async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else if (entry.name.endsWith('.md')) files.push(path);
  }
  return files;
}

const folders = (await exists(SKILLS)) ? (await readdir(SKILLS, { withFileTypes: true })).filter((entry) => entry.isDirectory()) : [];
if (folders.length === 0) fail('.agents/skills', 'no skills');
for (const folder of folders) {
  const file = join(SKILLS, folder.name, 'SKILL.md');
  const where = show(file);
  if ((await exists(file)) === false) {
    fail(show(join(SKILLS, folder.name)), 'a skill folder without a SKILL.md');
    continue;
  }
  counts.skills += 1;
  const fields = frontmatter(await readFile(file, 'utf8'));
  if (fields === null) {
    fail(where, 'no frontmatter between --- lines at the top');
    continue;
  }
  const { name = '', description = '' } = fields;
  if (name !== folder.name) fail(where, `the name ${name || '(missing)'} does not match its folder, ${folder.name}`);
  if (name.length > 64 || NAME.test(name) === false) fail(where, `the name ${name} is not 1 to 64 lowercase letters, digits and single hyphens`);
  if (description.length === 0 || description.length > 1024) fail(where, `the description has ${description.length} characters, not 1 to 1,024`);
}

const docs = [];
for (const name of ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md', 'SOURCES.md']) {
  if (await exists(join(ROOT, name))) docs.push(join(ROOT, name));
  else if (name === 'AGENTS.md') fail(name, 'missing');
}
if (await exists(join(ROOT, '.agents'))) docs.push(...(await walk(join(ROOT, '.agents'))));
for (const file of docs) {
  counts.files += 1;
  await checkLinks(file, await readFile(file, 'utf8'));
}

for (const file of await walk(ROOT)) {
  const where = show(file);
  counts.docs += 1;
  checkColors(file, await readFile(file, 'utf8'), where === 'AGENTS.md' || where.startsWith('.agents/skills/'));
}

console.log(`Checked ${counts.skills} skills, ${counts.files} agent files with ${counts.links} links and imports, and ${counts.docs} Markdown docs with ${counts.colors} token colors.`);
if (failures.length) {
  for (const failure of failures) console.error(`FAIL: ${failure}`);
  process.exit(1);
}
console.log('PASS: every skill follows the Agent Skills format, every link and import resolves, and every token color in the docs matches tokens.css.');
