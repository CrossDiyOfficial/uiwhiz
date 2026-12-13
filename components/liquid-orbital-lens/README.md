# liquid-orbital-lens

A draggable self-built WebGL2 magnifier over a detailed built-in scene.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | hex color | #0b5fff |
| `--uiw-radius-lg` | Radius Lg | range | 8..36 step 1 (px) | 20px |
| `--uiw-duration` | Duration | select | .2s/.35s/.6s | .35s |
| `--uiw-shadow` | Shadow | color | hex color | #000000 |
| `--uiw-dispersion` | Chromatic dispersion | range | 0..0.05 step 0.005 | 0.02 |

## Component

**liquid-orbital-lens** — Pro `liquid-glass` component. It rasterizes its inline SVG scene and applies a radial WebGL2 refraction profile with center magnification and accent tint. The lens refracts/magnifies the component's own built-in demo-scene texture only; refracting arbitrary page content is not possible in a zero-dependency single file because DOM rasterization would require an external library.


Chromatic dispersion (glass batch, 2026-12-09): inside the lens the fragment shader now samples the scene texture three times per pixel — R at `q + dir*s*(1+split)`, G at `q`, B at `q - dir*s*(1-split)` with `s = split*e` growing toward the lens edge — so the rim splits into colour fringes. Refraction technique inspired by bilalgursen/liquid-glass (MIT). The 2D fallback canvas keeps a single sample (no dispersion) by design.
## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Lens tint |
| `--uiw-accent-2` | Rim and focus ring |
| `--uiw-bg` | Scene background |
| `--uiw-border` | Scene frame boundary |
| `--uiw-duration` | UI timing |
| `--uiw-font` | System font |
| `--uiw-radius-lg` | Frame radius |
| `--uiw-shadow` | Frame elevation; a color override is adapted to a full shadow |
| `--uiw-surface` | Scene surface |
| `--uiw-surface-2` | Scene planes |
| `--uiw-text` | Scene glyphs |
| `--uiw-radius` | Toolbar and control corner radius |
| `--uiw-text-muted` | Supporting text and hints |

## Structure

The scene is an inline SVG rasterized to a canvas. A focusable lens handle sits above the canvas and remains the live control during pointer dragging; WebGL renders on demand. The namespaced SVG is serialized with XMLSerializer and rasterized again on theme, contrast and token changes. Pixel-space aspect correction keeps the lens circular. Each completed scene rasterization uploads the texture once; dragging and magnification changes reuse it. Accent colors are normalized through a cached 1×1 Canvas 2D read-back, accepting short/full hex, rgb()/rgba() and named CSS colors. WebGL2 context creation or shader-link failure, or native `webglcontextlost` switches to a separate Canvas 2D canvas, which provides a static magnified clipped copy without radial refraction. Reduced transparency uses a solid surface-colored frame ring around the static magnified Canvas 2D view, with a transparent handle interior; reduced motion removes motion effects. The live region is permanently rendered and waits for a 160ms key pause or pointer release, then waits for transitions to settle and crosses one additional rAF before writing, with version invalidation. Pointer presses preserve the exact drag offset and require more than 4px movement, so taps do not drift. All canvases ignore pointer events.

## Constraints

Zero-dependency single-file HTML with inline SVG, WebGL2 and Canvas 2D. No external resources, network calls or React Bits patterns. Text uses token surfaces and must remain at least 4.5:1. The shader is intentionally small and self-built.

## Porting notes

React/Vue map lens position, magnification, drag state and fallback state to component state, register Pointer Events and keyboard handlers on mount, and cancel frames on unmount. Next renders the scene shell on the server and initializes WebGL only in a client boundary. Keep the texture boundary explicit: this component only samples its own rasterized scene. Preserve the postMessage token bridge and settled announcement timing.
