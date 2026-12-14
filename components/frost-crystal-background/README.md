# frost-crystal-background

A WebGL2 frost-crystal background: voronoi ice facets, fern frost and sparkle for winter and glass themes.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Ice tint | color | CSS color | #0b5fff |
| `--uiw-accent-2` | Crystal tint | color | CSS color | #7c3aed |
| `--uiw-intensity` | Effect intensity | range | 0–100% | 60 |
| `--uiw-density` | Render scale | range | 25–100% | 50 |
| `--uiw-duration` | Motion preset | select | .18s/.35s/.6s | .35s |

## Component

frost-crystal-background: A WebGL2 frost-crystal background: voronoi ice facets, fern frost and sparkle for winter and glass themes. Category: `backgrounds-lighting`. Series: `glsl-backgrounds` (#102). Original implementation written in-house, Apache-2.0; the effect direction was inspired by the MIT-licensed glsl-studies collection, no shader code was copied.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary effect tint (shader uniform) |
| `--uiw-accent-2` | Secondary effect tint (shader uniform) |
| `--uiw-bg` | Page background and shader base color |
| `--uiw-surface` | Opaque copy backing and shader highlight color |
| `--uiw-border` | Stage and control edges |
| `--uiw-duration` | Motion speed preset (inverse shader time scale) |
| `--uiw-font` | System font stack |
| `--uiw-radius` | Control rounding |
| `--uiw-text` | Readable foreground on opaque backing |

## Structure

A full-bleed WebGL2 canvas sits behind an opaque copy card inside a rounded stage. One fullscreen triangle runs a single fragment shader; theme tokens are read from CSS custom properties and passed as uniforms, so all seven theme families and high contrast recolor the effect without shader changes. Parameters arrive through the standard `uiw-theme` / `uiw-contrast` / `uiw-vars` postMessage contract; `--uiw-intensity` and `--uiw-density` are component-local variables read on every parameter message. If WebGL2 is unavailable the stage keeps its token gradient fallback and the copy stays readable.

## Constraints

Zero dependencies; standalone single HTML file under 30 KB; no external resources. Canonical tokens embedded verbatim. Performance gates: default render scale 0.5x (`--uiw-density` 50%), devicePixelRatio capped at 2, automatic step-down to 0.35x/0.25x after 2 s below ~30 fps, pause on `visibilitychange` and when offscreen (IntersectionObserver), single static frame under `prefers-reduced-motion`. Text sits on opaque `--uiw-surface` backing with contrast ≥4.5:1 in every theme; the canvas is decorative (`aria-hidden`, pointer-events none). Focus-visible outline on all controls; touch targets ≥44px.

## Porting notes

React: create the GL context in an effect, keep program/uniform handles in refs, cancel the animation frame and disconnect observers on cleanup. Vue: same lifecycle in mounted/unmounted. Next: client component only, initialize after hydration. Map `uiw-theme`, `uiw-contrast` and `uiw-vars` messages to root data attributes and CSS custom properties, then re-read token colors into uniforms. Preserve the render-scale and reduced-motion gates when porting; do not raise the default scale on mobile.
