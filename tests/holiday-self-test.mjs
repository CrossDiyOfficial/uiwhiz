#!/usr/bin/env node
// Self-test for the holiday theme packs (themes/<slug>/). Runs each pack's
// standalone demo.html in a real headless Chromium page via puppeteer and
// drives the overlay API.
// Usage: node tests/holiday-self-test.mjs
import puppeteer from 'puppeteer';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

let pass = 0, fail = 0;
function check(name, ok, detail = '') {
  if (ok) { pass++; console.log('  ok  ' + name); }
  else { fail++; console.log('  FAIL ' + name + (detail ? ' — ' + detail : '')); }
}

const calendar = JSON.parse(fs.readFileSync(path.join(ROOT, 'themes', 'holidays.json'), 'utf8'));
const packs = calendar.packs; // includes christmas

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-device-scale-factor=1'],
});

for (const pack of packs) {
  const slug = pack.slug, api = pack.api;
  console.log(slug + ':');
  // --- normal motion: API present, enable/disable cycle, aria-hidden root ---
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('file://' + path.join(ROOT, 'themes', slug, 'demo.html'));
  await sleep(350);
  const state = await page.evaluate((apiName, slugName) => {
    const apiObj = window[apiName];
    if (!apiObj) return { api: false };
    const wasAuto = apiObj.isEnabled();
    apiObj.disable();
    const afterDisable = apiObj.isEnabled();
    apiObj.enable();
    const afterEnable = apiObj.isEnabled();
    const root = document.getElementById('uiw-' + slugName + '-overlay') || document.querySelector('[id$="-overlay"]');
    return {
      api: true, wasAuto, afterDisable, afterEnable,
      ariaHidden: root ? root.getAttribute('aria-hidden') : null,
      displayOn: root ? root.style.display !== 'none' : false,
      theme: document.documentElement.getAttribute('data-theme'),
    };
  }, api, slug);
  check(slug + ' API window.' + api + ' present', state.api === true);
  if (state.api) {
    check(slug + ' auto-start on capable viewport', state.wasAuto === true, 'wasAuto=' + state.wasAuto);
    check(slug + ' disable() turns overlay off', state.afterDisable === false);
    check(slug + ' enable() turns overlay on', state.afterEnable === true);
    check(slug + ' overlay root aria-hidden=true', state.ariaHidden === 'true');
    check(slug + ' demo wears data-theme=' + slug, state.theme === slug);
  }
  await sleep(['new-year', 'independence-day', 'bastille-day'].includes(slug) ? 1700 : 750);
  const pixels = await page.evaluate((slugName) => {
    const root = document.getElementById('uiw-' + slugName + '-overlay') || document.querySelector('[id$="-overlay"]');
    const canvas = root ? root.querySelector('canvas') : null;
    if (!canvas) return -1;
    try {
      const ctx = canvas.getContext('2d');
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let n = 0;
      for (let i = 3; i < data.length; i += 53) if (data[i] > 0) n++;
      return n;
    } catch (e) { return -1; }
  }, slug);
  check(slug + ' canvas paints pixels', pixels > 0, 'sampled lit pixels=' + pixels);
  check(slug + ' no page errors', errors.length === 0, errors.join('; '));
  await page.close();

  // --- reduced motion: enable() must be a no-op ---
  const page2 = await browser.newPage();
  await page2.setViewport({ width: 1280, height: 900 });
  await page2.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page2.goto('file://' + path.join(ROOT, 'themes', slug, 'demo.html'));
  await sleep(200);
  const rm = await page2.evaluate((apiName, slugName) => {
    const apiObj = window[apiName];
    if (!apiObj) return { api: false };
    apiObj.enable();
    return { api: true, enabled: apiObj.isEnabled(), rootExists: !!(document.getElementById('uiw-' + slugName + '-overlay') || document.querySelector('[id$="-overlay"]')) };
  }, api, slug);
  check(slug + ' reduced-motion: enable() is a no-op', rm.api === true && rm.enabled === false && rm.rootExists === false,
    JSON.stringify(rm));
  await page2.close();

  // --- small viewport: no auto-start (manual enable still allowed) ---
  const page3 = await browser.newPage();
  await page3.setViewport({ width: 360, height: 740 });
  await page3.goto('file://' + path.join(ROOT, 'themes', slug, 'demo.html'));
  await sleep(200);
  const small = await page3.evaluate((apiName) => {
    const apiObj = window[apiName];
    return apiObj ? apiObj.isEnabled() : null;
  }, api);
  check(slug + ' small viewport: no auto-start', small === false, 'isEnabled=' + small);
  await page3.close();
}

await browser.close();
console.log(fail ? `\n${fail} FAIL / ${pass + fail} checks` : `\nALL PASS (${pass} checks)`);
process.exit(fail ? 1 : 0);
