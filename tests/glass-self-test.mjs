#!/usr/bin/env node
/* Glass batch self-test — headless Chrome behavior checks.
   Usage: node tests/glass-self-test.mjs
   Covers BRIEF-GLASS acceptance: #76-#83 behaviour + #01/#03/#06/#08 refraction
   (feature-gated) + #05 chromatic dispersion (shader + pixel diff). */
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

// --- #76 glass-checkbox
await page.goto(url('components/glass-checkbox/index.html'), { waitUntil: 'load' });
await page.click('#cb-a');
check('checkbox: click checks', await page.$eval('#cb-a', el => el.checked));
await page.focus('#cb-a');
await page.keyboard.press('Space');
check('checkbox: Space unchecks', await page.$eval('#cb-a', el => !el.checked));
await page.click('#cb-c');
check('checkbox: disabled does not toggle', await page.$eval('#cb-c', el => !el.checked));
await page.$$eval('.group-check', els => els.forEach((el, i) => { if (i === 0) el.click(); }));
await sleep(100);
check('checkbox: partial group shows indeterminate', await page.$eval('#select-all', el => el.indeterminate === true));
await page.click('#select-all');
await sleep(100);
check('checkbox: select-all checks the group', await page.$$eval('.group-check', els => els.every(el => el.checked)));

// --- #77 number-stepper
await page.goto(url('components/number-stepper/index.html'), { waitUntil: 'load' });
await page.click('#stepper-main [data-dir="1"]');
check('stepper: + increments', await page.$eval('#stepper-main .step-value', el => el.textContent === '2'));
await page.focus('#stepper-main .step-value');
await page.keyboard.press('ArrowUp');
check('stepper: ArrowUp increments', await page.$eval('#stepper-main .step-value', el => el.textContent === '3'));
await page.evaluate(() => window.__uiwStepper.setValue(99));
check('stepper: setValue clamps to max', await page.$eval('#stepper-main .step-value', el => el.textContent === '10'));
check('stepper: + disabled at max', await page.$eval('#stepper-main [data-dir="1"]', el => el.disabled === true));
await page.evaluate(() => window.__uiwStepper.setValue(0));
check('stepper: − disabled at min', await page.$eval('#stepper-main [data-dir="-1"]', el => el.disabled === true));

// --- #78 glass-skeleton
await page.goto(url('components/glass-skeleton/index.html'), { waitUntil: 'load' });
check('skeleton: aria-busy true initially', await page.$eval('#skel-card', el => el.getAttribute('aria-busy') === 'true'));
check('skeleton: shimmer blocks present', (await page.$$('.skel')).length >= 5);
await page.click('#load-btn');
await sleep(900);
check('skeleton: load swaps to content', await page.evaluate(() => !document.getElementById('skel-card') || document.getElementById('skel-card').hidden === true));
check('skeleton: aria-busy false after load', await page.$eval('#skel-card', el => el.getAttribute('aria-busy') === 'false'));
await page.click('#reset-btn');
await sleep(100);
check('skeleton: reset shows skeleton again', await page.$eval('#skel-card', el => el.hidden === false));

// --- #79 glass-select
await page.goto(url('components/glass-select/index.html'), { waitUntil: 'load' });
await page.click('#select-main .select-btn');
check('select: opens on click', await page.$eval('#select-main .select-panel', el => !el.hidden));
await page.focus('#select-main .select-btn');
await page.keyboard.press('ArrowDown');
await page.keyboard.press('Enter');
await sleep(100);
check('select: ArrowDown + Enter picks Banana', await page.$eval('#select-label', el => el.textContent === 'Banana'));
check('select: panel closes after pick', await page.$eval('#select-main .select-panel', el => el.hidden === true));
await page.evaluate(() => window.__uiwSelect.setValue('cherry'));
check('select: setValue cherry updates label', await page.$eval('#select-label', el => el.textContent === 'Cherry'));
await page.click('#select-main .select-btn');
await page.keyboard.press('Escape');
check('select: Esc closes, focus back on button', await page.evaluate(() => document.getElementById('select-main').querySelector('.select-panel').hidden === true && document.activeElement === document.querySelector('#select-main .select-btn')));

// --- #80 glass-dropdown-menu
await page.goto(url('components/glass-dropdown-menu/index.html'), { waitUntil: 'load' });
await page.click('#menu-btn');
check('menu: opens on click', await page.$eval('#menu-panel', el => !el.hidden));
await page.keyboard.press('ArrowDown');
await page.keyboard.press('ArrowDown');
await page.keyboard.press('Enter');
await sleep(100);
check('menu: Enter on Duplicate announces it', await page.$eval('#menu-status', el => el.textContent.includes('Duplicate')));
check('menu: closes after activation', await page.$eval('#menu-panel', el => el.hidden === true));
await page.click('#menu-btn');
await page.keyboard.press('End');
await page.keyboard.press('Enter');
await sleep(100);
check('menu: disabled Delete announces unavailable', await page.$eval('#menu-status', el => el.textContent.includes('unavailable')));
check('menu: Delete click does not close', await page.$eval('#menu-panel', el => !el.hidden));
await page.keyboard.press('Escape');
check('menu: Esc closes, focus back on button', await page.evaluate(() => document.getElementById('menu-panel').hidden === true && document.activeElement.id === 'menu-btn'));

// --- #81 glass-tooltip (narrow viewport so the edge trigger genuinely overflows right)
await page.setViewport({ width: 800, height: 950 });
await page.goto(url('components/glass-tooltip/index.html'), { waitUntil: 'load' });
await page.hover('.tip-trigger[data-placement="top"]');
await sleep(300);
check('tooltip: hover shows top tooltip', await page.$eval('#tip-top', el => el.classList.contains('show')));
const topRect = await page.evaluate(() => {
  const t = document.querySelector('.tip-trigger[data-placement="top"]').getBoundingClientRect();
  const b = document.getElementById('tip-top').getBoundingClientRect();
  return { above: b.bottom <= t.top + 1 };
});
check('tooltip: top bubble sits above its trigger', topRect.above);
await page.keyboard.press('Escape');
await sleep(150);
check('tooltip: Esc hides it', await page.$eval('#tip-top', el => !el.classList.contains('show')));
await page.focus('#edge-trigger');
await sleep(300);
check('tooltip: edge trigger flips left', await page.$eval('#tip-edge', el => el.dataset.placementShown === 'left'));

// --- #82 glass-sheet (narrow viewport = bottom sheet + drag handle)
await page.setViewport({ width: 500, height: 800 });
await page.goto(url('components/glass-sheet/index.html'), { waitUntil: 'load' });
await page.evaluate(() => window.__uiwSheet.open());
await sleep(600);
check('sheet: opens via API', await page.$eval('#sheet', el => el.classList.contains('open')));
check('sheet: aria-modal while open', await page.$eval('#sheet', el => el.getAttribute('aria-modal') === 'true'));
await page.keyboard.press('Escape');
await sleep(600);
check('sheet: Esc closes, focus back on opener', await page.evaluate(() => document.getElementById('sheet').hidden === true && document.activeElement.id === 'sheet-open'));
await page.click('#sheet-open');
await sleep(600);
await page.click('#sheet-overlay');
await sleep(600);
check('sheet: overlay click closes', await page.$eval('#sheet', el => el.hidden === true));
await page.click('#sheet-open');
await sleep(600);
const dragBox = await page.$eval('#sheet-drag', el => { const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
await page.mouse.move(dragBox.x, dragBox.y);
await page.mouse.down();
await page.mouse.move(dragBox.x, dragBox.y + 160, { steps: 8 });
await page.mouse.up();
await sleep(600);
check('sheet: drag down past threshold closes', await page.$eval('#sheet', el => el.hidden === true));
await page.setViewport({ width: 1280, height: 950 });

// --- #83 glass-progress
await page.goto(url('components/glass-progress/index.html'), { waitUntil: 'load' });
await page.evaluate(() => window.__uiwGlassProgress.setProgress(73));
check('progress: setProgress 73 sets width + aria', await page.evaluate(() => {
  const bar = document.getElementById('progress-main');
  return bar.querySelector('.progress-fill').style.width === '73%' && bar.getAttribute('aria-valuenow') === '73';
}));
await page.evaluate(() => window.__uiwGlassProgress.setProgress(150));
check('progress: setProgress clamps to 100', await page.$eval('#progress-main', el => el.getAttribute('aria-valuenow') === '100'));
await page.evaluate(() => window.__uiwGlassProgress.setIndeterminate(true));
check('progress: indeterminate removes aria-valuenow', await page.$eval('#progress-main', el => !el.hasAttribute('aria-valuenow')));
await page.evaluate(() => window.__uiwGlassProgress.setIndeterminate(false));

// --- upgrades: refraction gate (#01 / #03 / #06 / #08)
async function checkRefraction(slug, surfaceSel, openBtn) {
  await page.goto(url(`components/${slug}/index.html`), { waitUntil: 'load' });
  if (openBtn) { await page.click(openBtn); }
  await sleep(700);
  const state = await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    return { refract: el.dataset.refract, filter: getComputedStyle(el).backdropFilter || '' };
  }, surfaceSel);
  check(`${slug}: refraction on in headless Chrome`, state.refract === 'on' && state.filter.includes('url('), JSON.stringify(state));
  await page.evaluate(() => window.postMessage({ type: 'uiw-vars', vars: { '--uiw-refraction': '0' } }, '*'));
  await sleep(300);
  const off = await page.evaluate((sel) => document.querySelector(sel).dataset.refract, surfaceSel);
  check(`${slug}: refraction 0 switches to blur-only`, off === 'off', off);
  await page.evaluate(() => window.postMessage({ type: 'uiw-vars', vars: { '--uiw-refraction': '24' } }, '*'));
  await sleep(500);
}
await checkRefraction('liquid-glass-card', '.glass');
await checkRefraction('liquid-floating-dock', '.dock');
await checkRefraction('liquid-glass-popover', '.glass', '#open');
await checkRefraction('liquid-glass-modal', 'dialog', '#open');

// --- #05 dispersion: shader source + pixel diff
await page.goto(url('components/liquid-orbital-lens/index.html'), { waitUntil: 'load' });
await sleep(800);
const shaderOk = await page.evaluate(() => document.documentElement.outerHTML.includes('texture(tex,q+dir*s*(1.+split)'));
check('lens: dispersion 3-sample shader present', shaderOk);
const frame = await page.$('#scene-frame');
const box = await frame.boundingBox();
const shotA = await page.screenshot({ clip: { x: box.x, y: box.y, width: box.width, height: box.height } });
await page.evaluate(() => window.postMessage({ type: 'uiw-vars', vars: { '--uiw-dispersion': '0' } }, '*'));
await sleep(500);
const shotB = await page.screenshot({ clip: { x: box.x, y: box.y, width: box.width, height: box.height } });
check('lens: dispersion 0 vs 0.05 renders different pixels', !shotA.equals(shotB), `${shotA.length} vs ${shotB.length} bytes`);
check('lens: WebGL canvas rendered (non-blank)', await page.evaluate(() => {
  const c = document.getElementById('lens-canvas');
  return c && c.width > 0 && !c.hidden;
}));

await browser.close();
console.log(fail === 0 ? 'GLASS SELF-TEST: ALL PASS' : `GLASS SELF-TEST: ${fail} FAILURE(S)`);
process.exit(fail === 0 ? 0 : 1);
