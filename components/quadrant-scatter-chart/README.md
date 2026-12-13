# quadrant-scatter-chart

An effort–impact decision scatter with configurable quadrant titles and at most two focus points.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Point color | color | hex | theme |
| `--uiw-accent-2` | Focus point color | color | hex | theme |
| `--uiw-radius` | Point radius | range | 3..8 step 1 (px) | 5px |
| `--uiw-duration` | Entrance duration | select | .2s/.35s/.6s | .35s |

## Component

`quadrant-scatter-chart` is a Pro charts-diagrams component that renders a data-driven SVG quadrant scatter. It is an original in-house implementation (形态为我方原创实现) built to `COMPONENTS-CHARTS-SPEC`. It shares no file with the radar item; only the readout/announcement pattern is re-implemented per item, per the single-file discipline.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Normal point fill |
| `--uiw-accent-2` | Focus point fill and focus outline |
| `--uiw-bg` | Page background |
| `--uiw-border` | Frame, midlines and point stroke |
| `--uiw-duration` | Point entrance duration |
| `--uiw-easing` | Point entrance timing |
| `--uiw-font` | Page and chart typography |
| `--uiw-radius` | Point radius and frame corners |
| `--uiw-shadow` | Chart frame shadow |
| `--uiw-surface` | Chart surface |
| `--uiw-text` | Page text and readout |
| `--uiw-text-muted` | Quadrant titles, ticks and axis names |

## Data contract

`uiw-data` accepts `{ xLabel: string, yLabel: string, quadrants: string[4], points: { label: string, x: number, y: number, focus?: boolean }[] }`. Quadrant titles come from the `quadrants` array in a fixed positional order: `[0]` top-left, `[1]` top-right, `[2]` bottom-right, `[3]` bottom-left; the shipped sample uses `["Do first", "Schedule", "Delegate", "Drop"]`. The midlines are fixed at 50/50 and a point belongs to the quadrant its coordinates fall in (x ≥ 50 is right, y ≥ 50 is top; exactly 50 counts as right/top).

Points are capped at `CAPS.maxPoints` (41+ points retain the last valid frame), `x`/`y` are clamped to 0..100, and focus points are capped at `CAPS.maxFocus`: a third `focus: true` point degrades to a normal point. Wrong types, `NaN`, missing fields, or a `quadrants` array that is not exactly four strings retain the last valid frame. Only a literal `focus: true` counts as a focus request; any other `focus` value renders as a normal point. An empty `points` array renders `No data` as a valid empty state.

Overlapping points are not de-overlapped (spec: no auto-avoidance): points paint in data order, later entries on top, and every point stays individually reachable by keyboard focus. Pointer hit targets are capped at half the distance to the nearest point at different coordinates (minimum 3, maximum 12 viewBox units), so a point's center is never covered by another point's target when the points are at least 6 viewBox units apart; closer points keep the 3-unit floor and their targets may overlap, and points at identical coordinates share one pointer spot with the later point in data order receiving the hover. Keyboard focus always reaches every point. Readouts use the format `Label — Quadrant title (x, y)`, e.g. `SSO login — Do first (30, 88)`.

The JSON block is the reload path. The same `applyData` pipeline is exposed as `chart.__uiwChart.setData(obj)` on the `[data-uiw-chart]` root and accepts `postMessage({ type: "uiw-data", data: obj })`. The hidden table mirrors the current normalized data (label, x, y, quadrant, focus) and the `role="img"` summary follows the current point and focus counts.

`CAPS = { maxPoints: 40, maxFocus: 2, svgBudget: 160 }`.

## Structure

The chart figure contains a decorative SVG frame with 50/50 midlines, four quadrant titles, axis ticks and names, the data points, an overlaid SVG of keyboard-focusable point targets, a visible readout, and a visually hidden data table. Normal points use `--uiw-accent` with a `--uiw-border` stroke so they stay distinguishable on any quadrant background; focus points use `--uiw-accent-2`. Hover and focus use the same readout and the one dedicated live announcement region, whose writes wait for the entrance to settle plus one animation frame. The entrance is an opacity fade with a small per-point stagger, then stops; reduced motion renders the final state directly.

## Constraints

This is a zero-dependency, single-file standalone HTML component with no external requests or React Bits patterns. It uses canonical theme tokens, token-based colors, visible focus indicators, a mirrored accessible table, and an SVG descendant budget of 160. Text remains paired with the canonical backgrounds for at least 4.5:1 contrast in the seven themes and high contrast mode.

## Porting notes

In React, keep normalized data, readout text, and the announcement version in state or refs; route JSON, API, and message updates through one `applyData` reducer. In Vue, use refs and mounted/unmounted hooks for native listeners. In Next, initialize the SVG chart in a client component after hydration. Preserve the `data-uiw-chart` root, `__uiwChart.setData` API, stale-guarded post-settle announcement, focus targets, and table mirror in each port.
