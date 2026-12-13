# editorial-data-chart

A compact editorial chart that switches one dataset between bars and lines.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Series 1 color | color | theme color | theme |
| `--uiw-accent-2` | Series 2 color | color | theme color | theme |
| `--uiw-radius` | Bar corner radius | range | 0..12 step 1 (px) | 4px |
| `--uiw-duration` | Entrance duration | select | .2s/.35s/.6s | .35s |

## Component

`editorial-data-chart` renders a Cartesian bar/line chart with an optional line-area form. Category: `charts-diagrams`; tier: free. This is an original in-house implementation (形态为我方原创实现) built to `COMPONENTS-CHARTS-SPEC`.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | First series marks and legend |
| `--uiw-accent-2` | Second series and focus ring |
| `--uiw-bg` | Page background |
| `--uiw-border` | Grid lines and chart frame |
| `--uiw-duration` | Entrance animation duration |
| `--uiw-easing` | Entrance timing curve |
| `--uiw-font` | Page and chart typography |
| `--uiw-radius` | Toolbar and bar corner radius |
| `--uiw-shadow` | Chart frame shadow |
| `--uiw-success` | Third series marks and legend |
| `--uiw-surface` | Opaque chart surface and point outline |
| `--uiw-text` | Page text, data labels, and readout |
| `--uiw-text-muted` | Intro, axes, ticks, and empty-state text |

## Data contract

`uiw-data` accepts `{ mode: "bar"|"line", labels: string[], series: { name: string, values: number[] }[], unit: string, fill: boolean }`. `fill: true` in line mode draws an area. The built-in sample has six categories and two series. Limits are `CAPS = { maxCategories: 12, maxSeries: 3, maxPoints: 24, svgBudget: 300 }`; arrays beyond limits, missing/incorrect fields, non-finite values, and other invalid payloads are ignored, retaining the last valid frame. Valid empty arrays render “No data”. Data can be changed in the JSON block and reloaded, through `chart.__uiwChart.setData(obj)` on the `[data-uiw-chart]` root, or with a `postMessage` payload `{ type: "uiw-data", data: obj }`. Every path uses the same validate-and-render pipeline.

## Structure

The figure contains a visual SVG with `role="img"` and an updating summary label, plus a separate SVG `role="group"` with keyboard-focusable per-point targets. Focusable target dots sit in a static row below the plot, 2px below its SVG bounds, and map to the same data points; hover uses the visual marks. This keeps focus targets outside entrance-motion geometry. Bar mode uses a centered zero axis and supports negative values; all-zero data keeps a flat scale and names that condition in the summary. A single line point appears as a dot with its value label. The legend follows series names; values are visible initially and the toolbar Labels checkbox hides them. Hover and keyboard focus produce the same plain readout and a stale-guarded announcement in the single visually hidden live region. The hidden table mirrors the current category/series values. Reduced motion skips entrance animation and leaves the final chart static; an empty dataset displays muted “No data”.

## Constraints

Zero-dependency standalone HTML; canonical tokens are embedded verbatim; no external resources, WebGL, GSAP, or React Bits patterns. Text uses readable token pairs with contrast of at least 4.5:1 in all seven themes and high contrast. SVG node counts are bounded by the data caps and `svgBudget`. Motion is entrance-only and settles; no perpetual animation frame loop. Pixel contrast, frame sampling, and real-browser keyboard/focus behavior remain audit-stage checks.

## Porting notes

React: keep normalized data, labels visibility, readout, and announcement version in state/refs; route JSON, API, and message updates to one reducer/render path. Vue: map them to refs and use mounted/unmounted hooks for listener lifecycle. Next: initialize the interactive chart in a client component after hydration. In each framework, attach and remove native listeners with the matching lifecycle, preserve the root data attribute and `setData` contract, and retain the delayed stale-guarded live-region update.
