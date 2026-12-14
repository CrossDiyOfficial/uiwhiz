#!/usr/bin/env node
import { fileURLToPath } from 'node:url';
/* UIWhiz theme-pack validator — zero deps.
   Supplements tests/validate-component.mjs for holiday theme packs in
   themes/<slug>/ (Christmas paradigm: tokens + overlay + demo + README).
   Checks per pack:
   - <slug>-tokens.css, <slug>-overlay.js, demo.html, README.md exist
   - tokens: :root[data-theme="<slug>"] block defines all 10 core --uiw-*
     tokens; --uiw-text and --uiw-text-muted vs --uiw-bg contrast >= 4.5
   - overlay: exposes window.<API> with enable/disable/toggle/isEnabled;
     carries the house compliance literals (prefers-reduced-motion,
     aria-hidden, saveData, hardwareConcurrency, pointer-events: none,
     visibilitychange); zero external requests; size <= 12 KB
   - demo.html wears data-theme="<slug>" and references tokens + overlay
   - themes/holidays.json has an entry for the pack (and vice versa), with
     cultures, a date rule, 2026-2028 dates and an enable window
   Usage: node tests/validate-themes.mjs [<slug> ...]  (default: all packs) */
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const CORE_TOKENS = ['--uiw-bg', '--uiw-surface', '--uiw-surface-2', '--uiw-text', '--uiw-text-muted', '--uiw-border', '--uiw-accent', '--uiw-accent-2', '--uiw-success', '--uiw-error'];
const OVERLAY_CAP = 12 * 1024;
let fail = 0, checks = 0;
const err = (slug, msg) => { console.log(`FAIL ${slug}: ${msg}`); fail++; checks++; };
const ok = (slug, msg) => { console.log(`ok   ${slug}: ${msg}`); checks++; };

function lum(hex) {
  const c = hex.replace('#', '');
  const v = [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16) / 255)
    .map(s => s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const themesDir = join(ROOT, 'themes');
const allSlugs = readdirSync(themesDir, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name).sort();
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : allSlugs;

let calendar = null;
try { calendar = JSON.parse(readFileSync(join(themesDir, 'holidays.json'), 'utf8')); }
catch (e) { err('holidays.json', 'missing or unparseable: ' + e.message); }
const calBySlug = new Map((calendar?.packs || []).map(p => [p.slug, p]));

for (const slug of slugs) {
  const dir = join(themesDir, slug);
  const tokensPath = join(dir, slug + '-tokens.css');
  const overlayPath = join(dir, slug + '-overlay.js');
  const demoPath = join(dir, 'demo.html');
  const readmePath = join(dir, 'README.md');
  for (const [path, label] of [[tokensPath, 'tokens.css'], [overlayPath, 'overlay.js'], [demoPath, 'demo.html'], [readmePath, 'README.md']]) {
    if (!existsSync(path)) err(slug, label + ' missing');
  }
  if (!existsSync(tokensPath) || !existsSync(overlayPath)) continue;

  // --- tokens ---
  const css = readFileSync(tokensPath, 'utf8');
  const block = (css.match(new RegExp(':root\\[data-theme="' + slug + '"\\]\\s*\\{([\\s\\S]*?)\\n\\}')) || [])[1] || '';
  if (!block) { err(slug, 'tokens: data-theme block missing'); }
  else {
    const vars = {};
    for (const m of block.matchAll(/(--uiw-[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) vars[m[1]] = m[2];
    const missing = CORE_TOKENS.filter(t => !vars[t]);
    if (missing.length) err(slug, 'tokens: core tokens missing: ' + missing.join(', '));
    else ok(slug, 'tokens: all 10 core tokens defined');
    if (vars['--uiw-bg'] && vars['--uiw-text'] && vars['--uiw-text-muted']) {
      const rt = ratio(vars['--uiw-text'], vars['--uiw-bg']);
      const rm = ratio(vars['--uiw-text-muted'], vars['--uiw-bg']);
      if (rt >= 4.5 && rm >= 4.5) ok(slug, `tokens: contrast text ${rt.toFixed(1)}:1, muted ${rm.toFixed(1)}:1 >= 4.5`);
      else err(slug, `tokens: contrast below 4.5 (text ${rt.toFixed(2)}, muted ${rm.toFixed(2)})`);
    }
    if (/https?:\/\//.test(css)) err(slug, 'tokens: external URL present');
  }

  // --- overlay ---
  const js = readFileSync(overlayPath, 'utf8');
  const size = statSync(overlayPath).size;
  if (size > OVERLAY_CAP) err(slug, `overlay: ${size} bytes exceeds ${OVERLAY_CAP} cap`);
  else ok(slug, `overlay: ${size} bytes within cap`);
  const entry = calBySlug.get(slug);
  const api = entry?.api || null;
  if (api) {
    if (js.includes('window.' + api) && js.includes('enable') && js.includes('disable') && js.includes('toggle') && js.includes('isEnabled')) ok(slug, 'overlay: window.' + api + ' API complete');
    else err(slug, 'overlay: window.' + api + ' API incomplete');
  }
  const literals = ['prefers-reduced-motion', 'aria-hidden', 'saveData', 'hardwareConcurrency', 'pointer-events: none', 'visibilitychange', 'requestAnimationFrame'];
  const missingLit = literals.filter(l => !js.includes(l));
  if (missingLit.length) err(slug, 'overlay: compliance literals missing: ' + missingLit.join(', '));
  else ok(slug, 'overlay: reduced-motion / aria-hidden / saver / low-end gates present');
  const noComments = js.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  if (/https?:\/\/|fetch\(|XMLHttpRequest|import\(/.test(noComments)) err(slug, 'overlay: external request machinery present');
  else ok(slug, 'overlay: zero external requests');

  // --- demo ---
  if (existsSync(demoPath)) {
    const demo = readFileSync(demoPath, 'utf8');
    if (demo.includes('data-theme="' + slug + '"') && demo.includes(slug + '-tokens.css') && demo.includes(slug + '-overlay.js')) ok(slug, 'demo: wears the skin, loads tokens + overlay');
    else err(slug, 'demo: missing data-theme / tokens / overlay reference');
  }

  // --- calendar ---
  if (!entry) err(slug, 'calendar: no holidays.json entry');
  else {
    const c = entry.calendar || {};
    const datesOk = c.dates && ['2026', '2027', '2028'].every(y => typeof c.dates[y] === 'string' && c.dates[y].length > 0);
    if (Array.isArray(entry.cultures) && entry.cultures.length && c.rule && datesOk && c.window && Number.isInteger(c.window.before) && Number.isInteger(c.window.after)) ok(slug, 'calendar: cultures, rule, 2026-2028 dates, window present');
    else err(slug, 'calendar: entry incomplete (cultures/rule/dates/window)');
    if (entry.files?.tokens !== 'themes/' + slug + '/' + slug + '-tokens.css' || entry.files?.overlay !== 'themes/' + slug + '/' + slug + '-overlay.js') err(slug, 'calendar: files paths do not match pack layout');
  }
}

// calendar entries without a pack directory are an error too
for (const slug of calBySlug.keys()) {
  if (!allSlugs.includes(slug)) err(slug, 'calendar: entry has no themes/<slug>/ directory');
}

console.log(fail ? `\n${fail} FAIL out of ${checks} checks` : `\nALL PASS (${checks} checks)`);
process.exit(fail ? 1 : 0);
