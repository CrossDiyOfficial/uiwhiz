#!/usr/bin/env node
/* Christmas promo pack self-test — headless Chrome behavior checks.
   Usage: node tests/promo-self-test.mjs
   Covers BRIEF-CHRISTMAS acceptance: countdown ticks + finishes, modal
   open/Esc/focus-return, coupon copy announcement, sponsor schedule fallback
   + impression/click hooks, announcement dismiss, overlay API. */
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

// --- announcement bar: dismiss hides and stays hidden
await page.goto(url('components/promo-announcement-bar/index.html'), { waitUntil: 'load' });
check('announcement: bar visible', await page.$eval('#bar', el => !el.hidden));
await page.click('#dismiss');
await sleep(700);
check('announcement: hidden after dismiss', await page.$eval('#bar', el => el.hidden === true));

// --- countdown: ticks, aria label, finishes on past target
await page.goto(url('components/promo-countdown-timer/index.html'), { waitUntil: 'load' });
await sleep(1200);
const cdLabel = await page.$eval('#units', el => el.getAttribute('aria-label'));
check('countdown: timer aria-label summarises remaining time', /days,/.test(cdLabel), cdLabel);
const cdNums = await page.$eval('#u-d', el => el.textContent);
check('countdown: days counting toward Dec 25', Number(cdNums) >= 14 && Number(cdNums) <= 16, cdNums);
await page.evaluate(() => window.__uiwPromo.setData({ target: '2020-01-01T00:00:00+08:00' }));
await sleep(150);
check('countdown: past target swaps to done text', await page.$eval('#label', el => el.textContent === 'This promotion has ended'));
await page.evaluate(() => window.__uiwPromo.setData({ target: new Date(Date.now() + 90000).toISOString(), label: 'Retargeted sale ends in' }));
const secA = await page.$eval('#u-s', el => el.textContent);
await sleep(1300);
const secB = await page.$eval('#u-s', el => el.textContent);
check('countdown: retarget to a future target restarts the tick (R1)', secA !== secB, `${secA} -> ${secB}`);
check('countdown: label restored after retarget', await page.$eval('#label', el => el.textContent === 'Retargeted sale ends in'));

// --- discount badge: three variants
await page.goto(url('components/discount-badge/index.html'), { waitUntil: 'load' });
const variants = await page.$$eval('.badge', els => els.map(e => e.getAttribute('data-variant')));
check('badge: pill/ribbon/burst variants present', JSON.stringify(variants) === JSON.stringify(['pill', 'ribbon', 'burst']), variants.join(','));

// --- promo modal: disarm auto-show, open, Esc, focus return
await page.goto(url('components/promo-modal/index.html'), { waitUntil: 'load' });
await page.evaluate(() => { window.__uiwPromo.setData({ delayMs: 0 }); window.__uiwPromo.hide(); });
await page.focus('#open');
await page.evaluate(() => window.__uiwPromo.show());
await sleep(150);
check('modal: opens via API', await page.$eval('#promo', el => el.open));
await page.keyboard.press('Escape');
await sleep(200);
check('modal: Esc closes', await page.$eval('#promo', el => !el.open));
check('modal: focus returns to opener', await page.evaluate(() => document.activeElement && document.activeElement.id === 'open'));

// --- coupon: copy announces and writes the code
await page.goto(url('components/coupon-card/index.html'), { waitUntil: 'load' });
await page.evaluate(() => {
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (t) => { window.__copied = t; } } });
});
await page.click('#copy');
await sleep(250);
check('coupon: status announces Copied', await page.$eval('#c-status', el => el.textContent.includes('Copied')));
check('coupon: clipboard received the code', await page.evaluate(() => window.__copied === 'XMAS25'));

// --- sponsored slot: in-window creative, hooks, expired -> house fallback
await page.evaluateOnNewDocument(() => {
  window.__events = [];
  window.addEventListener('uiw-ad-impression', (e) => window.__events.push(['impression', e.detail.sponsor, e.detail.slot]));
  window.addEventListener('uiw-ad-click', (e) => window.__events.push(['click', e.detail.sponsor, e.detail.slot]));
});
await page.goto(url('components/sponsored-slot-card/index.html'), { waitUntil: 'load' });
await sleep(800);
const featured = await page.$eval('.ad[data-variant="featured"]', el => ({
  title: el.querySelector('.ad-title').textContent,
  sponsor: el.getAttribute('data-uiw-sponsor'),
  rel: el.querySelector('.ad-cta').getAttribute('rel'),
  label: el.querySelector('.ad-label').textContent,
}));
check('sponsor: paid creative renders inside its window', featured.title === 'Acme Winter Sale', featured.title);
check('sponsor: data-uiw-sponsor set', featured.sponsor === 'Acme Tools', featured.sponsor);
check('sponsor: rel="sponsored noopener"', featured.rel === 'sponsored noopener', featured.rel);
check('sponsor: Sponsored label always visible', featured.label === 'Sponsored');
let events = await page.evaluate(() => window.__events);
check('sponsor: impression hook fired', events.some(([t, s]) => t === 'impression' && s === 'Acme Tools'), JSON.stringify(events));
await page.evaluate(() => {
  const d = JSON.parse(document.getElementById('uiw-data').textContent);
  d.sponsored.endsAt = '2020-12-31T23:59:59+08:00';
  window.__uiwAd.setData(d);
});
await sleep(150);
const house = await page.$eval('.ad[data-variant="featured"]', el => ({ title: el.querySelector('.ad-title').textContent, sponsor: el.getAttribute('data-uiw-sponsor'), label: el.querySelector('.ad-label').textContent }));
check('sponsor: expired window falls back to house creative', house.title === 'The Christmas pack is here' && house.sponsor === 'UIWhiz', JSON.stringify(house));
check('sponsor: label still visible on house creative', house.label === 'Sponsored');
await page.evaluate(() => document.querySelector('.ad[data-variant="featured"] .ad-cta').click());
await sleep(200);
events = await page.evaluate(() => window.__events);
check('sponsor: click hook fired', events.some(([t, s]) => t === 'click' && s === 'UIWhiz'), JSON.stringify(events));
for (const p of await browser.pages()) { if (p !== page) await p.close().catch(() => {}); }

// --- christmas overlay: API + state toggling on the theme demo page
await page.goto(url('themes/christmas/demo.html'), { waitUntil: 'load' });
await sleep(300);
check('overlay: UIWXmas API exists', await page.evaluate(() => typeof window.UIWXmas === 'object' && typeof window.UIWXmas.enable === 'function'));
await page.evaluate(() => window.UIWXmas.disable());
check('overlay: disable() turns it off', await page.evaluate(() => window.UIWXmas.isEnabled() === false));
await page.evaluate(() => window.UIWXmas.enable());
await sleep(150);
check('overlay: enable() turns it on (desktop-class headless)', await page.evaluate(() => window.UIWXmas.isEnabled() === true));
check('overlay: root is aria-hidden', await page.evaluate(() => { const r = document.getElementById('uiw-xmas-overlay'); return !!r && r.getAttribute('aria-hidden') === 'true'; }));
check('skin: demo page wears christmas theme', await page.evaluate(() => document.documentElement.getAttribute('data-theme') === 'christmas'));

await browser.close();
console.log(fail === 0 ? 'PROMO SELF-TEST: ALL PASS' : `PROMO SELF-TEST: ${fail} FAILURE(S)`);
process.exit(fail === 0 ? 0 : 1);
