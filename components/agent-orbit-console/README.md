# agent-orbit-console

A radial command console that spatializes six agent statuses around one release core.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Core and pulse color | color | CSS color | #0b5fff |
| `--uiw-accent-2` | Busy glow | color | CSS color | #7c3aed |
| `--uiw-radius-lg` | Panel corners | range | 12–32px, step 1 | 20px |
| `--uiw-duration` | Orbit speed | select | .2s/.35s/.6s | .35s |

## Component

**agent-orbit-console** — Pro `agent-interface` overview. Original in-house implementation; 形态为我方原创实现; the radial orbit layout and pulse mechanics are in-house designs; BoardUI multi-agent workspace is a category-level reference only and its layout is not reproduced.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Core and pulse color |
| `--uiw-accent-2` | Busy ring glow |
| `--uiw-bg` | Page background |
| `--uiw-border` | Orbit and table rules |
| `--uiw-duration` | Control timing |
| `--uiw-font` | System font |
| `--uiw-radius` | Buttons |
| `--uiw-radius-lg` | Stage and panel corners |
| `--uiw-shadow` | Panel elevation |
| `--uiw-surface` | Stage, core and panel |
| `--uiw-surface-2` | Hover surface |
| `--uiw-success` | Ready status dot |
| `--uiw-text` | Main text |
| `--uiw-text-muted` | Supporting text |

## Structure

One shared six-record data model renders the orbit and the equivalent semantic table. The orbit has rings at 92, 160 and 228px with six live node buttons that scale down to fit the small stage (up to 58px); each node is centered from fixed stage anchors, preserving edge clearance and keeping its center inside the stage. Clicking a node opens a real DOM detail panel and returns focus to the node on close. Any active node pointer hover or keyboard focus pauses motion until all hovered and focused nodes release. The detail panel follows the stage, so it never covers Orbit/List controls; close restores focus to the control that opened it. Busy paths have glowing SVG ring segments. Reduced motion fixes nodes at their initial angles and hides all pulses. Hidden and offscreen states cancel the single rAF loop.

## Constraints

Zero-dependency single-file HTML, under 30 KB, no external resources or React Bits patterns. Text sits on token surfaces at ≥4.5:1. Six nodes and two normal-motion pulses are within the six-node/four-pulse caps.

## Porting notes

React/Vue map the shared agent array to orbit nodes and table rows, with selected agent and view as state. Register pointer, focus and click listeners in lifecycle hooks, and cancel the rAF loop and observer on unmount. Next uses a client boundary for motion and focus management. Preserve the list fallback, node focus pause, message bridge and panel return-focus behavior.