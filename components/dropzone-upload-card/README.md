# dropzone-upload-card

A keyboard accessible file dropzone with real local file names and simulated progress.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | hex color | #0b5fff |
| `--uiw-radius-lg` | Radius Lg | range | 8..32 step 1 (px) | 20px |
| `--uiw-duration` | Duration | select | .2s/.35s/.6s | .35s |
| `--uiw-success` | Success | color | hex color | #067647 |

The Duration presets map `.2s` to 600ms, `.35s` to 1200ms and `.6s` to 2400ms simulated upload time; JS reads the computed token during progress, including postMessage overrides.

## Component

**dropzone-upload-card** is a Pro `inputs-feedback` component using a label-bound multiple file input, Drag API events and inline SVG status icons. Progress is simulated locally; no file is sent anywhere.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Dropzone and progress accent |
| `--uiw-bg` | Dropzone backing |
| `--uiw-border` | Dashed area and row boundary |
| `--uiw-duration` | Border timing and simulated upload duration presets |
| `--uiw-font` | System font |
| `--uiw-radius` | Row and control radius |
| `--uiw-radius-lg` | Card and dropzone radius |
| `--uiw-shadow` | Card elevation |
| `--uiw-success` | Completed progress |
| `--uiw-surface` | Card surface |
| `--uiw-surface-2` | File row surface |
| `--uiw-text` | Primary copy |
| `--uiw-text-muted` | File metadata |
| `--uiw-accent-2` | Secondary accent and keyboard focus indicator |

## Structure

The label activates the hidden multiple file input from click, Enter and Space; the hidden input has tabindex −1. Existing rows stay mounted. All row insertions/removals queue while any pointer is pressed inside the card, then flush after release. Dragenter/dragleave use a depth counter, so child crossings do not flicker the active state. Files render as rows with real name and size, simulated rAF progress (1.2 seconds by default), a completion check icon and text set only once done is true and remove button. The sample button supports keyboard-only testing. Reduced motion completes progress immediately and stops border flow. The permanent live region announces additions, uploads and removals in queue order after all finite card transitions settle plus one rAF. Progress and mutations increment a version token to restart the settle wait; per-message file validity discards removed-file completions without swallowing other files’ completions.

## Constraints

Zero-dependency single-file HTML, no network calls or external resources, inline SVG only, and no React Bits patterns. Progress is explicitly simulated and text remains token-based with at least 4.5:1 contrast.

## Porting notes

React/Vue map `entries`, drag depth and progress timers to state, use controlled file input reset after each selection, and clean timers/frames on unmount. Next keeps the label and sample action in server markup, attaching Drag API and File APIs in a client component. Preserve the one live region and delayed announcements.
