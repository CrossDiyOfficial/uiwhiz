#!/usr/bin/env node
/**
 * UIWhiz Single-Source Token Compiler (zero dependencies, cross-platform).
 * Source of truth: design-tokens.yaml (DESIGN.md v0.4 §0 / §18.1)
 *
 * Outputs:
 *   1. tokens.css                     — Production web + OmniStudio (Tauri) stylesheet
 *   2. site/assets/tokens.css         — Compact 8-theme component embed block (with dark-mode + on-accent)
 *   3. dist/apple/UIWhizTokens.swift  — Native macOS / iOS SwiftUI design tokens (Color, CGFloat, Animation)
 *   4. dist/tokens.json               — Machine-readable token catalog (Android / Flutter / Tailwind / Agents)
 *
 * Usage:
 *   node tools/gen-tokens.mjs           # Generate all 4 artifacts & enforce WCAG AA >= 4.5:1
 *   node tools/gen-tokens.mjs --check   # Verify all 4 artifacts match design-tokens.yaml verbatim
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const YAML_PATH = path.join(ROOT, 'design-tokens.yaml');
const CHECK_ONLY = process.argv.includes('--check');

// ---- WCAG 2.1 AA contrast math ----
function hexToRgb(hex) {
  const c = String(hex || '').replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(c)) return null;
  return [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16));
}
function relLum(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const [r, g, b] = rgb.map(v => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrastRatio(a, b) {
  const la = relLum(a), lb = relLum(b);
  if (la == null || lb == null) return null;
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

// ---- Minimal deterministic parser for design-tokens.yaml inline maps ----
function parseInlineMap(str) {
  const inner = str.trim().replace(/^\{/, '').replace(/\}$/, '');
  const out = {};
  let i = 0;
  const n = inner.length;
  const skipWs = () => { while (i < n && /[\s,]/.test(inner[i])) i++; };
  while (i < n) {
    skipWs();
    if (i >= n) break;
    let key = '';
    while (i < n && inner[i] !== ':') key += inner[i++];
    key = key.trim().replace(/^"|"$/g, '');
    i++; // skip ':'
    skipWs();
    if (inner[i] === '"') {
      i++;
      let val = '';
      while (i < n && inner[i] !== '"') {
        if (inner[i] === '\\' && i + 1 < n) { val += inner[i + 1]; i += 2; }
        else val += inner[i++];
      }
      i++; // closing quote
      out[key] = val;
    } else if (inner[i] === '{') {
      let depth = 0, start = i;
      while (i < n) {
        if (inner[i] === '{') depth++;
        else if (inner[i] === '}') { depth--; if (depth === 0) { i++; break; } }
        i++;
      }
      out[key] = parseInlineMap(inner.slice(start, i));
    } else {
      let val = '';
      while (i < n && inner[i] !== ',') val += inner[i++];
      out[key] = val.trim();
    }
  }
  return out;
}

function parseDesignTokensYaml(raw) {
  const root = {};
  const stack = [{ indent: -1, obj: root }];
  for (const rawLine of raw.split(/\r?\n/)) {
    if (!rawLine.trim() || rawLine.trim().startsWith('#')) continue;
    const indent = rawLine.match(/^\s*/)[0].length;
    const line = rawLine.trim();
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim().replace(/^"|"$/g, '');
    const rest = line.slice(colon + 1).trim();
    while (stack.length > 1 && stack[stack.length - 1].indent >= indent) stack.pop();
    const parent = stack[stack.length - 1].obj;
    if (!rest) {
      parent[key] = {};
      stack.push({ indent, obj: parent[key] });
    } else if (rest.startsWith('{') && rest.endsWith('}')) {
      parent[key] = parseInlineMap(rest);
    } else {
      parent[key] = rest.replace(/^"|"$/g, '');
    }
  }
  return root;
}

const tokens = parseDesignTokensYaml(fs.readFileSync(YAML_PATH, 'utf8'));

// Flatten helper for {path.to.token} references
function lookupPath(obj, dotPath) {
  return dotPath.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), obj);
}
function resolveCssRef(val) {
  if (typeof val !== 'string') return val;
  const m = val.match(/^\{([^}]+)\}$/);
  if (!m) return val;
  const target = lookupPath(tokens, m[1]);
  if (!target || !target.css) throw new Error(`Unresolved token reference: ${val}`);
  return `var(${target.css})`;
}

// ---- Validate WCAG AA >= 4.5:1 across ALL color themes ----
const COMPONENT_THEMES = {
  'native-auto': {
    bg: tokens.colors.bg.light, surface: tokens.colors['bg-elevated'].light, surface2: tokens.colors['bg-secondary'].light,
    text: tokens.colors.text.light, muted: tokens.colors['text-2'].light, border: '#d4dae1',
    accent: tokens.colors.accent.light, onAccent: tokens.colors['on-accent'].light, accent2: tokens.colors['accent-2'].light,
    success: tokens.colors.success.light, error: tokens.colors.error.light,
  },
  'editorial': {
    bg: tokens.editorial.bg.light, surface: tokens.editorial['bg-elevated'].light, surface2: tokens.editorial['bg-secondary'].light,
    text: tokens.editorial.text.light, muted: tokens.editorial['text-2'].light, border: '#dfd9cc',
    accent: tokens.editorial.accent.light, onAccent: tokens.editorial['on-accent'].light, accent2: '#57534e',
    success: '#067647', error: '#b42318',
  },
  'glass-tinted': {
    bg: '#0e141d', surface: '#182230', surface2: '#1f2d40',
    text: '#eef3f9', muted: '#a7b6c6', border: '#2c3e55',
    accent: '#6cb2ff', onAccent: '#071526', accent2: '#b18cff',
    success: '#4ade80', error: '#ff7a72',
  },
  'monochrome-pro': {
    bg: '#101010', surface: '#1a1a1a', surface2: '#242424',
    text: '#f4f4f4', muted: '#b5b5b5', border: '#333333',
    accent: '#e8e8e8', onAccent: '#101010', accent2: '#9a9a9a',
    success: '#d4d4d4', error: '#fafafa',
  },
  'catppuccin': {
    bg: '#1e1e2e', surface: '#313244', surface2: '#45475a',
    text: '#cdd6f4', muted: '#a6adc8', border: '#585b70',
    accent: '#89b4fa', onAccent: '#11111b', accent2: '#cba6f7',
    success: '#a6e3a1', error: '#f38ba8',
  },
  'nord': {
    bg: '#2e3440', surface: '#3b4252', surface2: '#434c5e',
    text: '#eceff4', muted: '#d8dee9', border: '#4c566a',
    accent: '#88c0d0', onAccent: '#1c222c', accent2: '#81a1c1',
    success: '#a3be8c', error: '#bf616a',
  },
  'gruvbox': {
    bg: '#282828', surface: '#3c3836', surface2: '#504945',
    text: '#ebdbb2', muted: '#d5c4a1', border: '#665c54',
    accent: '#fabd2f', onAccent: '#1d2021', accent2: '#fe8019',
    success: '#b8bb26', error: '#fb4934',
  },
  'dracula': {
    bg: '#282a36', surface: '#343746', surface2: '#44475a',
    text: '#f8f8f2', muted: '#bfc4e0', border: '#44475a',
    accent: '#bd93f9', onAccent: '#16171f', accent2: '#ff79c6',
    success: '#50fa7b', error: '#ff5555',
  },
};

const contrastFailures = [];
function assertContrast(label, fg, bg, min = 4.5) {
  const r = contrastRatio(fg, bg);
  if (r == null || r < min) contrastFailures.push(`${label}: ${fg} on ${bg} = ${r ? r.toFixed(2) : 'N/A'} < ${min}`);
}

// Check Native Auto light & dark + Editorial light & dark + all 8 component themes
assertContrast('native-light text/bg', tokens.colors.text.light, tokens.colors.bg.light);
assertContrast('native-light text-2/bg', tokens.colors['text-2'].light, tokens.colors.bg.light);
assertContrast('native-light on-accent/accent', tokens.colors['on-accent'].light, tokens.colors.accent.light);
assertContrast('native-dark text/bg', tokens.colors.text.dark, tokens.colors.bg.dark);
assertContrast('native-dark text-2/bg', tokens.colors['text-2'].dark, tokens.colors.bg.dark);
assertContrast('native-dark on-accent/accent', tokens.colors['on-accent'].dark, tokens.colors.accent.dark);
assertContrast('editorial-light text/bg', tokens.editorial.text.light, tokens.editorial.bg.light);
assertContrast('editorial-light text-2/bg', tokens.editorial['text-2'].light, tokens.editorial.bg.light);
assertContrast('editorial-light on-accent/accent', tokens.editorial['on-accent'].light, tokens.editorial.accent.light);
assertContrast('editorial-dark text/bg', tokens.editorial.text.dark, tokens.editorial.bg.dark);
assertContrast('editorial-dark text-2/bg', tokens.editorial['text-2'].dark, tokens.editorial.bg.dark);
assertContrast('editorial-dark on-accent/accent', tokens.editorial['on-accent'].dark, tokens.editorial.accent.dark);
for (const [name, th] of Object.entries(COMPONENT_THEMES)) {
  assertContrast(`component:${name} text/bg`, th.text, th.bg);
  assertContrast(`component:${name} muted/bg`, th.muted, th.bg);
  assertContrast(`component:${name} on-accent/accent`, th.onAccent, th.accent);
}
if (contrastFailures.length) {
  console.error('WCAG AA CONTRAST FAILURE:\n  ' + contrastFailures.join('\n  '));
  process.exit(1);
}

// ---- 1. Build production tokens.css ----
const colorKeys = Object.keys(tokens.colors);
const lightColorLines = colorKeys.map(k => `  ${tokens.colors[k].css}: ${tokens.colors[k].light};`).join('\n');
const darkColorLines = colorKeys.map(k => `  ${tokens.colors[k].css}: ${tokens.colors[k].dark};`).join('\n');
const edLightLines = Object.keys(tokens.editorial).map(k => `  --uiw-${k}: ${tokens.editorial[k].light};`).join('\n');
const edDarkLines = Object.keys(tokens.editorial).map(k => `  --uiw-${k}: ${tokens.editorial[k].dark};`).join('\n');

const fontLines = [
  ...['latin', 'zh', 'ja', 'ko'].map(k => `  ${tokens.typography.font[k].css}: ${tokens.typography.font[k].value};`),
  `  ${tokens.typography.font.family.css}: ${resolveCssRef(tokens.typography.font.family.value)};`,
  `  --uiw-font-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;`
].join('\n');

const fsLines = Object.values(tokens.typography.size).map(t => `  ${t.css}: ${t.value};`).join('\n');
const lhLines = Object.values(tokens.typography['line-height']).map(t => `  ${t.css}: ${t.value};`).join('\n');
const spLines = Object.values(tokens.spacing.scale).map(t => `  ${t.css}: ${t.value};`).join('\n');
const layoutLines = Object.values(tokens.spacing.layout).map(t => `  ${t.css}: ${t.value};`).join('\n');
const rLines = Object.values(tokens.rounded).map(t => `  ${t.css}: ${t.value};`).join('\n');
const durLines = Object.values(tokens.motion.duration).map(t => `  ${t.css}: ${t.value};`).join('\n');
const easeLines = Object.values(tokens.motion.easing).map(t => `  ${t.css}: ${t.value};`).join('\n');
const motionExtraLines = [
  `  ${tokens.motion.stagger.step.css}: ${tokens.motion.stagger.step.value};`,
  `  ${tokens.motion.stagger.max.css}: ${tokens.motion.stagger.max.value};`,
  `  ${tokens.motion['spring-physics'].stiffness.css}: ${tokens.motion['spring-physics'].stiffness.value};`,
  `  ${tokens.motion['spring-physics'].damping.css}: ${tokens.motion['spring-physics'].damping.value};`,
  `  ${tokens.motion['spring-physics'].mass.css}: ${tokens.motion['spring-physics'].mass.value};`,
  `  ${tokens.motion['exit-ratio'].css}: ${tokens.motion['exit-ratio'].value};`,
].join('\n');
const shLightLines = Object.values(tokens.components.shadow).map(t => `  ${t.css}: ${t.light};`).join('\n');
const shDarkLines = Object.values(tokens.components.shadow).map(t => `  ${t.css}: ${t.dark};`).join('\n');
const ctlLines = Object.values(tokens.components.control).map(t => `  ${t.css}: ${t.value};`).join('\n');
const safeLines = Object.values(tokens.components['safe-area']).map(t => `  ${t.css}: ${t.value};`).join('\n');
const bpLines = Object.values(tokens.components.breakpoint).map(t => `  ${t.css}: ${t.value};`).join('\n');
const legacyAliasLines = Object.values(tokens.aliases).map(t => `  ${t.css}: ${resolveCssRef(t.value)};`).join('\n');

const prodTokensCss = `/* ============================================================================
   tokens.css — UIWhiz Unified Design Tokens (GENERATED from design-tokens.yaml)
   Spec: ${tokens.meta.spec} | License: ${tokens.meta.license}
   DO NOT HAND-EDIT: update design-tokens.yaml and run \`node tools/gen-tokens.mjs\`.
   WCAG AA >= 4.5:1 verified automatically on text/bg, text-2/bg, on-accent/accent.
   ========================================================================== */

:root {
  /* §1 Colors — Light (Native Auto default) */
${lightColorLines}

  /* §5 Shadows — Light */
${shLightLines}

  /* §6 Glass — Light */
  --uiw-glass-bg: ${tokens.components.glass.bg.light};
  --uiw-glass-blur: ${tokens.components.glass.blur.value};
  --uiw-glass-saturate: ${tokens.components.glass.saturate.value};
  --uiw-glass-stroke: ${tokens.components.glass.stroke.light};

  /* §2 Typography (platform-native zero-webfont stacks) */
${fontLines}
${fsLines}
${lhLines}

  /* §3 Spacing & Layout (4pt grid) */
${spLines}
${layoutLines}

  /* §4 Radii */
${rLines}

  /* §7 Motion */
${durLines}
${easeLines}
${motionExtraLines}

  /* §8 Controls, §9 Safe Areas, §10 Breakpoints */
${ctlLines}
${safeLines}
${bpLines}

  /* Unified Component & Site Semantic Bridge (eliminates split-brain --uiw-* aliases) */
  --uiw-surface: var(--uiw-bg-elevated);
  --uiw-surface-2: var(--uiw-bg-secondary);
  --uiw-text-muted: var(--uiw-text-2);
  --uiw-border: var(--uiw-stroke);
  --uiw-border-strong: var(--uiw-stroke);
  --uiw-radius: var(--uiw-r-s);
  --uiw-radius-sm: var(--uiw-r-xs);
  --uiw-radius-md: var(--uiw-r-m);
  --uiw-radius-lg: var(--uiw-r-l);
  --uiw-radius-full: var(--uiw-r-pill);
  --uiw-blur: var(--uiw-glass-blur);
  --uiw-shadow: var(--uiw-sh-2);
  --uiw-duration: var(--uiw-dur-3);
  --uiw-easing: var(--uiw-ease);
  --uiw-font: var(--uiw-font-family);
  --uiw-text-sm: var(--uiw-fs-footnote);
  --uiw-text-base: var(--uiw-fs-body);
  --uiw-text-lg: var(--uiw-fs-title3);
  --uiw-text-xl: var(--uiw-fs-title2);
  --uiw-weight-semibold: 600;
  --uiw-weight-extrabold: 800;
  --uiw-tracking-tight: -0.025em;
  --uiw-leading-tight: var(--uiw-lh-tight);
  --uiw-leading-relaxed: 1.65;
}

/* §2 Per-language font switching */
:root:lang(en), :root:lang(de), :root:lang(pt),
:root:lang(fr), :root:lang(es) { --uiw-font-family: var(--uiw-font-latin); }
:root:lang(zh) { --uiw-font-family: var(--uiw-font-zh); }
:root:lang(ja) { --uiw-font-family: var(--uiw-font-ja); }
:root:lang(ko) { --uiw-font-family: var(--uiw-font-ko); }

body {
  font-family: var(--uiw-font-family);
  font-size: var(--uiw-fs-body);
  line-height: var(--uiw-lh-body);
}
:lang(zh) body, :lang(ja) body, :lang(ko) body { line-height: var(--uiw-lh-cjk); }
:lang(zh) .caps, :lang(ja) .caps, :lang(ko) .caps { text-transform: none; letter-spacing: 0; }

/* §1.2 Dark values — OS-driven (Native Auto) */
@media (prefers-color-scheme: dark) {
  :root {
${darkColorLines}
${shDarkLines}
    --uiw-glass-bg: ${tokens.components.glass.bg.dark};
    --uiw-glass-stroke: ${tokens.components.glass.stroke.dark};
  }
}

/* Explicit theme pins */
:root[data-theme="dark"] {
${darkColorLines}
${shDarkLines}
  --uiw-glass-bg: ${tokens.components.glass.bg.dark};
  --uiw-glass-stroke: ${tokens.components.glass.stroke.dark};
}
:root[data-theme="light"], :root[data-theme="native-auto"] {
${lightColorLines}
${shLightLines}
  --uiw-glass-bg: ${tokens.components.glass.bg.light};
  --uiw-glass-stroke: ${tokens.components.glass.stroke.light};
}

/* §1.5 Quiet-Luxury Editorial theme (light default + dark variant) */
:root[data-style="editorial"] {
${edLightLines}
  --uiw-glass-bg: rgba(250,248,244,.82);
  --uiw-glass-stroke: rgba(20,20,19,.08);
}
@media (prefers-color-scheme: dark) {
  :root[data-style="editorial"]:not([data-theme="light"]) {
${edDarkLines}
    --uiw-glass-bg: rgba(17,17,16,.82);
    --uiw-glass-stroke: rgba(244,241,234,.08);
  }
}
:root[data-style="editorial"][data-theme="dark"] {
${edDarkLines}
  --uiw-glass-bg: rgba(17,17,16,.82);
  --uiw-glass-stroke: rgba(244,241,234,.08);
}

/* §11.2 High contrast (supports both data-contrast="more" and data-contrast="high") */
@media (prefers-contrast: more) {
  :root {
    --uiw-text-2: ${tokens.colors['text-2']['contrast-light']};
    --uiw-stroke: ${tokens.colors.stroke['contrast-light']};
    --uiw-fill: ${tokens.colors.fill['contrast-light']};
  }
}
@media (prefers-contrast: more) and (prefers-color-scheme: dark) {
  :root {
    --uiw-text-2: ${tokens.colors['text-2']['contrast-dark']};
    --uiw-text-3: ${tokens.colors['text-3']['contrast-dark']};
    --uiw-stroke: ${tokens.colors.stroke['contrast-dark']};
    --uiw-fill: ${tokens.colors.fill['contrast-dark']};
  }
}
:root[data-contrast="more"], :root[data-contrast="high"] {
  --uiw-text-2: ${tokens.colors['text-2']['contrast-light']};
  --uiw-stroke: ${tokens.colors.stroke['contrast-light']};
  --uiw-fill: ${tokens.colors.fill['contrast-light']};
}
:root[data-theme="dark"][data-contrast="more"],
:root[data-theme="dark"][data-contrast="high"] {
  --uiw-text-2: ${tokens.colors['text-2']['contrast-dark']};
  --uiw-text-3: ${tokens.colors['text-3']['contrast-dark']};
  --uiw-stroke: ${tokens.colors.stroke['contrast-dark']};
  --uiw-fill: ${tokens.colors.fill['contrast-dark']};
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"])[data-contrast="more"],
  :root:not([data-theme="light"])[data-contrast="high"] {
    --uiw-text-2: ${tokens.colors['text-2']['contrast-dark']};
    --uiw-text-3: ${tokens.colors['text-3']['contrast-dark']};
    --uiw-stroke: ${tokens.colors.stroke['contrast-dark']};
    --uiw-fill: ${tokens.colors.fill['contrast-dark']};
  }
}

/* §6 Glass components */
.glass {
  background: var(--uiw-glass-bg);
  backdrop-filter: blur(var(--uiw-glass-blur)) saturate(var(--uiw-glass-saturate));
  -webkit-backdrop-filter: blur(var(--uiw-glass-blur)) saturate(var(--uiw-glass-saturate));
  border: 1px solid var(--uiw-glass-stroke);
}
@supports (backdrop-filter: url("#uiw-refract")) {
  @media (hover: hover) and (pointer: fine) and (min-width: 1024px) {
    :root:not([data-refract="off"]) .glass-refract {
      backdrop-filter: url("#uiw-refract") blur(var(--uiw-glass-blur)) saturate(var(--uiw-glass-saturate));
      -webkit-backdrop-filter: url("#uiw-refract") blur(var(--uiw-glass-blur)) saturate(var(--uiw-glass-saturate));
    }
  }
}
.glass-bar {
  border-bottom: 1px solid transparent;
  transition: border-color var(--uiw-dur-2) var(--uiw-ease);
}
.glass-bar.is-scrolled { border-bottom-color: var(--uiw-glass-stroke); }
.glass-bar-fade {
  -webkit-mask-image: linear-gradient(to bottom, #000 50%, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 50%, transparent 100%);
}

/* §8 Pointer-dependent control sizing & focus */
@media (pointer: coarse) {
  button, a.btn, input, select, .chip { min-height: var(--uiw-tap-min); }
}
@media (pointer: fine) {
  .dense button, .dense .chip { min-height: var(--uiw-ctl-h-dense); }
}
input, select, textarea { font-size: max(16px, var(--uiw-fs-body)); }
:focus-visible { outline: 2px solid var(--uiw-focus); outline-offset: 2px; }

/* §10 Responsive layout tokens */
@media (max-width: 1279px) { :root { --uiw-page-pad: 20px; --uiw-side-w: 200px; } }
@media (max-width: 1023px) { :root { --uiw-page-pad: 18px; } }
@media (max-width: 767px)  { :root { --uiw-page-pad: 16px; --uiw-nav-h: 108px; } }
@media (max-width: 359px)  { :root { --uiw-page-pad: 12px; } }

/* §11.2 Reduced motion & transparency */
@media (prefers-reduced-motion: reduce) {
  :root { --uiw-dur-1: 0ms; --uiw-dur-2: 0ms; --uiw-dur-3: 0ms; --uiw-dur-4: 0ms; --uiw-stagger-step: 0ms; }
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}
@media (prefers-reduced-transparency: reduce) {
  :root { --uiw-glass-bg: var(--uiw-bg-elevated); --uiw-glass-blur: 0px; --uiw-glass-saturate: 1; }
  .glass, .glass-refract { background: var(--uiw-bg-elevated); backdrop-filter: none; -webkit-backdrop-filter: none; }
}

/* §12 Low-power / weak-device degradation */
@media (update: slow) {
  :root { --uiw-glass-blur: 10px; --uiw-glass-saturate: 1; --uiw-sh-3: var(--uiw-sh-2); }
  :root .glass-refract { backdrop-filter: blur(var(--uiw-glass-blur)) saturate(var(--uiw-glass-saturate)); -webkit-backdrop-filter: blur(var(--uiw-glass-blur)) saturate(var(--uiw-glass-saturate)); }
}
:root[data-power="low"] { --uiw-glass-blur: 10px; --uiw-glass-saturate: 1; --uiw-sh-3: var(--uiw-sh-2); }
:root[data-power="low"] .glass-refract { backdrop-filter: blur(var(--uiw-glass-blur)) saturate(var(--uiw-glass-saturate)); -webkit-backdrop-filter: blur(var(--uiw-glass-blur)) saturate(var(--uiw-glass-saturate)); }
:root[data-power="minimal"] { --uiw-glass-blur: 0px; --uiw-glass-saturate: 1; --uiw-glass-bg: var(--uiw-bg-elevated); --uiw-sh-3: var(--uiw-sh-2); }
:root[data-power="minimal"] .glass, :root[data-power="minimal"] .glass-refract { backdrop-filter: none; -webkit-backdrop-filter: none; }
:root[data-power="minimal"] img { filter: none; }

/* Legacy site alias layer (transitional — remove once consumer sites migrate to --uiw-*) */
:root {
${legacyAliasLines}
}
`;

// ---- 2. Build compact site/assets/tokens.css (8 themes + dark + high contrast) ----
function fmtThemeBlock(selector, th) {
  return `${selector} {\n  --uiw-bg: ${th.bg}; --uiw-bg-elevated: ${th.surface}; --uiw-bg-secondary: ${th.surface2};\n  --uiw-surface: ${th.surface}; --uiw-surface-2: ${th.surface2};\n  --uiw-text: ${th.text}; --uiw-text-2: ${th.muted}; --uiw-text-muted: ${th.muted};\n  --uiw-stroke: ${th.border}; --uiw-border: ${th.border};\n  --uiw-accent: ${th.accent}; --uiw-on-accent: ${th.onAccent}; --uiw-accent-2: ${th.accent2};\n  --uiw-success: ${th.success}; --uiw-error: ${th.error};\n}`;
}
const embedBlocks = [
  fmtThemeBlock(':root, :root[data-theme="native-auto"], :root[data-theme="light"]', COMPONENT_THEMES['native-auto']),
  `@media (prefers-color-scheme: dark) {\n  :root:not([data-theme]), :root[data-theme="native-auto"] {\n    --uiw-bg: ${tokens.colors.bg.dark}; --uiw-bg-elevated: ${tokens.colors['bg-elevated'].dark}; --uiw-bg-secondary: ${tokens.colors['bg-secondary'].dark};\n    --uiw-surface: ${tokens.colors['bg-elevated'].dark}; --uiw-surface-2: ${tokens.colors['bg-secondary'].dark};\n    --uiw-text: ${tokens.colors.text.dark}; --uiw-text-2: ${tokens.colors['text-2'].dark}; --uiw-text-muted: ${tokens.colors['text-2'].dark};\n    --uiw-stroke: rgba(255,255,255,.12); --uiw-border: rgba(255,255,255,.12);\n    --uiw-accent: ${tokens.colors.accent.dark}; --uiw-on-accent: ${tokens.colors['on-accent'].dark}; --uiw-accent-2: ${tokens.colors['accent-2'].dark};\n    --uiw-success: ${tokens.colors.success.dark}; --uiw-error: ${tokens.colors.error.dark};\n  }\n}`,
  fmtThemeBlock(':root[data-theme="dark"]', {
    bg: tokens.colors.bg.dark, surface: tokens.colors['bg-elevated'].dark, surface2: tokens.colors['bg-secondary'].dark,
    text: tokens.colors.text.dark, muted: tokens.colors['text-2'].dark, border: '#232c42',
    accent: tokens.colors.accent.dark, onAccent: tokens.colors['on-accent'].dark, accent2: tokens.colors['accent-2'].dark,
    success: tokens.colors.success.dark, error: tokens.colors.error.dark,
  }),
  ...['editorial', 'glass-tinted', 'monochrome-pro', 'catppuccin', 'nord', 'gruvbox', 'dracula']
    .map(name => fmtThemeBlock(`:root[data-theme="${name}"]`, COMPONENT_THEMES[name])),
  `:root[data-contrast="high"], :root[data-contrast="more"] {\n  --uiw-bg: #000000; --uiw-bg-elevated: #000000; --uiw-bg-secondary: #111111;\n  --uiw-surface: #000000; --uiw-surface-2: #111111;\n  --uiw-text: #ffffff; --uiw-text-2: #e8e8e8; --uiw-text-muted: #e8e8e8;\n  --uiw-stroke: #ffffff; --uiw-border: #ffffff;\n  --uiw-accent: #ffd700; --uiw-on-accent: #000000; --uiw-accent-2: #00ffff;\n  --uiw-success: #00ff88; --uiw-error: #ff6b6b;\n}`
].join('\n');

const embedTokensCss = `/* UIWhiz canonical component theme tokens — GENERATED from design-tokens.yaml.
   Themes (data-theme): native-auto (default, OS dark-aware) / dark / light / editorial /
   glass-tinted / monochrome-pro / catppuccin / nord / gruvbox / dracula.
   High contrast: data-contrast="high" or data-contrast="more".
   Contrast: text/bg, text-muted/bg, and on-accent/accent >= 4.5:1 in every theme. */
:root {
  --uiw-radius: ${tokens.rounded.s.value};
  --uiw-radius-lg: ${tokens.rounded.l.value};
  --uiw-r-xs: ${tokens.rounded.xs.value};
  --uiw-r-s: ${tokens.rounded.s.value};
  --uiw-r-m: ${tokens.rounded.m.value};
  --uiw-r-l: ${tokens.rounded.l.value};
  --uiw-r-pill: ${tokens.rounded.pill.value};
  --uiw-blur: 16px;
  --uiw-shadow: ${tokens.components.shadow['2'].light};
  --uiw-duration: ${tokens.motion.duration['3'].value};
  --uiw-easing: ${tokens.motion.easing.standard.value};
  --uiw-font: ${tokens.typography.font.latin.value};
}
${embedBlocks}
`;

// ---- 3. Build native Apple SwiftUI tokens (macOS / iOS) ----
function swiftHex(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 'Color.primary';
  return `Color(red: ${(rgb[0] / 255).toFixed(4)}, green: ${(rgb[1] / 255).toFixed(4)}, blue: ${(rgb[2] / 255).toFixed(4)})`;
}
function pxNum(str) { return Number(String(str).replace(/[^0-9.]/g, '')) || 0; }

const swiftFile = `// ============================================================================
// UIWhizTokens.swift — GENERATED from design-tokens.yaml (${tokens.meta.spec})
// License: ${tokens.meta.license} | Cross-Platform Apple HIG Token Mirror (macOS & iOS)
// DO NOT HAND-EDIT: update design-tokens.yaml and run \`node tools/gen-tokens.mjs\`.
// ============================================================================
#if canImport(SwiftUI)
import SwiftUI

public enum UIWhizThemeStyle: String, CaseIterable, Sendable {
    case nativeAuto
    case editorial
}

public struct UIWhizPalette: Sendable {
    public let bg: Color
    public let bgElevated: Color
    public let bgSecondary: Color
    public let text: Color
    public let textSecondary: Color
    public let textTertiary: Color
    public let accent: Color
    public let accentHover: Color
    public let onAccent: Color
    public let success: Color
    public let error: Color
}

public enum UIWhizTokens {
    // MARK: - §1 Colors (WCAG AA >= 4.5:1 verified)
    public static let nativeLight = UIWhizPalette(
        bg: ${swiftHex(tokens.colors.bg.light)},
        bgElevated: ${swiftHex(tokens.colors['bg-elevated'].light)},
        bgSecondary: ${swiftHex(tokens.colors['bg-secondary'].light)},
        text: ${swiftHex(tokens.colors.text.light)},
        textSecondary: ${swiftHex(tokens.colors['text-2'].light)},
        textTertiary: ${swiftHex(tokens.colors['text-3'].light)},
        accent: ${swiftHex(tokens.colors.accent.light)},
        accentHover: ${swiftHex(tokens.colors['accent-hover'].light)},
        onAccent: ${swiftHex(tokens.colors['on-accent'].light)},
        success: ${swiftHex(tokens.colors.success.light)},
        error: ${swiftHex(tokens.colors.error.light)}
    )

    public static let nativeDark = UIWhizPalette(
        bg: ${swiftHex(tokens.colors.bg.dark)},
        bgElevated: ${swiftHex(tokens.colors['bg-elevated'].dark)},
        bgSecondary: ${swiftHex(tokens.colors['bg-secondary'].dark)},
        text: ${swiftHex(tokens.colors.text.dark)},
        textSecondary: ${swiftHex(tokens.colors['text-2'].dark)},
        textTertiary: ${swiftHex(tokens.colors['text-3'].dark)},
        accent: ${swiftHex(tokens.colors.accent.dark)},
        accentHover: ${swiftHex(tokens.colors['accent-hover'].dark)},
        onAccent: ${swiftHex(tokens.colors['on-accent'].dark)},
        success: ${swiftHex(tokens.colors.success.dark)},
        error: ${swiftHex(tokens.colors.error.dark)}
    )

    public static let editorialLight = UIWhizPalette(
        bg: ${swiftHex(tokens.editorial.bg.light)},
        bgElevated: ${swiftHex(tokens.editorial['bg-elevated'].light)},
        bgSecondary: ${swiftHex(tokens.editorial['bg-secondary'].light)},
        text: ${swiftHex(tokens.editorial.text.light)},
        textSecondary: ${swiftHex(tokens.editorial['text-2'].light)},
        textTertiary: ${swiftHex(tokens.editorial['text-3'].light)},
        accent: ${swiftHex(tokens.editorial.accent.light)},
        accentHover: ${swiftHex(tokens.editorial['accent-hover'].light)},
        onAccent: ${swiftHex(tokens.editorial['on-accent'].light)},
        success: ${swiftHex(tokens.colors.success.light)},
        error: ${swiftHex(tokens.colors.error.light)}
    )

    public static let editorialDark = UIWhizPalette(
        bg: ${swiftHex(tokens.editorial.bg.dark)},
        bgElevated: ${swiftHex(tokens.editorial['bg-elevated'].dark)},
        bgSecondary: ${swiftHex(tokens.editorial['bg-secondary'].dark)},
        text: ${swiftHex(tokens.editorial.text.dark)},
        textSecondary: ${swiftHex(tokens.editorial['text-2'].dark)},
        textTertiary: ${swiftHex(tokens.editorial['text-3'].dark)},
        accent: ${swiftHex(tokens.editorial.accent.dark)},
        accentHover: ${swiftHex(tokens.editorial['accent-hover'].dark)},
        onAccent: ${swiftHex(tokens.editorial['on-accent'].dark)},
        success: ${swiftHex(tokens.colors.success.dark)},
        error: ${swiftHex(tokens.colors.error.dark)}
    )

    public static func palette(for scheme: ColorScheme, style: UIWhizThemeStyle = .nativeAuto) -> UIWhizPalette {
        switch (style, scheme) {
        case (.nativeAuto, .dark): return nativeDark
        case (.nativeAuto, _):     return nativeLight
        case (.editorial, .dark):  return editorialDark
        case (.editorial, _):      return editorialLight
        }
    }

    // MARK: - §3 Spacing (4pt Grid)
    public enum Spacing {
        public static let s1: CGFloat = ${pxNum(tokens.spacing.scale['1'].value)}
        public static let s2: CGFloat = ${pxNum(tokens.spacing.scale['2'].value)}
        public static let s3: CGFloat = ${pxNum(tokens.spacing.scale['3'].value)}
        public static let s4: CGFloat = ${pxNum(tokens.spacing.scale['4'].value)}
        public static let s5: CGFloat = ${pxNum(tokens.spacing.scale['5'].value)}
        public static let s6: CGFloat = ${pxNum(tokens.spacing.scale['6'].value)}
        public static let s8: CGFloat = ${pxNum(tokens.spacing.scale['8'].value)}
        public static let s10: CGFloat = ${pxNum(tokens.spacing.scale['10'].value)}
        public static let s12: CGFloat = ${pxNum(tokens.spacing.scale['12'].value)}
        public static let s16: CGFloat = ${pxNum(tokens.spacing.scale['16'].value)}
    }

    // MARK: - §4 Concentric Corner Radii
    public enum Radius {
        public static let xs: CGFloat = ${pxNum(tokens.rounded.xs.value)}
        public static let s: CGFloat  = ${pxNum(tokens.rounded.s.value)}
        public static let m: CGFloat  = ${pxNum(tokens.rounded.m.value)}
        public static let l: CGFloat  = ${pxNum(tokens.rounded.l.value)}
        public static let xl: CGFloat = ${pxNum(tokens.rounded.xl.value)}
        public static let pill: CGFloat = ${pxNum(tokens.rounded.pill.value)}
    }

    // MARK: - §8 Apple HIG Control Heights (macOS 1pt = Web 1px; iOS touch >= 44pt)
    public enum ControlHeight {
        public static let mini: CGFloat    = ${pxNum(tokens.components.control.mini.value)}
        public static let dense: CGFloat   = ${pxNum(tokens.components.control.dense.value)}
        public static let regular: CGFloat = ${pxNum(tokens.components.control.regular.value)}
        public static let tapMin: CGFloat  = ${pxNum(tokens.components.control['tap-min'].value)}
        public static let touchCTA: CGFloat = ${pxNum(tokens.components.control.touch.value)}
    }

    // MARK: - §7 Motion & Spring Physics (DESIGN.md §7.1 / INTERACTIONS G-3)
    public enum Motion {
        public static let dur1: Double = ${pxNum(tokens.motion.duration['1'].value) / 1000}
        public static let dur2: Double = ${pxNum(tokens.motion.duration['2'].value) / 1000}
        public static let dur3: Double = ${pxNum(tokens.motion.duration['3'].value) / 1000}
        public static let dur4: Double = ${pxNum(tokens.motion.duration['4'].value) / 1000}
        public static let staggerStep: Double = ${pxNum(tokens.motion.stagger.step.value) / 1000}
        public static let exitRatio: Double = ${Number(tokens.motion['exit-ratio'].value)}
        public static let spring = Animation.interpolatingSpring(
            mass: ${Number(tokens.motion['spring-physics'].mass.value)},
            stiffness: ${Number(tokens.motion['spring-physics'].stiffness.value)},
            damping: ${Number(tokens.motion['spring-physics'].damping.value)}
        )
        public static let standard = Animation.timingCurve(0.32, 0.72, 0.0, 1.0, duration: dur2)
    }
}
#endif
`;

// ---- 4. Build dist/tokens.json ----
const jsonFile = JSON.stringify({
  $schema: 'https://design-tokens.github.io/community-group/format/',
  meta: tokens.meta,
  colors: tokens.colors,
  editorial: tokens.editorial,
  typography: tokens.typography,
  spacing: tokens.spacing,
  rounded: tokens.rounded,
  motion: tokens.motion,
  components: tokens.components,
  componentThemes: COMPONENT_THEMES,
}, null, 2) + '\n';

const outputs = [
  [path.join(ROOT, 'tokens.css'), prodTokensCss],
  [path.join(ROOT, 'site', 'assets', 'tokens.css'), embedTokensCss],
  [path.join(ROOT, 'dist', 'apple', 'UIWhizTokens.swift'), swiftFile],
  [path.join(ROOT, 'dist', 'tokens.json'), jsonFile],
];

let drifted = false;
for (const [outPath, content] of outputs) {
  const rel = path.relative(ROOT, outPath).replace(/\\/g, '/');
  if (CHECK_ONLY) {
    const cur = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : null;
    if (cur !== content) {
      console.error(`DRIFT: ${rel} is out of sync with design-tokens.yaml`);
      drifted = true;
    } else {
      console.log(`OK   ${rel}`);
    }
  } else {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, content, 'utf8');
    console.log(`GEN  ${rel} (${Buffer.byteLength(content, 'utf8')} B)`);
  }
}

if (CHECK_ONLY && drifted) process.exit(1);
console.log(`ALL CONTRAST & TOKEN CHECKS PASSED (${Object.keys(COMPONENT_THEMES).length + 4} theme palettes >= 4.5:1)`);
