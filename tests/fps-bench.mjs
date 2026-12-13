// Coordinator FPS bench for Special Shapes performance items.
// Headed Chrome (DISPLAY=:0, DUMMY0) + puppeteer-core, rAF timestamp sampling.
// Usage: DISPLAY=:0 node tests/fps-bench.mjs [slug ...]
// Output: JSON summary printed + written to docs/FPS-BENCH-RESULTS.json
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, resolve, join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const require = createRequire(import.meta.url);
const candidates = [
  process.env.PUPPETEER_MODULE,
  '/tmp/batch5-primary/node_modules/puppeteer-core',
  'web/node_modules/puppeteer-core',
].filter(Boolean);
let puppeteer = null;
for (const c of candidates) {
  try { puppeteer = require(resolve(c)); break; } catch { /* next */ }
}
if (!puppeteer) { console.error('puppeteer-core not found in candidates:', candidates); process.exit(2); }

const ROOT = resolve(new URL('..', import.meta.url).pathname);
const compRoot = join(ROOT, 'components');
const contentTypes = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript' };
const server = createServer(async (req, res) => {
  try {
    const path = resolve(join(compRoot, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!path.startsWith(compRoot)) { res.writeHead(403); return res.end(); }
    const data = await readFile(path);
    res.writeHead(200, { 'content-type': contentTypes[extname(path)] || 'application/octet-stream' });
    res.end(data);
  } catch { res.writeHead(404); res.end('nf'); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome',
  headless: false,
  env: { ...process.env, DISPLAY: process.env.DISPLAY || ':0' },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--window-size=1320,920', '--force-device-scale-factor=1'],
});

function stats(timestamps) {
  const d = [];
  for (let i = 1; i < timestamps.length; i++) d.push(timestamps[i] - timestamps[i - 1]);
  d.sort((a, b) => a - b);
  const sum = d.reduce((a, b) => a + b, 0);
  const avg = sum / d.length;
  const p = q => d[Math.min(d.length - 1, Math.floor(q * d.length))];
  return {
    frames: d.length,
    avgFps: +(1000 / avg).toFixed(1),
    avgFrameMs: +avg.toFixed(2),
    p50FrameMs: +p(0.5).toFixed(2),
    p95FrameMs: +p(0.95).toFixed(2),
    p99FrameMs: +p(0.99).toFixed(2),
    longFramesOver50ms: d.filter(x => x > 50).length,
    longFramesOver100ms: d.filter(x => x > 100).length,
  };
}

async function sample(page, ms) {
  await page.evaluate(() => { window.__frames = []; });
  await delay(ms);
  const ts = await page.evaluate(() => window.__frames);
  return stats(ts);
}

const scenarios = {
  'voxel-wave-field': [
    { name: 'desktop-1280x800-wave-running', viewport: { width: 1280, height: 800 }, run: async page => sample(page, 6000) },
    { name: 'mobile-390x844-wave-running', viewport: { width: 390, height: 844 }, run: async page => sample(page, 6000) },
  ],
  'gravity-well-field': [
    { name: 'desktop-auto-patrol', viewport: { width: 1280, height: 800 }, run: async page => sample(page, 6000) },
    {
      name: 'desktop-pointer-orbit', viewport: { width: 1280, height: 800 },
      run: async page => {
        const sampling = sample(page, 6000);
        for (let i = 0; i < 60; i++) {
          const a = (i / 60) * Math.PI * 4;
          await page.mouse.move(640 + Math.cos(a) * 260, 400 + Math.sin(a) * 180);
          await delay(100);
        }
        return sampling;
      },
    },
  ],
  'metaball-ink-reveal': [
    {
      name: 'desktop-continuous-reveal-cycle', viewport: { width: 1280, height: 800 },
      run: async page => {
        const sampling = sample(page, 9000);
        await delay(600);
        for (let i = 0; i < 6; i++) {
          await page.evaluate(() => {
            const btns = [...document.querySelectorAll('button')];
            const b = btns.find(x => /switch|scene|reveal|toggle/i.test(x.textContent || '')) || btns[btns.length - 1];
            if (b) b.click();
          });
          await delay(1400);
        }
        return sampling;
      },
    },
  ],
  'point-cloud-morph': [
    { name: 'desktop-morph-cycle', viewport: { width: 1280, height: 800 }, run: async page => sample(page, 11000) },
    { name: 'mobile-390x844-morph-cycle', viewport: { width: 390, height: 844 }, run: async page => sample(page, 11000) },
  ],
  'generating-orb': [
    { name: 'desktop-1280x800-idle-drift', viewport: { width: 1280, height: 800 }, run: async page => sample(page, 6000) },
    {
      name: 'desktop-1280x800-generating', viewport: { width: 1280, height: 800 },
      run: async page => {
        await page.evaluate(() => {
          const b = [...document.querySelectorAll('button')].find(x => /generating/i.test(x.dataset.state || '') || /generating/i.test(x.textContent || ''));
          if (b) b.click();
        });
        await delay(400);
        return sample(page, 6000);
      },
    },
    {
      name: 'mobile-390x844-generating', viewport: { width: 390, height: 844 },
      run: async page => {
        await page.evaluate(() => {
          const b = [...document.querySelectorAll('button')].find(x => /generating/i.test(x.dataset.state || '') || /generating/i.test(x.textContent || ''));
          if (b) b.click();
        });
        await delay(400);
        return sample(page, 6000);
      },
    },
  ],
  'agent-orbit-console': [
    { name: 'desktop-1280x800-orbit-running', viewport: { width: 1280, height: 800 }, run: async page => sample(page, 6000) },
    { name: 'mobile-390x844-orbit-running', viewport: { width: 390, height: 844 }, run: async page => sample(page, 6000) },
  ],
};

const targets = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(scenarios);
const results = { when: new Date().toISOString(), chrome: await browser.version(), machine: 'E5-2696 v3 (36 vCPU visible), DISPLAY=:0 DUMMY0 headed', items: {} };
for (const slug of targets) {
  const page = await browser.newPage();
  await page.evaluateOnNewDocument(() => {
    window.__frames = [];
    const loop = t => { window.__frames.push(t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
  const itemResults = [];
  for (const sc of scenarios[slug] || []) {
    await page.setViewport(sc.viewport);
    await page.goto(`http://127.0.0.1:${port}/${slug}/index.html`, { waitUntil: 'load', timeout: 30000 });
    await delay(1200); // warmup / entrance settle
    const s = await sc.run(page);
    itemResults.push({ scenario: sc.name, ...s });
    console.log(slug, sc.name, JSON.stringify(s));
  }
  results.items[slug] = itemResults;
  await page.close();
}
await browser.close();
server.close();
await writeFile(join(ROOT, 'docs', 'FPS-BENCH-RESULTS.json'), JSON.stringify(results, null, 2));
console.log('WROTE docs/FPS-BENCH-RESULTS.json');
