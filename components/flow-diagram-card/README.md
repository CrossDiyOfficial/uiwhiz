# flow-diagram-card

A data-driven node-and-edge diagram card with three layouts — layered architecture, topological flow, and sequence — under a hard complexity budget.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Focus node color | color | hex | theme |
| `--uiw-accent-2` | Focus node 2 color | color | hex | theme |
| `--uiw-radius-lg` | Node corner radius | range | 8..28 step 1 (px) | theme |
| `--uiw-duration` | Entrance duration | select | .2s/.35s/.6s | .35s |

## Component

`flow-diagram-card` is a Pro charts-diagrams component that renders a data-driven SVG structure diagram. It is an original in-house implementation (形态为我方原创实现) built to `COMPONENTS-CHARTS-SPEC`. Layout is a built-in layered assignment computed in O(N+E); there is no force-directed iteration and no animation loop.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | First focus node tint and stroke |
| `--uiw-accent-2` | Second focus node tint and stroke, and focus outline |
| `--uiw-bg` | Page background |
| `--uiw-border` | Node stroke, lifelines and placeholder dash |
| `--uiw-duration` | Entrance duration |
| `--uiw-easing` | Entrance timing |
| `--uiw-font` | Page and diagram typography |
| `--uiw-radius` | Frame and button corners |
| `--uiw-radius-lg` | Node corner radius |
| `--uiw-shadow` | Chart frame shadow |
| `--uiw-surface` | Chart surface, focus tint base and edge-label halo |
| `--uiw-surface-2` | Normal node fill |
| `--uiw-text` | Node labels, page text and readout |
| `--uiw-text-muted` | Edges, arrowheads, edge labels and placeholder |

## Data contract

`uiw-data` accepts `{ layout: "layers" | "flow" | "sequence", nodes: { id: string, label: string, layer?: number, focus?: boolean }[], edges: { from: string, to: string, label?: string }[] }`. Node ids must be unique (a repeated id keeps the first occurrence). Edges referencing unknown node ids are dropped; any other malformed node or edge, a missing/invalid `layout`, or a non-array `nodes` retains the last valid frame. An edge from a node to itself is drawn only in sequence layout (as a loop); in layers/flow it is omitted from the drawing and counted in the `+N more` total. Edges whose endpoints survive are drawn up to the cap before any counting, so the placeholder total always equals the number of items not drawn. Only a literal `focus: true` counts as a focus request.

Complexity is clamped by `CAPS = { maxNodes: 12, maxEdges: 16, maxFocus: 2, maxLayers: 4, maxActors: 6, maxMessages: 10, svgBudget: 220 }`, and every clamp reads from CAPS:

- **layers / flow**: at most 12 nodes and 16 edges render. **sequence**: at most 6 actors and 10 messages render.
- Over-budget input is truncated by array order and a dashed `+N more` placeholder node is rendered after the diagram, where N counts all omitted items (nodes + edges). The hidden data table always lists the FULL node and edge sets.
- Focus nodes beyond the first two degrade to normal nodes.
- `layer` is clamped to 0..3 (missing or non-numeric layer → 0). Rows are drawn for the layers present, in ascending layer order.
- Node labels longer than 14 characters are truncated with an ellipsis in the diagram (full text in the target aria-label and the data table); edge labels longer than 10 characters are truncated the same way (full text in the data table).

Layouts:

- **layers** — nodes are grouped into rows by `layer` (at most 3 nodes per visual row; wider layers wrap into additional rows), each row centered horizontally; edges route as elbows through the gap below the source row (same-row edges route over the top; upward edges and downward edges that skip a row leave and enter through the clear gaps and a right-margin channel, never through a row's node band).
- **flow** — nodes are ordered by a topological sort of the edges in a single column; adjacent edges draw straight down, longer edges route through a right-side channel. If the edges contain a cycle, the diagram falls back to the layers layout and the summary notes `cycle detected, shown as layers`.
- **sequence** — nodes become actor columns with dashed lifelines (focus and layer do not apply); actor pitch and box width are chosen together so boxes stay disjoint at the six-actor cap, and actor labels additionally truncate to fit their column; edges become messages drawn top-to-bottom in array order, with arrowheads at the receiver; a message from an actor to itself draws a small loop.

Readouts use `Label — layer N` (or `Label — focus, layer N`) in layers/flow and `Label — actor` in sequence, identically for hover and keyboard focus. The summary follows the form `Flow diagram, layers layout, 7 of 7 nodes, 6 of 6 edges, 2 focus`, with cycle and truncation suffixes when they occur. An empty `nodes` array renders `No data` as a valid empty state.

The JSON block is the reload path. The same `applyData` pipeline is exposed as `chart.__uiwChart.setData(obj)` on the `[data-uiw-chart]` root and accepts `postMessage({ type: "uiw-data", data: obj })`. The demo toolbar switches the current dataset across the three layouts through the same path, loads a dedicated sequence dataset, and offers a Stress data toggle that injects an over-budget payload (15 nodes, 20 edges, 3 focus requests, over-long labels) through `postMessage` to demonstrate truncation.

## Structure

The chart figure contains one SVG for edges, lifelines, node boxes and labels, an overlaid SVG of keyboard-focusable node targets in visual order, a visible readout, and a data table inside a visually hidden overflow-clipped wrapper (Item / Label / Detail rows for every node and edge; the wrapper, not the table's own box, carries the clipping, so the table's intrinsic width can never expand the document). Normal nodes use a `--uiw-surface-2` fill with a `--uiw-border` stroke and `--uiw-text` label; the first focus node tints and strokes with `--uiw-accent`, the second with `--uiw-accent-2`, keeping label text at full contrast. Edges are 1px `--uiw-text-muted` paths with arrowheads; edge labels sit in the routing gaps with a surface halo so they never paint over node boxes. The entrance draws edges (stroke-dashoffset) and fades nodes over `--uiw-duration` with a small per-node stagger capped at 300 ms, then stops; reduced motion renders the final state directly. Announcements use the one dedicated live region and are written after the entrance settles plus one animation frame, guarded by a version token.

## Constraints

This is a zero-dependency, single-file standalone HTML component with no external requests or React Bits patterns. It uses canonical theme tokens, token-based colors, visible focus indicators, a mirrored accessible table, and an SVG descendant budget of 220. Text remains paired with the canonical backgrounds for at least 4.5:1 contrast in the seven themes and high contrast mode.

## Porting notes

In React, keep normalized data, layout output, readout text, and the announcement version in state or refs; route JSON, API, and message updates through one `applyData` reducer. In Vue, use refs and mounted/unmounted hooks for native listeners. In Next, initialize the SVG diagram in a client component after hydration. Preserve the `data-uiw-chart` root, `__uiwChart.setData` API, CAPS clamping, stale-guarded post-settle announcement, focus targets, and table mirror in each port.
