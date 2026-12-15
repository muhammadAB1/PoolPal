// Renders the sibling's canvas drawings in headless Chrome and saves them as WebP.
// Usage: node scripts/export-drawings.mjs <siblingPublicDir> scripts/problem-drawing-names.json <outDir>
import { Buffer } from 'node:buffer';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const [publicDir, namesFile, outDir] = process.argv.slice(2);
const names = JSON.parse(fs.readFileSync(namesFile, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });

const page = `<!doctype html><html><body><script type="module">
import {paintDiagram} from '/learn-diagrams.js';
const S = 2;
const orig = CanvasRenderingContext2D.prototype.setTransform;
CanvasRenderingContext2D.prototype.setTransform = function (a, b, c, d, e, f) {
  if (typeof a === 'object') return orig.call(this, a);
  return orig.call(this, a * S, b * S, c * S, d * S, e * S, f * S);
};
// Status badges draw symbols such as ⏻ and ↻ as text; add Windows' symbol font as a fallback.
const fontProp = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'font');
Object.defineProperty(CanvasRenderingContext2D.prototype, 'font', {
  get() { return fontProp.get.call(this); },
  set(value) { fontProp.set.call(this, value + ", 'Segoe UI Symbol', 'Segoe UI Emoji'"); },
});
// No Windows 10 font has the power symbol (⏻), so it is drawn with lines in the same colour.
const fillText = CanvasRenderingContext2D.prototype.fillText;
CanvasRenderingContext2D.prototype.fillText = function (value, x, y, ...rest) {
  if (value !== '\\u23FB') return fillText.call(this, value, x, y, ...rest);
  const size = parseFloat(this.font.match(/(\\d+(?:\\.\\d+)?)px/)[1]);
  const radius = size * 0.34;
  this.save();
  this.strokeStyle = this.fillStyle; this.lineWidth = size * 0.13; this.lineCap = 'round';
  this.beginPath(); this.arc(x, y + size * 0.04, radius, -Math.PI / 2 + 0.65, (3 * Math.PI) / 2 - 0.65); this.stroke();
  this.beginPath(); this.moveTo(x, y - radius - size * 0.02); this.lineTo(x, y + size * 0.02); this.stroke();
  this.restore();
};
const names = await (await fetch('/__names')).json();
const out = {};
for (const n of names) {
  const c = document.createElement('canvas');
  c.width = 320 * S; c.height = 216 * S; c.dataset.diagram = n;
  try { paintDiagram(c); out[n] = c.toDataURL('image/webp', 0.9); } catch (err) { out[n] = 'ERR ' + err.message; }
}
await fetch('/__save', { method: 'POST', body: JSON.stringify(out) });
</script></body></html>`;

const types = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/__page') return res.writeHead(200, { 'content-type': 'text/html' }).end(page);
  if (url === '/__names') return res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(names));
  if (url === '/__save') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      const out = JSON.parse(body);
      const failed = [];
      for (const [name, data] of Object.entries(out)) {
        if (!data.startsWith('data:image/webp')) { failed.push(name + ' ' + data.slice(0, 80)); continue; }
        fs.writeFileSync(path.join(outDir, name.replace(':', '-') + '.webp'), Buffer.from(data.split(',')[1], 'base64'));
      }
      console.log(`saved ${Object.keys(out).length - failed.length}, failed ${failed.length}`);
      failed.forEach((f) => console.log('  FAIL', f));
      res.end('ok');
      setTimeout(() => process.exit(0), 300);
    });
    return;
  }
  const file = path.join(publicDir, decodeURIComponent(url));
  if (!file.startsWith(path.resolve(publicDir)) || !fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' }).end(fs.readFileSync(file));
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const child = spawn(chrome, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    `--user-data-dir=${path.join(os.tmpdir(), 'chrome-profile')}`,
    '--virtual-time-budget=60000', '--dump-dom', `http://127.0.0.1:${port}/__page`,
  ], { stdio: 'ignore' });
  setTimeout(() => { console.log('timed out'); child.kill(); process.exit(1); }, 120000);
});
