# agent-branch-visualizer

One engine for activity logs and checkpoints: parallel agent branches as swimlanes, with git-style checkpoint nodes you can roll back to.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | First focus node color | color | hex | #0b5fff |
| `--uiw-accent-2` | Second focus node color | color | hex | #7c3aed |
| `--uiw-radius-lg` | Node corner radius | range | 8..28 step 1 (px) | 20 |
| `--uiw-duration` | Entrance duration | select | .2s/.35s/.6s | .35s |

## Component

`agent-branch-visualizer` merges the two review items A2 (activity log) and A4 (checkpoints)
into one branch-visualization engine, as the absorption review requires (one shared layout
engine, never two). Nodes are grouped into swimlanes by `branch`; columns come from a
layered assignment computed in O(N+E) with no force-directed iteration and no animation
loop, following the #62 flow-diagram-card layout approach (re-implemented in this file).
Checkpoint nodes (`checkpoint: true`) render with a dashed outline and a marker dot; selecting
one opens a detail panel with a Rollback button, an inline confirm step, and — on confirm —
the checkpoint and everything downstream on its branch is dimmed and tagged rolled back.
Complexity is clamped by `CAPS = { maxNodes: 12, maxEdges: 16, maxBranches: 4, maxFocus: 2, svgBudget: 220 }`, and every clamp reads from CAPS. Over-budget input is truncated by array
order and a dashed `+N more` placeholder node is rendered; the hidden data table always
lists the FULL node and edge sets. v1 scope is short/static logs only — virtual scrolling
is deferred to a later batch and is not attempted here. This is an original in-house
implementation; branch lanes, checkpoints, and rollback are generic workflow patterns, and
all demo copy and example data are our own.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | First focus node stroke, checkpoint marker, selected node stroke |
| `--uiw-accent-2` | Second focus node stroke |
| `--uiw-bg` | Page background |
| `--uiw-border` | Diagram and panel borders |
| `--uiw-duration` | Entrance duration |
| `--uiw-easing` | Entrance timing |
| `--uiw-font` | Page and diagram typography |
| `--uiw-radius` | Button corners |
| `--uiw-radius-lg` | Diagram, panel, and node corners |
| `--uiw-shadow` | Diagram shadow |
| `--uiw-surface` | Diagram and panel fill |
| `--uiw-surface-2` | Normal node fill and lane bands |
| `--uiw-text` | Node labels, page text, and readout |
| `--uiw-text-muted` | Edges, arrowheads, lane labels, and placeholder |

## Data contract

`uiw-data` accepts `{ nodes: [{ id: string, label: string, branch?: string, checkpoint?: boolean, status?: "done" | "running" | "failed", focus?: boolean }], edges: [{ from: string, to: string, label?: string }] }`. Node ids must be unique (a repeated id, a missing label, or a non-array `nodes`/`edges` keeps the last valid frame). Edges referencing unknown node ids are dropped. Node labels longer than 14 characters are truncated with an ellipsis in the diagram (full text in the node's aria-label and the data table). Focus nodes beyond the first two degrade to normal nodes. The JSON block is the reload path. The same `applyData` pipeline is exposed as `branch.__uiwBranch.setData(obj)` on the demo root and accepts `postMessage({ type: "uiw-data", data: obj })`. Readouts use `Label — checkpoint, branch` identically for click and keyboard selection. The summary follows the form `Branch view, 7 of 7 nodes, 2 branches, 1 checkpoint`, with rolled-back and truncation suffixes when they occur. An empty `nodes` array renders an empty diagram with a `0 of 0 nodes` summary as a valid empty state.

## Structure

The diagram figure contains one SVG for lane bands, edges, and node groups, a detail panel
below it, a visible readout, and a data table inside a visually hidden overflow-clipped
wrapper (Item / Label / Detail rows for every node and edge; the wrapper, not the table's
own box, carries the clipping). Nodes are keyboard-focusable groups (`tabindex="0"`,
`role="button"`); Enter or Space selects. Checkpoint selection shows the rollback action;
the confirm step is inline in the panel. Announcements use the one dedicated live region
and are written after a rollback commits, guarded by a version token. The demo toolbar
switches the current dataset through the same `setData` path and offers a Stress toggle
that injects an over-budget payload (15 nodes, 20 edges) to demonstrate truncation.

## Constraints

This is a zero-dependency, single-file standalone HTML component with no external requests.
It uses canonical theme tokens, token-based colors, visible focus indicators, a mirrored
accessible table, and an SVG descendant budget of 220. Text remains paired with the
canonical backgrounds for at least 4.5:1 contrast in the seven themes and high contrast
mode. Rollback is demo-local state: a host wires the confirm action to its real checkpoint
restore and persists the rolled-back set.

## Porting notes

In React, keep normalized data, layout output, readout text, and the announcement version
in state or refs; route JSON, API, and message updates through one `applyData` reducer. In
Vue, use refs and mounted/unmounted hooks for native listeners. In Next, initialize the
SVG diagram in a client component after hydration. Preserve the `__uiwBranch.setData` API,
CAPS clamping, stale-guarded announcement, focus targets, and table mirror in each port.
