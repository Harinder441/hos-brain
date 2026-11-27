import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const si = process.argv.indexOf('--shots');
const shots = si > 0 ? process.argv[si + 1] : null;
const files = process.argv.slice(2).filter((a, i) => !a.startsWith('--') && i + 2 !== si + 1);
if (!files.length) { console.log('usage: node learn/check.mjs <page.html>… [--shots <dir>]'); process.exit(1); }
let pw;
try { pw = await import('playwright'); } catch { console.error('needs Playwright: npm i -D playwright && npx playwright install chromium'); process.exit(1); }

const server = http.createServer((req, res) => {
  const f = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
  if (!fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': 'text/html', 'content-security-policy': 'sandbox allow-scripts allow-popups allow-forms allow-modals' });
  res.end(fs.readFileSync(f));
}).listen(0);
const port = server.address().port;
const browser = await pw.chromium.launch();
let failed = 0;

for (const file of files) {
  const abs = path.resolve(file);
  const name = path.basename(abs, '.html');
  const errs = [];
  const out = { file, steps: 0, overflowPx: 0 };
  for (const [w, h, tag, url] of [[1440, 900, 'desk', 'file://' + abs], [390, 844, 'phone', 'file://' + abs], [1440, 900, 'sandbox', `http://127.0.0.1:${port}${abs}`]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    page.on('pageerror', (e) => errs.push(`${tag}: ${e.message}`));
    await page.goto(url);
    await page.waitForTimeout(500);
    const text = (await page.textContent('body').catch(() => '')).trim();
    if (text.length < 40) errs.push(`${tag}: page looks blank`);
    const n = await page.evaluate(() => (typeof STEPS !== 'undefined' ? STEPS.length : 0)).catch(() => 0);
    out.steps = Math.max(out.steps, n);
    for (let k = 0; k < Math.max(n, 1); k++) {
      if (shots && tag !== 'sandbox' && (k === 0 || k === n - 1 || k === Math.floor(n / 2))) {
        fs.mkdirSync(shots, { recursive: true });
        await page.waitForTimeout(1800);
        await page.screenshot({ path: path.join(shots, `${name}-${tag}-${k + 1}.jpg`), type: 'jpeg', quality: 70 });
      }
      if (k < n - 1) { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150); }
    }
    if (tag === 'phone') out.overflowPx = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    await page.close();
  }
  if (out.overflowPx > 0) errs.push(`phone: ${out.overflowPx}px horizontal overflow`);
  if (errs.length) failed++;
  console.log(`${errs.length ? 'FAIL' : 'ok  '} ${file} · ${out.steps} steps${errs.length ? '\n  ' + errs.join('\n  ') : ''}`);
}
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
