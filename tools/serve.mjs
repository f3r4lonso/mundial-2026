import { readFile, realpath } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const types = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json'],
  ['.woff2', 'font/woff2'],
  ['.webp', 'image/webp'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.svg', 'image/svg+xml'],
  ['.webmanifest', 'application/manifest+json'],
]);

createServer(async (req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) {
    return res.writeHead(405, { Allow: 'GET, HEAD' }).end();
  }
  try {
    const path = decodeURIComponent(req.url.split('?')[0]);
    if (path === '/health') return res.writeHead(200).end('ok');
    const name = path === '/' ? 'index.html' : path.slice(1);
    const type = types.get(extname(name));
    if (!type || !/^(?:index\.html|style\.css|manifest\.webmanifest|(?:assets|src)\/[\w./-]+)$/.test(name)
      || name.split('/').some(part => part.startsWith('.'))) {
      return res.writeHead(404).end();
    }

    const file = await realpath(join(root, name));
    if (relative(root, file).split(sep).join('/') !== name) return res.writeHead(404).end();
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': data.length }).end(data);
  } catch {
    res.writeHead(404).end();
  }
}).listen(4176, '127.0.0.1');
