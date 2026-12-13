// Agent batch 3 self-test (#111-125): real clicks in headed Chrome + screenshots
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
const shots = join(ROOT, 'results/agent-batch3-shots');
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
{ const slug = 'plan-review', p = await pageFor(slug);
  await p.type('#newstep', '<img src=x onerror=alert(1)>'); await p.click('#add'); await sleep(200);
  check(slug, 'added step escaped (no img el)', await p.evaluate(() => !document.querySelector('#steps img') && window.__uiwPlanReview.steps().length === 5));
  await p.click('[data-del="4"]'); await sleep(150);
  await p.click('#approve'); await sleep(3200);
  check(slug, 'approved run completes', await p.$eval('#status', el => el.textContent.includes('Run complete')));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'decision-prompt', p = await pageFor(slug);
  await p.click('input[name="scope"][value="Whole package"]');
  await p.type('#note', 'keep API stable');
  await p.click('button[type="submit"]'); await sleep(200);
  const a = await p.evaluate(() => window.__uiwDecisionPrompt.answers());
  check(slug, 'answers collected', a.scope === 'Whole package' && a.note === 'keep API stable', JSON.stringify(a));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'trace-view', p = await pageFor(slug);
  await p.click('[data-i="4"]'); await sleep(150);
  check(slug, 'error span detail', await p.$eval('#detail', el => el.textContent.includes('failed')));
  await p.click('#erronly'); await sleep(150);
  check(slug, 'errors-only filter 1 span', await p.$$eval('#spans .span', els => els.length) === 1);
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'run-cost', p = await pageFor(slug);
  for (let i = 0; i < 6; i++) { await p.click('#spend'); await sleep(120); }
  check(slug, 'pauses at cap', await p.evaluate(() => window.__uiwRunCost.paused() === true));
  await p.click('#resume'); await sleep(150);
  check(slug, 'raise cap resumes', await p.evaluate(() => window.__uiwRunCost.paused() === false));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'parallel-agents', p = await pageFor(slug);
  await p.click('#run'); await sleep(700);
  await p.click('[data-toggle="0"]'); await sleep(200);
  const st = await p.evaluate(() => window.__uiwParallelAgents.agents()[0].state);
  check(slug, 'lane paused', st === 'paused', st);
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'approval-queue', p = await pageFor(slug);
  await p.click('[data-ok="1"]'); await sleep(150);
  await p.click('[data-no="2"]'); await sleep(150);
  const items = await p.evaluate(() => window.__uiwApprovalQueue.items());
  check(slug, 'approve->running reject->rejected', items[0].state === 'running' && items[1].state === 'rejected');
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'answer-action-bar', p = await pageFor(slug);
  await p.click('#regen'); await sleep(150);
  check(slug, 'regenerate variant 2', await p.evaluate(() => window.__uiwAnswerActionBar.variant() === 1));
  await p.click('#up'); await sleep(150);
  check(slug, 'rating up pressed', await p.$eval('#up', el => el.getAttribute('aria-pressed') === 'true'));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'model-picker', p = await pageFor(slug);
  await p.click('input[name="model"][value="deep"]'); await sleep(150);
  await p.click('[data-e="high"]'); await sleep(150);
  check(slug, 'deep+high', await p.evaluate(() => window.__uiwModelPicker.model() === 'deep' && window.__uiwModelPicker.effort() === 'high'));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'inline-text-diff', p = await pageFor(slug);
  await p.click('[data-acc="0"]'); await p.click('[data-rej="1"]'); await sleep(150);
  const s = await p.evaluate(() => window.__uiwInlineTextDiff.states());
  check(slug, 'accept/reject states', s[0] === 'accepted' && s[1] === 'rejected', s.join(','));
  check(slug, 'result preview mixes', await p.$eval('#result', el => el.textContent.includes('ships Tuesday') && el.textContent.includes('a bunch of fixes')));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'terminal-stream', p = await pageFor(slug);
  await p.click('#run'); await sleep(4500);
  check(slug, 'stream finished 9 lines', await p.evaluate(() => window.__uiwTerminalStream.lines() === 9 && !window.__uiwTerminalStream.running()));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'citation-source', p = await pageFor(slug);
  await p.click('[data-cite="1"]'); await sleep(200);
  check(slug, 'citation popover opens', await p.$eval('#pop', el => !el.hidden && el.textContent.includes('Build cache RFC')));
  check(slug, 'aria-expanded sync', await p.$eval('[data-cite="1"]', el => el.getAttribute('aria-expanded') === 'true'));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'feedback-sheet', p = await pageFor(slug);
  check(slug, 'send disabled until reason', await p.$eval('#send', el => el.disabled === true));
  await p.click('[data-r="Bad citation"]');
  await p.type('#comment', '<b>bold</b> claim');
  await p.click('#send'); await sleep(200);
  check(slug, 'sent + comment escaped', await p.evaluate(() => window.__uiwFeedbackSheet.sent() && !document.querySelector('#echo b')));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'web-search-trail', p = await pageFor(slug);
  await p.click('#usedonly'); await sleep(200);
  const hits = await p.$$eval('.hit', els => els.length);
  check(slug, 'used-only shows 3 hits', hits === 3, String(hits));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'reasoning-trail', p = await pageFor(slug);
  await p.click('#expand'); await sleep(150);
  check(slug, 'expand all 4', await p.evaluate(() => window.__uiwReasoningTrail.open().length === 4));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
{ const slug = 'response-versions', p = await pageFor(slug);
  await p.click('[data-v="0"]'); await sleep(150); await p.click('#restore'); await sleep(150);
  check(slug, 'v1 restored', await p.evaluate(() => window.__uiwResponseVersions.chosen() === 0));
  await p.screenshot({ path: join(shots, slug + '.png') }); await p.close(); }
// theme postMessage spot check
{ const p = await pageFor('citation-source');
  await p.evaluate(() => window.postMessage({ type: 'uiw-theme', theme: 'dracula' }, '*'));
  await sleep(200);
  check('citation-source', 'uiw-theme dracula', await p.evaluate(() => document.documentElement.dataset.theme === 'dracula'));
  await p.screenshot({ path: join(shots, 'citation-source-dark.png') }); await p.close(); }
await browser.close(); server.close();
console.log(`SELF-TEST ${pass} pass / ${fail} fail`);
process.exit(fail ? 1 : 0);
