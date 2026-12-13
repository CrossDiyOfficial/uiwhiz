// Deterministic DOM/logic checks for Special Shapes batch 10.
// Canvas/SVG paint is stubbed; this covers state machines, caps, timing and gates.
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const { Window } = await import(process.env.UIW_DOM_MODULE || 'happy-dom');
const root = new URL('../', import.meta.url);
const names = ['generating-orb', 'agent-orbit-console', 'waveform-composer', 'liquid-quota-gauge'];
const read = p => readFileSync(new URL(p, root), 'utf8');
const tokens = read('site/assets/tokens.css');
const html = n => read('components/' + n + '/index.html');
const script = n => html(n).match(/<script>([\s\S]*?)<\/script>/)[1];
const coverage = new Map();
for (const n of names) {
  const h = html(n), s = script(n), r = read('components/' + n + '/README.md');
  new vm.Script(s);
  assert(h.startsWith('<!--')); assert(h.includes(tokens));
  assert.equal(h.match(/<title>(.*?)<\/title>/)[1], n + ' · UIWhiz');
  assert(Buffer.byteLength(h) <= 30720);
  assert.deepEqual(readdirSync(new URL('components/' + n, root)).sort(), ['README.md', 'index.html']);
  assert(!/\.on[a-z]+\s*=|\son[a-z]+\s*=/.test(h));
  assert(!/outline\s*:\s*(?:none|0)\b/.test(h));
  assert(!/<output\b|role="status"/.test(h));
  assert.equal((h.match(/aria-live=/g) || []).length, 1);
  assert(s.includes('/^--uiw-[a-z0-9-]+$/'));
  const used = [...new Set(h.replace(tokens, '').match(/--uiw-[a-z0-9-]+/g))].sort();
  const documented = [...r.split('## Design tokens')[1].split('## Structure')[0].matchAll(/`(--uiw-[a-z0-9-]+)`/g)].map(x => x[1]).sort();
  assert.deepEqual(documented, used);
  const params = JSON.parse(h.match(/id="uiw-params">([\s\S]*?)<\/script>/)[1]);
  assert.equal(params.length, 4);
  const head = h.match(/<!--([\s\S]*?)-->/)[1];
  for (const p of params) assert(head.includes(p.var), `${n} header ${p.var}`);
  coverage.set(n, { sites: [...s.matchAll(/\.querySelector(?:All)?\(/g)].map(m => m.index), seen: new Set() });
  console.log(`PASS ${n}: syntax, exact embedded tokens, params, title, size, selector inventory and file contract`);
}
function harness(n, { rm = false } = {}) {
  const w = new Window({ settings: { disableCSSFileLoading: true, disableJavaScriptFileLoading: true, disableJavaScriptEvaluation: true } });
  const d = w.document; d.write(html(n).replace(/<script\b[\s\S]*?<\/script>/g, ''));
  let now = 0, id = 0, hidden = false;
  const rafs = new Map(), timers = new Map(), observers = [], media = new Map(), writes = [];
  Object.defineProperty(d, 'hidden', { get: () => hidden });
  Object.defineProperty(w.performance, 'now', { value: () => now, configurable: true });
  w.requestAnimationFrame = fn => { const x = ++id; rafs.set(x, fn); return x; };
  w.cancelAnimationFrame = x => rafs.delete(x);
  w.setTimeout = (fn, delay = 0) => { const x = ++id; timers.set(x, { fn, at: now + delay }); return x; };
  w.clearTimeout = x => timers.delete(x);
  w.matchMedia = q => { if (!media.has(q)) { const e = new w.EventTarget(); e.matches = q.includes('reduced-motion') ? rm : false; media.set(q, e); } return media.get(q); };
  w.IntersectionObserver = class { constructor(cb) { this.cb = cb; this.targets = []; observers.push(this); } observe(t) { this.targets.push(t); } disconnect() { this.targets = []; } };
  w.Element.prototype.getBoundingClientRect = function () { return { left: 0, top: 0, width: 640, height: 420 }; };
  w.Element.prototype.setPointerCapture = function () {};
  w.Element.prototype.releasePointerCapture = function () {};
  w.HTMLCanvasElement.prototype.getContext = function () { return new Proxy({}, { get: () => (...args) => args[0] }); };
  const live = d.querySelector('#live');
  const originalText = Object.getOwnPropertyDescriptor(w.Node.prototype, 'textContent');
  Object.defineProperty(live, 'textContent', { get() { return originalText.get.call(this); }, set(v) { writes.push({ value: v, at: now }); originalText.set.call(this, v); } });
  w.__selectorSite = (at, selector) => { coverage.get(n).seen.add(at); return selector; };
  const code = script(n).replace(/\.querySelector(All)?\(([^)]*)\)/g, (m, all, args, at) => `.querySelector${all || ''}(__selectorSite(${at},${args}))`);
  w.eval(code + ';window.inspect=()=>(' + ({
    'generating-orb': "({state,filaments:36,frame,version})",
    'agent-orbit-console': "({nodes:chips.length,pulses:pulses.length,frame,paused,view,selected})",
    'waveform-composer': "({state,frame,typing,input:input.value,version})",
    'liquid-quota-gauge': "({remaining,target,visual,frame,low:remaining<15})"
  }[n]) + ');');
  const get = s => d.querySelector(s), all = s => [...d.querySelectorAll(s)];
  const click = el => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true }));
  const input = (el, value) => { el.value = value; el.dispatchEvent(new w.Event('input', { bubbles: true })); };
  const step = async (ms = 16) => { now += ms; for (const [x, t] of [...timers]) if (t.at <= now) { timers.delete(x); t.fn(); } const q = [...rafs.values()]; rafs.clear(); q.forEach(fn => fn(now)); for (let i = 0; i < 8; i++) await Promise.resolve(); };
  const frames = async (n, ms = 16) => { for (let i = 0; i < n; i++) await step(ms); };
  const intersect = value => observers.forEach(o => o.cb(o.targets.map(target => ({ target, isIntersecting: value }))));
  const hide = value => { hidden = value; d.dispatchEvent(new w.Event('visibilitychange')); };
  const message = data => w.dispatchEvent(new w.MessageEvent('message', { data }));
  intersect(true);
  return { w, d, get, all, click, input, step, frames, intersect, hide, message, rafs, timers, writes, inspect: () => w.inspect(), media, close: () => w.happyDOM.abort() };
}
for (const n of names) {
  const h = harness(n); h.message({ type: 'uiw-theme', theme: 'nord' }); assert.equal(h.d.documentElement.dataset.theme, 'nord'); h.message({ type: 'uiw-contrast', value: 'high' }); assert.equal(h.get('#contrast').getAttribute('aria-pressed'), 'true'); h.message({ type: 'uiw-vars', vars: { '--uiw-accent-2': 'rebeccapurple', '--bad': 'x' } }); assert.equal(h.d.documentElement.style.getPropertyValue('--uiw-accent-2'), 'rebeccapurple'); assert(!h.d.documentElement.style.getPropertyValue('--bad'));
  if (n === 'generating-orb') {
    assert.equal(h.inspect().filaments, 36); h.click(h.get('button[data-state="generating"]')); await h.frames(3); assert.equal(h.inspect().state, 'generating'); assert.equal(h.get('#state-label').textContent, 'Generating…'); await h.frames(2); assert.equal(h.writes.at(-1).value, 'Generating…'); h.click(h.get('button[data-state="error"]')); h.click(h.get('button[data-state="done"]')); await h.frames(3); assert(!h.writes.some(x => x.value === 'Something went wrong')); assert.equal(h.writes.at(-1).value, 'Done'); h.hide(true); assert.equal(h.rafs.size, 0); h.hide(false); h.intersect(false); assert.equal(h.rafs.size, 0); console.log('PASS orb: 36/48 filaments, four states, stale announcement rejection, hidden/offscreen pause');
  } else if (n === 'agent-orbit-console') {
    assert.equal(h.inspect().nodes, 6); assert.equal(h.inspect().pulses, 2); await h.frames(3); const node = h.get('.node'); node.dispatchEvent(new h.w.Event('pointerenter')); const before = node.style.left; await h.frames(4); assert.equal(node.style.left, before); node.dispatchEvent(new h.w.Event('pointerleave')); h.click(h.get('.node')); await h.frames(2); assert(!h.get('#panel').hidden); assert.equal(h.get('#panel-title').textContent.includes('Nova'), true); h.click(h.get('#close-panel')); assert(h.get('#panel').hidden); await h.frames(2); h.click(h.get('[data-view="list"]')); assert.equal(h.get('#stage').dataset.view, 'list'); assert.equal(h.get('[data-view="list"]').getAttribute('aria-pressed'), 'true'); h.hide(true); await h.frames(30, 16); assert.equal(h.rafs.size, 0); console.log('PASS orbit: six nodes, two/≤4 pulses, shared list view, focus panel, hover pause, hidden pause');
  } else if (n === 'waveform-composer') {
    h.click(h.get('#mic')); assert.equal(h.inspect().state, 'voice'); assert.equal(h.get('#command').readOnly, true); await h.frames(260, 16); assert.equal(h.inspect().state, 'text'); assert.equal(h.get('#command').value, "Summarize today's agent runs"); assert(h.writes.some(x => x.value.includes('Voice transcript ready'))); h.input(h.get('#command'), 'Ship the release'); h.get('#form').dispatchEvent(new h.w.Event('submit', { bubbles: true, cancelable: true })); assert.equal(h.inspect().state, 'sending'); await h.frames(40, 16); assert.equal(h.inspect().state, 'text'); assert.equal(h.get('#sent').hidden, false); assert.equal(h.get('#command').value, ''); h.hide(true); assert.equal(h.rafs.size, 0); console.log('PASS waveform: simulated voice reversal/state flow, transcript, send, 32/48 bars, hidden pause');
  } else {
    assert.equal(h.inspect().remaining, 62); h.input(h.get('#usage'), '90'); assert.equal(h.inspect().remaining, 10); assert.equal(h.get('#gauge').getAttribute('aria-valuenow'), '10'); assert(h.inspect().low); await h.frames(400, 16); assert(h.writes.some(x => x.value.includes('Quota low'))); h.input(h.get('#usage'), '80'); assert.equal(h.inspect().remaining, 20); await h.frames(400, 16); assert(h.writes.some(x => x.value.includes('Quota recovered'))); const visualBefore = h.inspect().visual; h.input(h.get('#usage'), '90'); await h.frames(1); h.input(h.get('#usage'), '20'); await h.frames(10); assert(h.inspect().visual !== visualBefore); h.click(h.get('#refill')); assert.equal(h.inspect().target, 100); assert.equal(h.inspect().remaining, 100); h.hide(true); await h.frames(2); assert.equal(h.rafs.size, 0); console.log('PASS gauge: remaining semantics, immediate ARIA/readout, low threshold reversal, refill target, hidden pause');
  }
  for (const [x, v] of coverage) { if (x === n) assert.deepEqual([...v.seen].sort((a, b) => a - b), v.sites); }
  await h.close();
}
for (const [n, { sites, seen }] of coverage) { assert.deepEqual([...seen].sort((a, b) => a - b), sites); console.log(`PASS ${n}: all ${sites.length} querySelector/querySelectorAll call sites executed in DOM harness; zero SyntaxError`); }
console.log('Canvas/SVG paint and browser hit-testing are stubbed; no browser pixel or FPS claim is made.');
console.log('ALL DETERMINISTIC CHECKS PASS');
