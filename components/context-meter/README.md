# context-meter

A stacked context-window meter (system / tools / history / files) with threshold states, a compaction suggestion slot, and tabular-mono numbers.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent color | color | hex | #0b5fff |
| `--uiw-radius-lg` | Card corner radius | range | 8..48 step 1 (px) | 20 |

## Component

A stacked context-window meter (system / tools / history / files) with threshold states, a compaction suggestion slot, and tabular-mono numbers. Demo data is local and realistic; state changes are announced through a polite live region and exposed on a `window.__uiw*` API for host wiring and tests. Host data arrives via the `uiw-data` postMessage contract (same shape as the embedded `uiw-data` JSON block); theme, contrast, CSS vars, and low-power mode arrive via `uiw-theme` / `uiw-contrast` / `uiw-vars` / `uiw-power`.

This README is the Rebuild Pack for `context-meter`: parameters, tokens, structure, constraints,
and porting notes are sufficient to rebuild the component without the source file.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` / `--uiw-accent-2` | Primary action and active states / focus ring |
| `--uiw-bg` | Page background and text on accent fills |
| `--uiw-border` | Card, control, and divider borders |
| `--uiw-dur-1..4`, `--uiw-ease`, `--uiw-ease-out`, `--uiw-spring`, `--uiw-ease-out-expo`, `--uiw-ease-inout-cubic` | Motion timing (DESIGN §7 + aliases); `--uiw-stagger` 40ms, `--uiw-exit-ratio` .7 (exit = enter × ratio) |
| `--uiw-error` / `--uiw-success` | Error / success state |
| `--uiw-font` | Page typography; numbers use tabular mono |
| `--uiw-radius` / `--uiw-radius-lg` | Control and card corners |
| `--uiw-shadow` | Card shadow (removed in low-power mode) |
| `--uiw-surface` / `--uiw-surface-2` | Card/control fill and muted fill |
| `--uiw-text` / `--uiw-text-muted` | Primary and secondary text |

## Structure

A card with percent + used/capacity head, a segmented stacked bar (progressbar role), a legend with per-segment tokens and share, a suggestion slot, and simulate/compact/reset controls.

## Constraints

Zero-dependency single-file HTML with no external requests. Canonical `--uiw-*` tokens
cover seven themes, the christmas skin, and `data-contrast="high"`; text keeps at least
4.5:1 contrast against `--uiw-bg`. Visible `:focus-visible` rings, full keyboard reach,
ARIA roles/states kept in sync with the visual state, and a polite live region for
outcome announcements. Under `prefers-reduced-motion` all transitions and pulses are
removed; low-power mode (`data-power="low"`) drops shadows, stagger, and pulses and
shortens transitions. User-entered text is escaped before it is inserted as HTML.
Demo data is local; a host wires the exposed API and events to its real data layer.

## Porting notes

Feed capacity + segments via `uiw-data`. Thresholds: warn at 75%, critical at 90%. Segment colors map to accent-2/accent/success/muted tokens so every theme stays legible.
