#!/usr/bin/env node
/* Basics batch (#89-#94) self-test — headless Chrome behavior checks.
   Usage: node tests/basics-self-test.mjs
   Covers BRIEF-BASICS acceptance: site-footer columns/language/theme,
   share-bar copy/native-share/intent hosts/coarse chips, multiline-textarea
   counter/autogrow/error/16px, ad-slot fixed heights/provider CLS/locale/house,
   section-header labelledby/action variants/German wrap, back-to-top
   threshold/visibility/click/48px. Plus Claude-review fix checks: #89 rights
   aria-live, #90 copy-failure feedback, #91 capped-autogrow scrollability. */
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
// All viewport changes go through one CDP session: puppeteer 26 ignores
// page.setViewport once a raw Emulation.setDeviceMetricsOverride has run,
// so drive viewports via CDP throughout (probe-verified on E5).
const cdp = await page.createCDPSession();
const setVP = async (w, h, mobile = false) => {
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: mobile, maxTouchPoints: mobile ? 5 : 1 });
};
await setVP(1280, 950);

// --- #89 site-footer
await page.goto(url('components/site-footer/index.html'), { waitUntil: 'load' });
const cols1280 = await page.$eval('.site-footer-grid', el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
check('89: 3 columns at 1280px', cols1280 === 3, String(cols1280));
await page.select('#footer-lang', 'de');
check('89: language select swaps rights text to DE', (await page.$eval('#footer-rights', el => el.textContent)).includes('Alle Rechte vorbehalten'));
await page.select('#footer-lang', 'ja');
check('89: language select swaps rights text to JA', (await page.$eval('#footer-rights', el => el.textContent)).includes('無断転載'));
await page.click('#footer-theme-cycle');
check('89: theme button changes data-theme', (await page.evaluate(() => document.documentElement.dataset.theme)) === 'glass-tinted', await page.evaluate(() => document.documentElement.dataset.theme));
check('89: rights line carries aria-live (review fix)', (await page.$eval('#footer-rights', el => el.getAttribute('aria-live'))) === 'polite');
await setVP(360, 800, true);
await page.goto(url('components/site-footer/index.html'), { waitUntil: 'load' });
const cols360 = await page.$eval('.site-footer-grid', el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
check('89: 1 column at 360px', cols360 === 1, String(cols360));
check('89: no horizontal overflow at 360px', (await page.evaluate(() => document.documentElement.scrollWidth)) <= 360, String(await page.evaluate(() => document.documentElement.scrollWidth)));
await setVP(1280, 950);

// --- #90 share-bar
await page.goto(url('components/share-bar/index.html'), { waitUntil: 'load' });
const shareType = await page.evaluate(() => typeof navigator.share);
check('90: native-share button hidden iff navigator.share is not a function', (await page.$eval('#share-native', el => el.hidden)) === (shareType !== 'function'), `navigator.share: ${shareType}`);
await page.evaluate(() => {
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (t) => { window.__copied = t; } } });
});
await page.click('#share-copy');
await sleep(200);
check('90: copy click shows Copied feedback', (await page.$eval('#share-feedback', el => el.textContent)) === 'Copied');
check('90: copy writes page URL', (await page.evaluate(() => window.__copied || '')).startsWith('file://'));
await page.evaluate(() => {
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new Error('denied'); } } });
  document.execCommand = () => false;
});
await page.click('#share-copy');
await sleep(200);
check('90: copy failure reports Copy failed (review fix)', (await page.$eval('#share-feedback', el => el.textContent)) === 'Copy failed');
const hosts = await page.$$eval('#share-bar a[data-intent]', els => els.map(e => new URL(e.href).host));
check('90: 4 intent links with correct hosts', JSON.stringify(hosts) === JSON.stringify(['x.com', 'www.facebook.com', 'api.whatsapp.com', 't.me']), hosts.join(','));
await setVP(360, 800, true);
await page.goto(url('components/share-bar/index.html'), { waitUntil: 'load' });
const coarseMatches = await page.evaluate(() => matchMedia('(pointer: coarse)').matches);
const chipH = await page.$eval('#share-copy', el => el.offsetHeight);
check('90: chip height >=44px under coarse-pointer emulation', coarseMatches && chipH >= 44, `coarse=${coarseMatches} height=${chipH}`);
await setVP(1280, 950);

// --- #91 multiline-textarea
await page.goto(url('components/multiline-textarea/index.html'), { waitUntil: 'load' });
await page.click('#notes');
await page.type('#notes', 'hello world');
await sleep(100);
check('91: typing updates the counter', (await page.$eval('#notes-count', el => el.textContent)) === '11 / 280', await page.$eval('#notes-count', el => el.textContent));
const hGrow0 = await page.$eval('#grow', el => el.offsetHeight);
await page.click('#grow');
await page.type('#grow', 'line one\nline two\nline three\nline four\nline five\nline six\nline seven\nline eight');
await sleep(150);
const hGrow1 = await page.$eval('#grow', el => el.offsetHeight);
check('91: auto-grow increases height on long input', hGrow1 > hGrow0, `${hGrow0} -> ${hGrow1}`);
await page.type('#grow', '\nline nine\nline ten\nline eleven\nline twelve');
await sleep(150);
check('91: capped autogrow becomes scrollable (review fix)', (await page.$eval('#grow', el => getComputedStyle(el).overflowY)) === 'auto', await page.$eval('#grow', el => getComputedStyle(el).overflowY));
await page.click('#toggle-error');
await sleep(100);
check('91: error toggle shows the error text', await page.$eval('#notes-error', el => !el.hidden));
check('91: error toggle sets aria-invalid=true', (await page.$eval('#notes', el => el.getAttribute('aria-invalid'))) === 'true');
check('91: computed font-size is 16px', (await page.$eval('#notes', el => getComputedStyle(el).fontSize)) === '16px', await page.$eval('#notes', el => getComputedStyle(el).fontSize));

// --- #92 ad-slot
await page.goto(url('components/ad-slot/index.html'), { waitUntil: 'load' });
const heights = {};
for (const size of ['leaderboard', 'in-feed', 'rail', 'mobile-banner']) {
  await page.click(`[data-size-button="${size}"]`);
  await sleep(100);
  heights[size] = await page.$eval('#ad-slot', el => el.offsetHeight);
}
check('92: leaderboard renders at 90px', heights['leaderboard'] === 90, String(heights['leaderboard']));
check('92: in-feed renders at 110px', heights['in-feed'] === 110, String(heights['in-feed']));
check('92: rail renders at 250px', heights['rail'] === 250, String(heights['rail']));
check('92: mobile-banner renders at 100px', heights['mobile-banner'] === 100, String(heights['mobile-banner']));
await page.click('[data-size-button="leaderboard"]');
await sleep(100);
const hHouse = await page.$eval('#ad-slot', el => el.offsetHeight);
await page.click('[data-provider-button="network"]');
await sleep(100);
const hNetwork = await page.$eval('#ad-slot', el => el.offsetHeight);
check('92: provider swap keeps offsetHeight identical (no CLS)', hHouse === hNetwork, `${hHouse} -> ${hNetwork}`);
check('92: network view shows while house hides', (await page.$eval('#ad-network', el => !el.hidden)) && (await page.$eval('#ad-house', el => el.hidden)));
await page.click('[data-provider-button="house"]');
await sleep(100);
check('92: house unit contains kicker + name + description', (await page.$eval('#ad-house .ad-kicker', el => el.textContent.trim().length)) > 0 && (await page.$eval('#ad-house .ad-name', el => el.textContent.trim().length)) > 0 && (await page.$eval('#ad-house .ad-desc', el => el.textContent.trim().length)) > 0);
await page.select('#ad-locale', 'de');
check('92: locale switch updates the tag to DE', (await page.$eval('#ad-tag', el => el.textContent)) === 'Anzeige · DE', await page.$eval('#ad-tag', el => el.textContent));
await page.select('#ad-locale', 'ja');
check('92: locale switch updates the tag to JA', (await page.$eval('#ad-tag', el => el.textContent)) === '広告 · JA', await page.$eval('#ad-tag', el => el.textContent));

// --- #93 section-header
await page.goto(url('components/section-header/index.html'), { waitUntil: 'load' });
const labelledbyOk = await page.evaluate(() => [...document.querySelectorAll('section[aria-labelledby]')].every(s => {
  const t = document.getElementById(s.getAttribute('aria-labelledby'));
  return t && t.tagName === 'H2';
}));
check('93: aria-labelledby resolves to the title id', labelledbyOk);
check('93: action link present in with-action variant', (await page.$('section[aria-labelledby="sec-tools-title"] .section-header-action')) !== null);
check('93: action link absent in without-action variant', (await page.$('section[aria-labelledby="sec-min-title"] .section-header-action')) === null);
await setVP(360, 800, true);
await page.goto(url('components/section-header/index.html'), { waitUntil: 'load' });
check('93: long German title wraps without horizontal overflow at 360px', (await page.evaluate(() => document.documentElement.scrollWidth)) <= 360, String(await page.evaluate(() => document.documentElement.scrollWidth)));
await setVP(1280, 950);

// --- #94 back-to-top
await page.goto(url('components/back-to-top/index.html'), { waitUntil: 'load' });
const op0 = await page.$eval('#back-to-top', el => getComputedStyle(el).opacity);
check('94: hidden at scroll 0 (opacity 0)', op0 === '0', op0);
const size94 = await page.$eval('#back-to-top', el => [el.offsetWidth, el.offsetHeight]);
check('94: button is 48x48', size94[0] === 48 && size94[1] === 48, size94.join('x'));
await page.evaluate(() => window.scrollTo(0, 2 * window.innerHeight + 100));
await sleep(600);
const op1 = await page.$eval('#back-to-top', el => getComputedStyle(el).opacity);
check('94: visible after scrolling past 2 viewport heights', op1 === '1', op1);
await page.click('#back-to-top');
let y = -1;
for (let i = 0; i < 30; i++) { await sleep(100); y = await page.evaluate(() => window.scrollY); if (y === 0) break; }
check('94: click returns scrollY to 0', y === 0, String(y));

await browser.close();
console.log(fail === 0 ? 'BASICS SELF-TEST: ALL PASS' : `BASICS SELF-TEST: ${fail} FAILURE(S)`);
process.exit(fail === 0 ? 0 : 1);
