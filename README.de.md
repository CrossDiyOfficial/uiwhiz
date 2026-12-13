# UIWhiz — KI-freundliche UI-Motion-Komponentenbibliothek

**[English](README.md) · [中文](README.zh.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Español](README.es.md) · [한국어](README.ko.md) · [日本語](README.ja.md)**

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](LICENSE)

> ⚠️ Machine-translated from the [English README](README.md) — `pending native review`. Corrections via pull request are welcome.

**125 produktionsreife UI-Motion-Komponenten**, vollständig Open Source unter GPL-3.0. Keine Bezahlstufen, keine Lizenzschlüssel — die gesamte Bibliothek darf gemäß GPL frei genutzt, studiert, verändert und weiterverbreitet werden.

Für unabhängige Entwickler und KI-Coding-Workflows: Jede Komponente ist eine einzelne, eigenständige HTML-Datei ohne Abhängigkeiten (≤30 KB), die Sie — oder Ihr KI-Coding-Agent — in jedes Projekt kopieren und anpassen können.

## Warum „KI-freundlich“

- **Einzeldatei, null Abhängigkeiten**
- **Design-Tokens als einzige Quelle der Wahrheit (`--uiw-*` CSS-Variablen, siehe design-tokens.yaml)**
- **Maschinenlesbare Spezifikationen docs/DESIGN.md und docs/INTERACTIONS.md**
- **Einheitlicher Datenvertrag (uiw-params + postMessage)**
- **Selbstverifizierung: node tests/validate-component.mjs prüft alle 125 Komponenten**
- **24 Komponenten für KI-Agenten-Oberflächen**

## Inhalt

| AI Agent / Liquid glass / Cards / Inputs / Backgrounds / Navigation / Buttons / Promotions / Mobile / Text / Charts / Themes | 24/16/16/15/11/10/7/6/6/5/5/4 = **125** |

Plus 21 Feiertags-Themenpakete (themes/) und 7 Themenfamilien + Hochkontrastmodus, mit Respekt für prefers-reduced-motion. Komponenten werden in echten Produktionssites getestet und aktiv gepflegt.

## In Produktion

- **[GameWebHub](https://gamewebhub.com)** — GameWebHub (gamewebhub.com) — mehrsprachiges Browsergames-Portal (8 Sprachen)
- **[TheToolWhiz](https://thetoolwhiz.com)** — TheToolWhiz (thetoolwhiz.com) — mehrsprachige Online-Tools-Site (8 Sprachen, 240+ Tools)

## Sprachen (i18n)

Komponentennamen, Zusammenfassungen und Kategorien in 8 Sprachen in i18n/: English (Quelle), 中文, Deutsch, Português, Français, Español, 한국어, 日本語. Englisch ist die Quelle; die anderen sieben sind maschinell übersetzt und als pending native review markiert — Korrekturen per Pull Request willkommen.

## Schnellstart

Öffnen Sie eine Komponente direkt im Browser oder kopieren Sie die Datei in Ihr Projekt und überschreiben Sie die --uiw-*-Variablen.

```bash
open components/elastic-sliding-tabs/index.html
node tests/validate-component.mjs   # 125
node tests/validate-themes.mjs      # 21 packs, 168 checks
```

## Roadmap

MCP-Server und Agent-Skill-Verteilung (in Entwicklung); mehr Agenten-/Enterprise-Komponenten; weitere Feiertagspakete und Themen.

## Lizenz

[GPL-3.0](LICENSE) — GPL-3.0 © CrossDIY. Verteilte veränderte Versionen müssen unter derselben Lizenz bleiben.
