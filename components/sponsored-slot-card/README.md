# sponsored-slot-card

A fixed sponsorship slot sold by the month: the sponsor's paid creative runs inside its booked window and house material fills the slot outside it.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | CTA background. |
| `--uiw-radius` | Card and CTA corner radius. |
| `--uiw-duration` | Reserved motion token (the card itself is static). |

## Component

This component is a sponsorship slot a site sells by the month （按月出售的赞助广告位）: the site owner fixes the region, a sponsor pays for a monthly term, and the sponsor's creative runs inside it. It is NOT affiliate advertising and NOT a network/AdSense slot. One component renders three size variants via `data-variant`: `featured` (large), `rail` (narrow), `infeed` (medium). The "Sponsored" label is rendered by the component itself, is always visible, and cannot be removed or hidden by data — that is an advertising-disclosure rule. Creative links carry `rel="sponsored noopener"` and `target="_blank"`.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Data contract

ToolWhiz adopts this component first for its paid sponsorship slots; other UIWhiz sites reuse the same file and contract unchanged. Hosts that need monthly reporting aggregate the two hook events on their side — the component deliberately ships no backend and makes no network requests.

## Structure

The contract is schedule-based, so selling a monthly term means editing data, never code:

```json
{
  "slot": "home-hero",
  "sponsored": {
    "sponsor": "Acme Tools",
    "title": "Acme Winter Sale",
    "body": "Up to 40% off precision drivers through December.",
    "cta": "Visit Acme",
    "href": "#acme",
    "startsAt": "2026-12-01T00:00:00+08:00",
    "endsAt": "2026-12-31T23:59:59+08:00"
  },
  "house": {
    "sponsor": "UIWhiz",
    "title": "The Christmas pack is here",
    "body": "Six seasonal components and a full Christmas skin for the library.",
    "cta": "See the pack",
    "href": "#house"
  }
}
```

Selection: the `sponsored` creative renders only when it is complete (sponsor / title / cta / href non-empty) and the current time is inside [`startsAt`, `endsAt`]. In every other case — unsold, incomplete, not yet started, expired — the `house` creative renders, so the slot never shows a hole. Omitted `startsAt`/`endsAt` bounds are open-ended (an undated creative runs until replaced); include a time of day in `endsAt` — a date-only value ends at UTC midnight and loses the last day. If even the house creative lacks a title/CTA, the card hides itself rather than rendering an empty shell. Creative hrefs are sanitised: only `#…`, `/…`, `http(s):` and `mailto:` survive; anything else degrades to `#`. Demo hrefs are fragments on purpose: real sponsor URLs are injected by the host via `setData` at runtime.

Tracking hooks are front-end only (no backend ships with the component). Both hooks fire for every rendered creative:

- Impression — `uiw-ad-impression`, fired once per creative render when at least 50% of the card is visible (IntersectionObserver).
- Click — `uiw-ad-click`, fired when the creative link is activated.

Each hook does all three of: dispatches a `CustomEvent` of the same name on `window`; posts `{ type, ...detail }` to `window.parent`; and calls `window.__uiwAdHook(type, detail)` when the host defines it. `detail` is `{ slot, sponsor, variant, ts }` (ts = epoch milliseconds). The card element always carries `data-uiw-slot` and, after render, `data-uiw-sponsor`, so hosts can also count with their own observers. Replace data via the `uiw-data` block, a `uiw-data` postMessage, or `window.__uiwAd.setData(next)`.

## Constraints

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Porting notes

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme. The Sponsored label is not data-driven and has no off switch.
