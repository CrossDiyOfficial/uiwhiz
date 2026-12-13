# pixel-dissolve-card

A round-dot cover dissolves through seeded noise and reassembles from the left edge.


## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Primary color | color | CSS color | #0b5fff |
| `--uiw-accent-2` | Secondary color | color | CSS color | #7c3aed |
| `--uiw-radius-lg` | Stage corners | range | 12–32px (step 1) | 20px |
| `--uiw-duration` | Speed preset | select | .2s, .35s, .6s | .35s |

## Component

pixel-dissolve-card — cards-containers. Original round-dot transition using public pixel-dissolve ideas. original — pixel-dissolve is a classic transition; round-dot grid and reflow direction in-house (HorizonX Pixel Card name-level reference only; its copy is NOT reproduced).

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary decorative color and selected indicator |
| `--uiw-accent-2` | Secondary decorative color and focus ring |
| `--uiw-bg` | Page and opaque text scrims |
| `--uiw-border` | Stage and control boundaries |
| `--uiw-duration` | Animation speed preset |
| `--uiw-font` | System typography |
| `--uiw-radius` | Button corners |
| `--uiw-radius-lg` | Stage and scrim corners |
| `--uiw-surface` | Button surface |
| `--uiw-surface-2` | Button hover surface |
| `--uiw-text` | All visible text |

## Structure

An article contains a decorative accent scene, canvas, primary summary and details in DOM reading order; both copy layers remain in the accessibility tree; the inactive visual copy is clipped in place. Both panels share a `minmax(0,1fr)` grid track and reset their intrinsic minimum width, retaining the taller content size so the stage grows with enlarged text (460px desktop / 400px mobile minimum). The stage and panels are capped at 100% width, and copy uses `overflow-wrap:anywhere` so enlarged text wraps instead of creating a min-content overflow. The opaque copy scrims sit above the canvas. In normal motion, the settled summary shows the dot cover and the settled details state shows the visible --uiw-accent-2 scene layer. Reduced motion shows the static dot cover in summary and crossfades between the cover and scene when changing state. A toggle below the face reserves the wider Show summary footprint in both states with overlapping label spans; a stable grid action/caption row prevents label-driven wrapping. The toggle uses aria-expanded and Show details / Show summary labels. Mouse hover on fine pointers enhances the same state; touch and keyboard use native button activation without layout changes. The adaptive grid targets 10px cells with at most 60 columns ×40 rows (2400 round dots). A deterministic seeded two-octave smooth value-noise field sets dissolve thresholds; reassembly sweeps left to right. Reversals capture each cell’s displayed radius before applying the new directional sweep. Dot radius slightly exceeds half the cell diagonal to cover gaps when assembled. Only transitions run a canvas rAF loop, paused hidden/offscreen; idle has zero loop. One decorative artwork opacity effect starts once per transition from its displayed opacity. Copy switches discretely at selection time, with fully opaque text and surface throughout; the canvas loop never writes DOM styles. Reduced motion uses the same artwork fade over 120ms, with no dot animation. Fade ownership is independent of speech revisions, finished handles clear by identity, and announcements await both dots and the artwork fade. An idle preference change redraws without toggling or creating a fade or announcement. Duration presets map .2s/.35s/.6s to 400/700/1200ms. Resize recomputes cells from the displayed radii without changing the selected state; any active artwork fade retains ownership and completion.


Shared shell: sticky seven-theme toolbar and pressed-state high-contrast button; postMessage accepts uiw-theme, uiw-contrast and uiw-vars (including digit-bearing token names). Controls use native keyboard activation and visible focus rings. Hover changes button backgrounds; pressed states do not move controls. No disabled state is needed. There are no glass surfaces; reduced transparency retains opaque text surfaces. The single permanently rendered visually-hidden live region announces settled state on an additional animation frame, guarded by a revision token. New selections invalidate stale speech. Visibility cancels owned callbacks and freezes elapsed time, using the last record for the observed stage in each delivery. Still-current settled speech is retained through suspension and resize; synchronous updates cross a render opportunity and write on the subsequent rAF. An initial observer true notification leaves pending speech intact.

## Constraints

Zero dependencies, standalone single HTML file, no external resources, no WebGL/GSAP, no React Bits patterns. Text uses opaque token surfaces designed for contrast ≥4.5:1 across seven themes and high contrast. Decorative layers have aria-hidden and pointer-events:none; controls remain stationary. Rendered contrast, hit testing and visual effects require browser audit. The auditors' supplementary recheck 1 runs measured 60.0 fps with a 16.7 ms P95 during active dissolves (see docs/AUDIT-SHAPES-2-RECHECK.md).

## Porting notes

React/Vue: keep canvas refs and animation state outside render loops; register events in an effect/onMounted and remove listeners, cancel rAF/WAAPI and disconnect observers on unmount. Map native click handlers to framework event bindings; preserve real buttons and DOM content order. Next: use a client component and initialize canvas, media queries and observers after hydration. Keep token CSS, reduced-motion handling, visibility pause and revision-guarded announcements together with the component.
