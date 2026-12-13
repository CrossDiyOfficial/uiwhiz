#!/usr/bin/env node
/* UIWhiz component validator — zero deps.
   Usage: node tests/validate-component.mjs <slug> [<slug> ...]
   Checks per component dir components/<slug>/:
   - index.html + README.md exist
   - header comment carries slug / category / tier / source+license
   - zero external requests (no http(s) refs outside comments, no link/script src/@import/url()/fetch;
     same-document url(#id) fragment refs whitelisted when literal, entity-encoded url( is an evasion FAIL)
   - canonical theme blocks: 7 data-theme sets + data-contrast="high"
   - WCAG contrast >= 4.5 for --uiw-text and --uiw-text-muted vs --uiw-bg in every theme block
   - params JSON block parses, every param has var/label/type
   - postMessage contract handlers present (uiw-theme / uiw-vars)
   - prefers-reduced-motion present
   - category/series values use the legal registry
   - charts-diagrams components: charts series header, file-size limit, uiw-data
     JSON, chart API literals, accessible data table, chart image labeling, exact
     per-slug CAPS limits, and radar color-mix usage
   - promotions components: promotions series header, file-size limit, uiw-data
     JSON (data-driven slugs), and per-slug API/hook literals (countdown timer
     role, modal dialog, coupon clipboard, sponsor-card label/rel/hooks/schedule)
   - README has Parameters + Rebuild Pack 5 sections
   Extended static checks (batch-2 pre-work; static coverage for the three
   batch-1 findings that previously only omp browser audit caught):
   - focus indicator: no `outline: none/0` without an alternative indicator,
     and at least one :focus-visible rule with a visible outline/box-shadow
   - header parameter table: header comment lists every uiw-params var
   - glass pre-checks (files using backdrop-filter: blur): blur-rule
     background must be translucent, a demonstrable backdrop pattern must
     exist (glass-backdrop element or repeating-linear-gradient), and a
     prefers-reduced-transparency fallback with backdrop-filter: none
*/
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const THEMES = ['native-auto', 'glass-tinted', 'monochrome-pro', 'catppuccin', 'nord', 'gruvbox', 'dracula'];
const LEGAL_CATEGORIES = [
  'liquid-glass', 'buttons-toggles', 'cards-containers', 'navigation-menus',
  'inputs-feedback', 'backgrounds-lighting', 'text-animations', 'theme-showcases',
  'agent-interface', 'charts-diagrams', 'promotions', 'mobile-interactions',
];
const LEGAL_SERIES = ['special-shapes', 'charts-diagrams', 'promotions', 'site-essentials', 'ai-agent', 'mobile-interactions', 'glsl-backgrounds', 'enterprise-basics'];
const CHART_CAPS = {
  'editorial-data-chart': { maxCategories: 12, maxSeries: 3, maxPoints: 24, svgBudget: 300 },
  'milestone-timeline': { maxItems: 10, maxCurrent: 1, svgBudget: 140 },
  'radar-compare-chart': { minAxes: 3, maxAxes: 8, maxSeries: 3, svgBudget: 180 },
  'quadrant-scatter-chart': { maxPoints: 40, maxFocus: 2, svgBudget: 160 },
  'flow-diagram-card': { maxNodes: 12, maxEdges: 16, maxFocus: 2, maxLayers: 4, maxActors: 6, maxMessages: 10, svgBudget: 220 },
};
let fail = 0;
const err = (slug, msg) => { console.log(`FAIL ${slug}: ${msg}`); fail++; };
const ok = (slug, msg) => console.log(`ok   ${slug}: ${msg}`);

function lum(hex) {
  const c = hex.replace('#', '');
  const v = [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16) / 255)
    .map(s => s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

function themeVars(css, selectorRe) {
  const m = css.match(selectorRe);
  if (!m) return null;
  const body = m[1];
  const get = name => { const r = body.match(new RegExp(name + ':\\s*(#[0-9a-fA-F]{6})')); return r ? r[1] : null; };
  return { bg: get('--uiw-bg'), text: get('--uiw-text'), muted: get('--uiw-text-muted') };
}

for (const slug of process.argv.slice(2)) {
  const dir = join(ROOT, 'components', slug);
  const htmlPath = join(dir, 'index.html');
  const readmePath = join(dir, 'README.md');
  if (!existsSync(htmlPath)) { err(slug, 'index.html missing'); continue; }
  if (!existsSync(readmePath)) err(slug, 'README.md missing');
  const html = readFileSync(htmlPath, 'utf8');
  const readme = existsSync(readmePath) ? readFileSync(readmePath, 'utf8') : '';

  // header comment
  const head = html.match(/<!--([\s\S]*?)-->/);
  let headerCategory = null;
  let headerSeries = null;
  if (!head) err(slug, 'no header comment');
  else {
    const h = head[1];
    const categoryMatch = h.match(/^\s*category:\s*(\S+)\s*$/im);
    const seriesMatch = h.match(/^\s*series:\s*(\S+)\s*$/im);
    headerCategory = categoryMatch ? categoryMatch[1] : null;
    headerSeries = seriesMatch ? seriesMatch[1] : null;
    if (!h.includes(slug)) err(slug, 'header missing slug');
    if (!/category:/i.test(h)) err(slug, 'header missing category:');
    if (!/tier:\s*(free|pro)/i.test(h)) err(slug, 'header missing tier:');
    if (!/source:/i.test(h) || !/MIT|GSAP|GPL-3.0/i.test(h)) err(slug, 'header missing source/license');
    else ok(slug, 'header comment complete');

    let registryOk = true;
    if (headerCategory && !LEGAL_CATEGORIES.includes(headerCategory)) {
      err(slug, `illegal category: ${headerCategory}`);
      registryOk = false;
    }
    if (headerSeries && !LEGAL_SERIES.includes(headerSeries)) {
      err(slug, `illegal series: ${headerSeries}`);
      registryOk = false;
    }
    if (registryOk) ok(slug, 'category/series registry accepted');
  }

  // charts-diagrams checks
  if (headerCategory === 'charts-diagrams') {
    if (headerSeries !== 'charts-diagrams') err(slug, 'charts category requires series: charts-diagrams');
    else ok(slug, 'charts series header present');

    const fileSize = statSync(htmlPath).size;
    if (fileSize > 30720) err(slug, `index.html exceeds 30720 bytes (${fileSize})`);
    else ok(slug, `index.html size <= 30720 bytes (${fileSize})`);

    const dataBlock = html.match(/<script\b(?=[^>]*\btype\s*=\s*["']application\/json["'])(?=[^>]*\bid\s*=\s*["']uiw-data["'])[^>]*>([\s\S]*?)<\/script>/i);
    if (!dataBlock) err(slug, 'uiw-data JSON block missing');
    else {
      try {
        JSON.parse(dataBlock[1]);
        ok(slug, 'uiw-data JSON block parses');
      } catch (e) { err(slug, `uiw-data JSON parse error: ${e.message}`); }
    }

    if (!html.includes('__uiwChart') || !html.includes('setData')) err(slug, '__uiwChart/setData API literals missing');
    else ok(slug, '__uiwChart/setData API literals present');
    if (!html.includes('uiw-data')) err(slug, 'uiw-data literal missing');
    else ok(slug, 'uiw-data literal present');
    if (!/<table\b[^>]*\buiw-data-table\b/i.test(html)) err(slug, 'uiw-data-table table missing');
    else ok(slug, 'uiw-data-table table present');
    if (!/role\s*=\s*["']img["']/i.test(html) || !/aria-label\s*=/i.test(html)) err(slug, 'role="img" and aria-label missing');
    else ok(slug, 'chart image role and aria-label present');

    const capsMatch = html.match(/const\s+CAPS\s*=\s*\{([\s\S]*?)\};/);
    let parsedCaps = null;
    if (!capsMatch) err(slug, 'CAPS declaration missing');
    else {
      const caps = {};
      let capsMalformed = false;
      for (const entry of capsMatch[1].split(',')) {
        const part = entry.trim();
        if (!part) continue;
        const pair = part.match(/^(?:([A-Za-z_$][\w$]*)|["']([^"']+)["'])\s*:\s*(-?\d+(?:\.\d+)?)$/);
        if (!pair) { capsMalformed = true; break; }
        caps[pair[1] || pair[2]] = Number(pair[3]);
      }
      if (capsMalformed) err(slug, 'CAPS declaration must contain key:number pairs');
      else parsedCaps = caps;
    }
    const expectedCaps = CHART_CAPS[slug];
    if (!expectedCaps) err(slug, 'unknown charts slug');
    else if (parsedCaps) {
      const expectedKeys = Object.keys(expectedCaps).sort();
      const actualKeys = Object.keys(parsedCaps).sort();
      const capsMatchExpected = expectedKeys.length === actualKeys.length &&
        expectedKeys.every((key, index) => key === actualKeys[index] && parsedCaps[key] === expectedCaps[key]);
      if (!capsMatchExpected) err(slug, `CAPS declaration does not match expected limits: ${JSON.stringify(expectedCaps)}`);
      else ok(slug, 'CAPS declaration matches expected limits');
    }

    if (slug === 'radar-compare-chart') {
      if (!html.includes('color-mix(')) err(slug, 'radar chart color-mix( missing');
      else ok(slug, 'radar chart color-mix( present');
    }
  }

  // promotions checks (christmas promo pack #66-#71)
  if (headerCategory === 'promotions') {
    if (headerSeries !== 'promotions') err(slug, 'promotions category requires series: promotions');
    else ok(slug, 'promotions series header present');

    const fileSize = statSync(htmlPath).size;
    if (fileSize > 30720) err(slug, `index.html exceeds 30720 bytes (${fileSize})`);
    else ok(slug, `index.html size <= 30720 bytes (${fileSize})`);

    const promoDataBlock = html.match(/<script\b(?=[^>]*\btype\s*=\s*["']application\/json["'])(?=[^>]*\bid\s*=\s*["']uiw-data["'])[^>]*>([\s\S]*?)<\/script>/i);
    const needData = ['promo-countdown-timer', 'promo-modal', 'coupon-card', 'sponsored-slot-card'].includes(slug);
    if (needData) {
      if (!promoDataBlock) err(slug, 'uiw-data JSON block missing');
      else {
        try { JSON.parse(promoDataBlock[1]); ok(slug, 'uiw-data JSON block parses'); }
        catch (e) { err(slug, `uiw-data JSON parse error: ${e.message}`); }
      }
    }
    const lit = (s, label) => { if (!html.includes(s)) err(slug, `${label} literal missing (${s})`); else ok(slug, `${label} literal present`); };
    if (slug === 'promo-announcement-bar') lit('Dismiss announcement', 'dismiss aria-label');
    if (slug === 'promo-countdown-timer') { lit('__uiwPromo', 'promo API'); lit('role="timer"', 'timer role'); }
    if (slug === 'discount-badge') lit('data-variant', 'variant attribute');
    if (slug === 'promo-modal') { lit('__uiwPromo', 'promo API'); lit('<dialog', 'dialog element'); }
    if (slug === 'coupon-card') { lit('__uiwPromo', 'promo API'); lit('clipboard', 'clipboard copy'); }
    if (slug === 'sponsored-slot-card') {
      lit('__uiwAd', 'ad API'); lit('Sponsored', 'sponsored label');
      lit('sponsored noopener', 'rel sponsored noopener');
      lit('uiw-ad-impression', 'impression hook'); lit('uiw-ad-click', 'click hook');
      lit('startsAt', 'schedule startsAt'); lit('endsAt', 'schedule endsAt');
      lit('IntersectionObserver', 'impression observer');
    }
  }

  // zero external requests: strip comments first
  const stripped = html.replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
  const resourceText = stripped.replace(/\sxmlns=(['"])http:\/\/www\.w3\.org\/2000\/svg\1/g, '');
  if (/https?:\/\//i.test(resourceText)) err(slug, 'external URL found');
  if (/<link\b/i.test(stripped)) err(slug, '<link> found');
  if (/<script[^>]+src=/i.test(stripped)) err(slug, 'external <script src> found');
  if (/@import/i.test(stripped)) err(slug, '@import found');
  // Same-document fragment references url(#id) are legitimate (SVG filter /
  // gradient references, CSS filter) and whitelisted -- but ONLY written
  // literally. Entity-encoding any part of the url( token (batch-3 beams
  // wrote stroke="u&#114;l(#beam-color)") is an evasion of this check: FAIL.
  const ENTITY = '(?:&#\\d+;|&#x[0-9a-fA-F]+;)';
  const entityUrlRe = new RegExp(`u${ENTITY}l\\(|ur${ENTITY}\\(|url${ENTITY}|${ENTITY}rl\\(`,'i');
  const decodedEntities = stripped
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
  const literalUrlCount = (stripped.match(/url\s*\(/gi) || []).length;
  const decodedUrlCount = (decodedEntities.match(/url\s*\(/gi) || []).length;
  if (entityUrlRe.test(stripped) || decodedUrlCount > literalUrlCount)
    err(slug, 'entity-encoded url() reference -- write url(#id) literally');
  const withoutFragmentRefs = stripped.replace(/url\(\s*['"]?#[\w-]+['"]?\s*\)/gi, '');
  if (/url\s*\(/i.test(withoutFragmentRefs)) err(slug, 'css url() found');
  if (/\bfetch\s*\(|XMLHttpRequest/i.test(stripped)) err(slug, 'network call found');
  if (!/https?:\/\//i.test(resourceText) && !/<link\b/i.test(stripped)) ok(slug, 'zero external requests');

  // theme blocks + contrast
  let contrastOk = true;
  const blocks = {
    'native-auto': themeVars(html, /:root\[data-theme="native-auto"\]\s*\{([\s\S]*?)\n\}/),
  };
  for (const t of THEMES.slice(1)) {
    blocks[t] = themeVars(html, new RegExp(':root\\[data-theme="' + t + '"\\]\\s*\\{([\\s\\S]*?)\\n\\}'));
  }
  blocks['high-contrast'] = themeVars(html, /:root\[data-contrast="high"\]\s*\{([\s\S]*?)\n\}/);
  for (const [name, v] of Object.entries(blocks)) {
    if (!v || !v.bg || !v.text || !v.muted) { err(slug, `theme block ${name} missing/incomplete`); contrastOk = false; continue; }
    const r1 = ratio(v.text, v.bg), r2 = ratio(v.muted, v.bg);
    if (r1 < 4.5) { err(slug, `${name}: --uiw-text contrast ${r1.toFixed(2)} < 4.5`); contrastOk = false; }
    if (r2 < 4.5) { err(slug, `${name}: --uiw-text-muted contrast ${r2.toFixed(2)} < 4.5`); contrastOk = false; }
  }
  if (contrastOk) ok(slug, 'all theme blocks present, contrast >= 4.5');

  // params JSON
  const pm = html.match(/<script type="application\/json" id="uiw-params">([\s\S]*?)<\/script>/);
  if (!pm) err(slug, 'uiw-params JSON block missing');
  else {
    try {
      const params = JSON.parse(pm[1]);
      if (!Array.isArray(params) || params.length === 0) err(slug, 'params empty');
      else {
        for (const p of params) if (!p.var || !p.label || !p.type) err(slug, `param malformed: ${JSON.stringify(p)}`);
        ok(slug, `params JSON ok (${params.length} params)`);
      }
    } catch (e) { err(slug, `params JSON parse error: ${e.message}`); }
  }

  // postMessage contract
  if (!html.includes('uiw-theme')) err(slug, 'postMessage uiw-theme handler missing');
  if (!html.includes('uiw-vars')) err(slug, 'postMessage uiw-vars handler missing');
  if (html.includes('uiw-theme') && html.includes('uiw-vars')) ok(slug, 'postMessage contract present');

  if (!/prefers-reduced-motion/.test(html)) err(slug, 'prefers-reduced-motion missing');
  else ok(slug, 'reduced-motion degradation present');

  // --- extended checks: focus indicator rules ---
  {
    const rules = [...stripped.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
    let focusOk = true;
    for (const [, sel, body] of rules) {
      if (/outline\s*:\s*(none|0)\b/.test(body) && !/box-shadow\s*:|border\s*:/.test(body)) {
        err(slug, `outline suppressed without alternative indicator in rule: ${sel.trim().slice(0, 60)}`); focusOk = false;
      }
    }
    const fvOk = rules.some(([, sel, body]) => sel.includes(':focus-visible') &&
      (/outline\s*:\s*(?!none\b|0\b)/.test(body) || /box-shadow\s*:/.test(body)));
    if (!fvOk) { err(slug, 'no :focus-visible rule with visible outline/box-shadow'); focusOk = false; }
    if (focusOk) ok(slug, 'focus indicator rules present, no bare outline suppression');

    // --- extended checks: header parameter table (one header line per param var) ---
    let paramsList = null;
    const pm2 = html.match(/<script type="application\/json" id="uiw-params">([\s\S]*?)<\/script>/);
    if (pm2) { try { paramsList = JSON.parse(pm2[1]); } catch { paramsList = null; } }
    if (head && Array.isArray(paramsList)) {
      let tableOk = true;
      for (const prm of paramsList) {
        if (!head[1].includes(prm.var)) { err(slug, `header parameter table missing line for ${prm.var}`); tableOk = false; }
      }
      if (tableOk) ok(slug, `header parameter table complete (${paramsList.length} rows)`);
    }

    // --- extended checks: glass translucency / blur visibility pre-checks ---
    if (/backdrop-filter\s*:\s*blur\(/.test(stripped)) {
      let glassOk = true;
      // enclosing rule block for each backdrop-filter: blur() occurrence
      const blurBlocks = [];
      for (const m of stripped.matchAll(/backdrop-filter\s*:\s*blur\(/g)) {
        const open = stripped.lastIndexOf('{', m.index);
        const close = stripped.indexOf('}', m.index);
        if (open >= 0 && close > open) blurBlocks.push(stripped.slice(open + 1, close));
      }
      for (const body of blurBlocks) {
        const bgm = body.match(/background\s*:\s*([^;]+);/);
        const bg = bgm ? bgm[1] : '';
        if (!(/transparent/.test(bg) || /rgba\(/.test(bg) || /hsla\(/.test(bg))) {
          err(slug, 'glass rule: background not translucent, backdrop blur would be invisible'); glassOk = false;
        }
      }
      if (!/glass-backdrop/.test(html) && !/repeating-linear-gradient/.test(stripped)) {
        err(slug, 'glass component lacks demonstrable backdrop pattern (glass-backdrop element or repeating-linear-gradient)'); glassOk = false;
      }
      if (!(/prefers-reduced-transparency/.test(stripped) && /backdrop-filter\s*:\s*none/.test(stripped))) {
        err(slug, 'glass component missing prefers-reduced-transparency fallback (backdrop-filter: none)'); glassOk = false;
      }
      if (glassOk) ok(slug, 'glass translucency/backdrop pre-checks pass');
    }
  }

  // README rebuild pack
  for (const sec of ['## Parameters', '## Component', '## Design tokens', '## Structure', '## Constraints', '## Porting notes']) {
    if (!readme.includes(sec)) err(slug, `README missing section ${sec}`);
  }
  if (['## Parameters', '## Component', '## Design tokens', '## Structure', '## Constraints', '## Porting notes'].every(s => readme.includes(s)))
    ok(slug, 'README params + rebuild pack complete');
}
console.log(fail === 0 ? 'ALL PASS' : `${fail} FAILURE(S)`);
process.exit(fail === 0 ? 0 : 1);
