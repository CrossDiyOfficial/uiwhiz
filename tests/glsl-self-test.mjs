// GLSL backgrounds self-test + fps + screenshots (batch #101-103)
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, join, extname } from 'node:path';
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
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(data);
  } catch { res.writeHead(404); res.end('nf'); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const shots = join(ROOT, 'results/glsl-mount-shots');
await mkdir(shots, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome',
  headless: false,
  env: { ...process.env, DISPLAY: process.env.DISPLAY || ':0' },
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--window-size=1320,920', '--force-device-scale-factor=1', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const slugs = ['ripple-pond-background', 'frost-crystal-background', 'fog-light-background'];
const results = {};
let pass = 0, fail = 0;
const check = (slug, name, ok, extra='') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${slug} ${name} ${extra}`); ok ? pass++ : fail++; };

for (const slug of slugs) {
  results[slug] = {};
  for (const [label, vp] of [['desktop', { width: 1280, height: 860 }], ['mobile', { width: 390, height: 760, isMobile: true, hasTouch: true }]]) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    await page.goto(`http://127.0.0.1:${port}/${slug}/index.html`, { waitUntil: 'load' });
    await new Promise(r => setTimeout(r, 600));
    const info = await page.evaluate(() => {
      const c = document.querySelector('canvas');
      const gl = c.getContext('webgl2');
      return { w: c.width, h: c.height, cw: c.clientWidth, hasGL: !!gl };
    });
    check(slug, `${label} webgl2+canvas`, info.hasGL && info.w > 100, JSON.stringify(info));
    check(slug, `${label} half-res default`, info.w <= info.cw * 0.75, `backing=${info.w} css=${info.cw}`);
    await new Promise(r => setTimeout(r, 2600)); // let fps auto-degrade settle
    // fps sample 3s
    const fps = await page.evaluate(() => new Promise(res => {
      const ts = []; let n = 0;
      function f(t) { ts.push(t); if (++n < 200 && t - ts[0] < 3000) requestAnimationFrame(f); else {
        const d = []; for (let i = 1; i < ts.length; i++) d.push(ts[i] - ts[i-1]);
        d.sort((a,b)=>a-b);
        res({ frames: ts.length, avgFps: Math.round(1000 / (d.reduce((a,b)=>a+b,0)/d.length)), p95ms: Math.round(d[Math.floor(d.length*0.95)]*10)/10 });
      } }
      requestAnimationFrame(f);
    }));
    results[slug][label] = fps;
    check(slug, `${label} fps>=30`, fps.avgFps >= 30, JSON.stringify(fps));
    // pixel variance (non-blank)
    const shot = await page.screenshot({ type: 'png' });
    const uniq = new Set(shot.subarray(0, 200000)).size;
    check(slug, `${label} non-blank`, uniq > 40, `byte-variety=${uniq}`);
    if (label === 'desktop') {
      await page.screenshot({ path: join(shots, `${slug}-light.png`) });
      await page.evaluate(() => window.postMessage({ type: 'uiw-theme', theme: 'glass-tinted' }, '*'));
      await new Promise(r => setTimeout(r, 700));
      await page.screenshot({ path: join(shots, `${slug}-dark.png`) });
      const themeOk = await page.evaluate(() => document.documentElement.dataset.theme === 'glass-tinted');
      check(slug, 'uiw-theme dark', themeOk);
      await page.evaluate(() => window.postMessage({ type: 'uiw-vars', vars: { '--uiw-intensity': '95', '--uiw-density': '100' } }, '*'));
      await new Promise(r => setTimeout(r, 400));
      const w2 = await page.evaluate(() => document.querySelector('canvas').width);
      check(slug, 'uiw-vars density resize', w2 > info.w, `w ${info.w}->${w2}`);
      // reduced motion static frame
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      await page.reload({ waitUntil: 'load' });
      await new Promise(r => setTimeout(r, 500));
      const a = await page.screenshot({ type: 'png' });
      await new Promise(r => setTimeout(r, 600));
      const b = await page.screenshot({ type: 'png' });
      check(slug, 'reduced-motion static', Buffer.compare(a, b) === 0);
    }
    check(slug, `${label} no pageerrors`, errors.length === 0, errors.join(';'));
    await page.close();
  }
}
await browser.close(); server.close();
console.log(JSON.stringify(results, null, 1));
console.log(`SELF-TEST ${pass}/${pass+fail} pass`);
process.exit(fail ? 1 : 0);
