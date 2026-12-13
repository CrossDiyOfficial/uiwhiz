# milestone-timeline

A read-only horizontal or vertical timeline of dated milestones.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Done/current color | color | theme color | theme |
| `--uiw-accent-2` | Current marker color | color | theme color | theme |
| `--uiw-radius` | Node radius | range | 4..10 step 1 (px) | 6px |
| `--uiw-duration` | Entrance duration | select | .2s/.35s/.6s | .35s |

## Component

`milestone-timeline` is a read-only milestone information diagram in the `charts-diagrams` category, tier `pro`. Unlike #51 `helix-steps`, which is an interactive step control for expressing the user's current step, this is an informational diagram: milestones do not navigate or respond as controls, and `current` is only a data-given visual marker. This form is an original in-house implementation (形态为我方原创实现) built to `COMPONENTS-CHARTS-SPEC`.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Completed milestone fill and check mark |
| `--uiw-accent-2` | Current milestone double-ring marker and focus outline |
| `--uiw-bg` | Page background and completed check-mark foreground |
| `--uiw-border` | Timeline frame, axis line, and default (todo) marker outline |
| `--uiw-duration` | Axis entrance animation duration |
| `--uiw-easing` | Axis entrance timing curve |
| `--uiw-font` | Page and toolbar typography |
| `--uiw-radius` | Toolbar, frame, and marker radius parameter |
| `--uiw-surface` | Timeline frame and marker background |
| `--uiw-text` | Page and milestone title text |
| `--uiw-text-muted` | Intro, dates, body text, and empty-state text |

## Data contract

`uiw-data` accepts `{ orientation: "horizontal"|"vertical", items: [{ date: string, title: string, body?: string, state: "done"|"current"|"todo" }] }`. The sample shows Beta done, Launch current, and v2 todo. The `CAPS` are `{ maxItems: 10, maxCurrent: 1, svgBudget: 140 }`. Input with over 10 items, wrong types, missing required fields, or an invalid orientation is ignored, preserving the last valid frame. Unknown state values become `todo`; when several items say `current`, only the first stays current and the summary notes that later markers are shown as upcoming. An empty `items` array is valid and renders “No data”. Change data by editing the JSON block and reloading, calling `root.__uiwChart.setData(obj)` on `[data-uiw-chart]`, or posting `{ type: "uiw-data", data: obj }`; all three use the same validation and render path.

## Structure

The visual timeline is a `role="img"` with an updating label summary; a visually-hidden table mirrors each milestone and its normalized state as the accessible equivalent. Milestone nodes are not links, buttons, or focus targets. Done uses a filled marker with a check, current uses a double ring, and todo uses a hollow marker. Missing body text leaves only date and title. An empty timeline shows muted “No data”. The toolbar orientation toggle changes the configured direction; horizontal timelines switch to the vertical render path under 560px. The axis grows once on entrance and reduced-motion renders the static end state; there is no perpetual animation loop. Data changes are announced in the single visually-hidden live region after the entrance settles and an additional animation frame.

## Constraints

Zero-dependency standalone single-file HTML with embedded canonical tokens, no external resources, readable token-based text contrast of at least 4.5:1, and no React Bits patterns. The visual marker is informational and never an action target.

## Porting notes

In React, normalize API, JSON, and message data through one state reducer before rendering, and keep the orientation demo control separate from milestone records. In Vue, use a single normalized data ref with mounted/unmounted native message and resize listeners. In Next, initialize the interactive demo shell client-side after hydration while preserving the data attribute, single-pipeline API, hidden table, and settled stale-guarded announcement.
