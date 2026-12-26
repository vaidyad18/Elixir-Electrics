// Serves dist/ the way production should: clean addresses, 301 redirects and a real 404 status.
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { createGzip } from 'node:zlib';

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
};
const legacy = JSON.parse(readFileSync('src/routes/legacy.json', 'utf8'));
const isFile = (f) => existsSync(f) && statSync(f).isFile();
const port = Number(process.env.PORT) || 4173;
const dist = process.env.DIST || 'dist';

createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const target = legacy[path] ?? (path !== pathname ? path : undefined);
  if (target) return res.writeHead(301, { Location: target }).end();

  const safe = normalize(decodeURIComponent(path)).replace(/^(\.\.[/\\])+/, '');
  const file = [join(dist, safe), join(dist, safe, 'index.html')].find(isFile);
  const served = file ?? join(dist, '404.html');
  const ext = extname(served);
  const gzip = /\.(html|js|css|xml|txt)$/.test(ext);
  res.writeHead(file ? 200 : 404, {
    'Content-Type': types[ext] ?? 'application/octet-stream',
    'Cache-Control': safe.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    ...(gzip && { 'Content-Encoding': 'gzip' }),
  });
  const stream = createReadStream(served);
  (gzip ? stream.pipe(createGzip()) : stream).pipe(res);
}).listen(port, () => console.log(`Serving ${dist} on http://localhost:${port}`));
