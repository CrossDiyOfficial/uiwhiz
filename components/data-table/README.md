# data-table

An enterprise data table with sorting, filtering, row selection, and paging.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent color | color | hex | #0b5fff |
| `--uiw-radius-lg` | Card corner radius | range | 8..48 step 1 (px) | 20 |

## Component

Search and status filters narrow the rows; Customer, Amount, and Date headers toggle ascending/descending sort with `aria-sort` kept in sync. Row checkboxes plus a tri-state select-all (indeterminate when partially selected) track selection across pages, and Previous/Next paging shows a result range. An explicit empty state appears when filters match nothing.

This README is the Rebuild Pack for `data-table`: parameters, tokens, structure, constraints,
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

Controls row (search, status select, selection count), a scrollable table region with sortable header buttons, status pills, and a footer with range text and pager buttons. Selected rows carry `aria-selected` and a muted fill.

## Constraints

Zero-dependency single-file HTML with no external requests. Canonical `--uiw-*` tokens
cover seven themes, the christmas skin, and `data-contrast="high"`; text keeps at least
4.5:1 contrast against `--uiw-bg`. Visible `:focus-visible` rings, full keyboard reach,
ARIA roles/states kept in sync with the visual state, and a polite live region for
outcome announcements. Under `prefers-reduced-motion` all transitions are removed.
Demo data is local; a host wires the exposed API and events to its real data layer.

## Porting notes

In React keep filter/sort/page/selection in state and derive rows with memoised selectors; in Vue use refs and computed rows. Preserve `aria-sort`, the indeterminate select-all, selection surviving paging, and the `__uiwDataTable` API shape.
