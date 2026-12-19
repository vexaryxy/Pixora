import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
};

const ALLOWED_ASSETS = new Map([
  ['/assets/pixora_logo.jpg', path.join(__dirname, 'assets', 'pixora_logo.jpg')],
  ['/assets/pixora_icon.png', path.join(__dirname, 'assets', 'pixora_icon.png')],
  ['/assets/pixora_icon_square.png', path.join(__dirname, 'assets', 'pixora_icon_square.png')],
  ['/assets/ic_pixora.svg', path.join(__dirname, 'assets', 'ic_pixora.svg')],
  ['/favicon.png', path.join(__dirname, 'web', 'favicon.png')],
]);

const PREVIEW_HTML = path.join(__dirname, 'preview', 'index.html');

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (ALLOWED_ASSETS.has(urlPath)) {
    const filePath = ALLOWED_ASSETS.get(urlPath);
    const ext = path.extname(filePath).toLowerCase();
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
        return;
      }
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Cache-Control': 'no-cache',
      });
      res.end(data);
    });
    return;
  }

  fs.readFile(PREVIEW_HTML, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Preview not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-cache',
    });
    res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`PIXORA asset preview running at http://${HOST}:${PORT}`);
});
