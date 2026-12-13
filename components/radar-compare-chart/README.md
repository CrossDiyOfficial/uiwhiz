# radar-compare-chart

A compact polar comparison chart for up to three named series across shared axes.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Series 1 color | color | hex | theme |
| `--uiw-accent-2` | Series 2 color | color | hex | theme |
| `--uiw-radius` | Vertex dot radius | range | 2..6 step 1 (px) | 3px |
| `--uiw-duration` | Entrance duration | select | .2s/.35s/.6s | .35s |

## Component

`radar-compare-chart` is a Pro charts-diagrams component that renders a data-driven SVG radar comparison. It is an original in-house implementation (形态为我方原创实现) built to `COMPONENTS-CHARTS-SPEC`.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Series 1 color |
| `--uiw-accent-2` | Series 2 and focus color |
| `--uiw-bg` | Page background |
| `--uiw-border` | Polygon grid and axis lines |
| `--uiw-duration` | Polygon entrance duration |
| `--uiw-easing` | Polygon entrance timing |
| `--uiw-font` | Page and chart typography |
| `--uiw-radius` | Vertex dot radius and frame corners |
| `--uiw-shadow` | Chart frame shadow |
| `--uiw-success` | Series 3 color |
| `--uiw-surface` | Chart surface and vertex outline |
| `--uiw-text` | Page text and readout |
| `--uiw-text-muted` | Axis labels and empty state |

## Data contract

`uiw-data` accepts `{ axes: string[], series: { name: string, values: number[] }[], max: number }`. The sample contains six axes (`Speed`, `Power`, `Range`, `Cost`, `Comfort`, `Cargo`), two series (`Apex`, `Voyager`), and `max: 100`. Axes are capped at `CAPS.maxAxes`, series at `CAPS.maxSeries`, and values are clamped to `0..max`. A missing, non-finite, or non-positive `max` falls back to `100`; wrong types, mismatched value arrays, over-cap arrays, `NaN`, null, and missing fields retain the last valid frame. Fewer than `CAPS.minAxes` axes or fewer than one series renders `No data` as a valid empty state.

Vertex hit targets are capped at half the distance to the nearest vertex at different coordinates (minimum 3px, maximum 12px), so a vertex center is never covered by another vertex's target. Vertices that coincide exactly share one pointer spot: the later series in data order receives the hover, and every vertex remains reachable by keyboard focus. Readouts use the format `Axis — Series name: value`; the data table shows `value/max`.

The JSON block is the reload path. The same `applyData` pipeline is exposed as `chart.__uiwChart.setData(obj)` on the `[data-uiw-chart]` root and accepts `postMessage({ type: "uiw-data", data: obj })`. The hidden table mirrors the current normalized data and the `role="img"` summary follows the current axis and series names.

`CAPS = { minAxes: 3, maxAxes: 8, maxSeries: 3, svgBudget: 180 }`.

## Structure

The chart figure contains a decorative SVG grid and series polygons, an overlaid SVG of keyboard-focusable vertex targets, a visible readout, a legend derived from series names, and a visually hidden data table. Hover and focus use the same `Axis — Series name: value` readout and the one dedicated live announcement region, whose writes wait for the entrance to settle plus one animation frame. Series render in data order; series three uses `--uiw-success`. Polygon fills use `color-mix` at 12% with full-saturation strokes. Fewer than three axes or zero series shows the muted empty state. The entrance scales every series from the radar center; reduced motion skips that entrance and leaves the final geometry static.

## Constraints

This is a zero-dependency, single-file standalone HTML component with no external requests or React Bits patterns. It uses canonical theme tokens, token-based colors, visible focus indicators, a mirrored accessible table, and an SVG descendant budget of 180. Text remains paired with the canonical backgrounds for at least 4.5:1 contrast in the seven themes and high contrast mode.

## Porting notes

In React, keep normalized data, readout text, and the announcement version in state or refs; route JSON, API, and message updates through one `applyData` reducer. In Vue, use refs and mounted/unmounted hooks for native listeners. In Next, initialize the SVG chart in a client component after hydration. Preserve the `data-uiw-chart` root, `__uiwChart.setData` API, stale-guarded post-settle announcement, focus targets, and table mirror in each port.
