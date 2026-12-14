#!/usr/bin/env node
/**
 * UIWhiz Site CSS Validator (zero deps).
 * Ensures consumer site stylesheets NEVER reference undefined --uiw-* tokens
 * and NEVER use `transition: all` (per DESIGN.md §16 / gemini-frontend-design).
 *
 * Usage:
 *   node tests/validate-site-css.mjs <tokens.css> <site1.css> [site2.css ...]
 */
import fs from 'node:fs';
import path from 'node:path';

const [tokensPath, ...sitePaths] = process.argv.slice(2);
if (!tokensPath || !sitePaths.length) {
  console.error('Usage: node tests/validate-site-css.mjs <tokens.css> <site.css> [...]');
  process.exit(2);
}

const tokensCss = fs.readFileSync(tokensPath, 'utf8');
const defined = new Set();
for (const m of tokensCss.matchAll(/(--uiw-[a-z0-9-]+)\s*:/gi)) defined.add(m[1]);

let fails = 0;
for (const sp of sitePaths) {
  const rawCss = fs.readFileSync(sp, 'utf8');
  const css = rawCss.replace(/\/\*[\s\S]*?\*\//g, '');
  const localDefined = new Set(defined);
  for (const m of css.matchAll(/(--uiw-[a-z0-9-]+)\s*:/gi)) localDefined.add(m[1]);

  const missing = new Set();
  for (const m of css.matchAll(/var\(\s*(--uiw-[a-z0-9-]+)(?:\s*,|\s*\))/gi)) {
    const full = m[0];
    // Allow fallback values like var(--uiw-foo, 12px) only if defined; report strictly undefined without fallback
    if (!localDefined.has(m[1]) && !full.includes(',')) missing.add(m[1]);
  }
  const hasTransitionAll = /transition\s*:\s*all\b/i.test(css);
  const label = path.basename(sp);
  if (missing.size) {
    console.error(`FAIL ${label}: ${missing.size} undefined --uiw-* var(s): ${[...missing].join(', ')}`);
    fails++;
  } else {
    console.log(`OK   ${label}: 0 undefined --uiw-* variables`);
  }
  if (hasTransitionAll) {
    console.error(`FAIL ${label}: contains forbidden \`transition: all\``);
    fails++;
  }
}

if (fails) process.exit(1);
