/* Local server for the site, no dependencies: node tools/serve.cjs [port]   (8765 by default; PORT in the environment wins)
 * Only for this computer (127.0.0.1). Opening index.html as a file does not work: the app needs http for books and offline mode. */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const port = Number(process.env.PORT || process.argv[2] || 8765);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg'
};

const server = http.createServer((req, res) => {
  const fail = (code, text) => { res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end(text); };
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch (_) { return fail(400, 'Bad request'); }
  let file = path.join(root, rel);
  // Nothing outside the project, and no hidden files (.env, .git).
  if ((file !== root && !file.startsWith(root + path.sep)) || rel.split(/[\\/]/).some(p => p.startsWith('.'))) return fail(404, 'Not found');
  fs.stat(file, (err, st) => {
    if (!err && st.isDirectory()) {
      if (!rel.endsWith('/')) { res.writeHead(301, { Location: rel + '/' }); return res.end(); }
      file = path.join(file, 'index.html');
    }
    fs.readFile(file, (e, body) => {
      if (e) return fail(404, 'Not found');
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': body.length, 'Cache-Control': 'no-cache' });
      res.end(req.method === 'HEAD' ? undefined : body);
    });
  });
});
server.on('error', e => { console.error(e.code === 'EADDRINUSE' ? `Port ${port} is busy: node tools/serve.cjs ${port + 10}` : e.message); process.exit(1); });
server.listen(port, '127.0.0.1', () => console.log(`RECGZ: http://localhost:${port}`));
