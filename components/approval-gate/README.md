# approval-gate

An agent approval gate: one active request at a time, the rest waiting in a queue rail.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent color | color | hex | #0b5fff |
| `--uiw-radius-lg` | Card corner radius | range | 8..48 step 1 (px) | 20 |

## Component

`approval-gate` presents agent approval requests for human review. Deliberately unlike the
reference vendor's stacked-pile visual (per the absorption review: change the visual
structure), this gate shows a single active request card with the remaining requests in a
queue rail. The card shows the requesting agent, the action summary, a risk chip, and a
parameters preview. Approve or Reject via buttons or the Y / N keys; Up / Down moves the
active request through the queue. Every decision opens an undo window (5 seconds by
default, `data-undo-ms` on the demo root) with a visible countdown message; after the
window the decision is written to the decision log and the next request becomes active.
Focus moves to the new active card's Approve button after a decision is recorded. This is
an original in-house implementation; all demo requests, copy, and example data are our own.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Active queue item and focus ring |
| `--uiw-bg` | Page background, chip and button text |
| `--uiw-border` | Card, button, and toast borders |
| `--uiw-duration` | Entrance duration |
| `--uiw-easing` | Entrance timing |
| `--uiw-font` | Page typography |
| `--uiw-radius` | Button corners |
| `--uiw-radius-lg` | Card and toast corners |
| `--uiw-shadow` | Card shadow |
| `--uiw-success` | Approve button fill and low-risk chip |
| `--uiw-error` | Reject button fill and high-risk chip |
| `--uiw-surface` | Card and button fill |
| `--uiw-surface-2` | Parameters block and toast fill |
| `--uiw-text` | Headings and body text |
| `--uiw-text-muted` | Agent line and hint text |

## Structure

The gate is a grid: a queue rail of buttons (one per pending request, `aria-current` on the
active one), the active request card (title, agent line, risk chip, parameters `<pre>`,
Approve / Reject actions), an undo toast (`role="status"`), a keyboard hint line, and a
decision log. A dedicated live region announces decisions and undo availability. The
medium-risk chip uses a local fixed amber `#92400e` — no warning token exists in the
canonical block (same documented exception as badge #72).

## Constraints

This is a zero-dependency, single-file standalone HTML component with no external requests.
It uses canonical theme tokens, token-based colors, visible focus indicators, and a live
region for decisions. Under `prefers-reduced-motion` all transitions are removed. Text
remains paired with the canonical backgrounds for at least 4.5:1 contrast in the seven
themes and high contrast mode. Decisions are demo-local: a host wires Approve / Reject /
Undo to its real approval backend and persists the log.

## Porting notes

In React, keep the pending queue, the active id, and the undo timer in state or refs;
route keyboard and button input through one `decide` reducer. In Vue, use refs and
mounted/unmounted hooks for native listeners. In Next, render the gate in a client
component after hydration. Preserve the single-card-plus-queue-rail structure, the Y / N
and arrow-key handling, the undo window, focus movement after commit, and the
`__uiwApprovalGate.decide` API in each port.
