#!/usr/bin/env node
/* Cat9 (AI Agent Interface, #84-#88) self-test — headless Chrome behavior checks.
   Usage: node tests/cat9-self-test.mjs
   Covers BRIEF-CAT9 acceptance: tool-call-row statuses/details/copy/retry/truncation,
   trust-dial keyboard + live region + needle, approval-gate Y/N/undo/log,
   streaming-text growth + stable height + thinking + reduced-motion,
   branch-visualizer lanes/checkpoint rollback/confirm/truncation/table. */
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

// --- #84 tool-call-row
await page.goto(url('components/tool-call-row/index.html'), { waitUntil: 'load' });
const statuses = await page.$$eval('#calls .call', els => els.map(e => e.dataset.status));
check('84: three statuses present', JSON.stringify(statuses) === JSON.stringify(['success', 'running', 'error']), statuses.join(','));
await page.evaluate(() => {
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (t) => { window.__copied = t; } } });
});
await page.focus('#calls .call');
await page.keyboard.press('Enter');
await sleep(150);
check('84: Enter on row toggles details', await page.$eval('#calls .call details', el => el.open));
await page.click('[data-copy="c1"]');
await sleep(200);
check('84: copy writes params', (await page.evaluate(() => window.__copied || '')).includes('refund policy'));
check('84: error row shows Retry', (await page.$('[data-retry="c3"]')) !== null);
await page.click('[data-retry="c3"]');
await sleep(1200);
check('84: retry resolves to success', (await page.$$eval('#calls .call', els => els.map(e => e.dataset.status))).includes('success'));
await page.click('#stress');
await sleep(200);
const more84 = await page.$eval('#calls .more', el => el.textContent);
check('84: stress shows +3 more', more84.trim() === '+3 more', more84.trim());
await page.click('#reset');

// --- #85 trust-dial
await page.goto(url('components/trust-dial/index.html'), { waitUntil: 'load' });
const labels = await page.$$eval('#levels [role="radio"]', els => els.map(e => e.textContent));
check('85: three levels with audit-fixed labels', JSON.stringify(labels) === JSON.stringify(['Always ask', 'Ask when risky', 'Run on its own']), labels.join(' | '));
const angle0 = await page.$eval('#needle', el => el.style.getPropertyValue('--dial-angle'));
await page.focus('#levels [role="radio"]');
await page.keyboard.press('ArrowRight');
await sleep(100);
const checked = await page.$$eval('#levels [role="radio"]', els => els.map(e => e.getAttribute('aria-checked')));
check('85: arrow key moves selection', JSON.stringify(checked) === JSON.stringify(['false', 'true', 'false']), checked.join(','));
check('85: live region announces', (await page.$eval('#live', el => el.textContent)) === 'Trust level: Ask when risky');
await page.keyboard.press('ArrowRight');
await sleep(100);
const angle2 = await page.$eval('#needle', el => el.style.getPropertyValue('--dial-angle'));
check('85: needle angle differs level 1 vs 3', angle0 !== angle2, `${angle0} -> ${angle2}`);

// --- #86 approval-gate
await page.goto(url('components/approval-gate/index.html'), { waitUntil: 'load' });
await page.evaluate(() => { document.getElementById('gate').dataset.undoMs = '400'; });
const q0 = await page.$$eval('#queue button', els => els.length);
check('86: queue starts with 3 requests', q0 === 3, String(q0));
await page.click('#approve');
await sleep(100);
check('86: approve opens undo window', await page.$eval('#toast', el => el.classList.contains('show')));
await page.click('#undo');
await sleep(100);
const qUndo = await page.$$eval('#queue button', els => els.length);
check('86: undo restores pending request', qUndo === 3, String(qUndo));
await page.evaluate(() => { document.getElementById('gate').dataset.undoMs = '2500'; });
await page.click('#approve');
await sleep(1300);
const toastText = await page.$eval('#toast-text', el => el.textContent);
check('86: undo toast counts down live', /[12]s left to undo/.test(toastText), toastText);
await page.click('#undo');
await sleep(100);
await page.evaluate(() => { document.getElementById('gate').dataset.undoMs = '400'; });
await page.focus('#approve');
await page.keyboard.press('y');
await sleep(100);
check('86: Y key approves', await page.$eval('#toast', el => el.classList.contains('show')));
await sleep(600);
const q1 = await page.$$eval('#queue button', els => els.length);
check('86: queue decreases after commit', q1 === 2, String(q1));
check('86: decision in log', (await page.$eval('#log', el => el.textContent)).includes('Approved'));
await page.focus('#approve');
await page.keyboard.press('n');
await sleep(600);
check('86: N key rejects and logs', (await page.$eval('#log', el => el.textContent)).includes('Rejected'));
check('86: queue down to 1', (await page.$$eval('#queue button', els => els.length)) === 1);

// --- #87 streaming-text
await page.goto(url('components/streaming-text/index.html'), { waitUntil: 'load' });
const h0 = await page.$eval('#stream', el => el.offsetHeight);
await page.click('#start');
await sleep(150);
check('87: thinking visible before body', (await page.$('.thinking')) !== null);
await sleep(700);
const lenA = await page.evaluate(() => window.__uiwStreamingText.text.length);
await sleep(300);
const lenB = await page.evaluate(() => window.__uiwStreamingText.text.length);
check('87: text grows incrementally', lenB > lenA, `${lenA} -> ${lenB}`);
const h1 = await page.$eval('#stream', el => el.offsetHeight);
check('87: container height stable during stream', Math.abs(h1 - h0) <= 1, `${h0} -> ${h1}`);
await sleep(4000);
check('87: stream completes', (await page.$eval('#state', el => el.textContent)) === 'Stream complete');
const h2 = await page.$eval('#stream', el => el.offsetHeight);
check('87: container height stable after stream', Math.abs(h2 - h0) <= 1, `${h0} -> ${h2}`);
// reduced motion: full text immediately
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await page.goto(url('components/streaming-text/index.html'), { waitUntil: 'load' });
await page.click('#start');
await sleep(150);
const lenR = await page.evaluate(() => window.__uiwStreamingText.text.length);
check('87: reduced motion renders full text at once', lenR > 100, String(lenR));
await page.emulateMediaFeatures([]);

// --- #88 agent-branch-visualizer
await page.goto(url('components/agent-branch-visualizer/index.html'), { waitUntil: 'load' });
const lanes = await page.$$eval('#svg .lane-label', els => els.map(e => e.textContent));
check('88: two branch lanes', lanes.length === 2 && lanes[0].includes('main') && lanes[1].includes('feature'), lanes.join(' | '));
check('88: summary line', (await page.$eval('#summary', el => el.textContent)).startsWith('Branch view, 7 of 7 nodes, 2 branches, 1 checkpoint'), await page.$eval('#summary', el => el.textContent));
const svgCount = await page.$eval('#svg', el => el.querySelectorAll('*').length);
check('88: svg descendants within budget 220', svgCount <= 220, String(svgCount));
await page.click('#svg [data-node="n3"]');
await sleep(150);
check('88: checkpoint shows rollback button', await page.$eval('#rollback', el => !el.closest('#panel-actions').hidden));
await page.click('#rollback');
await sleep(100);
check('88: rollback asks for confirm', await page.$eval('#confirm-actions', el => !el.hidden));
await page.click('#cancel');
await sleep(100);
check('88: cancel leaves state unchanged', (await page.$$eval('#svg .node--rolled', els => els.length)) === 0);
await page.click('#rollback');
await sleep(100);
await page.click('#confirm');
await sleep(200);
const rolled = await page.$$eval('#svg .node--rolled', els => els.length);
check('88: confirm marks checkpoint + same-branch downstream rolled back', rolled === 3, String(rolled));
check('88: other-branch descendant NOT rolled back', (await page.$eval('#svg [data-node="n6"]', el => el.classList.contains('node--rolled'))) === false);
check('88: rollback announced', (await page.$eval('#live', el => el.textContent)).includes('Rolled back to'));
await page.click('#stress');
await sleep(200);
const more88 = await page.$eval('#svg .more-node text', el => el.textContent);
check('88: stress shows +N more', more88.includes('+'), more88);
const rows = await page.$$eval('#datatable tbody tr', els => els.length);
check('88: data table lists full data (15 nodes + 20 edges)', rows === 35, String(rows));

await browser.close();
console.log(fail === 0 ? 'CAT9 SELF-TEST: ALL PASS' : `CAT9 SELF-TEST: ${fail} FAILURE(S)`);
process.exit(fail === 0 ? 0 : 1);
