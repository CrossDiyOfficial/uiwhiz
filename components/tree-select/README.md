# tree-select

A tree select for hierarchical single choice with filter and keyboard support.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent color | color | hex | #0b5fff |
| `--uiw-radius-lg` | Card corner radius | range | 8..48 step 1 (px) | 20 |

## Component

The trigger opens a panel with a filter input and a `role="tree"` of departments. Branches expand/collapse via toggle buttons or Left/Right arrows; Up/Down moves between visible nodes and Enter/Space selects, showing the full selected path. Filtering keeps ancestors of matches visible. Escape closes and returns focus to the trigger; Clear resets the value.

This README is the Rebuild Pack for `tree-select`: parameters, tokens, structure, constraints,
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

A labelled trigger button (`aria-haspopup="tree"`, `aria-expanded`), a dropdown panel with search input and nested tree lists (`treeitem`/`group` roles, `aria-expanded`/`aria-selected`), and a selected-path readout with Clear.

## Constraints

Zero-dependency single-file HTML with no external requests. Canonical `--uiw-*` tokens
cover seven themes, the christmas skin, and `data-contrast="high"`; text keeps at least
4.5:1 contrast against `--uiw-bg`. Visible `:focus-visible` rings, full keyboard reach,
ARIA roles/states kept in sync with the visual state, and a polite live region for
outcome announcements. Under `prefers-reduced-motion` all transitions are removed.
Demo data is local; a host wires the exposed API and events to its real data layer.

## Porting notes

In React keep expanded/selected/filter in state and render the tree recursively; in Vue use a recursive component. Preserve tree ARIA, arrow-key model, ancestor-preserving filter, and the `__uiwTreeSelect` API shape.
