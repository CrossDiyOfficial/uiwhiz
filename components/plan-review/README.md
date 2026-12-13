# plan-review

An editable agent plan with reorder/remove/add steps and an approve-to-run flow.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent color | color | hex | #0b5fff |
| `--uiw-radius-lg` | Card corner radius | range | 8..48 step 1 (px) | 20 |

## Component

Review the agent plan before it runs: edit, reorder, or drop steps, then approve. Demo data is local and realistic; state changes are announced through a polite live region and exposed on a `window.__uiw*` API for host wiring and tests.

This README is the Rebuild Pack for `plan-review`: parameters, tokens, structure, constraints,
and porting notes are sufficient to rebuild the component without the source file.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary action, selected and active states |
| `--uiw-accent-2` | Focus ring |
| `--uiw-bg` | Page background and text on accent fills |
| `--uiw-border` | Card, control, and divider borders |
| `--uiw-duration` / `--uiw-easing` | State transition timing |
| `--uiw-error` | Error state |
| `--uiw-font` | Page typography |
| `--uiw-radius` / `--uiw-radius-lg` | Control and card corners |
| `--uiw-shadow` | Card shadow |
| `--uiw-success` | Success state |
| `--uiw-surface` / `--uiw-surface-2` | Card/control fill and muted fill |
| `--uiw-text` / `--uiw-text-muted` | Primary and secondary text |

## Structure

A card with an ordered step list (text input, move up/down, remove, status per row), an add-step row, and Approve & run / Reset actions with a status line.

## Constraints

Zero-dependency single-file HTML with no external requests. Canonical `--uiw-*` tokens
cover seven themes, the christmas skin, and `data-contrast="high"`; text keeps at least
4.5:1 contrast against `--uiw-bg`. Visible `:focus-visible` rings, full keyboard reach,
ARIA roles/states kept in sync with the visual state, and a polite live region for
outcome announcements. Under `prefers-reduced-motion` all transitions are removed and
simulated progress runs near-instantly. User-entered text is escaped before it is
inserted as HTML. Demo data is local; a host wires the exposed API and events to its
real data layer.

## Porting notes

Keep the edit-until-approve lock and per-step status sync; in React hold steps in state and drive run progress from the host event stream.
