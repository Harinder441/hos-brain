import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const TPL = path.join(ROOT, 'templates');
const THUMBS = path.join(ROOT, 'thumbs');
const JOBS = ['Follow it', 'Look inside', 'See the whole', 'Compare', 'Feel it', 'Fix my model', 'Choose', 'Prove it', 'Remember'];
const COLORS = ['#7aa2f7', '#bb9af7', '#7dcfff', '#e0af68', '#9ece6a', '#f7768e', '#ff9ecd', '#c0caf5', '#e0af68'];

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const meta = (html, name) => html.match(new RegExp(`<meta\\s+name="lesson:${name}"\\s+content="([^"]*)"`, 'i'))?.[1] ?? '';

const files = fs.readdirSync(TPL).filter((f) => f.endsWith('.html')).sort();
const items = files.map((f) => {
  const html = fs.readFileSync(path.join(TPL, f), 'utf8');
  const item = { id: f.replace(/\.html$/, ''), file: f, form: meta(html, 'form'), job: meta(html, 'job'), use: meta(html, 'use-for'), concept: meta(html, 'concept') };
  if (!item.form || !JOBS.includes(item.job)) console.warn(`warn: ${f} is missing lesson:form or has an unknown lesson:job "${item.job}"`);
  return item;
}).sort((a, b) => JOBS.indexOf(a.job) - JOBS.indexOf(b.job) || a.form.localeCompare(b.form));

if (process.argv.includes('--thumbs')) {
  let pw;
  try { pw = await import('playwright'); } catch { console.error('needs Playwright: npm i -D playwright && npx playwright install chromium'); process.exit(1); }
  fs.mkdirSync(THUMBS, { recursive: true });
  const browser = await pw.chromium.launch();
  for (const it of items) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto('file://' + path.join(TPL, it.file));
    await page.waitForTimeout(500);
    const steps = await page.evaluate(() => (typeof STEPS !== 'undefined' ? STEPS.length : 0)).catch(() => 0);
    for (let k = 1; k < Math.ceil(steps * 0.6); k++) { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(250); }
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(THUMBS, it.id + '.jpg'), type: 'jpeg', quality: 75, clip: { x: 130, y: 170, width: 1180, height: 730 } });
    await page.close();
  }
  await browser.close();
}

const color = (job) => COLORS[Math.max(0, JOBS.indexOf(job))];
const card = (it) => `<a class="card" href="templates/${esc(it.file)}" data-job="${esc(it.job)}" style="--c:${color(it.job)}">
<div class="thumb" style="background-image:url('thumbs/${esc(it.id)}.jpg')"></div>
<div class="meta"><div class="row"><span class="tn">${esc(it.form)}</span><i class="job">${esc(it.job)}</i></div>
<div class="cn">${esc(it.concept)}</div><div class="use"><b>Use for</b> ${esc(it.use)}</div></div></a>`;
const used = JOBS.filter((j) => items.some((it) => it.job === j));

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Learn · visual templates</title>
<style>
:root{color-scheme:dark;--bg:#0f1115;--s1:#151922;--bd:#2a3142;--tx:#e8eaf0;--tx2:#b4bccd;--mu:#7f889c}
*{box-sizing:border-box}html,body{margin:0;background:var(--bg);color:var(--tx);font:15px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,system-ui,sans-serif}
a{color:inherit;text-decoration:none}.page{max-width:1240px;margin:0 auto;padding:40px 28px 80px}
.kicker{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#7aa2f7;font-weight:600}
h1{font-size:32px;margin:8px 0 6px}.lede{color:var(--tx2);margin:0 0 24px}
.jobs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 26px}
.jobs button{font:inherit;font-size:13px;padding:5px 12px;border-radius:99px;border:1px solid var(--bd);background:none;color:var(--tx2);cursor:pointer}
.jobs button.on{background:#7aa2f7;border-color:#7aa2f7;color:#0b0d11;font-weight:600}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.card{display:block;background:var(--s1);border:1px solid var(--bd);border-radius:16px;overflow:hidden;transition:transform .2s,border-color .2s}
.card:hover{transform:translateY(-3px);border-color:var(--c)}
.thumb{aspect-ratio:16/10;background:#0b0d11 center top/cover no-repeat;border-bottom:1px solid var(--bd)}
.meta{padding:14px 16px 16px}.row{display:flex;justify-content:space-between;gap:8px;align-items:center}
.tn{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--c);font-weight:700}
.job{font-style:normal;font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#0b0d11;background:var(--c);padding:1px 8px;border-radius:99px;white-space:nowrap}
.cn{font-size:17px;font-weight:650;margin:4px 0 6px}.use{color:var(--tx2);font-size:13.5px}.use b{color:var(--tx);font-weight:600}
.foot{color:var(--mu);font-size:13px;margin-top:30px}
@media (max-width:1100px){.grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:700px){.page{padding:22px 14px 60px}h1{font-size:25px}.grid{grid-template-columns:1fr}}
</style></head><body><div class="page">
<div class="kicker">learn · template library</div>
<h1>Pick the picture by the job your head has to do</h1>
<p class="lede">${items.length} visual forms. Each one is a finished lesson on a real concept; the form is the reusable part.</p>
<div class="jobs" id="jobs"><button class="on" data-j="">All ${items.length}</button>${used.map((j) => `<button data-j="${esc(j)}">${esc(j)}</button>`).join('')}</div>
<div class="grid" id="grid">${items.map(card).join('\n')}</div>
<div class="foot">Generated by learn/build.mjs from the &lt;meta name="lesson:*"&gt; tags in learn/templates/. Don't edit by hand.</div>
</div><script>
jobs.onclick=(e)=>{const b=e.target.closest('button');if(!b)return;jobs.querySelectorAll('button').forEach((x)=>x.classList.toggle('on',x===b));
grid.querySelectorAll('.card').forEach((c)=>c.style.display=!b.dataset.j||c.dataset.job===b.dataset.j?'':'none')};
</script></body></html>
`;
fs.writeFileSync(path.join(ROOT, 'index.html'), html);
console.log(`learn/index.html: ${items.length} templates`);
