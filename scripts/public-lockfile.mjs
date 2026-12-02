// Points every resolved URL in package-lock.json at the public npm registry, with no dependencies:
// npm run lockfile (node scripts/public-lockfile.mjs).
// npm writes the registry it installed from into the lockfile. After adding or updating a dependency through a
// registry mirror, run this before committing: it replaces everything up to and including /npm/registry/ with
// https://registry.npmjs.org/, keeps the rest of each path and leaves every other byte alone, versions and integrity
// hashes included. It never changes npm's settings. scripts/check-content.mjs fails on any other registry host.
import { readFileSync, writeFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { fileURLToPath } from 'node:url';

const PUBLIC = 'https://registry.npmjs.org/';
const MARKER = '/npm/registry/';
const RESOLVED = /("resolved"\s*:\s*")([^"]*)(")/g;
const file = fileURLToPath(new URL('../package-lock.json', import.meta.url));
const before = readFileSync(file, 'utf8');

const counts = { resolved: 0, rewritten: 0, public: 0 };
const unknown = [];
const after = before.replace(RESOLVED, (all, open, url, close) => {
  counts.resolved += 1;
  if (url.startsWith(PUBLIC)) {
    counts.public += 1;
    return all;
  }
  const at = url.indexOf(MARKER);
  if (!/^https?:\/\//.test(url) || at === -1) {
    unknown.push(url);
    return all;
  }
  counts.rewritten += 1;
  return open + PUBLIC + url.slice(at + MARKER.length) + close;
});

// Only resolved values may change: without them, both versions must be the same object.
const withoutResolved = (text) => JSON.parse(text, (key, value) => (key === 'resolved' ? undefined : value));
if (!isDeepStrictEqual(withoutResolved(before), withoutResolved(after))) {
  console.error('Something other than a resolved URL would change. Nothing was written.');
  process.exit(1);
}
if (unknown.length) {
  for (const url of unknown) console.error(`Not a registry tarball URL, so left as it is: ${url}`);
  console.error('Nothing was written. Replace these by hand, then run this again.');
  process.exit(1);
}
if (after !== before) writeFileSync(file, after);
console.log(`${counts.resolved} resolved URLs: ${counts.rewritten} rewritten to ${PUBLIC}, ${counts.public} already there.`);
