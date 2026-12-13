# ad-slot

A fixed-size, CLS-safe ad slot — the TEMPLATE-STANDARD M7 template piece (gap audit C8).

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | House-unit kicker colour and link hover colour. |
| `--uiw-radius` | Corner radius of the slot box and the network frame. |

## Component

One slot box with a fixed height per `data-size`: `leaderboard` 970×90 (90px),
`in-feed` (110px), `rail` 300×250, `mobile-banner` 320×100. The box keeps its fixed
height across provider swaps, so filling the slot never shifts the page (no CLS).
Provider by `data-provider`: `house` renders the house-ad unit (kicker / name /
description, row layout — the demo link is a fragment; the production build injects
the real sister-site URL per LAUNCH-PLAYBOOK §四); `network` renders the network
placeholder frame ("Advertisement" label + locale tag, reserved space only — the
network script is injected by the host at build time, never by this component, so the
file makes zero external requests). The locale tag follows `data-locale` (en/de/ja)
and the "Ad"/"Sponsored" marking is always visible. House ads are the default until
a network is approved per slot.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`) plus the demo-only size / provider / locale controls.

## Constraints

Zero dependencies and zero external requests. No ad network is ever loaded by this
component — that is the host build's job, per slot config. Never render a network slot
without the locale tag and the "Advertisement" marking. Never animate the slot box
itself (height changes are layout shift by definition). Motion collapses under
`prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator
in every theme.

## Porting notes

When porting, take the `.ad-slot` rules, the size heights and the two inner views. The
host build owns the provider config (house target per slot, network client/slot ids)
and injects it at build time — this component only renders what the config selects.
This slot is the AdSense fixed-size piece from TEMPLATE-STANDARD M7; it is not the
paid sponsored-content card (`sponsored-slot-card` #71), which sells direct placements
instead of network inventory.

