#!/usr/bin/env node
/* Urgent batch self-test — headless Chrome behavior checks.
   Usage: node tests/urgent-self-test.mjs
   Covers BRIEF-URGENT acceptance: badge variants/sizes/long-label, empty-state
   variants + filter + error retry, basic-button variants/sizes/states/loading,
   spinner sizes/role/period, navbar measured collapse + core-four + drawer. */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const require = createRequire(import.meta.url);
let puppeteer = null;
for (const c of ['/tmp/batch5-primary/node_modules/puppeteer-core', 'web/node_modules/puppeteer-core', '../web/node_modules/puppeteer-core']) {
  try { puppeteer = require(c); break; } catch { /* next */ }
}
if (!puppeteer) { console.error('puppeteer-core not found'); process.exit(2); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const url = (p) => 'file://' + path.join(ROOT, p);
let fail = 0;
const check = (name, cond, extra = '') => {
  console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}${extra ? ' — ' + extra : ''}`);
  if (!cond) fail++;
};
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--window-size=1280,950'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 950 });

// --- #72 badge: variants, sizes, long label ---
await page.goto(url('components/badge/index.html'), { waitUntil: 'load' });
const badgeVariants = await page.$$eval('#badge-matrix .badge', els => [...new Set(els.map(e => e.getAttribute('data-variant')))].sort());
check('badge: 5 variants present', JSON.stringify(badgeVariants) === JSON.stringify(['accent', 'license', 'neutral', 'success', 'warning']), badgeVariants.join(','));
const badgeSizes = await page.$$eval('#badge-matrix .badge', els => [...new Set(els.map(e => e.getAttribute('data-size')))].sort());
check('badge: sizes s + m present', JSON.stringify(badgeSizes) === JSON.stringify(['m', 's']), badgeSizes.join(','));
const longCard = await page.$eval('#long-card', el => ({ sw: el.scrollWidth, cw: el.clientWidth, badgeRight: el.querySelector('.badge').getBoundingClientRect().right, cardRight: el.getBoundingClientRect().right }));
check('badge: long German label stays inside its card', longCard.sw <= longCard.cw && longCard.badgeRight <= longCard.cardRight + 1, `sw=${longCard.sw} cw=${longCard.cw}`);

// --- #73 empty-state: variants, filter, retry ---
await page.goto(url('components/empty-state/index.html'), { waitUntil: 'load' });
const stateVariants = await page.$$eval('.state[data-variant]', els => els.map(e => e.getAttribute('data-variant')));
check('empty-state: empty/error/notice variants present', JSON.stringify(stateVariants) === JSON.stringify(['empty', 'error', 'notice', 'empty']), stateVariants.join(','));
await page.type('#filter-input', 'zzz');
await sleep(200);
check('empty-state: no-match shows empty state, hides list', await page.$eval('#no-results', el => !el.hidden) && await page.$eval('#result-list', el => el.hidden));
check('empty-state: no-match quotes the query', await page.$eval('#no-results-q', el => el.textContent === 'zzz'));
await page.click('#clear-search');
await sleep(200);
check('empty-state: clear search restores list', await page.$eval('#result-list', el => !el.hidden) && await page.$eval('#no-results', el => el.hidden));
await page.click('#retry-btn');
await sleep(700);
check('empty-state: error Retry restores content', await page.$eval('#error-panel', el => el.hidden) && await page.$eval('#retry-done', el => el.textContent.includes('4 tools')));

// --- #74 basic-button: variants, sizes, states, loading ---
await page.goto(url('components/basic-button/index.html'), { waitUntil: 'load' });
for (const v of ['primary', 'ghost', 'danger']) {
  const n = await page.$$eval(`#btn-matrix .btn[data-variant="${v}"]`, els => els.length);
  check(`basic-button: variant ${v} present in m + l + anchor`, n === 3, `found ${n}`);
}
const disabledCount = await page.$$eval('#btn-matrix .btn[disabled], .btn[disabled]', els => els.length);
check('basic-button: disabled buttons carry disabled', disabledCount >= 2, `found ${disabledCount}`);
const parity = await page.evaluate(() => {
  const btn = document.querySelector('#btn-matrix .btn[data-variant="primary"][data-size="m"]');
  const a = document.querySelector('#btn-matrix a.btn[data-variant="primary"][data-size="m"]');
  return Math.abs(btn.getBoundingClientRect().height - a.getBoundingClientRect().height);
});
check('basic-button: anchor and button heights match', parity <= 1, `delta=${parity}px`);
await page.click('#save-btn');
await sleep(200);
const loading = await page.$eval('#save-btn', el => ({ spin: !!el.querySelector('.spinner'), busy: el.getAttribute('aria-busy'), dis: el.disabled }));
check('basic-button: click shows spinner + aria-busy + disabled', loading.spin && loading.busy === 'true' && loading.dis === true, JSON.stringify(loading));
await sleep(1400);
check('basic-button: save completes with Saved text', await page.$eval('#save-btn', el => el.textContent.trim() === 'Saved'));

// --- #75 loading-spinner: sizes, role, period ---
await page.goto(url('components/loading-spinner/index.html'), { waitUntil: 'load' });
const spinSizes = await page.$$eval('#spinner-sizes .spinner', els => els.map(e => e.getAttribute('data-size')));
check('spinner: sizes s/m/l present', JSON.stringify(spinSizes) === JSON.stringify(['s', 'm', 'l']), spinSizes.join(','));
const spinRoles = await page.$$eval('#spinner-sizes .spinner', els => els.every(e => e.getAttribute('role') === 'status'));
check('spinner: every instance has role=status', spinRoles);
const period = await page.$eval('#spinner-sizes .spinner[data-size="m"]', el => getComputedStyle(el).animationDuration);
check('spinner: rotation period is 0.9s at default', period === '0.9s', period);

// --- I1 navbar: measured collapse across the 641-1270 band + drawer ---
const navUrl = url('components/scroll-morph-navbar/index.html');
const coreVisible = async () => page.evaluate(() => {
  const w = window.innerWidth;
  const out = {};
  for (const [key, sel] of [['brand', '.brand'], ['search', '#navsearch'], ['theme', '#navtheme'], ['lang', '#navlang']]) {
    const r = document.querySelector(sel).getBoundingClientRect();
    out[key] = r.left >= -1 && r.right <= w + 1 && r.width > 0;
  }
  out.overflow = document.documentElement.scrollWidth <= w + 1;
  return out;
});
for (const width of [1270, 1100, 900, 800, 640, 360]) {
  await page.setViewport({ width, height: 950 });
  await page.goto(navUrl, { waitUntil: 'load' });
  await sleep(600);
  const core = await coreVisible();
  check(`navbar @${width}px: no page horizontal overflow`, core.overflow, `scrollWidth vs ${width}`);
  check(`navbar @${width}px: core four in viewport`, core.brand && core.search && core.theme && core.lang, JSON.stringify(core));
}
// 900px DE: links must fold into the More menu
await page.setViewport({ width: 900, height: 950 });
await page.goto(navUrl, { waitUntil: 'load' });
await sleep(500);
await page.click('#navlang');
await sleep(500);
const folded = await page.evaluate(() => ({
  moreVisible: !document.querySelector('#morebtn').hidden,
  status: document.querySelector('#navstatus').textContent,
  inMenu: document.querySelectorAll('#overflowmenu a, #overflowmenu button').length + document.querySelectorAll('#draweritems a, #draweritems button').length,
}));
check('navbar @900px DE: More button visible, links folded', folded.moreVisible && folded.inMenu >= 1, `${folded.status} | inMenu=${folded.inMenu}`);
// 1270px EN: everything fits, no More button
await page.setViewport({ width: 1270, height: 950 });
await page.goto(navUrl, { waitUntil: 'load' });
await sleep(500);
check('navbar @1270px EN: all links visible, More hidden', await page.$eval('#morebtn', el => el.hidden) && await page.$eval('#navstatus', el => el.textContent.includes('no overflow')));
// 360px: drawer opens with overlay + scroll lock, Esc closes
await page.setViewport({ width: 360, height: 950 });
await page.goto(navUrl, { waitUntil: 'load' });
await sleep(500);
await page.click('#morebtn');
await sleep(400);
const drawer = await page.evaluate(() => ({
  drawerVisible: !document.querySelector('#drawer').hidden,
  overlayVisible: !document.querySelector('#draweroverlay').hidden,
  locked: document.body.style.overflow === 'hidden',
  items: document.querySelectorAll('#draweritems a, #draweritems button').length,
}));
check('navbar @360px: More opens drawer + overlay + scroll lock', drawer.drawerVisible && drawer.overlayVisible && drawer.locked && drawer.items >= 1, JSON.stringify(drawer));
await page.keyboard.press('Escape');
await sleep(300);
const closed = await page.evaluate(() => document.querySelector('#drawer').hidden && document.body.style.overflow !== 'hidden');
check('navbar @360px: Esc closes drawer, unlocks scroll', closed);
// floating morph still works
await page.setViewport({ width: 1280, height: 950 });
await page.goto(navUrl, { waitUntil: 'load' });
await sleep(400);
await page.evaluate(() => window.scrollTo(0, 900));
await sleep(400);
check('navbar: scroll morphs to floating capsule', await page.$eval('.navbar', el => el.classList.contains('floating')));

await browser.close();
console.log(fail === 0 ? 'ALL PASS' : `${fail} FAILURE(S)`);
process.exit(fail === 0 ? 0 : 1);
