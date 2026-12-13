#!/usr/bin/env node
// Self-test for the mobile batch (#95-#100). Runs each component in a real
// headless Chromium page via puppeteer and drives its controls.
// Usage: node tests/mobile-self-test.mjs [--keep-open]
import puppeteer from 'puppeteer';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const KEEP = process.argv.includes('--keep-open');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

let pass = 0, fail = 0;
const results = [];
function check(name, ok, detail = '') {
  results.push({ name, ok, detail });
  if (ok) { pass++; console.log('  ok  ' + name); }
  else { fail++; console.log('  FAIL ' + name + (detail ? ' — ' + detail : '')); }
}

const SLUGS = ['ai-thinking-capsule', 'dynamic-island', 'gauss-dock',
  'receipt-printer', 'face-scan-unlock', 'odometer-amount'];

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-device-scale-factor=1'],
});

async function load(slug, opts = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  if (opts.reducedMotion) {
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  }
  page.on('pageerror', (e) => { check(slug + ' no page errors', false, String(e)); });
  await page.goto('file://' + path.join(ROOT, 'components', slug, 'index.html'));
  return page;
}

console.log('#95 ai-thinking-capsule');
{
  const page = await load('ai-thinking-capsule');
  const label = () => page.$eval('#capsule-label', el => el.textContent);
  check('initial stage is Thinking', (await label()) === 'Thinking');
  // Fix round (review #1): --uiw-duration must be consumed by the motion.
  // Read at Thinking: at Done the dot/shimmer animation is deliberately none.
  const durUsed = await page.evaluate(() => {
    const dot = getComputedStyle(document.querySelector('.capsule .dot'));
    const shim = getComputedStyle(document.querySelector('.capsule .shimmer'));
    return { dot: dot.animationDuration, shim: shim.animationDuration };
  });
  check('--uiw-duration drives pulse/shimmer', parseFloat(durUsed.dot) > 0 && parseFloat(durUsed.shim) > 0, JSON.stringify(durUsed));
  await page.click('#capsule-next'); await sleep(50);
  check('Next advances to Searching', (await label()) === 'Searching');
  await page.click('#capsule-next'); await sleep(50);
  check('Next advances to Drafting', (await label()) === 'Drafting');
  await page.click('#capsule-next'); await sleep(50);
  check('Next advances to Done', (await label()) === 'Done');
  check('live region announces Done', (await page.$eval('#capsule-status', el => el.textContent)) === 'Stage 4 of 4: Done');
  await page.click('#capsule-prev'); await sleep(50);
  check('Prev goes back to Drafting', (await label()) === 'Drafting');
  // Fix round (review #2): Auto-play at Done restarts from Thinking.
  await page.click('#capsule-next'); await sleep(50); // Done
  await page.click('#capsule-auto'); await sleep(1800);
  check('Auto at Done restarts and advances', (await label()) === 'Searching', await label());
  await page.click('#capsule-auto'); await sleep(100); // stop auto
  await page.click('#capsule-prev'); await sleep(50); // Thinking
  await page.click('#capsule-auto'); await sleep(1800);
  check('Auto advances through stages', (await label()) === 'Searching', await label());
  await page.click('#capsule-auto'); // stop
  await page.close();
}

console.log('#96 dynamic-island');
{
  const page = await load('dynamic-island');
  const state = () => page.$eval('#island', el => el.dataset.state);
  check('initial state is compact', (await state()) === 'compact');
  await page.click('[data-island-state="listening"]'); await sleep(50);
  check('Listening button switches state', (await state()) === 'listening');
  check('label updates to Listening', (await page.$eval('#island-label', el => el.textContent)) === 'Listening');
  await page.click('[data-island-state="done"]'); await sleep(50);
  check('Done button switches state', (await state()) === 'done');
  // Fix round (review #3): manual state click must cancel a running auto sequence.
  await page.click('#island-auto'); await sleep(800);
  check('Auto reaches listening', (await state()) === 'listening');
  await page.click('[data-island-state="done"]'); await sleep(3600);
  check('manual override survives auto timers', (await state()) === 'done', await state());
  await page.click('#island-auto'); await sleep(4500);
  check('Auto sequence returns to compact', (await state()) === 'compact', await state());
  await page.close();
}

console.log('#97 gauss-dock');
{
  const page = await load('gauss-dock');
  const scaleOf = async (idx) => page.evaluate((i) => {
    const t = getComputedStyle(document.querySelectorAll('.dock button')[i]).transform;
    if (t === 'none') return 1;
    const m = new DOMMatrix(t);
    return Math.round(m.a * 100) / 100;
  }, idx);
  await page.mouse.move(640, 880); await sleep(120);
  check('dock starts at rest scale 1', (await scaleOf(2)) === 1, String(await scaleOf(2)));
  const box = await (await page.$('.dock')).boundingBox();
  const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
  await page.mouse.move(cx, cy, { steps: 12 }); await sleep(150);
  const mid = await scaleOf(2), edge = await scaleOf(0);
  check('centre icon magnifies near 1.6x', mid >= 1.5 && mid <= 1.7, 'mid=' + mid);
  check('edge icon magnifies less than centre', edge > 1 && edge < mid, 'edge=' + edge + ' mid=' + mid);
  await page.mouse.move(100, 100, { steps: 5 }); await sleep(150);
  check('pointer leave resets scale', (await scaleOf(2)) === 1, String(await scaleOf(2)));
  // Fix round (review #5): touch drag must not be hijacked by scrolling.
  const touchAction = await page.evaluate(() => getComputedStyle(document.querySelector('.dock')).touchAction);
  check('dock sets touch-action pan-y', touchAction === 'pan-y', touchAction);
  // Fix round (review #6): toolbar arrow-key navigation.
  await page.evaluate(() => document.querySelectorAll('.dock button')[0].focus());
  await page.keyboard.press('ArrowRight'); await sleep(50);
  const focused = await page.evaluate(() => document.activeElement.getAttribute('aria-label'));
  check('ArrowRight moves focus to next icon', focused === 'Search', String(focused));
  // Fix round (review #8): pointer leave must not clear a focused icon's magnification.
  await page.evaluate(() => document.querySelectorAll('.dock button')[2].focus());
  await sleep(50);
  await page.mouse.move(100, 100, { steps: 5 }); await sleep(150);
  check('focused icon keeps magnification after pointer leave', (await scaleOf(2)) === 1.5, String(await scaleOf(2)));
  await page.close();
}

console.log('#98 receipt-printer');
{
  const page = await load('receipt-printer');
  const status = () => page.$eval('#receipt-status', el => el.textContent);  const lines = () => page.$$eval('#receipt .line', els => els.length);
  await page.click('#receipt-print'); await sleep(900);
  check('print adds all 6 lines', (await lines()) === 6, String(await lines()));
  check('live region announces printed', (await status()) === 'Receipt printed — 6 lines', await status());
  await page.click('#receipt-tear'); await sleep(100);
  check('tear announces torn', (await status()) === 'Receipt torn', await status());
  await sleep(1000);
  check('receipt invisible after tear', (await page.$eval('#receipt', el => getComputedStyle(el).opacity)) === '0');
  // Fix round (review #11): tearing during printing must stop the print timer.
  await page.click('#receipt-reset'); await sleep(100);
  await page.click('#receipt-print'); await sleep(250);
  const tornAt = await lines();
  await page.click('#receipt-tear'); await sleep(1500);
  check('tear during print stops the timer', (await lines()) === tornAt, 'at tear=' + tornAt + ' now=' + (await lines()));
  check('live region still says torn after print would finish', (await status()) === 'Receipt torn', await status());
  await page.close();

  // Fix round (review #10): under reduced motion the torn end state must still apply.
  const rm = await load('receipt-printer', { reducedMotion: true });
  await rm.click('#receipt-print'); await sleep(900);
  await rm.click('#receipt-tear'); await sleep(200);
  const rmOpacity = await rm.$eval('#receipt', el => getComputedStyle(el).opacity);
  check('reduced motion: tear still hides receipt', rmOpacity === '0', rmOpacity);
  await rm.close();
}

console.log('#99 face-scan-unlock');
{
  const page = await load('face-scan-unlock');
  const status = () => page.$eval('#scan-status', el => el.textContent);
  const frameCls = () => page.$eval('#scan-frame', el => el.className);
  check('initial status is Ready to scan', (await status()) === 'Ready to scan');
  await page.click('#scan-start'); await sleep(400);
  check('scan starts (scanning class)', (await frameCls()).includes('scanning'));
  check('status is Scanning…', (await status()) === 'Scanning…');
  await sleep(1200);
  check('scan completes to Unlocked', (await status()) === 'Unlocked', await status());
  check('frame gains done class (check badge shows)', (await frameCls()).includes('done'));
  await page.click('#scan-reset'); await sleep(100);
  check('reset returns to Ready', (await status()) === 'Ready to scan');
  check('reset clears scanning/done classes', !(await frameCls()).includes('scanning') && !(await frameCls()).includes('done'));
  // Reset mid-scan must cancel the pending finish.
  await page.click('#scan-start'); await sleep(400);
  await page.click('#scan-reset'); await sleep(1500);
  check('reset mid-scan cancels the finish', (await status()) === 'Ready to scan', await status());
  await page.close();
}

console.log('#100 odometer-amount');
{
  const page = await load('odometer-amount');
  const value = () => page.$eval('#odometer-value', el => el.textContent);
  const strips = () => page.$$eval('.strip', els => els.map(el => {
    const m = /translateY\((-?[\d.]+)px\)/.exec(el.style.transform || '');
    return m ? parseFloat(m[1]) : 0;
  }));
  check('initial amount is $0.00', (await value()) === 'Amount $0.00', await value());
  // Fix round (review #14): cascade must settle rightmost first.
  const delays = await page.$$eval('.strip', els => els.map(el => parseFloat(el.style.transitionDelay)));
  check('stagger delay decreases per wheel (rightmost first)', delays[0] > delays[delays.length - 1] && delays[0] === 300, JSON.stringify(delays));
  await page.click('[data-odo-preset="123456"]'); await sleep(1000);
  check('preset updates label to $1,234.56', (await value()) === 'Amount $1,234.56', await value());
  const ys = await strips();
  check('digit wheels move (strip offsets)', ys.some(y => y < 0) && ys[5] === -240, JSON.stringify(ys));
  await page.click('#odo-plus'); await sleep(800);
  check('+ $0.10 updates label', (await value()) === 'Amount $1,234.66', await value());
  await page.click('#odo-minus'); await sleep(800);
  check('− $0.10 returns label', (await value()) === 'Amount $1,234.56', await value());
  await page.click('[data-odo-preset="0"]'); await sleep(800);
  check('preset $0.00 resets', (await value()) === 'Amount $0.00', await value());
  await page.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
if (!KEEP) await browser.close();
process.exit(fail ? 1 : 0);
