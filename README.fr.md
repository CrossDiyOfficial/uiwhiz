# UIWhiz — Bibliothèque de composants d'animation UI adaptée à l'IA

**[English](README.md) · [中文](README.zh.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Español](README.es.md) · [한국어](README.ko.md) · [日本語](README.ja.md)**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

> ⚠️ Machine-translated from the [English README](README.md) — `pending native review`. Corrections via pull request are welcome.

**128 composants d'animation UI prêts pour la production**, entièrement open source sous Apache-2.0. Aucun palier payant, aucune clé de licence — toute la bibliothèque peut être utilisée, étudiée, modifiée et redistribuée sous la GPL.

Conçue pour les développeurs indépendants et les workflows de codage IA : chaque composant est un fichier HTML unique et autonome, sans dépendances (≤30 Ko), que vous — ou votre agent IA — pouvez copier dans n'importe quel projet et adapter.

## Pourquoi « adaptée à l'IA »

- **Fichier unique, zéro dépendance**
- **Jetons de design comme source unique de vérité (variables CSS `--uiw-*`, voir design-tokens.yaml)**
- **Spécifications lisibles par machine : docs/DESIGN.md et docs/INTERACTIONS.md**
- **Contrat de données unifié (uiw-params + postMessage)**
- **Auto-vérification : node tests/validate-component.mjs valide les 128 composants**
- **24 composants d'interface pour agents IA**

## Pour les agents IA

Cette bibliothèque est conçue pour être déployée par des agents de codage IA, pas seulement lue par des humains. Faites lire à votre agent ces fichiers, dans cet ordre :

1. [`llms.txt`](llms.txt) — point d'entrée de l'agent : catalogue complet des 128 composants avec résumés et liens vers chaque page de spécification.
2. [`manifest.json`](manifest.json) — catalogue lisible par machine : métadonnées des composants, schémas de paramètres, familles de thèmes et jetons de design.
3. [`design-tokens.yaml`](design-tokens.yaml) + [`site/assets/tokens.css`](site/assets/tokens.css) — source unique de vérité des jetons `--uiw-*` ; surchargez les variables plutôt que de modifier les composants.
4. [`docs/DESIGN.md`](docs/DESIGN.md) et [`docs/INTERACTIONS.md`](docs/INTERACTIONS.md) — règles du système de design et d'interaction écrites pour être consommées directement par les agents.
5. `components/<slug>/README.md` + `components/<slug>/index.html` — chaque composant est un fichier unique sans dépendances ; son bloc JSON `uiw-params` déclare tous les paramètres, et thème/contraste/variante suivent le contrat unifié `postMessage` + variables CSS. Copiez le fichier, définissez les paramètres, terminé — aucune étape de build.
6. [`i18n/`](i18n/) — noms, résumés et catégories des composants en 8 langues (`en` source ; `zh/de/pt/fr/es/ko/ja` pending native review).
7. [`themes/holidays.json`](themes/holidays.json) + `themes/<pack>/` — calendrier des fêtes lisible par machine et 21 packs de thèmes saisonniers.

Laissez ensuite l'agent vérifier son propre travail :

```bash
node tools/validate.mjs            # les 128 composants
node tests/validate-themes.mjs     # 21 packs de fêtes, 168 vérifications
```

Dans la feuille de route (pas encore dans le dépôt) : `llms-full.txt`, serveur MCP et paquets de distribution Agent Skill.

## Contenu

| AI Agent / Liquid glass / Cards / Inputs / Backgrounds / Navigation / Buttons / Promotions / Mobile / Text / Charts / Themes | 24/16/16/15/11/10/7/6/6/5/5/4 = **128** |

Plus 21 packs de thèmes de fêtes (themes/) et 7 familles de thèmes + mode contraste élevé, respectant prefers-reduced-motion. Les composants sont testés sur de vrais sites de production et maintenus activement.

## En production

- **[GameWebHub](https://gamewebhub.com)** — GameWebHub (gamewebhub.com) — portail multilingue de jeux navigateur (8 langues)
- **[TheToolWhiz](https://thetoolwhiz.com)** — TheToolWhiz (thetoolwhiz.com) — site multilingue d'outils en ligne (8 langues, 240+ outils)

## Langues (i18n)

Noms, résumés et catégories des composants en 8 langues dans i18n/ : English (source), 中文, Deutsch, Português, Français, Español, 한국어, 日本語. L'anglais est la source ; les sept autres sont des traductions automatiques marquées pending native review — corrections par pull request bienvenues.

## Démarrage rapide

Ouvrez un composant directement dans le navigateur ou copiez le fichier dans votre projet et remplacez les variables --uiw-*.

```bash
open components/elastic-sliding-tabs/index.html
node tests/validate-component.mjs   # 128
node tests/validate-themes.mjs      # 21 packs, 168 checks
```

## Feuille de route

Serveur MCP et packages Agent Skill (en développement) ; plus de composants agent/entreprise ; plus de packs de fêtes et de thèmes.

## Licence

[Apache-2.0](LICENSE) — Apache-2.0 © CrossDIY. Licence permissive — adaptée aux projets commerciaux web, macOS et iOS App Store.
