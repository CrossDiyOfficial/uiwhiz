# themed-dashboard-panel

A complete analytics section combining formatted entrance counters, a spotlight bento grid, a sparkline, and labeled service health.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | CSS color | #0b5fff |
| `--uiw-accent-2` | Accent 2 | color | CSS color | #7c3aed |
| `--uiw-radius-lg` | Corner radius | range | 8–32px, step 1 | 20px |
| `--uiw-duration` | Duration | select | .2s, .35s, .6s | .35s |

Parameters are sent through `uiw-vars`; themes through `uiw-theme`, and high contrast through `uiw-contrast`. The seven-button sticky demo toolbar is the shared reskin surface. Values shown above match the header and JSON schema. Color defaults describe the native palette; changing the theme retains its own token values until an explicit override is supplied.

## Reuse map

The following source files were opened and their actual markup, rules and logic transplanted. Composition changes are explicit.

| Source slug | What was transplanted | What was adapted for composition |
| --- | --- | --- |
| [animated-bento-grid](../animated-bento-grid/index.html) | CSS Grid/minmax layout, surface/radius/shadow rules, −5px hover lift, adjacent-row linked scale, source entrance keyframes | Four KPI columns plus a 3:1 chart/status row; 24px gaps; linked opacity removed to preserve data contrast. Entrance keyframes run on decorative skins, not text. |
| [animated-number-counter](../animated-number-counter/index.html) | number + sr-only markup, data-target/decimals/prefix/suffix, en-US locale formatting, exponential count-up easing and duration ×5 | Four display-only KPIs. Single entry run with elapsed-time offscreen/hidden pause/resume; no replay or stepping control. |
| [spotlight-hover-card](../spotlight-hover-card/index.html) | Radial border, inner radial highlight, opaque copy scrim, pointer-to-percentage coordinates, reset and reduced-motion guards | One instance per panel. The highlight pseudo-element becomes an explicit aria-hidden presentation layer; each panel owns its pointer variables. Reduced motion retains the static .14 resting / .3 hover highlight with zero transition duration. |

## Component

Name: `themed-dashboard-panel`. Category: `theme-showcases`. Tier: Pro. Subclass: block. Purpose: A complete analytics section combining formatted entrance counters, a spotlight bento grid, a sparkline, and labeled service health.

## Design tokens

Canonical `site/assets/tokens.css` is embedded verbatim. The table covers every consumed `--uiw-*` token, including tokens outside the parameter interface.

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary highlights, focus treatments and data ink. |
| `--uiw-accent-2` | Secondary highlight, high-visibility focus outline and redundant status color. |
| `--uiw-bg` | Page background and backed hero copy. |
| `--uiw-border` | Surface, input and toolbar boundaries. |
| `--uiw-duration` | Animation and transition timing base. |
| `--uiw-easing` | Shared transition easing. |
| `--uiw-error` | Error or incident status color. |
| `--uiw-font` | System font stack. |
| `--uiw-radius` | Control and input corner radius. |
| `--uiw-radius-lg` | Block, panel and material corner radius. |
| `--uiw-shadow` | Composite elevation shadow; canonical default remains intact. |
| `--uiw-success` | Success or operational status color. |
| `--uiw-surface` | Opaque readable surfaces and the base of translucent material. |
| `--uiw-surface-2` | Hover and backdrop-pattern surface. |
| `--uiw-text` | Primary text and high-contrast outlines. |
| `--uiw-text-muted` | Secondary copy on backed page surfaces. |

## Structure

Main contains an analytics header and a bento grid of four KPI articles, one wide chart article, and one service-health article. The four metrics demonstrate thousands grouping, currency prefix, percentage suffix, and two decimal places. Each visual counter is aria-hidden with a static, final-value screen-reader sibling. Counters are display-only; there are no stepping controls or live visual readouts.

The inline SVG sparkline uses token stroke and area fill; minimum, maximum, current value, and the date period are real text. Four badges carry explicit Operational, Degraded, and Incident labels; token colors are redundant. Badge text has an opaque surface patch. The entire data copy layer is opaque, including during hover linkage.

Mouse hover raises the current card 5px and scales adjacent-row cards to .98; pointers move the source radial highlight. Touch and reduced motion suppress hover geometry. The grid has no live controls to displace. Entrance-only decorative borders use source fade/20px slide keyframes and finish. Counters enter once, pause offscreen or with a hidden document, then resume remaining elapsed time and stop at their formatted target. Reduced motion lands all targets immediately and disables hover motion. The block has no glass and requires no transparency fallback; RT leaves its already opaque surfaces intact. Continuous/perpetual animations: zero; a single finite rAF loop updates all four numbers. There are no disabled states beyond standard native toolbar behavior.

## Constraints

Zero dependencies; one self-contained HTML file, at most 60 KB; no external resources, assets, network calls, WebGL or React Bits patterns. All colors consume canonical tokens. Preserve text contrast ≥4.5:1 in all seven themes and high contrast by keeping text on opaque surface/bg patches; data colors never carry meaning alone. Arbitrary user color overrides need their own contrast review. Icons are inline SVG; decoration is aria-hidden, ignores pointer events and stays behind controls. Keep keyboard focus visible and retain the motion/transparency fallbacks. The local validator and deterministic DOM checks do not certify browser pixels or hit testing; those remain the browser audit's responsibility.

## Porting notes

Keep metric data as objects and the formatter as a pure function. React effects/Vue mounted hooks own one IntersectionObserver and one counter rAF scheduler for the full grid; cancel them on unmount. Store elapsed time and the entered/completed flags in refs, not render-loop state. Preserve static accessible final values. For Next, server-render the final values and enhance in a client component. Bind per-card pointerenter/move/leave to the source coordinate and linkage logic.
