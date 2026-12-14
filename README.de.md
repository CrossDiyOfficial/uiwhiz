# UIWhiz — KI-freundliche UI-Motion-Komponentenbibliothek

**[English](README.md) · [中文](README.zh.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Español](README.es.md) · [한국어](README.ko.md) · [日本語](README.ja.md)**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

> ⚠️ Machine-translated from the [English README](README.md) — `pending native review`. Corrections via pull request are welcome.

**128 produktionsreife UI-Motion-Komponenten**, vollständig Open Source unter Apache-2.0. Keine Bezahlstufen, keine Lizenzschlüssel — die gesamte Bibliothek darf gemäß GPL frei genutzt, studiert, verändert und weiterverbreitet werden.

Für unabhängige Entwickler und KI-Coding-Workflows: Jede Komponente ist eine einzelne, eigenständige HTML-Datei ohne Abhängigkeiten (≤30 KB), die Sie — oder Ihr KI-Coding-Agent — in jedes Projekt kopieren und anpassen können.

## Warum „KI-freundlich“

- **Einzeldatei, null Abhängigkeiten**
- **Design-Tokens als einzige Quelle der Wahrheit (`--uiw-*` CSS-Variablen, siehe design-tokens.yaml)**
- **Maschinenlesbare Spezifikationen docs/DESIGN.md und docs/INTERACTIONS.md**
- **Einheitlicher Datenvertrag (uiw-params + postMessage)**
- **Selbstverifizierung: node tests/validate-component.mjs prüft alle 128 Komponenten**
- **24 Komponenten für KI-Agenten-Oberflächen**

## Für KI-Agenten

Diese Bibliothek ist dafür gebaut, von KI-Coding-Agenten eingesetzt zu werden — nicht nur von Menschen gelesen. Lassen Sie Ihren Agenten diese Dateien in dieser Reihenfolge lesen:

1. [`llms.txt`](llms.txt) — Einstieg für Agenten: vollständiger Katalog aller 128 Komponenten mit Zusammenfassungen und Links zu jeder Spezifikationsseite.
2. [`manifest.json`](manifest.json) — maschinenlesbarer Katalog: Komponenten-Metadaten, Parameter-Schemas, Theme-Familien und Design-Tokens.
3. [`design-tokens.yaml`](design-tokens.yaml) + [`site/assets/tokens.css`](site/assets/tokens.css) — einzige Quelle der `--uiw-*`-Tokens; Variablen überschreiben statt Komponenten zu ändern.
4. [`docs/DESIGN.md`](docs/DESIGN.md) und [`docs/INTERACTIONS.md`](docs/INTERACTIONS.md) — Designsystem- und Interaktionsregeln, direkt für Agenten geschrieben.
5. `components/<slug>/README.md` + `components/<slug>/index.html` — jede Komponente ist eine eigenständige Datei ohne Abhängigkeiten; der `uiw-params`-JSON-Block deklariert alle Parameter, Theme/Kontrast/Variante folgen dem einheitlichen `postMessage`- + CSS-Variablen-Vertrag. Datei kopieren, Parameter setzen, fertig — kein Build-Schritt.
6. [`i18n/`](i18n/) — Komponentennamen, Zusammenfassungen und Kategorien in 8 Sprachen (`en` Quelle; `zh/de/pt/fr/es/ko/ja` pending native review).
7. [`themes/holidays.json`](themes/holidays.json) + `themes/<pack>/` — maschinenlesbarer Feiertagskalender und 21 saisonale Theme-Pakete.

Danach kann der Agent seine Arbeit selbst verifizieren:

```bash
node tools/validate.mjs            # alle 128 Komponenten
node tests/validate-themes.mjs     # 21 Feiertagspakete, 168 Prüfungen
```

Auf der Roadmap (noch nicht im Repo): `llms-full.txt`, MCP-Server und Agent-Skill-Verteilungspakete.

## Inhalt

| AI Agent / Liquid glass / Cards / Inputs / Backgrounds / Navigation / Buttons / Promotions / Mobile / Text / Charts / Themes | 24/16/16/15/11/10/7/6/6/5/5/4 = **128** |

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
node tests/validate-component.mjs   # 128
node tests/validate-themes.mjs      # 21 packs, 168 checks
```

## Roadmap

MCP-Server und Agent-Skill-Verteilung (in Entwicklung); mehr Agenten-/Enterprise-Komponenten; weitere Feiertagspakete und Themen.

## Lizenz

[Apache-2.0](LICENSE) — Apache-2.0 © CrossDIY. Freizügige Lizenz — geeignet für kommerzielle Web-, macOS- und iOS-App-Store-Projekte.
