// Enterprise Basics self-test (#104-110): real clicks in headed Chrome + screenshots
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';
const require = createRequire(import.meta.url);
let puppeteer = null;
for (const c of ['web/node_modules/puppeteer-core', '/tmp/batch5-primary/node_modules/puppeteer-core']) {
  try { puppeteer = require(resolve(c)); break; } catch {}
}
if (!puppeteer) { console.error('no puppeteer-core'); process.exit(2); }
const ROOT = resolve(new URL('..', import.meta.url).pathname);
const compRoot = join(ROOT, 'components');
const server = createServer(async (req, res) => {
  try {
    const path = resolve(join(compRoot, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!path.startsWith(compRoot)) { res.writeHead(403); return res.end(); }
    const data = await readFile(path);
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(data);
  } catch { res.writeHead(404); res.end('nf'); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const shots = join(ROOT, 'results/enterprise-mount-shots');
await mkdir(shots, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: false,
  env: { ...process.env, DISPLAY: process.env.DISPLAY || ':0' },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--window-size=1280,900'],
});
let pass = 0, fail = 0;
const check = (slug, name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${slug} ${name} ${extra}`); ok ? pass++ : fail++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function pageFor(slug) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1180, height: 860 });
  const errors = []; page.on('pageerror', e => errors.push(String(e)));
  await page.goto(`http://127.0.0.1:${port}/${slug}/index.html`, { waitUntil: 'load' });
  await sleep(350);
  check(slug, 'no page errors', errors.length === 0, errors.join(';'));
  return page;
}
{ const slug = 'data-table', p = await pageFor(slug);
  await p.click('[data-sort="amount"]'); await sleep(150);
  const first = await p.$eval('#rows tr td:nth-child(2)', el => el.textContent);
  check(slug, 'sort amount asc first=Jay Park ($58)', first === 'Jay Park', first);
  const sort = await p.$eval('[data-th="amount"]', el => el.getAttribute('aria-sort'));
  check(slug, 'aria-sort ascending', sort === 'ascending', sort);
  await p.click('#rows tr input[type="checkbox"]'); await sleep(150);
  check(slug, 'row selected', await p.evaluate(() => window.__uiwDataTable.selected().length === 1));
  await p.type('#q', 'ava'); await sleep(200);
  const n = await p.$$eval('#rows tr', els => els.length);
  check(slug, 'search filter 1 row', n === 1, String(n));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'file-upload', p = await pageFor(slug);
  await p.evaluate(() => window.__uiwFileUpload.add([
    { name: 'photo.png', size: 204800, type: 'image/png' },
    { name: 'huge.pdf', size: 9 * 1024 * 1024, type: 'application/pdf' }]));
  await sleep(400);
  const err = await p.$eval('#list', el => el.textContent);
  check(slug, 'oversize rejected inline', err.includes('Too large'));
  await sleep(3500);
  const items = await p.evaluate(() => window.__uiwFileUpload.items());
  check(slug, 'valid file done', items[0].state === 'done' && items[0].progress === 100, JSON.stringify(items));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'date-time-picker', p = await pageFor(slug);
  await p.click('[data-day="15"]'); await p.click('[data-time="13:00"]'); await sleep(150);
  const v = await p.evaluate(() => window.__uiwDateTimePicker.value());
  check(slug, 'date+time value', !!v && v.date.endsWith('-15') && v.time === '13:00', JSON.stringify(v));
  const sel = await p.$eval('[data-day="15"]', el => el.getAttribute('aria-selected'));
  check(slug, 'aria-selected sync', sel === 'true');
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'pagination', p = await pageFor(slug);
  await p.click('[data-page="2"]'); await sleep(150);
  check(slug, 'page 2', await p.evaluate(() => window.__uiwPagination.page() === 2));
  const cur = await p.$eval('[aria-current="page"]', el => el.textContent);
  check(slug, 'aria-current=2', cur === '2', cur);
  await p.type('#jump', '99'); await p.click('#go'); await sleep(150);
  check(slug, 'jump clamps to last', await p.evaluate(() => window.__uiwPagination.page() === window.__uiwPagination.pages()));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'form-validation', p = await pageFor(slug);
  await p.click('button[type="submit"]'); await sleep(200);
  check(slug, 'empty submit summary', await p.$eval('#summary', el => !el.hidden && el.textContent.includes('4 field')));
  await p.type('#name', 'Ava Chen'); await p.type('#email', 'ava@example.com');
  await p.type('#pw', 'secret123'); await p.type('#pw2', 'secret123');
  await p.click('button[type="submit"]'); await sleep(200);
  check(slug, 'valid submit', await p.$eval('#done', el => el.textContent.includes('passed')));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'tree-select', p = await pageFor(slug);
  await p.click('#trigger'); await sleep(200);
  check(slug, 'panel opens aria-expanded', await p.$eval('#trigger', el => el.getAttribute('aria-expanded') === 'true'));
  await p.evaluate(() => document.querySelector('[data-path="Engineering / Product / Web"]')?.click());
  await sleep(150);
  // Product branch may be collapsed; expand via API path check instead
  let v = await p.evaluate(() => window.__uiwTreeSelect.value());
  if (!v) { await p.evaluate(() => { document.querySelector('[data-toggle="Engineering / Product"]')?.click(); });
    await sleep(200);
    await p.evaluate(() => document.querySelector('[data-path="Engineering / Product / Web"]')?.click());
    await sleep(150); v = await p.evaluate(() => window.__uiwTreeSelect.value()); }
  check(slug, 'leaf selected path', v === 'Engineering / Product / Web', String(v));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'autocomplete', p = await pageFor(slug);
  await p.click('#input'); await p.type('#input', 're'); await sleep(250);
  const n = await p.$$eval('#list [data-i]', els => els.length);
  check(slug, 'filter re -> 3', n === 3, String(n));
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await sleep(200);
  check(slug, 'keyboard select React', await p.evaluate(() => window.__uiwAutocomplete.value() === 'React'));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
// theme postMessage spot check on pagination
{ const p = await pageFor('pagination');
  await p.evaluate(() => window.postMessage({ type: 'uiw-theme', theme: 'dracula' }, '*'));
  await sleep(200);
  check('pagination', 'uiw-theme dracula', await p.evaluate(() => document.documentElement.dataset.theme === 'dracula'));
  await p.screenshot({ path: join(shots, 'pagination-dark.png') }); await p.close(); }
await browser.close(); server.close();
console.log(`SELF-TEST ${pass} pass / ${fail} fail`);
process.exit(fail ? 1 : 0);
