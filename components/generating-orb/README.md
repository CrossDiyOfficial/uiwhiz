# generating-orb

A stateful light orb with slowly turning filaments and a settled crystal finish.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Primary glow | color | CSS color | #0b5fff |
| `--uiw-accent-2` | Filament highlight | color | CSS color | #7c3aed |
| `--uiw-blur` | Outer glow | range | 0–32px, step 1 | 16px |
| `--uiw-duration` | Pulse speed | select | .2s/.35s/.6s | .35s |

## Component

**generating-orb** — Pro `agent-interface` status visual. Original in-house implementation; 形态为我方原创实现; HorizonX Generating Orb is a name-level reference only.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Filament color |
| `--uiw-accent-2` | Alternate filament and facet color |
| `--uiw-blur` | Orb outer glow radius |
| `--uiw-duration` | Breathing and drift rate |
| `--uiw-bg` | Page background |
| `--uiw-border` | Card boundary |
| `--uiw-error` | Error state |
| `--uiw-font` | System font |
| `--uiw-radius` | Buttons |
| `--uiw-radius-lg` | Card corners |
| `--uiw-shadow` | Card elevation |
| `--uiw-success` | Completed state |
| `--uiw-surface` | Card and orb base |
| `--uiw-surface-2` | Orb highlight |
| `--uiw-text` | Main text |
| `--uiw-text-muted` | Eyebrow |

## Structure

Canvas 2D draws 36 clipped filaments and eight completion facets. Four native buttons set idle, generating, done and error. `data-state` mirrors the selected state. Error status text sits on the opaque surface for contrast, and all Error filaments use `--uiw-error`; done uses `--uiw-success`. Generating adds twelve outward rim tendrils. The canvas is decorative and hidden from assistive technology. Idle breathes slowly, Generating breathes at the selected duration and draws rim tendrils, Error uses the selected duration for its irregular shake and higher filament jitter, and Done fades stable facets in over an independent 450ms finite transition. The finite Done fade completes even when the perpetual motion gate is paused, while the pause rule wins over every state-specific CSS animation. Reduced motion draws one frame and stops. The permanent live region announces after the state label is painted and a further animation frame passes; a newer state invalidates pending speech.

## Constraints

Zero-dependency single-file HTML, under 30 KB, no external resources or React Bits patterns. Text is placed on opaque token surfaces for ≥4.5:1 token contrast. Canvas count is one and filament count is 36/48 maximum.

## Porting notes

React/Vue map `data-state` and the four labels to state, and start/cancel the Canvas frame loop in lifecycle hooks. Next can render the initial idle state and initialize Canvas in a client boundary. Preserve the permanent live region, postMessage bridge and version-guarded painted-state announcement.