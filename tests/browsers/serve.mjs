// 照 GitHub Pages 的样子把构建好的网站放在本机：打开文件夹给 index.html，少了末尾的 / 就跳过去，网址不对给 404.html 和状态码 404
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(process.env.SITE || path.join(import.meta.dirname, '../../web/dist')), PORT = +(process.env.PORT || 4173);
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.wasm': 'application/wasm', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.md': 'text/markdown; charset=utf-8' };
if (!fs.existsSync(path.join(ROOT, 'index.html'))) { console.error('这里没有构建好的网站：先跑 npm run build --prefix web'); process.exit(1); }
const isFile = (f) => fs.existsSync(f) && fs.statSync(f).isFile();
http.createServer((q, r) => {
  let u; try { u = decodeURIComponent(q.url.split(/[?#]/)[0]); } catch { r.statusCode = 400; return r.end(); }
  let f = path.join(ROOT, u); if (f !== ROOT && !f.startsWith(ROOT + path.sep)) { r.statusCode = 403; return r.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { if (!u.endsWith('/')) { r.writeHead(301, { location: encodeURI(u) + '/' }); return r.end(); } f = path.join(f, 'index.html'); }
  if (!isFile(f)) { r.statusCode = 404; f = path.join(ROOT, '404.html'); }
  r.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r);
}).listen(PORT, '127.0.0.1');
