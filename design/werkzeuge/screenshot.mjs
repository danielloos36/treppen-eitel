// Screenshots mit echter Geräte-Emulation (Headless-Chrome rendert sonst mind. 500 px breit).
// Aufruf: node design/werkzeuge/screenshot.mjs <url> <ausgabe.png> [breite=390] [höhe=844] [dpr=1] [ganzeSeite=1]
// Optional: EVAL="js-ausdruck" führt vor dem Screenshot JavaScript aus (z. B. Menü öffnen, scrollen).
// Animationen sind abgeschaltet (prefers-reduced-motion), damit der Endzustand fotografiert wird.
// Gibt Seitenhöhe und seitlich überstehende Elemente als JSON aus.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, out, width = '390', height = '844', dprArg = '1', fullArg = '1'] = process.argv.slice(2);
if (!url || !out) {
  console.error('Aufruf: node design/werkzeuge/screenshot.mjs <url> <ausgabe.png> [breite] [höhe] [dpr] [ganzeSeite]');
  process.exit(1);
}
const dpr = Number(dprArg), full = fullArg === '1';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'shot-'))}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(200); } }
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const w = Number(width), h = Number(height), mobile = w < 800;
await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dpr, mobile });
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await send('Page.enable');
await send('Page.navigate', { url });
await sleep(2500);
if (process.env.EVAL) { await send('Runtime.evaluate', { expression: process.env.EVAL, awaitPromise: true }); await sleep(700); }
if (full) await send('Runtime.evaluate', { expression: 'new Promise(async r=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(s=>setTimeout(s,50))}scrollTo(0,0);setTimeout(r,700)})', awaitPromise: true });
const res = await send('Runtime.evaluate', { returnByValue: true, expression: `(() => { const vw = document.documentElement.clientWidth;
  const wide = [...document.querySelectorAll('body *')].filter(el => { const r = el.getBoundingClientRect(); return r.right > vw + 1 && r.width > 0; }).slice(0, 6).map(el => el.tagName.toLowerCase() + '.' + String(el.className).split(' ').join('.'));
  return { vw, scrollWidth: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight, wide }; })()` });
const info = res.result.result.value;
console.log(JSON.stringify(info));
if (full) await send('Emulation.setDeviceMetricsOverride', { width: w, height: Math.min(info.height, 16000), deviceScaleFactor: dpr, mobile });
await sleep(400);
const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: full });
writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
ws.close(); chrome.kill();
