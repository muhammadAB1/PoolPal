// Photographs the sibling's filter-cleaning guide pictures, using headless Chrome
// driven over the DevTools protocol. Usage: node scripts/export-filter-art.mjs <siblingPublicDir> <outDir>
import { Buffer } from 'node:buffer';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const [publicDir, outDir] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const scratch = os.tmpdir(); // Chrome's throwaway profile

const page = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="/styles.css">
<style>body{margin:0;background:#fff}#host{width:390px;box-sizing:border-box;padding:0 16px}</style></head>
<body><div id="host" class="reminder-dialog treatment-info-dialog"></div><script type="module">
import {filterCareGuide,filterCare} from '/filter-care.js';
const escape = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.cardKeys = filterCare.map((item) => item.id);
window.renderCard = async (kind, lang) => {
  const host = document.getElementById('host');
  host.innerHTML = filterCareGuide({ lang, escape, kind, prefix: 'export' });
  host.querySelectorAll('details').forEach((d) => (d.open = true));
  await document.fonts.ready;
  const art = host.querySelector('.filter-kind figure > :first-child');
  if (!art) return { error: 'no drawing' };
  const r = art.getBoundingClientRect();
  return { shots: [{ name: 'filter:' + kind, rect: { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height } }] };
};
window.ready = true;
</script></body></html>`;

const types = { '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (url === '/__page') return res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(page);
  const file = path.join(publicDir, url);
  if (!file.startsWith(path.resolve(publicDir)) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' }).end(fs.readFileSync(file));
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address();
  const debugPort = 9333;
  const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--hide-scrollbars',
    `--remote-debugging-port=${debugPort}`, `--user-data-dir=${path.join(scratch, 'chrome-profile-cdp')}`, 'about:blank',
  ], { stdio: 'ignore' });
  const stop = (code) => { chrome.kill(); server.close(); process.exit(code); };
  setTimeout(() => { console.log('timed out'); stop(1); }, 300000);

  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try { target = (await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json()).find((t) => t.type === 'page'); } catch {}
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let seq = 0; const pending = new Map();
  ws.addEventListener('message', (event) => { const msg = JSON.parse(event.data); if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); } });
  const send = (method, params = {}) => new Promise((resolve) => { const id = ++seq; pending.set(id, resolve); ws.send(JSON.stringify({ id, method, params })); });
  const evaluate = async (expression) => {
    const msg = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (msg.result?.exceptionDetails) throw new Error(msg.result.exceptionDetails.exception?.description ?? 'evaluate failed');
    return msg.result.result.value;
  };

  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url: `http://127.0.0.1:${port}/__page` });
  for (let i = 0; i < 100 && !(await evaluate('window.ready === true').catch(() => false)); i++) await sleep(100);

  const keys = await evaluate('window.cardKeys');
  let saved = 0, spanish = 0; const problems = [];
  for (const key of keys) {
    const english = {};
    for (const lang of ['en', 'es-ES']) {
      let result;
      try { result = await evaluate(`renderCard(${JSON.stringify(key)}, ${JSON.stringify(lang)})`); } catch (err) { problems.push(key + ' ' + err.message); break; }
      if (result.error) { problems.push(key + ' ' + result.error); break; }
      for (const shot of result.shots) {
        const { result: image } = await send('Page.captureScreenshot', { format: 'webp', quality: 90, captureBeyondViewport: true, clip: { ...shot.rect, scale: 1 } });
        const data = image?.data;
        if (!data) { problems.push(shot.name + ' no image'); continue; }
        if (lang === 'en') { english[shot.name] = data; fs.writeFileSync(path.join(outDir, shot.name.replaceAll(':', '~') + '.webp'), Buffer.from(data, 'base64')); saved++; }
        else if (english[shot.name] !== data) { fs.writeFileSync(path.join(outDir, shot.name.replaceAll(':', '~') + '~es.webp'), Buffer.from(data, 'base64')); spanish++; }
      }
    }
  }
  console.log(`cards ${keys.length}, pictures ${saved}, Spanish versions ${spanish}, problems ${problems.length}`);
  problems.forEach((p) => console.log('  ', p));
  stop(0);
});
