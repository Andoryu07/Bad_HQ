// Starts the built Windows app and checks that it really opens and works.
// Run with: node smoke-test.mjs "path/to/Bad HQ.exe"
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const port = 9333;
const data = mkdtempSync(join(tmpdir(), 'bad-hq-test-')); // never the real saved data
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function open() {
  const app = spawn(process.argv[2], [`--remote-debugging-port=${port}`, `--user-data-dir=${data}`]);
  const closed = new Promise((r) => app.on('exit', r));
  let page;
  for (let i = 0; i < 160 && !page; i++) {
    await wait(250);
    const list = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json(), () => []);
    page = list.find((t) => t.type === 'page' && t.url.startsWith('app://badhq/'));
  }
  if (!page) {
    app.kill();
    throw new Error('The app window did not open');
  }
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const run = (expression) =>
    new Promise((resolve, reject) => {
      const n = ++id;
      const onMessage = (m) => {
        const { id: got, result } = JSON.parse(m.data);
        if (got !== n) return;
        ws.removeEventListener('message', onMessage);
        if (result.exceptionDetails) reject(new Error(result.exceptionDetails.exception?.description));
        else resolve(result.result.value);
      };
      ws.addEventListener('message', onMessage);
      const params = { expression: `(async () => { ${expression} })()`, awaitPromise: true, returnByValue: true };
      ws.send(JSON.stringify({ id: n, method: 'Runtime.evaluate', params }));
    });
  const close = async () => {
    await run('setTimeout(() => window.close(), 50)');
    await Promise.race([closed, wait(10000).then(() => { app.kill(); throw new Error('The app did not close'); })]);
  };
  await run(`for (let i = 0; i < 100 && !document.querySelector('.dock .add'); i++) await new Promise((r) => setTimeout(r, 100));`);
  return { run, close };
}

let app = await open();
assert.equal(await app.run(`return document.querySelectorAll('.dock a').length`), 3, 'bottom bar is there');
assert.equal(await app.run(`document.querySelector('.dock .add').click(); return location.hash`), '#/new', 'buttons work');
await app.run(`localStorage.setItem('smoke-test', 'kept')`);
await app.close();

app = await open();
assert.equal(await app.run(`return localStorage.getItem('smoke-test')`), 'kept', 'data survives a restart');
await app.close();

rmSync(data, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
console.log('The Windows app opens, works and keeps its data.');
process.exit(0);
