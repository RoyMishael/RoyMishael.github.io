// A small static server for the built site, with no dependencies: node scripts/serve.mjs
// Serves dist/ at http://127.0.0.1:4400/ (HOST and PORT override). Folder URLs without a trailing slash redirect to
// it, and a missing page gets the site's own 404 page with a 404 status, both as on GitHub Pages. For QA only: QA=1
// also serves qa/ under /__qa/, and REF_ROOT=<folder> serves that folder
// read-only under /__ref/, so a reference page can be measured from the same origin as the build.
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = (path) => resolve(fileURLToPath(new URL(path, import.meta.url)));
const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT || 4400);
const MOUNTS = [
  ['/__qa/', process.env.QA ? here('../qa/') : null],
  ['/__ref/', process.env.REF_ROOT ? resolve(process.env.REF_ROOT) : null],
  ['/', here('../dist/')],
].filter(([, root]) => root);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};

async function find(root, path) {
  const file = normalize(join(root, path));
  const inside = file === root || file.startsWith(root.endsWith(sep) ? root : root + sep);
  if (!inside) return null;
  const info = await stat(file).catch(() => null);
  if (info?.isFile()) return { file };
  if (info?.isDirectory()) {
    const index = join(file, 'index.html');
    if ((await stat(index).catch(() => null))?.isFile()) return { file: index, folder: true };
  }
  return null;
}

createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', 'http://localhost');
  const [prefix, root] = MOUNTS.find(([start]) => url.pathname.startsWith(start));
  const found = await find(root, decodeURIComponent(url.pathname.slice(prefix.length - 1)));
  if (found?.folder && !url.pathname.endsWith('/')) {
    response.writeHead(301, { Location: `${url.pathname}/${url.search}` });
    response.end();
    return;
  }
  if (!found) {
    const page = prefix === '/' ? await find(root, '/404.html') : null;
    response.writeHead(404, {
      'Content-Type': page ? TYPES['.html'] : 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    if (request.method === 'HEAD') response.end();
    else if (page) createReadStream(page.file).pipe(response);
    else response.end('Not found');
    return;
  }
  response.writeHead(200, {
    'Content-Type': TYPES[extname(found.file)] ?? 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  if (request.method === 'HEAD') response.end();
  else createReadStream(found.file).pipe(response);
}).listen(PORT, HOST, () => {
  for (const [prefix, root] of MOUNTS) console.log(`http://${HOST}:${PORT}${prefix} -> ${root}`);
});
