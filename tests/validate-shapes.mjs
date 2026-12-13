#!/usr/bin/env node
/* UIWhiz Special Shapes validator extension — zero deps.
   Supplements tests/validate-component.mjs for the 12 special-shapes items (#49–#60).
   Checks: header series/shape lines, expected category/tier per item, <=30KB size cap,
   README originality statement for items whose competitor form is unverified.
   Usage: node tests/validate-shapes.mjs [<slug> ...]  (default: all 12) */
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const EXPECTED = {
  'orbit-ring-deck':      { n: 49, shape: 'S1', category: 'cards-containers',     tier: 'pro',  originality: false },
  'voxel-wave-field':     { n: 50, shape: 'S2', category: 'backgrounds-lighting', tier: 'pro',  originality: false },
  'helix-steps':          { n: 51, shape: 'S3', category: 'navigation-menus',     tier: 'pro',  originality: false },
  'glass-keys-grid':      { n: 52, shape: 'P3', category: 'cards-containers',     tier: 'free', originality: false },
  'gravity-well-field':   { n: 53, shape: 'P1', category: 'backgrounds-lighting', tier: 'pro',  originality: true },
  'metaball-ink-reveal':  { n: 54, shape: 'P2', category: 'cards-containers',     tier: 'pro',  originality: true },
  'pixel-dissolve-card':  { n: 55, shape: 'G2', category: 'cards-containers',     tier: 'free', originality: false },
  'point-cloud-morph':    { n: 56, shape: 'G3', category: 'backgrounds-lighting', tier: 'pro',  originality: true },
  'generating-orb':       { n: 57, shape: 'G1', category: 'agent-interface',      tier: 'pro',  originality: true },
  'agent-orbit-console':  { n: 58, shape: 'N1', category: 'agent-interface',      tier: 'pro',  originality: true },
  'waveform-composer':    { n: 59, shape: 'N2', category: 'agent-interface',      tier: 'pro',  originality: true },
  'liquid-quota-gauge':   { n: 60, shape: 'N3', category: 'agent-interface',      tier: 'pro',  originality: true },
};
let fail = 0;
const err = (slug, msg) => { console.log(`FAIL ${slug}: ${msg}`); fail++; };
const ok = (slug, msg) => console.log(`ok   ${slug}: ${msg}`);

const slugs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(EXPECTED);
for (const slug of slugs) {
  const exp = EXPECTED[slug];
  if (!exp) { err(slug, 'not a special-shapes slug'); continue; }
  const dir = join(ROOT, 'components', slug);
  const htmlPath = join(dir, 'index.html');
  const readmePath = join(dir, 'README.md');
  if (!existsSync(htmlPath)) { err(slug, 'index.html missing'); continue; }
  const html = readFileSync(htmlPath, 'utf8');
  const readme = existsSync(readmePath) ? readFileSync(readmePath, 'utf8') : '';
  const head = (html.match(/<!--([\s\S]*?)-->/) || [])[1] || '';
  if (!/series:\s*special-shapes/.test(head)) err(slug, 'header missing "series: special-shapes"');
  if (!new RegExp(`shape:\\s*${exp.shape}\\b`).test(head)) err(slug, `header missing/wrong "shape: ${exp.shape}"`);
  if (!new RegExp(`category:\\s*${exp.category}\\b`).test(head)) err(slug, `header category != ${exp.category}`);
  if (!new RegExp(`tier:\\s*${exp.tier}\\b`).test(head)) err(slug, `header tier != ${exp.tier}`);
  const size = statSync(htmlPath).size;
  if (size > 30 * 1024) err(slug, `index.html ${size} B exceeds 30 KB cap`);
  else ok(slug, `size ${size} B within 30 KB cap`);
  if (exp.originality && !/original/i.test(readme)) err(slug, 'README missing originality statement (unverified competitor form)');
  if (!fail) ok(slug, `#${exp.n} ${exp.shape} shapes checks pass`);
}
console.log(fail ? `\n${fail} FAILURES` : '\nALL PASS');
process.exit(fail ? 1 : 0);
