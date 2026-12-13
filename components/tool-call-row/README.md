# tool-call-row

A single row per agent tool call, with status, duration, and parameters on demand.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent color | color | hex | #0b5fff |
| `--uiw-radius` | Corner radius | range | 0..20 step 1 (px) | 12 |

## Component

`tool-call-row` renders a list of tool calls as rows. Each row shows a status icon (spinning
ring while running, check on success, alert on error), the tool name in monospace, and the
duration. Parameters live in a native `<details>` element, so expanding works with no
JavaScript at all; long parameter JSON is truncated at 400 characters with a Copy button.
Error rows show the error message and a Retry button that re-runs the call and reports the
outcome in the live region. This is an original in-house implementation (one row per call
with on-demand parameters is a generic industry pattern, not a copy of any vendor's
component). Data comes from a `uiw-data` JSON block and is capped by `CAPS = { maxCalls: 8 }`;
over-budget input is truncated by array order and a dashed `+N more` row is rendered.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Running status ring and summary link color |
| `--uiw-bg` | Page background, status icon text |
| `--uiw-border` | Row border |
| `--uiw-duration` | Entrance duration |
| `--uiw-easing` | Entrance timing |
| `--uiw-font` | Page typography |
| `--uiw-radius` | Row and button corners |
| `--uiw-success` | Success status fill |
| `--uiw-error` | Error status fill and error text |
| `--uiw-surface` | Row fill |
| `--uiw-surface-2` | Parameter block fill and running ring track |
| `--uiw-text` | Tool name and body text |
| `--uiw-text-muted` | Duration and `+N more` text |

## Data contract

`uiw-data` accepts `{ calls: [{ id: string, tool: string, status: "running" | "success" | "error", durationMs?: number, params?: object, result?: string, error?: string }] }`. A call with an unknown
status, a missing tool name, or a non-array `calls` is malformed and the last valid frame is
kept. The same `applyData` pipeline is exposed as `__uiwToolCalls.setData(obj)` on the demo
root and on `window`, and accepts `postMessage({ type: "uiw-data", data: obj })`. Status
changes are announced in the one dedicated live region, guarded by a version token.

## Structure

The list is a `<ul>` of `<li class="call">` rows. Each row holds a status icon span, a
monospace tool name, and a duration; the `<details>` block and the error body sit below the
row line. Rows are keyboard-focusable (`tabindex="0"`); Enter or Space on a focused row
toggles its details. The demo toolbar switches the current dataset through the same
`setData` path and offers a Stress toggle that injects an over-budget payload (11 calls)
to demonstrate truncation.

## Constraints

This is a zero-dependency, single-file standalone HTML component with no external requests.
It uses canonical theme tokens, token-based colors, visible focus indicators, and a live
region for status changes. Text remains paired with the canonical backgrounds for at least
4.5:1 contrast in the seven themes and high contrast mode. The Retry simulation is
demo-only: a host wires the Retry button to its real tool runner.

## Porting notes

In React, keep the calls array and the live-region version in state or refs; route JSON,
API, and message updates through one `applyData` reducer. In Vue, use refs and
mounted/unmounted hooks for native listeners. In Next, initialize the list in a client
component after hydration. Preserve the `__uiwToolCalls.setData` API, CAPS clamping,
stale-guarded announcement, and the native `<details>` fallback in each port.
