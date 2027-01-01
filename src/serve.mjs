// Local preview that serves many requests at once: node src/serve.mjs [port]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'site'), port = +process.argv[2] || 8930;
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon' };
http.createServer((q, s) => {
  let u; try { u = decodeURIComponent(q.url.split('?')[0]); } catch { u = '/404'; }
  let f = path.join(root, u), code = 200; if (!f.startsWith(root)) f = root + '/-';
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { if (!u.endsWith('/')) { s.writeHead(301, { Location: u + '/' }); return s.end(); } f = path.join(f, 'index.html'); }
  if (!fs.existsSync(f)) { f = path.join(root, '404.html'); code = 404; }
  const e = path.extname(f), gz = /html|css|js|svg|xml|txt/.test(e) && /gzip/.test(q.headers['accept-encoding'] || ''); s.writeHead(code, { 'Content-Type': T[e] || 'application/octet-stream', 'Cache-Control': 'no-cache', ...(gz ? { 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' } : {}) });
  const r = fs.createReadStream(f); gz ? r.pipe(zlib.createGzip()).pipe(s) : r.pipe(s);
}).listen(port, 'localhost', () => console.log('http://localhost:' + port + '/'));
