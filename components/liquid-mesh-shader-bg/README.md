# liquid-mesh-shader-bg

A WebGL2 silk-fluid mesh background with theme-derived colors and pointer disturbance.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | hex color | #0b5fff |
| `--uiw-accent-2` | Accent 2 | color | hex color | #7c3aed |
| `--uiw-duration` | Duration | select | .2s/.35s/.6s | .35s |
| `--uiw-radius-lg` | Radius Lg | range | 0..36 step 1 (px) | 20px |

Duration presets `.2s`, `.35s`, and `.6s` drive shader flow at 2×, 1× and 0.5× speed respectively. JS consumes the computed token, including uiw-vars overrides.

## Component

**liquid-mesh-shader-bg** is a Pro `backgrounds-lighting` component. A self-built WebGL2 fragment shader continuously renders a silk field from the computed accent, accent-2 and surface-2 tokens, while a smoothed pointer uniform disturbs the field. Rendering runs continuously only while the stage is visible and the document is visible.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | First shader color and CTA boundary |
| `--uiw-accent-2` | Second shader color |
| `--uiw-bg` | CSS fallback and scrim |
| `--uiw-border` | Stage boundary |
| `--uiw-duration` | Flow speed selection |
| `--uiw-font` | System font |
| `--uiw-radius-lg` | Stage radius |
| `--uiw-shadow` | Stage elevation |
| `--uiw-surface` | CTA backing |
| `--uiw-surface-2` | Third shader color |
| `--uiw-text` | Headline and copy |
| `--uiw-text-muted` | Status copy |
| `--uiw-easing` | CTA transition easing |
| `--uiw-radius` | Toolbar and control corner radius |

## Structure

A pointer-events-none canvas is the presentation layer, with a token scrim and readable live content above it. The canvas is capped at 1.5 device pixels per CSS pixel. IntersectionObserver and visibilitychange maintain separate visibility flags and cancel queued frames when pausing. Returning to a visible document cannot restart an offscreen stage, and only one rAF chain can run. Shader colors are normalized through a cached 1×1 Canvas 2D read-back, accepting short/full hex, rgb()/rgba() and named CSS colors. WebGL2 context creation or shader-link failure, or context loss applies a static three-radial CSS gradient. Reduced motion renders one static shader frame per state change; pointer movement requests no frames. Theme, contrast, token and resize changes redraw one static frame. The visible CTA feedback is plain text; a separate permanently rendered visually hidden live region waits for finite transitions to settle plus one rAF, using a version token to discard superseded feedback.

## Constraints

Zero-dependency single-file HTML, inline WebGL2 shader, no external resources or React Bits patterns, and readable text over a surface-backed scrim with at least 4.5:1 token contrast. No glass transparency behavior is required.

## Porting notes

React/Vue map palette, pointer target, visibility and fallback state to refs, register the pointer/observer/visibility listeners in an effect, and cancel rAF on cleanup. Next renders content and the CSS fallback on the server, then initializes WebGL in a client boundary. Re-read computed token colors on theme changes and keep the canvas behind live controls.
