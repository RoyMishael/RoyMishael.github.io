// Checks every internal link, anchor and asset reference in dist/: each target file exists and each #fragment names
// an id on its page. ARIA labelledby and describedby must name ids on the same page, sitemap URLs must be built pages
// and CSS url() references must be local files. Every page names a social image (og:image, twitter:image) by its full
// URL on this site, and the file must be in dist/. The only outside link allowed is the LinkedIn profile.
// Run after a build: node scripts/check-links.mjs. Exits 1 on any failure.
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const SITE = 'https://roymishael.github.io';
const PROFILES = new Set(['https://www.linkedin.com/in/roy-mishael/']);
const REFERENCE = /\s(href|src|aria-labelledby|aria-describedby)=(?:"([^"]*)"|'([^']*)')/g;
const ID = /\sid=(?:"([^"]*)"|'([^']*)')/g;
const SOCIAL = /<meta (?:property|name)="(?:og:image|twitter:image)" content="([^"]*)"/g;

async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    files.push(...(entry.isDirectory() ? await walk(path) : [path]));
  }
  return files;
}

const urlOf = (file) => '/' + relative(DIST, file).split(sep).join('/').replace(/(^|\/)index\.html$/, '$1');
const isFile = async (path) => (await stat(path).catch(() => null))?.isFile() ?? false;
const fileOf = (pathname) => join(DIST, decodeURIComponent(pathname.endsWith('/') ? `${pathname}index.html` : pathname));

const files = await walk(DIST);
const pages = new Map();
for (const file of files.filter((path) => path.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  pages.set(urlOf(file), { html, ids: new Set([...html.matchAll(ID)].map((m) => m[1] ?? m[2])) });
}

const failures = [];
let checked = 0;

for (const [url, page] of pages) {
  const html = page.html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
  for (const match of html.matchAll(REFERENCE)) {
    const name = match[1];
    const value = match[2] ?? match[3];
    checked += 1;
    if (name.startsWith('aria-')) {
      for (const id of value.split(/\s+/).filter(Boolean)) {
        if (!page.ids.has(id)) failures.push(`${url}: ${name} names a missing id "${id}"`);
      }
      continue;
    }
    if (value.startsWith('data:')) continue;
    if (/^(mailto|tel|javascript):/i.test(value)) {
      failures.push(`${url}: forbidden link ${value}`);
      continue;
    }
    if (/^https?:\/\//.test(value) && !value.startsWith(`${SITE}/`)) {
      if (!PROFILES.has(value)) failures.push(`${url}: outside link that is not the LinkedIn profile: ${value}`);
      continue;
    }
    const target = new URL(value, `${SITE}${url}`);
    const targetPage = pages.get(target.pathname);
    if (!targetPage && !(await isFile(fileOf(target.pathname)))) {
      failures.push(`${url}: missing target ${value}`);
      continue;
    }
    if (target.hash) {
      const id = decodeURIComponent(target.hash.slice(1));
      if (!targetPage?.ids.has(id)) failures.push(`${url}: missing anchor ${value}`);
    }
  }
}

for (const file of files.filter((path) => path.endsWith('.css'))) {
  const url = urlOf(file);
  for (const [, raw] of (await readFile(file, 'utf8')).matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    if (raw.startsWith('data:') || raw.startsWith('#')) continue;
    checked += 1;
    const target = new URL(raw, `${SITE}${url}`);
    if (target.origin !== SITE) failures.push(`${url}: outside resource ${raw}`);
    else if (!(await isFile(fileOf(target.pathname)))) failures.push(`${url}: missing ${raw}`);
  }
}

for (const file of files.filter((path) => /sitemap-\d+\.xml$/.test(path))) {
  for (const [, loc] of (await readFile(file, 'utf8')).matchAll(/<loc>([^<]+)<\/loc>/g)) {
    checked += 1;
    if (!pages.has(new URL(loc).pathname)) failures.push(`sitemap: ${loc} is not a built page`);
  }
}

// Each page names its social image by a full URL on this site, and the image must be a built file.
for (const [url, page] of pages) {
  const images = [...page.html.matchAll(SOCIAL)].map((m) => m[1]);
  if (images.length === 0) failures.push(url + ': no og:image meta tag');
  for (const value of images) {
    checked += 1;
    if (!value.startsWith(SITE + '/')) failures.push(url + ': social image is not a full URL on this site: ' + value);
    else if (!(await isFile(fileOf(new URL(value).pathname)))) failures.push(url + ': missing social image ' + value);
  }
}

console.log(`Checked ${checked} references across ${pages.size} pages.`);
if (failures.length) {
  for (const failure of failures) console.error(`FAIL ${failure}`);
  process.exit(1);
}
console.log('PASS: every link, anchor, asset, ARIA reference, social image and sitemap URL resolves; the only outside link is the LinkedIn profile.');
