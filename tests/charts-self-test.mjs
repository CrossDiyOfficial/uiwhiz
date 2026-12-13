// Deterministic happy-dom checks for Charts & Diagrams item #61.
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const { Window } = await import(process.env.UIW_DOM_MODULE || 'happy-dom');
const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const name = 'editorial-data-chart';
const html = read(`components/${name}/index.html`);
const readme = read(`components/${name}/README.md`);
const tokens = read('site/assets/tokens.css');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(script);
assert(html.startsWith('<!--'));
assert(html.includes(tokens));
assert.equal(html.match(/<title>(.*?)<\/title>/)[1], `${name} · UIWhiz`);
assert(Buffer.byteLength(html) <= 30720);
assert.deepEqual(readdirSync(new URL(`components/${name}`, root)).sort(), ['README.md', 'index.html']);
assert(!/\.on[a-z]+\s*=|\son[a-z]+\s*=/i.test(html));
assert(!/\son[a-z]+\s*=/i.test(html));
assert(!/outline\s*:\s*(?:none|0)\b/i.test(html));
assert(!/<output\b|role=["']status["']/i.test(html));
assert.equal((html.match(/aria-live=/g) || []).length, 1);
const usedTokens = [...new Set(html.replace(tokens, '').replace(/<!--([\s\S]*?)-->/, '').match(/--uiw-[a-z0-9-]+/g))].sort();
const documentedTokens = [...readme.split('## Design tokens')[1].split('## Data contract')[0].matchAll(/`(--uiw-[a-z0-9-]+)`/g)].map(match => match[1]).sort();
assert.deepEqual(documentedTokens, usedTokens);
const params = JSON.parse(html.match(/id="uiw-params">([\s\S]*?)<\/script>/)[1]);
assert.equal(params.length, 4);
const header = html.match(/<!--([\s\S]*?)-->/)[1];
for (const param of params) {
  assert(header.includes(param.var), `header missing ${param.var}`);
  assert(html.replace(tokens, '').includes(param.var), `component does not use ${param.var}`);
}
const capsSource = script.match(/const\s+CAPS\s*=\s*\{([\s\S]*?)\};/)[1];
assert.deepEqual(Object.fromEntries(capsSource.split(',').map(entry => entry.trim().split(':').map(value => value.trim()))), {
  maxCategories: '12', maxSeries: '3', maxPoints: '24', svgBudget: '300',
});
for (const key of ['maxCategories', 'maxSeries', 'maxPoints', 'svgBudget']) assert(script.includes(`CAPS.${key}`), `clamping does not read CAPS.${key}`);
console.log(`PASS ${name}: syntax, embedded tokens, title, size, files, params and CAPS`);

const coverage = { sites: [...script.matchAll(/\.querySelector(?:All)?\(/g)].map(match => match.index), seen: new Set() };
function harness() {
  const w = new Window({ settings: { disableCSSFileLoading: true, disableJavaScriptFileLoading: true, disableJavaScriptEvaluation: true } });
  const d = w.document;
  d.write(html.replace(/<script>([\s\S]*?)<\/script>/g, ''));
  let now = 0, id = 0;
  const rafs = new Map(), timers = new Map();
  Object.defineProperty(w.performance, 'now', { value: () => now, configurable: true });
  w.requestAnimationFrame = callback => { const token = ++id; rafs.set(token, callback); return token; };
  w.cancelAnimationFrame = token => rafs.delete(token);
  w.setTimeout = (callback, delay = 0) => { const token = ++id; timers.set(token, { callback, at: now + delay }); return token; };
  w.clearTimeout = token => timers.delete(token);
  w.Element.prototype.getAnimations = () => [];
  w.__selectorSite = (at, selector) => { coverage.seen.add(at); return selector; };
  const instrumented = script.replace(/\.querySelector(All)?\(([^)]*)\)/g, (match, all, selector, at) => `.querySelector${all || ''}(__selectorSite(${at},${selector}))`);
  w.eval(instrumented + ';window.chartRoot=chart;');
  const get = selector => d.querySelector(selector);
  const runFrames = () => { const pending = [...rafs.values()]; rafs.clear(); pending.forEach(callback => callback(now)); };
  const runTimers = () => { now += 20; for (const [token, timer] of [...timers]) if (timer.at <= now) { timers.delete(token); timer.callback(); } };
  const message = data => w.dispatchEvent(new w.MessageEvent('message', { data }));
  const signature = () => JSON.stringify({ visual: get('.chart-visual').innerHTML, targets: get('.chart-targets').innerHTML, table: get('.uiw-data-table').textContent, label: get('.chart-visual').getAttribute('aria-label') });
  return { w, d, get, message, runFrames, runTimers, signature, close: () => w.happyDOM.abort() };
}
const h = harness();
const initial = JSON.parse(h.get('#uiw-data').textContent);
assert.equal(h.get('.chart-visual').getAttribute('aria-label'), 'Bar chart, 6 categories, peak 30 in Jun');
assert.equal(h.get('.chart-targets').querySelectorAll('[data-point]').length, initial.labels.length * initial.series.length);
assert(h.get('.uiw-data-table').textContent.includes('Signups'));
assert(h.get('.uiw-data-table').textContent.includes('30'));
console.log(`PASS ${name}: JSON-block initial render and accessible table/summary`);

const apiData = { mode: 'line', labels: ['A', 'B'], series: [{ name: 'Visits', values: [7, 11] }], unit: 'k', fill: true };
assert.equal(h.w.chartRoot.__uiwChart.setData(apiData), true);
assert.equal(h.get('.chart-visual').getAttribute('aria-label'), 'Line chart, 2 categories, peak 11k in B');
assert(h.get('.chart-visual').querySelector('.area'));
assert(h.get('.uiw-data-table').textContent.includes('Visits'));
assert(h.get('.uiw-data-table').textContent.includes('11k'));
console.log(`PASS ${name}: __uiwChart.setData refreshes SVG, table and summary`);

const messageData = { mode: 'bar', labels: ['Only'], series: [{ name: 'One', values: [-4] }], unit: '', fill: false };
h.message({ type: 'uiw-data', data: messageData });
assert.equal(h.get('.chart-visual').getAttribute('aria-label'), 'Bar chart, 1 categories, peak -4 in Only');
assert(h.get('.uiw-data-table').textContent.includes('-4'));
assert.equal(h.get('.chart-visual').querySelectorAll('.bar').length, 1);
const negativeBar = h.get('.chart-visual').querySelector('.bar');
assert(Number(negativeBar.getAttribute('y')) >= 203);
assert.equal(h.get('.chart-targets').querySelectorAll('[data-point]').length, 1);
console.log(`PASS ${name}: uiw-data postMessage path, negative bar and single point target`);
assert.equal(h.get('.chart-visual').style.pointerEvents, '');

const previous = h.signature();
const overCap = { mode: 'bar', labels: Array.from({ length: 13 }, (_, index) => `L${index}`), series: [{ name: 'Too many', values: Array(13).fill(1) }], unit: '', fill: false };
const illegal = [overCap, { mode: 'donut', labels: [], series: [], unit: '', fill: false }, { mode: 'bar', labels: ['A'], series: [{ name: 'N', values: [NaN] }], unit: '', fill: false }, null, { mode: 'line', labels: ['A'], series: [], fill: false }];
for (const payload of illegal) {
  assert.doesNotThrow(() => h.w.chartRoot.__uiwChart.setData(payload));
  assert.equal(h.signature(), previous);
}
h.message({ type: 'uiw-data', data: overCap });
assert.equal(h.signature(), previous);
console.log(`PASS ${name}: over-cap, wrong-type, NaN, null and missing-field payload retention`);

const maxData = { mode: 'bar', labels: Array.from({ length: 12 }, (_, index) => `C${index + 1}`), series: Array.from({ length: 3 }, (_, seriesIndex) => ({ name: `S${seriesIndex + 1}`, values: Array.from({ length: 12 }, (_, index) => index - seriesIndex) })), unit: '', fill: false };
assert.equal(h.w.chartRoot.__uiwChart.setData(maxData), true);
const maxRendered = h.get('#chart').querySelectorAll('*').length;
assert(maxRendered <= 300, `CAPS render ${maxRendered} exceeds svgBudget`);
console.log(`PASS ${name}: maximum CAPS rendered descendant budget ${maxRendered}/300`);

const singleLine = { mode: 'line', labels: ['Solo'], series: [{ name: 'Pulse', values: [0] }], unit: '', fill: false };
assert.equal(h.w.chartRoot.__uiwChart.setData(singleLine), true);
assert.equal(h.get('.chart-visual').querySelectorAll('.line-series').length, 0);
assert.equal(h.get('.chart-visual').querySelectorAll('.line-dot').length, 1);
assert(h.get('.chart-visual').querySelector('.value-label').textContent.includes('0'));
assert(h.get('.chart-visual').getAttribute('aria-label').includes('all values are zero'));
console.log(`PASS ${name}: single-point line and all-zero degradation`);

const empty = { mode: 'line', labels: [], series: [], unit: '', fill: false };
assert.equal(h.w.chartRoot.__uiwChart.setData(empty), true);
assert.equal(h.get('.chart-visual').querySelector('.empty-label').textContent, 'No data');
assert.equal(h.get('.chart-visual').getAttribute('aria-label'), 'Line chart, no data');
assert.equal(h.get('.uiw-data-table').querySelectorAll('tbody tr').length, 0);
const rendered = h.get('#chart').querySelectorAll('*').length;
assert(rendered <= 300, `rendered descendants ${rendered} exceed svgBudget`);
console.log(`PASS ${name}: valid empty state and rendered descendant budget ${rendered}/300`);

h.w.chartRoot.__uiwChart.setData(messageData);
const mark = h.get('.chart-visual [data-point]');
mark.dispatchEvent(new h.w.Event('pointerover', { bubbles: true }));
assert.equal(h.get('#readout').textContent, 'Only — One: -4');
const point = h.get('.chart-targets [data-point]');
point.dispatchEvent(new h.w.FocusEvent('focusin', { bubbles: true }));
assert.equal(h.get('#readout').textContent, 'Only — One: -4');
const latest = { mode: 'line', labels: ['First', 'Second'], series: [{ name: 'Now', values: [2, 3] }], unit: '', fill: false };
h.w.chartRoot.__uiwChart.setData(latest);
const points = h.get('.chart-targets').querySelectorAll('[data-point]');
points[0].dispatchEvent(new h.w.FocusEvent('focusin', { bubbles: true }));
points[1].dispatchEvent(new h.w.FocusEvent('focusin', { bubbles: true }));
h.runFrames();
assert.equal(h.get('#live').textContent, 'Second — Now: 3');
h.get('button[data-theme="nord"]').dispatchEvent(new h.w.MouseEvent('click', { bubbles: true }));
assert.equal(h.d.documentElement.dataset.theme, 'nord');
assert.equal(h.get('button[data-theme="nord"]').getAttribute('aria-pressed'), 'true');
h.message({ type: 'uiw-theme', theme: 'dracula' });
assert.equal(h.d.documentElement.dataset.theme, 'dracula');
assert.equal(h.get('button[data-theme="dracula"]').getAttribute('aria-pressed'), 'true');
for (const [at] of coverage.sites.map(site => [site])) assert(coverage.seen.has(at), `selector at ${at} was not exercised`);
assert.deepEqual([...coverage.seen].sort((a, b) => a - b), coverage.sites);
console.log(`PASS ${name}: hover/focus readout parity, settled announcement and ${coverage.sites.length} selector call sites`);
await h.close();

const timelineName = 'milestone-timeline';
const timelineHtml = read(`components/${timelineName}/index.html`);
const timelineReadme = read(`components/${timelineName}/README.md`);
const timelineScript = timelineHtml.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(timelineScript);
assert(timelineHtml.startsWith('<!--'));
assert(timelineHtml.includes(tokens));
assert.equal(timelineHtml.match(/<title>(.*?)<\/title>/)[1], `${timelineName} · UIWhiz`);
assert(Buffer.byteLength(timelineHtml) <= 30720);
assert.deepEqual(readdirSync(new URL(`components/${timelineName}`, root)).sort(), ['README.md', 'index.html']);
assert(!/\.on[a-z]+\s*=|\son[a-z]+\s*=/i.test(timelineHtml));
assert(!/outline\s*:\s*(?:none|0)\b/i.test(timelineHtml));
assert(!/<output\b|role=["']status["']/i.test(timelineHtml));
assert.equal((timelineHtml.match(/aria-live=/g) || []).length, 1);
const timelineTokens = [...new Set(timelineHtml.replace(tokens, '').replace(/<!--[\s\S]*?-->/, '').match(/--uiw-[a-z0-9-]+/g))].sort();
const timelineDocumentedTokens = [...timelineReadme.split('## Design tokens')[1].split('## Data contract')[0].matchAll(/`(--uiw-[a-z0-9-]+)`/g)].map(match => match[1]).sort();
assert.deepEqual(timelineDocumentedTokens, timelineTokens);
const timelineParams = JSON.parse(timelineHtml.match(/id="uiw-params">([\s\S]*?)<\/script>/)[1]);
assert.equal(timelineParams.length, 4);
const timelineHeader = timelineHtml.match(/<!--[\s\S]*?-->/)[0];
for (const param of timelineParams) {
  assert(timelineHeader.includes(param.var), `header missing ${param.var}`);
  assert(timelineHtml.replace(tokens, '').includes(param.var), `component does not use ${param.var}`);
}
const timelineCapsSource = timelineScript.match(/const\s+CAPS\s*=\s*\{([\s\S]*?)\};/)[1];
assert.deepEqual(Object.fromEntries(timelineCapsSource.split(',').map(entry => entry.trim().split(':').map(value => value.trim()))), {
  maxItems: '10', maxCurrent: '1', svgBudget: '140',
});
for (const key of ['maxItems', 'maxCurrent', 'svgBudget']) assert(timelineScript.includes(`CAPS.${key}`), `clamping does not read CAPS.${key}`);
assert(timelineReadme.includes('read-only milestone information diagram') && timelineReadme.includes('interactive step control'));
const timelineFigure = timelineHtml.slice(timelineHtml.indexOf('<figure'), timelineHtml.indexOf('</figure>') + 9);
assert(!/tabindex\s*=\s*["']?[0-9]|<a\b|<button\b/i.test(timelineFigure), 'figure must contain no tab-order-focusable element (explicit tabindex=-1 on the scroll viewport is allowed)');
// B1 invariant (fix round 2): the vertical axis viewBox is 68 units wide, rendered at
// 68 CSS px (scale 1), and the line sits at x=34 units == the 34px marker centerline
// (48px list padding - 23px marker offset + 9px half of the 18px marker at radius 6).
assert(timelineHtml.includes("svg.setAttribute('viewBox', `0 0 68 ${height}`)"), 'vertical axis viewBox must be 68 units wide');
assert(timelineHtml.includes("line.setAttribute('x1', '34')") && timelineHtml.includes("line.setAttribute('x2', '34')"), 'vertical axis line must sit at x=34');
assert(/\.axis line \{[^}]*stroke-width: 1;/.test(timelineHtml), 'axis stroke must be 1px (D7)');
console.log(`PASS ${timelineName}: syntax, embedded tokens, title, size, files, params and CAPS`);

const timelineCoverage = { sites: [...timelineScript.matchAll(/\.querySelector(?:All)?\(/g)].map(match => match.index), seen: new Set() };
function timelineHarness() {
  const w = new Window({ settings: { disableCSSFileLoading: true, disableJavaScriptFileLoading: true, disableJavaScriptEvaluation: true } });
  const d = w.document;
  d.write(timelineHtml.replace(/<script>([\s\S]*?)<\/script>/g, ''));
  let now = 0, id = 0;
  const rafs = new Map(), timers = new Map();
  Object.defineProperty(w.performance, 'now', { value: () => now, configurable: true });
  w.requestAnimationFrame = callback => { const token = ++id; rafs.set(token, callback); return token; };
  w.cancelAnimationFrame = token => rafs.delete(token);
  w.setTimeout = (callback, delay = 0) => { const token = ++id; timers.set(token, { callback, at: now + delay }); return token; };
  w.clearTimeout = token => timers.delete(token);
  w.Element.prototype.getAnimations = () => [];
  w.__timelineSelectorSite = (at, selector) => { timelineCoverage.seen.add(at); return selector; };
  const instrumented = timelineScript.replace(/\.querySelector(All)?\(([^)]*)\)/g, (match, all, selector, at) => `.querySelector${all || ''}(__timelineSelectorSite(${at},${selector}))`);
  w.eval(instrumented + ';window.timelineRoot=root;');
  const get = selector => d.querySelector(selector);
  const runFrames = () => { const pending = [...rafs.values()]; rafs.clear(); pending.forEach(callback => callback(now)); };
  const runTimers = () => { now += 1000; for (const [token, timer] of [...timers]) if (timer.at <= now) { timers.delete(token); timer.callback(); } };
  const message = data => w.dispatchEvent(new w.MessageEvent('message', { data }));
  const signature = () => JSON.stringify({ visual: get('.timeline-visual').innerHTML, table: get('.uiw-data-table').textContent, label: get('.timeline-visual').getAttribute('aria-label') });
  return { w, d, get, message, runFrames, runTimers, signature, close: () => w.happyDOM.abort() };
}
const timeline = timelineHarness();
const timelineInitial = JSON.parse(timeline.get('#uiw-data').textContent);
assert.equal(timeline.get('.timeline-visual').getAttribute('aria-label'), 'Timeline, 3 milestones, current: Launch, Dec 2026');
assert.equal(timeline.get('.milestones').querySelectorAll('.milestone').length, timelineInitial.items.length);
assert.equal(timeline.get('.milestones').querySelectorAll('.state-current').length, 1);
assert(timeline.get('.uiw-data-table').textContent.includes('Invite-only'));
assert.equal(timeline.get('.milestone:last-child .milestone-body'), null);
assert.equal(timeline.get('.timeline-frame').querySelectorAll('*').length <= 140, true);
console.log(`PASS ${timelineName}: JSON-block initial render, read-only nodes, summary and mirrored table`);

const timelineApiData = { orientation: 'vertical', items: [
  { date: '2027-01', title: 'Preview', body: 'Partners', state: 'current' },
  { date: '2027-06', title: 'Ship', state: 'todo' },
] };
assert.equal(timeline.w.timelineRoot.__uiwChart.setData(timelineApiData), true);
assert.equal(timeline.get('.milestones').className, 'milestones is-vertical');
assert.equal(timeline.get('.timeline-visual').getAttribute('aria-label'), 'Timeline, 2 milestones, current: Preview, Jan 2027');
assert(timeline.get('.uiw-data-table').textContent.includes('Partners'));
assert.equal(timeline.get('.uiw-data-table').querySelectorAll('tbody tr').length, 2);
timeline.message({ type: 'uiw-data', data: { orientation: 'horizontal', items: [{ date: '2028-02', title: 'Open', state: 'current' }] } });
assert.equal(timeline.get('.milestones').className, 'milestones is-horizontal');
assert.equal(timeline.get('.timeline-visual').getAttribute('aria-label'), 'Timeline, 1 milestone, current: Open, Feb 2028');
assert(timeline.get('.uiw-data-table').textContent.includes('Open'));
console.log(`PASS ${timelineName}: __uiwChart.setData and uiw-data postMessage share applyData`);

const severalCurrent = { orientation: 'vertical', items: [
  { date: '2028-03', title: 'First', state: 'current' },
  { date: '2028-04', title: 'Second', state: 'current' },
  { date: '2028-05', title: 'Unknown state', state: 'later' },
] };
assert.equal(timeline.w.timelineRoot.__uiwChart.setData(severalCurrent), true);
assert.equal(timeline.get('.milestones').querySelectorAll('.state-current').length, 1);
assert.equal(timeline.get('.milestones').querySelectorAll('.state-todo').length, 2);
assert.equal(timeline.get('.timeline-visual').getAttribute('aria-label'), 'Timeline, 3 milestones, current: First, Mar 2028; additional current markers shown as upcoming');
assert.equal(timeline.get('.uiw-data-table').querySelectorAll('tbody tr')[1].lastElementChild.textContent, 'todo');
const retainedTimeline = timeline.signature();
const tooManyMilestones = { orientation: 'horizontal', items: Array.from({ length: 11 }, (_, index) => ({ date: `2029-${String(index + 1).padStart(2, '0')}`, title: `M${index}`, state: 'todo' })) };
const invalidTimeline = [tooManyMilestones, { orientation: 'sideways', items: [] }, { orientation: 'vertical', items: [{ date: 3, title: 'Wrong date', state: 'todo' }] }, { orientation: 'horizontal', items: [{ date: NaN, title: 'NaN date', state: 'done' }] }, { orientation: 'horizontal', items: [{ date: '2029-01', title: 'Bad body', body: 2, state: 'done' }] }, { orientation: 'vertical', items: [null] }, null, { orientation: 'vertical' }, { orientation: 'vertical', items: [{ date: '2029-01', title: 'Missing state' }] }, { orientation: 'vertical', items: [{ title: 'No date', state: 'done' }] }];
for (const payload of invalidTimeline) {
  assert.doesNotThrow(() => timeline.w.timelineRoot.__uiwChart.setData(payload));
  assert.equal(timeline.signature(), retainedTimeline);
}
timeline.message({ type: 'uiw-data', data: tooManyMilestones });
assert.equal(timeline.signature(), retainedTimeline);
console.log(`PASS ${timelineName}: multiple-current and invalid-state clamps; illegal payload retention`);

const emptyTimeline = { orientation: 'horizontal', items: [] };
assert.equal(timeline.w.timelineRoot.__uiwChart.setData(emptyTimeline), true);
assert.equal(timeline.get('.empty-state').textContent, 'No data');
assert.equal(timeline.get('.timeline-visual').getAttribute('aria-label'), 'Timeline, no milestones');
assert.equal(timeline.get('.uiw-data-table').querySelectorAll('tbody tr').length, 0);
const timelineRendered = timeline.get('.timeline-frame').querySelectorAll('*').length;
assert(timelineRendered <= 140, `rendered descendants ${timelineRendered} exceed svgBudget`);
const maxTimeline = { orientation: 'horizontal', items: Array.from({ length: 10 }, (_, index) => ({ date: `2030-${String(index % 12 + 1).padStart(2, '0')}`, title: `Milestone ${index + 1}`, body: 'Bounded item', state: 'done' })) };
assert.equal(timeline.w.timelineRoot.__uiwChart.setData(maxTimeline), true);
const maxTimelineRendered = timeline.get('.timeline-frame').querySelectorAll('*').length;
assert(maxTimelineRendered <= 140, `max-CAPS descendants ${maxTimelineRendered} exceed svgBudget`);
timeline.w.innerWidth = 390;
timeline.w.dispatchEvent(new timeline.w.Event('resize'));
timeline.w.timelineRoot.__uiwChart.setData(timelineInitial);
assert.equal(timeline.get('.milestones').className, 'milestones is-vertical');
timeline.get('#orientation-toggle').dispatchEvent(new timeline.w.MouseEvent('click', { bubbles: true }));
assert.equal(timeline.get('.milestones').className, 'milestones is-vertical');
timeline.w.innerWidth = 1024;
timeline.w.dispatchEvent(new timeline.w.Event('resize'));
timeline.w.timelineRoot.__uiwChart.setData(timelineInitial);
assert.equal(timeline.get('.milestones').className, 'milestones is-horizontal');
console.log(`PASS ${timelineName}: empty state, narrow auto-orientation and ${maxTimelineRendered}/140 max-CAPS descendants`);

timeline.w.timelineRoot.__uiwChart.setData(timelineApiData);
timeline.runTimers();
timeline.runFrames();
assert.equal(timeline.get('#live').textContent, 'Timeline, 2 milestones, current: Preview, Jan 2027');
for (const at of timelineCoverage.sites) assert(timelineCoverage.seen.has(at), `selector at ${at} was not exercised`);
assert.deepEqual([...timelineCoverage.seen].sort((a, b) => a - b), timelineCoverage.sites);
console.log(`PASS ${timelineName}: settled data-change announcement and ${timelineCoverage.sites.length} selector call sites`);
await timeline.close();
console.log('Browser-level pixel contrast, frame sampling and real-browser focus order remain for audit; happy-dom does not render pixels.');

// Deterministic happy-dom checks for Charts & Diagrams item #63.
const radarName = 'radar-compare-chart';
const radarHtml = read(`components/${radarName}/index.html`);
const radarReadme = read(`components/${radarName}/README.md`);
const radarScript = radarHtml.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(radarScript);
assert(radarHtml.startsWith('<!--'));
assert(radarHtml.includes(tokens));
assert.equal(radarHtml.match(/<title>(.*?)<\/title>/)[1], `${radarName} · UIWhiz`);
assert(Buffer.byteLength(radarHtml) <= 30720);
assert.deepEqual(readdirSync(new URL(`components/${radarName}`, root)).sort(), ['README.md', 'index.html']);
assert(!/\.on[a-z]+\s*=|\son[a-z]+\s*=/i.test(radarHtml));
assert(!/outline\s*:\s*(?:none|0)\b/i.test(radarHtml));
assert(!/<output\b|role=["']status["']/i.test(radarHtml));
assert.equal((radarHtml.match(/aria-live=/g) || []).length, 1);
assert(radarHtml.includes('color-mix('));
assert(!/<(?:linear|radial)Gradient\b/i.test(radarHtml));
const radarUsedTokens = [...new Set(radarHtml.replace(tokens, '').replace(/<!--([\s\S]*?)-->/, '').match(/--uiw-[a-z0-9-]+/g))].sort();
const radarDocumentedTokens = [...radarReadme.split('## Design tokens')[1].split('## Data contract')[0].matchAll(/`(--uiw-[a-z0-9-]+)`/g)].map(match => match[1]).sort();
assert.deepEqual(radarDocumentedTokens, radarUsedTokens);
const radarParams = JSON.parse(radarHtml.match(/id="uiw-params">([\s\S]*?)<\/script>/)[1]);
assert.deepEqual(radarParams, [
  { var: '--uiw-accent', label: 'Series 1 color', type: 'color' },
  { var: '--uiw-accent-2', label: 'Series 2 color', type: 'color' },
  { var: '--uiw-radius', label: 'Vertex dot radius', type: 'range', min: 2, max: 6, step: 1, default: '3px' },
  { var: '--uiw-duration', label: 'Entrance duration', type: 'select', options: ['.2s', '.35s', '.6s'], default: '.35s' },
]);
const radarHeader = radarHtml.match(/<!--([\s\S]*?)-->/)[1];
for (const param of radarParams) {
  assert(radarHeader.includes(param.var));
  assert(radarHtml.replace(tokens, '').includes(param.var));
}
const radarCapsSource = radarScript.match(/const\s+CAPS\s*=\s*\{([\s\S]*?)\};/)[1];
assert.deepEqual(Object.fromEntries(radarCapsSource.split(',').map(entry => entry.trim().split(':').map(value => value.trim()))), {
  minAxes: '3', maxAxes: '8', maxSeries: '3', svgBudget: '180',
});
for (const key of ['minAxes', 'maxAxes', 'maxSeries']) assert(radarScript.includes(`CAPS.${key}`));
assert(radarScript.includes('function applyData'));
assert(radarScript.includes('__uiwChart') && radarScript.includes('setData'));
assert(radarScript.includes('uiw-data'));
const radarInitialData = JSON.parse(radarHtml.match(/id="uiw-data">([\s\S]*?)<\/script>/)[1]);
assert.deepEqual(radarInitialData.axes, ['Speed', 'Power', 'Range', 'Cost', 'Comfort', 'Cargo']);
assert.deepEqual(radarInitialData.series.map(item => item.name), ['Apex', 'Voyager']);
assert.equal(radarInitialData.max, 100);
console.log(`PASS ${radarName}: syntax, embedded tokens, title, size, files, params, color-mix, no gradients and CAPS`);

const radarCoverage = { sites: [...radarScript.matchAll(/\.querySelector(?:All)?\(/g)].map(match => match.index), seen: new Set() };
function radarHarness() {
  const w = new Window({ settings: { disableCSSFileLoading: true, disableJavaScriptFileLoading: true, disableJavaScriptEvaluation: true } });
  const d = w.document;
  d.write(radarHtml.replace(/<script>([\s\S]*?)<\/script>/g, ''));
  let now = 0, id = 0;
  const rafs = new Map(), timers = new Map();
  Object.defineProperty(w.performance, 'now', { value: () => now, configurable: true });
  w.requestAnimationFrame = callback => { const token = ++id; rafs.set(token, callback); return token; };
  w.cancelAnimationFrame = token => rafs.delete(token);
  w.setTimeout = (callback, delay = 0) => { const token = ++id; timers.set(token, { callback, at: now + delay }); return token; };
  w.clearTimeout = token => timers.delete(token);
  w.Element.prototype.getAnimations = () => [];
  w.__radarSelectorSite = (at, selector) => { radarCoverage.seen.add(at); return selector; };
  const instrumented = radarScript.replace(/\.querySelector(All)?\(([^)]*)\)/g, (match, all, selector, at) => `.querySelector${all || ''}(__radarSelectorSite(${at},${selector}))`);
  w.eval(instrumented + ';window.radarRoot=chart;');
  const get = selector => d.querySelector(selector);
  const runFrames = () => { const pending = [...rafs.values()]; rafs.clear(); pending.forEach(callback => callback(now)); };
  const runTimers = () => { now += 20; for (const [token, timer] of [...timers]) if (timer.at <= now) { timers.delete(token); timer.callback(); } };
  const message = data => w.dispatchEvent(new w.MessageEvent('message', { data }));
  const signature = () => JSON.stringify({ visual: get('.radar-svg').innerHTML, targets: get('.radar-targets').innerHTML, table: get('.uiw-data-table').textContent, label: get('.chart-visual').getAttribute('aria-label') });
  return { w, d, get, message, runFrames, runTimers, signature, close: () => w.happyDOM.abort() };
}
const radar = radarHarness();
assert.equal(radar.get('.chart-visual').getAttribute('aria-label'), 'Radar, 6 axes, 2 series: Apex, Voyager');
assert.equal(radar.get('.radar-targets').querySelectorAll('[data-point]').length, 12);
assert(radar.get('.uiw-data-table').textContent.includes('Apex'));
assert(radar.get('.uiw-data-table').textContent.includes('Voyager'));
console.log(`PASS ${radarName}: JSON-block initial render, series order, focus targets, summary and mirrored table`);
// Fix round 2 invariant: per-vertex hit radius = min(12, nearest-other-vertex distance / 2), floored at 3,
// so no vertex center is covered by another vertex target (nearest-center resolution).
{
  const pts = [...radar.get('.radar-targets').querySelectorAll('[data-point]')].map(t => ({ id: t.getAttribute('data-point'), x: Number(t.getAttribute('cx')), y: Number(t.getAttribute('cy')), r: Number(t.getAttribute('r')) }));
  assert.equal(pts.length, 12);
  for (const a of pts) {
    let nearest = Infinity;
    for (const b of pts) if (b !== a) nearest = Math.min(nearest, Math.hypot(b.x - a.x, b.y - a.y));
    assert(Math.abs(a.r - Math.max(3, Math.min(12, nearest / 2))) < 0.011, `hit radius mismatch for ${a.id}`);
    for (const b of pts) if (b !== a) assert(Math.hypot(b.x - a.x, b.y - a.y) >= b.r - 1e-9 || Math.hypot(b.x - a.x, b.y - a.y) === 0, `${b.id} covers center of ${a.id}`);
  }
  console.log(`PASS ${radarName}: hit radii capped at half nearest-vertex distance (fix round 2)`);
}


const radarApiData = { axes: ['Speed', 'Power', 'Range'], series: [{ name: 'API', values: [-5, 20, 80] }], max: 40 };
assert.equal(radar.w.radarRoot.__uiwChart.setData(radarApiData), true);
assert.equal(radar.get('.chart-visual').getAttribute('aria-label'), 'Radar, 3 axes, 1 series: API');
assert(radar.get('.uiw-data-table').textContent.includes('0/40'));
assert(radar.get('.uiw-data-table').textContent.includes('40/40'));
console.log(`PASS ${radarName}: __uiwChart.setData uses the shared applyData path`);

const radarMessageData = { axes: ['A', 'B', 'C'], series: [
  { name: 'Message One', values: [11, -3, 5] },
  { name: 'Message Two', values: [4, 8, 12] },
], max: 10 };
radar.message({ type: 'uiw-data', data: radarMessageData });
assert.equal(radar.get('.chart-visual').getAttribute('aria-label'), 'Radar, 3 axes, 2 series: Message One, Message Two');
assert(radar.get('.uiw-data-table').textContent.includes('10/10'));
assert(radar.get('.uiw-data-table').textContent.includes('0/10'));
console.log(`PASS ${radarName}: uiw-data postMessage uses the same applyData path`);

const fallbackMax = { axes: ['A', 'B', 'C'], series: [{ name: 'Fallback', values: [150, -2, 25] }], max: 'bad' };
assert.equal(radar.w.radarRoot.__uiwChart.setData(fallbackMax), true);
assert(radar.get('.uiw-data-table').textContent.includes('100/100'));
assert(radar.get('.uiw-data-table').textContent.includes('0/100'));
assert(radar.get('.uiw-data-table').textContent.includes('25/100'));
console.log(`PASS ${radarName}: values clamp to 0..max and illegal max falls back to 100`);

const retainedRadar = radar.signature();
const invalidRadar = [
  { axes: Array.from({ length: 9 }, (_, index) => `Axis ${index}`), series: [], max: 100 },
  { axes: ['A', 'B', 'C'], series: [{ name: 'Wrong', values: ['x', 2, 3] }], max: 100 },
  { axes: ['A', 'B', 'C'], series: [{ name: 'NaN', values: [NaN, 2, 3] }], max: 100 },
  { axes: ['A', 'B', 'C'], series: [{ name: 'Missing', values: [1, 2] }], max: 100 },
  null,
];
for (const payload of invalidRadar) {
  assert.doesNotThrow(() => radar.w.radarRoot.__uiwChart.setData(payload));
  assert.equal(radar.signature(), retainedRadar);
}
radar.message({ type: 'uiw-data', data: invalidRadar[0] });
assert.equal(radar.signature(), retainedRadar);
console.log(`PASS ${radarName}: illegal payloads retain the last valid rendered frame without throwing`);

assert.equal(radar.w.radarRoot.__uiwChart.setData({ axes: ['A', 'B'], series: [{ name: 'Short', values: [1, 2] }], max: 10 }), true);
assert.equal(radar.get('.empty-state').textContent, 'No data');
assert.equal(radar.get('.empty-state').hidden, false);
assert.equal(radar.get('.chart-visual').getAttribute('aria-label'), 'Radar, no data');
console.log(`PASS ${radarName}: fewer than three axes renders the valid empty state`);

const radarMaxData = { axes: Array.from({ length: 8 }, (_, index) => `Axis ${index + 1}`), series: Array.from({ length: 3 }, (_, seriesIndex) => ({ name: `Series ${seriesIndex + 1}`, values: Array.from({ length: 8 }, (_, axisIndex) => axisIndex * 10 + seriesIndex) })), max: 100 };
assert.equal(radar.w.radarRoot.__uiwChart.setData(radarMaxData), true);
const radarRendered = radar.get('#chart').querySelectorAll('*').length;
assert(radarRendered <= 180, `rendered descendants ${radarRendered} exceed svgBudget`);
console.log(`PASS ${radarName}: empty state and ${radarRendered}/180 max-CAPS rendered descendants`);

radar.w.radarRoot.__uiwChart.setData(radarApiData);
radar.get('.theme-button').dispatchEvent(new radar.w.MouseEvent('click', { bubbles: true }));
radar.runTimers();
radar.runFrames();
assert.equal(radar.get('#live').textContent, 'Radar, 3 axes, 1 series: API');
for (const at of radarCoverage.sites) assert(radarCoverage.seen.has(at), `selector at ${at} was not exercised`);
assert.deepEqual([...radarCoverage.seen].sort((a, b) => a - b), radarCoverage.sites);
console.log(`PASS ${radarName}: settled announcement and ${radarCoverage.sites.length} selector call sites`);
await radar.close();
console.log('Browser-level pixel contrast, frame sampling and real-browser focus order remain for audit; happy-dom does not render pixels.');

// Deterministic happy-dom checks for Charts & Diagrams item #64.
const scatterName = 'quadrant-scatter-chart';
const scatterHtml = read(`components/${scatterName}/index.html`);
const scatterReadme = read(`components/${scatterName}/README.md`);
const scatterScript = scatterHtml.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(scatterScript);
assert(scatterHtml.startsWith('<!--'));
assert(scatterHtml.includes(tokens));
assert.equal(scatterHtml.match(/<title>(.*?)<\/title>/)[1], `${scatterName} · UIWhiz`);
assert(Buffer.byteLength(scatterHtml) <= 30720);
assert.deepEqual(readdirSync(new URL(`components/${scatterName}`, root)).sort(), ['README.md', 'index.html']);
assert(!/\.on[a-z]+\s*=|\son[a-z]+\s*=/i.test(scatterHtml));
assert(!/outline\s*:\s*(?:none|0)\b/i.test(scatterHtml));
assert(!/<output\b|role=["']status["']/i.test(scatterHtml));
assert.equal((scatterHtml.match(/aria-live=/g) || []).length, 1);
const scatterUsedTokens = [...new Set(scatterHtml.replace(tokens, '').replace(/<!--([\s\S]*?)-->/, '').match(/--uiw-[a-z0-9-]+/g))].sort();
const scatterDocumentedTokens = [...scatterReadme.split('## Design tokens')[1].split('## Data contract')[0].matchAll(/`(--uiw-[a-z0-9-]+)`/g)].map(match => match[1]).sort();
assert.deepEqual(scatterDocumentedTokens, scatterUsedTokens);
const scatterParams = JSON.parse(scatterHtml.match(/id="uiw-params">([\s\S]*?)<\/script>/)[1]);
assert.deepEqual(scatterParams, [
  { var: '--uiw-accent', label: 'Point color', type: 'color' },
  { var: '--uiw-accent-2', label: 'Focus point color', type: 'color' },
  { var: '--uiw-radius', label: 'Point radius', type: 'range', min: 3, max: 8, step: 1, default: '5px' },
  { var: '--uiw-duration', label: 'Entrance duration', type: 'select', options: ['.2s', '.35s', '.6s'], default: '.35s' },
]);
const scatterHeader = scatterHtml.match(/<!--([\s\S]*?)-->/)[1];
for (const param of scatterParams) {
  assert(scatterHeader.includes(param.var));
  assert(scatterHtml.replace(tokens, '').includes(param.var));
}
const scatterCapsSource = scatterScript.match(/const\s+CAPS\s*=\s*\{([\s\S]*?)\};/)[1];
assert.deepEqual(Object.fromEntries(scatterCapsSource.split(',').map(entry => entry.trim().split(':').map(value => value.trim()))), {
  maxPoints: '40', maxFocus: '2', svgBudget: '160',
});
for (const key of ['maxPoints', 'maxFocus']) assert(scatterScript.includes(`CAPS.${key}`));
assert(scatterScript.includes('function applyData'));
assert(scatterScript.includes('__uiwChart') && scatterScript.includes('setData'));
assert(scatterScript.includes('uiw-data'));
const scatterInitialData = JSON.parse(scatterHtml.match(/id="uiw-data">([\s\S]*?)<\/script>/)[1]);
assert.deepEqual(scatterInitialData.quadrants, ['Do first', 'Schedule', 'Delegate', 'Drop']);
assert.equal(scatterInitialData.points.filter(point => point.focus).length, 2);
console.log(`PASS ${scatterName}: syntax, embedded tokens, title, size, files, params and CAPS`);

const scatterCoverage = { sites: [...scatterScript.matchAll(/\.querySelector(?:All)?\(/g)].map(match => match.index), seen: new Set() };
function scatterHarness() {
  const w = new Window({ settings: { disableCSSFileLoading: true, disableJavaScriptFileLoading: true, disableJavaScriptEvaluation: true } });
  const d = w.document;
  d.write(scatterHtml.replace(/<script>([\s\S]*?)<\/script>/g, ''));
  let now = 0, id = 0;
  const rafs = new Map(), timers = new Map();
  Object.defineProperty(w.performance, 'now', { value: () => now, configurable: true });
  w.requestAnimationFrame = callback => { const token = ++id; rafs.set(token, callback); return token; };
  w.cancelAnimationFrame = token => rafs.delete(token);
  w.setTimeout = (callback, delay = 0) => { const token = ++id; timers.set(token, { callback, at: now + delay }); return token; };
  w.clearTimeout = token => timers.delete(token);
  w.Element.prototype.getAnimations = () => [];
  w.__scatterSelectorSite = (at, selector) => { scatterCoverage.seen.add(at); return selector; };
  const instrumented = scatterScript.replace(/\.querySelector(All)?\(([^)]*)\)/g, (match, all, selector, at) => `.querySelector${all || ''}(__scatterSelectorSite(${at},${selector}))`);
  w.eval(instrumented + ';window.scatterRoot=chart;');
  const get = selector => d.querySelector(selector);
  const runFrames = () => { const pending = [...rafs.values()]; rafs.clear(); pending.forEach(callback => callback(now)); };
  const runTimers = () => { now += 20; for (const [token, timer] of [...timers]) if (timer.at <= now) { timers.delete(token); timer.callback(); } };
  const message = data => w.dispatchEvent(new w.MessageEvent('message', { data }));
  const signature = () => JSON.stringify({ visual: get('.scatter-svg').innerHTML, targets: get('.scatter-targets').innerHTML, table: get('.uiw-data-table').textContent, label: get('.chart-visual').getAttribute('aria-label') });
  const svgCount = () => get('.scatter-svg').querySelectorAll('*').length + get('.scatter-targets').querySelectorAll('*').length;
  return { w, d, get, message, runFrames, runTimers, signature, svgCount, close: () => w.happyDOM.abort() };
}
const scatter = scatterHarness();
assert.equal(scatter.get('.chart-visual').getAttribute('aria-label'), 'Quadrant scatter, 8 points, 2 focus');
assert.equal(scatter.get('.scatter-targets').querySelectorAll('[data-point]').length, 8);
assert.equal(scatter.get('.scatter-svg').querySelectorAll('.point-focus').length, 2);
assert.equal(scatter.get('.scatter-svg').querySelectorAll('.point-normal').length, 6);
assert(scatter.get('.uiw-data-table').textContent.includes('SSO login'));
assert(scatter.get('.uiw-data-table').textContent.includes('Do first'));
console.log(`PASS ${scatterName}: JSON-block initial render, focus split, summary and mirrored table`);
{
  const pts = [...scatter.get('.scatter-targets').querySelectorAll('[data-point]')].map(t => ({ id: t.getAttribute('data-point'), x: Number(t.getAttribute('cx')), y: Number(t.getAttribute('cy')), r: Number(t.getAttribute('r')) }));
  assert.equal(pts.length, 8);
  for (const a of pts) {
    let nearest = Infinity;
    for (const b of pts) if (b !== a) nearest = Math.min(nearest, Math.hypot(b.x - a.x, b.y - a.y));
    assert(Math.abs(a.r - Math.max(3, Math.min(12, nearest / 2))) < 0.011, `hit radius mismatch for ${a.id}`);
    for (const b of pts) if (b !== a) assert(Math.hypot(b.x - a.x, b.y - a.y) >= b.r - 1e-9 || Math.hypot(b.x - a.x, b.y - a.y) === 0, `${b.id} covers center of ${a.id}`);
  }
  console.log(`PASS ${scatterName}: hit radii capped at half nearest-point distance`);
}
const firstTarget = scatter.get('.scatter-targets').querySelectorAll('[data-point]')[0];
firstTarget.dispatchEvent(new scatter.w.MouseEvent('mouseenter', { bubbles: true }));
assert.equal(scatter.get('#readout').textContent, 'SSO login — Do first (30, 88)');
firstTarget.dispatchEvent(new scatter.w.FocusEvent('focus', { bubbles: true }));
assert.equal(scatter.get('#readout').textContent, 'SSO login — Do first (30, 88)');
console.log(`PASS ${scatterName}: hover/focus readout parity with quadrant attribution`);

const scatterApiData = { xLabel: 'Cost →', yLabel: 'Value →', quadrants: ['Q1', 'Q2', 'Q3', 'Q4'], points: [
  { label: 'Alpha', x: 30, y: 88, focus: true },
  { label: 'Beta', x: 140, y: -5 },
  { label: 'Gamma', x: 10, y: 10, focus: true },
  { label: 'Delta', x: 60, y: 60, focus: true },
] };
assert.equal(scatter.w.scatterRoot.__uiwChart.setData(scatterApiData), true);
assert.equal(scatter.get('#readout').textContent, 'Focus or hover a point for its quadrant.');
assert.equal(scatter.get('.chart-visual').getAttribute('aria-label'), 'Quadrant scatter, 4 points, 2 focus');
assert.equal(scatter.get('.scatter-svg').querySelectorAll('.point-focus').length, 2);
assert(scatter.get('.uiw-data-table').textContent.includes('Beta'));
assert(scatter.get('.uiw-data-table').textContent.includes('Q3'));
const betaTarget = scatter.get('.scatter-targets').querySelectorAll('[data-point]')[1];
betaTarget.dispatchEvent(new scatter.w.FocusEvent('focus', { bubbles: true }));
assert.equal(scatter.get('#readout').textContent, 'Beta — Q3 (100, 0)');
console.log(`PASS ${scatterName}: setData path, x/y clamping to 0..100 and focus clamp to first 2`);

const scatterMessageData = { xLabel: 'Effort →', yLabel: 'Impact →', quadrants: ['Do first', 'Schedule', 'Delegate', 'Drop'], points: [
  { label: 'Msg One', x: 75, y: 25 },
  { label: 'Msg Two', x: 25, y: 75 },
] };
scatter.message({ type: 'uiw-data', data: scatterMessageData });
assert.equal(scatter.get('.chart-visual').getAttribute('aria-label'), 'Quadrant scatter, 2 points, 0 focus');
assert(scatter.get('.uiw-data-table').textContent.includes('Msg Two'));
assert(scatter.get('.uiw-data-table').textContent.includes('Delegate'));
console.log(`PASS ${scatterName}: uiw-data postMessage uses the same applyData path`);

const retainedScatter = scatter.signature();
const invalidScatter = [
  { xLabel: 'E', yLabel: 'I', quadrants: ['A', 'B', 'C', 'D'], points: Array.from({ length: 41 }, (_, index) => ({ label: `P${index}`, x: 1, y: 1 })) },
  { xLabel: 'E', yLabel: 'I', quadrants: ['A', 'B', 'C'], points: [] },
  { xLabel: 'E', yLabel: 'I', quadrants: ['A', 'B', 'C', 4], points: [] },
  { xLabel: 'E', yLabel: 'I', quadrants: ['A', 'B', 'C', 'D'], points: [{ label: 'Bad', x: '5', y: 5 }] },
  { xLabel: 'E', yLabel: 'I', quadrants: ['A', 'B', 'C', 'D'], points: [{ label: 'Bad', x: 5, y: NaN }] },
  { xLabel: 'E', quadrants: ['A', 'B', 'C', 'D'], points: [] },
  null,
];
for (const payload of invalidScatter) {
  assert.doesNotThrow(() => scatter.w.scatterRoot.__uiwChart.setData(payload));
  assert.equal(scatter.signature(), retainedScatter);
}
scatter.message({ type: 'uiw-data', data: invalidScatter[0] });
assert.equal(scatter.signature(), retainedScatter);
console.log(`PASS ${scatterName}: over-cap, wrong-type, NaN, bad quadrants and null payload retention`);

assert.equal(scatter.w.scatterRoot.__uiwChart.setData({ xLabel: 'E', yLabel: 'I', quadrants: ['A', 'B', 'C', 'D'], points: [] }), true);
assert.equal(scatter.get('.empty-state').textContent, 'No data');
assert.equal(scatter.get('.empty-state').hidden, false);
assert.equal(scatter.get('.chart-visual').getAttribute('aria-label'), 'Quadrant scatter, no data');
assert.equal(scatter.get('.uiw-data-table').querySelectorAll('tbody tr').length, 0);
console.log(`PASS ${scatterName}: empty points array renders the valid empty state`);

const scatterMaxData = { xLabel: 'E', yLabel: 'I', quadrants: ['A', 'B', 'C', 'D'], points: Array.from({ length: 40 }, (_, index) => ({ label: `Point ${index + 1}`, x: (index * 37) % 101, y: (index * 53) % 101, focus: index < 3 })) };
assert.equal(scatter.w.scatterRoot.__uiwChart.setData(scatterMaxData), true);
assert.equal(scatter.get('.scatter-svg').querySelectorAll('.point-focus').length, 2);
const scatterSvgCount = scatter.svgCount();
assert(scatterSvgCount <= 160, `SVG descendants ${scatterSvgCount} exceed svgBudget`);
console.log(`PASS ${scatterName}: max-CAPS render within SVG budget ${scatterSvgCount}/160`);

scatter.w.scatterRoot.__uiwChart.setData(scatterApiData);
const scatterTargets = scatter.get('.scatter-targets').querySelectorAll('[data-point]');
scatterTargets[0].dispatchEvent(new scatter.w.FocusEvent('focus', { bubbles: true }));
scatterTargets[2].dispatchEvent(new scatter.w.FocusEvent('focus', { bubbles: true }));
scatter.runTimers();
scatter.runFrames();
assert.equal(scatter.get('#live').textContent, 'Gamma — Q4 (10, 10)');
scatter.get('.theme-button[data-theme-choice="nord"]').dispatchEvent(new scatter.w.MouseEvent('click', { bubbles: true }));
assert.equal(scatter.d.documentElement.dataset.theme, 'nord');
assert.equal(scatter.get('.theme-button[data-theme-choice="nord"]').getAttribute('aria-pressed'), 'true');
scatter.message({ type: 'uiw-theme', theme: 'dracula' });
assert.equal(scatter.d.documentElement.dataset.theme, 'dracula');
for (const at of scatterCoverage.sites) assert(scatterCoverage.seen.has(at), `selector at ${at} was not exercised`);
assert.deepEqual([...scatterCoverage.seen].sort((a, b) => a - b), scatterCoverage.sites);
console.log(`PASS ${scatterName}: settled announcement and ${scatterCoverage.sites.length} selector call sites`);
await scatter.close();
console.log('Browser-level pixel contrast, frame sampling and real-browser focus order remain for audit; happy-dom does not render pixels.');

// Deterministic happy-dom checks for Charts & Diagrams item #62.
const flowName = 'flow-diagram-card';
const flowHtml = read(`components/${flowName}/index.html`);
const flowReadme = read(`components/${flowName}/README.md`);
const flowScript = flowHtml.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(flowScript);
assert(flowHtml.startsWith('<!--'));
assert(flowHtml.includes(tokens));
assert.equal(flowHtml.match(/<title>(.*?)<\/title>/)[1], `${flowName} · UIWhiz`);
assert(Buffer.byteLength(flowHtml) <= 30720);
assert.deepEqual(readdirSync(new URL(`components/${flowName}`, root)).sort(), ['README.md', 'index.html']);
assert(!/\.on[a-z]+\s*=|\son[a-z]+\s*=/i.test(flowHtml));
assert(!/outline\s*:\s*(?:none|0)\b/i.test(flowHtml));
assert(!/<output\b|role=["']status["']/i.test(flowHtml));
assert.equal((flowHtml.match(/aria-live=/g) || []).length, 1);
const flowUsedTokens = [...new Set(flowHtml.replace(tokens, '').replace(/<!--([\s\S]*?)-->/, '').match(/--uiw-[a-z0-9-]+/g))].sort();
const flowDocumentedTokens = [...flowReadme.split('## Design tokens')[1].split('## Data contract')[0].matchAll(/`(--uiw-[a-z0-9-]+)`/g)].map(match => match[1]).sort();
assert.deepEqual(flowDocumentedTokens, flowUsedTokens);
const flowParams = JSON.parse(flowHtml.match(/id="uiw-params">([\s\S]*?)<\/script>/)[1]);
assert.deepEqual(flowParams, [
  { var: '--uiw-accent', label: 'Focus node color', type: 'color', default: 'theme' },
  { var: '--uiw-accent-2', label: 'Focus node 2 color', type: 'color', default: 'theme' },
  { var: '--uiw-radius-lg', label: 'Node corner radius', type: 'range', min: 8, max: 28, step: 1, default: 'theme' },
  { var: '--uiw-duration', label: 'Entrance duration', type: 'select', options: ['.2s', '.35s', '.6s'], default: '.35s' },
]);
const flowHeader = flowHtml.match(/<!--([\s\S]*?)-->/)[1];
for (const param of flowParams) {
  assert(flowHeader.includes(param.var));
  assert(flowHtml.replace(tokens, '').includes(param.var));
}
const flowCapsSource = flowScript.match(/const\s+CAPS\s*=\s*\{([\s\S]*?)\};/)[1];
assert.deepEqual(Object.fromEntries(flowCapsSource.split(',').map(entry => entry.trim().split(':').map(value => value.trim()))), {
  maxNodes: '12', maxEdges: '16', maxFocus: '2', maxLayers: '4', maxActors: '6', maxMessages: '10', svgBudget: '220',
});
for (const key of ['maxNodes', 'maxEdges', 'maxFocus', 'maxLayers', 'maxActors', 'maxMessages']) assert(flowScript.includes(`CAPS.${key}`), `clamping does not read CAPS.${key}`);
assert(flowScript.includes('function applyData'));
assert(flowScript.includes('__uiwChart') && flowScript.includes('setData'));
assert(flowScript.includes('uiw-data'));
console.log(`PASS ${flowName}: syntax, embedded tokens, title, size, files, params and CAPS`);

const flowCoverage = { sites: [...flowScript.matchAll(/\.querySelector(?:All)?\(/g)].map(match => match.index), seen: new Set() };
function flowHarness() {
  const w = new Window({ settings: { disableCSSFileLoading: true, disableJavaScriptFileLoading: true, disableJavaScriptEvaluation: true } });
  const d = w.document;
  d.write(flowHtml.replace(/<script>([\s\S]*?)<\/script>/g, ''));
  let now = 0, id = 0;
  const rafs = new Map(), timers = new Map();
  Object.defineProperty(w.performance, 'now', { value: () => now, configurable: true });
  w.requestAnimationFrame = callback => { const token = ++id; rafs.set(token, callback); return token; };
  w.cancelAnimationFrame = token => rafs.delete(token);
  w.setTimeout = (callback, delay = 0) => { const token = ++id; timers.set(token, { callback, at: now + delay }); return token; };
  w.clearTimeout = token => timers.delete(token);
  w.Element.prototype.getAnimations = () => [];
  w.__flowSelectorSite = (at, selector) => { flowCoverage.seen.add(at); return selector; };
  const instrumented = flowScript.replace(/\.querySelector(All)?\(([^)]*)\)/g, (match, all, selector, at) => `.querySelector${all || ''}(__flowSelectorSite(${at},${selector}))`);
  w.eval(instrumented + ';window.flowRoot=chart;');
  const get = selector => d.querySelector(selector);
  const runFrames = () => { const pending = [...rafs.values()]; rafs.clear(); pending.forEach(callback => callback(now)); };
  const runTimers = () => { now += 20; for (const [token, timer] of [...timers]) if (timer.at <= now) { timers.delete(token); timer.callback(); } };
  const message = data => w.dispatchEvent(new w.MessageEvent('message', { data }));
  const signature = () => JSON.stringify({ visual: get('.diagram-svg').innerHTML, targets: get('.diagram-targets').innerHTML, table: get('.uiw-data-table').textContent, label: get('.chart-visual').getAttribute('aria-label') });
  const svgCount = () => get('.diagram-svg').querySelectorAll('*').length + get('.diagram-targets').querySelectorAll('*').length;
  return { w, d, get, message, runFrames, runTimers, signature, svgCount, close: () => w.happyDOM.abort() };
}
const flow = flowHarness();
const flowInitial = JSON.parse(flow.get('#uiw-data').textContent);
assert.equal(flow.get('.chart-visual').getAttribute('aria-label'), 'Flow diagram, layers layout, 7 of 7 nodes, 6 of 6 edges, 2 focus');
assert.equal(flow.get('.diagram-targets').querySelectorAll('[data-node]').length, 7);
assert(flow.get('.uiw-data-table').textContent.includes('Web App'));
assert(flow.get('.uiw-data-table').textContent.includes('HTTPS'));
assert(flow.get('.uiw-data-table').textContent.includes('Web App → API Gateway'));
console.log(`PASS ${flowName}: JSON-block initial render, summary and mirrored table`);

flow.get('.layout-button[data-layout="flow"]').dispatchEvent(new flow.w.MouseEvent('click', { bubbles: true }));
assert.equal(flow.get('.chart-visual').getAttribute('aria-label'), 'Flow diagram, flow layout, 7 of 7 nodes, 6 of 6 edges, 2 focus');
assert.equal(flow.get('.diagram-targets').querySelectorAll('[data-node]').length, 7);
flow.get('.layout-button[data-layout="sequence"]').dispatchEvent(new flow.w.MouseEvent('click', { bubbles: true }));
assert.equal(flow.get('.chart-visual').getAttribute('aria-label'), 'Flow diagram, sequence layout, 6 of 7 nodes, 5 of 6 edges, 0 focus; 2 more truncated');
assert.equal(flow.get('.diagram-targets').querySelectorAll('[data-node]').length, 6);
assert(flow.get('.diagram-svg').textContent.includes('+2 more'));
{
  const boxes = [...flow.get('.diagram-targets').querySelectorAll('[data-node]')].map(t => ({ x: Number(t.getAttribute('x')), w: Number(t.getAttribute('width')) }));
  for (let i = 1; i < boxes.length; i++) assert(boxes[i].x >= boxes[i - 1].x + boxes[i - 1].w, 'sequence actor boxes must be disjoint (62-A1)');
}
console.log(`PASS ${flowName}: toolbar layout switch re-renders one dataset across flow and sequence (actor cap + placeholder)`);

flow.get('#seq-demo').dispatchEvent(new flow.w.MouseEvent('click', { bubbles: true }));
assert.equal(flow.get('.chart-visual').getAttribute('aria-label'), 'Flow diagram, sequence layout, 4 of 4 nodes, 6 of 6 edges, 0 focus');
assert.equal(flow.get('.diagram-targets').querySelectorAll('[data-node]').length, 4);
assert(flow.get('.uiw-data-table').textContent.includes('JSON reply'));
assert(flow.get('.uiw-data-table').textContent.includes('Client → Web App'));
flow.get('.layout-button[data-layout="layers"]').dispatchEvent(new flow.w.MouseEvent('click', { bubbles: true }));
assert.equal(flow.get('.chart-visual').getAttribute('aria-label'), 'Flow diagram, layers layout, 4 of 4 nodes, 6 of 6 edges, 0 focus');
console.log(`PASS ${flowName}: sequence demo dataset through the same applyData path`);

const cycleData = { layout: 'flow', nodes: [{ id: 'a', label: 'Alpha', layer: 0 }, { id: 'b', label: 'Beta', layer: 1 }], edges: [{ from: 'a', to: 'b' }, { from: 'b', to: 'a' }] };
assert.equal(flow.w.flowRoot.__uiwChart.setData(cycleData), true);
assert(flow.get('.chart-visual').getAttribute('aria-label').includes('cycle detected, shown as layers'));
assert.equal(flow.get('.diagram-targets').querySelectorAll('[data-node]').length, 2);
console.log(`PASS ${flowName}: flow cycle falls back to layers and notes it in the summary`);

const stressData = {
  layout: 'layers',
  nodes: Array.from({ length: 15 }, (_, i) => ({ id: `n${i + 1}`, label: i === 2 ? 'Extremely long node label' : `Service node ${i + 1}`, layer: i % 4, focus: i < 3 })),
  edges: Array.from({ length: 20 }, (_, i) => ({ from: `n${(i % 15) + 1}`, to: `n${((i + 1) % 15) + 1}`, label: i % 3 === 0 ? 'verylongedgelabel' : undefined })),
};
assert.equal(flow.w.flowRoot.__uiwChart.setData(stressData), true);
assert.equal(flow.get('.chart-visual').getAttribute('aria-label'), 'Flow diagram, layers layout, 12 of 15 nodes, 16 of 20 edges, 2 focus; 7 more truncated');
assert(flow.get('.diagram-svg').textContent.includes('+7 more'));
assert(flow.get('.diagram-svg').textContent.includes('Extremely lon…'));
assert(flow.get('.diagram-svg').textContent.includes('verylonge…'));
const longTarget = flow.get('.diagram-targets').querySelector('[data-node="n3"]');
assert.equal(longTarget.getAttribute('aria-label'), 'Extremely long node label — layer 2');
assert(flow.get('.uiw-data-table').textContent.includes('Service node 15'));
assert(flow.get('.uiw-data-table').textContent.includes('verylongedgelabel'));
const flowSvgCount = flow.svgCount();
assert(flowSvgCount <= 220, `SVG descendants ${flowSvgCount} exceed svgBudget`);
console.log(`PASS ${flowName}: over-budget truncation, placeholder, label truncation and ${flowSvgCount}/220 SVG budget`);

const wideLayer = { layout: 'layers', nodes: Array.from({ length: 12 }, (_, i) => ({ id: `w${i}`, label: `Wide ${i}`, layer: 0 })), edges: [] };
assert.equal(flow.w.flowRoot.__uiwChart.setData(wideLayer), true);
{
  const boxes = [...flow.get('.diagram-targets').querySelectorAll('[data-node]')].map(t => ({ x: Number(t.getAttribute('x')), y: Number(t.getAttribute('y')), w: Number(t.getAttribute('width')) }));
  assert.equal(boxes.length, 12);
  for (const box of boxes) assert(box.x >= 0 && box.x + box.w <= 620, 'wide layer rows must stay inside the viewBox');
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) assert(boxes[i].y !== boxes[j].y || boxes[i].x + boxes[i].w <= boxes[j].x || boxes[j].x + boxes[j].w <= boxes[i].x, 'same-row boxes must be disjoint');
}
console.log(`PASS ${flowName}: a 12-node single layer wraps into rows inside the viewBox`);

const dupData = { layout: 'layers', nodes: [{ id: 'a', label: 'First' }, { id: 'a', label: 'Second' }], edges: [] };
assert.equal(flow.w.flowRoot.__uiwChart.setData(dupData), true);
assert.equal(flow.get('.diagram-targets').querySelectorAll('[data-node]').length, 1);
assert(flow.get('.uiw-data-table').textContent.includes('First'));
assert(!flow.get('.uiw-data-table').textContent.includes('Second'));
const clampData = { layout: 'layers', nodes: [{ id: 'hi', label: 'High', layer: 9 }, { id: 'lo', label: 'Low', layer: -1 }], edges: [] };
assert.equal(flow.w.flowRoot.__uiwChart.setData(clampData), true);
assert(flow.get('.uiw-data-table').textContent.includes('layer 3'));
assert(flow.get('.uiw-data-table').textContent.includes('layer 0'));
const skipData = { layout: 'layers', nodes: [{ id: 'a', label: 'Top', layer: 0 }, { id: 'b', label: 'Mid', layer: 1 }, { id: 'c', label: 'Deep', layer: 2 }], edges: [{ from: 'a', to: 'c' }] };
assert.equal(flow.w.flowRoot.__uiwChart.setData(skipData), true);
assert(flow.get('.diagram-svg').innerHTML.includes('H 608'), 'skip-row edge must route through the right channel');
const msgCapData = { layout: 'sequence', nodes: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], edges: Array.from({ length: 12 }, (_, i) => ({ from: 'a', to: 'b', label: `m${i}` })) };
assert.equal(flow.w.flowRoot.__uiwChart.setData(msgCapData), true);
assert.equal(flow.get('.chart-visual').getAttribute('aria-label'), 'Flow diagram, sequence layout, 2 of 2 nodes, 10 of 12 edges, 0 focus; 2 more truncated');
assert.equal(flow.get('.diagram-svg').querySelectorAll('.edge-path').length, 10);
console.log(`PASS ${flowName}: duplicate-id first-wins, layer clamp, skip-row channel routing and sequence message cap`);

const ghostData = { layout: 'layers', nodes: [{ id: 'a', label: 'Solo' }], edges: [{ from: 'a', to: 'ghost' }] };
assert.equal(flow.w.flowRoot.__uiwChart.setData(ghostData), true);
assert.equal(flow.get('.chart-visual').getAttribute('aria-label'), 'Flow diagram, layers layout, 1 of 1 nodes, 0 of 0 edges, 0 focus');
console.log(`PASS ${flowName}: edges referencing unknown nodes are dropped`);

const retainedFlow = flow.signature();
const invalidFlow = [
  { layout: 'bogus', nodes: [], edges: [] },
  { layout: 'layers', nodes: 'x', edges: [] },
  { layout: 'layers', nodes: [{ id: 1, label: 'X' }], edges: [] },
  { layout: 'layers', nodes: [{ id: 'a' }], edges: [] },
  { layout: 'layers', nodes: [{ id: 'a', label: 'A' }], edges: [{ from: 'a', to: 5 }] },
  { nodes: [], edges: [] },
  null,
];
for (const payload of invalidFlow) {
  assert.doesNotThrow(() => flow.w.flowRoot.__uiwChart.setData(payload));
  assert.equal(flow.signature(), retainedFlow);
}
flow.message({ type: 'uiw-data', data: invalidFlow[0] });
assert.equal(flow.signature(), retainedFlow);
console.log(`PASS ${flowName}: illegal payloads retain the last valid rendered frame without throwing`);

assert.equal(flow.w.flowRoot.__uiwChart.setData({ layout: 'layers', nodes: [], edges: [] }), true);
assert.equal(flow.get('.empty-state').textContent, 'No data');
assert.equal(flow.get('.empty-state').hidden, false);
assert.equal(flow.get('.chart-visual').getAttribute('aria-label'), 'Flow diagram, no data');
assert.equal(flow.get('.uiw-data-table').querySelectorAll('tbody tr').length, 0);
console.log(`PASS ${flowName}: empty nodes array renders the valid empty state`);

assert.equal(flow.w.flowRoot.__uiwChart.setData(flowInitial), true);
const flowTargets = flow.get('.diagram-targets').querySelectorAll('[data-node]');
flowTargets[0].dispatchEvent(new flow.w.MouseEvent('mouseenter', { bubbles: true }));
assert.equal(flow.get('#readout').textContent, 'Web App — focus, layer 0');
flowTargets[1].dispatchEvent(new flow.w.FocusEvent('focus', { bubbles: true }));
assert.equal(flow.get('#readout').textContent, 'Mobile App — layer 0');
flow.runTimers();
flow.runFrames();
assert.equal(flow.get('#live').textContent, 'Mobile App — layer 0');
flow.get('.theme-button[data-theme-choice="nord"]').dispatchEvent(new flow.w.MouseEvent('click', { bubbles: true }));
assert.equal(flow.d.documentElement.dataset.theme, 'nord');
flow.message({ type: 'uiw-theme', theme: 'dracula' });
assert.equal(flow.d.documentElement.dataset.theme, 'dracula');
flow.get('#stress').dispatchEvent(new flow.w.Event('change', { bubbles: true }));
assert.equal(flow.get('.chart-visual').getAttribute('aria-label'), 'Flow diagram, layers layout, 7 of 7 nodes, 6 of 6 edges, 2 focus');
for (const at of flowCoverage.sites) assert(flowCoverage.seen.has(at), `selector at ${at} was not exercised`);
assert.deepEqual([...flowCoverage.seen].sort((a, b) => a - b), flowCoverage.sites);
console.log(`PASS ${flowName}: hover/focus readout parity, settled announcement and ${flowCoverage.sites.length} selector call sites`);
await flow.close();
console.log('Browser-level pixel contrast, frame sampling and real-browser focus order remain for audit; happy-dom does not render pixels.');

console.log('ALL DETERMINISTIC CHECKS PASS');
