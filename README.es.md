# UIWhiz — Biblioteca de componentes de movimiento UI amigable para IA

**[English](README.md) · [中文](README.zh.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Español](README.es.md) · [한국어](README.ko.md) · [日本語](README.ja.md)**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

> ⚠️ Machine-translated from the [English README](README.md) — `pending native review`. Corrections via pull request are welcome.

**128 componentes de movimiento UI listos para producción**, totalmente de código abierto bajo Apache-2.0. Sin niveles de pago ni claves de licencia: toda la biblioteca puede usarse, estudiarse, modificarse y redistribuirse bajo Apache-2.0.

Hecha para desarrolladores independientes y flujos de programación con IA: cada componente es un único archivo HTML autónomo sin dependencias (≤30 KB) que tú — o tu agente de IA — puedes copiar en cualquier proyecto y adaptar.

## Por qué «amigable para IA»

- **Archivo único, cero dependencias**
- **Tokens de diseño como fuente única de verdad (variables CSS `--uiw-*`, ver design-tokens.yaml)**
- **Especificaciones legibles por máquina: docs/DESIGN.md y docs/INTERACTIONS.md**
- **Contrato de datos unificado (uiw-params + postMessage)**
- **Autoverificación: node tests/validate-component.mjs valida los 128 componentes**
- **24 componentes de interfaz para agentes de IA**

## Para agentes de IA

Esta biblioteca está construida para ser desplegada por agentes de codificación de IA, no solo leída por humanos. Haz que tu agente lea estos archivos, en este orden:

1. [`llms.txt`](llms.txt) — punto de entrada del agente: catálogo completo de los 128 componentes con resúmenes y enlaces a cada página de especificación.
2. [`manifest.json`](manifest.json) — catálogo legible por máquina: metadatos de componentes, esquemas de parámetros, familias de temas y tokens de diseño.
3. [`design-tokens.yaml`](design-tokens.yaml) + [`site/assets/tokens.css`](site/assets/tokens.css) — fuente única de verdad de los tokens `--uiw-*`; sobrescribe variables en lugar de editar componentes.
4. [`docs/DESIGN.md`](docs/DESIGN.md) y [`docs/INTERACTIONS.md`](docs/INTERACTIONS.md) — reglas del sistema de diseño y de interacción escritas para que los agentes las consuman directamente.
5. `components/<slug>/README.md` + `components/<slug>/index.html` — cada componente es un archivo único sin dependencias; su bloque JSON `uiw-params` declara todos los parámetros, y tema/contraste/variante siguen el contrato unificado `postMessage` + variables CSS. Copia el archivo, define los parámetros, listo — sin paso de compilación.
6. [`i18n/`](i18n/) — nombres, resúmenes y categorías de componentes en 8 idiomas (`en` fuente; `zh/de/pt/fr/es/ko/ja` pending native review).
7. [`themes/holidays.json`](themes/holidays.json) + `themes/<pack>/` — calendario de festividades legible por máquina y 21 paquetes de temas estacionales.

Luego deja que el agente verifique su propio trabajo:

```bash
node tools/validate.mjs            # los 128 componentes
node tests/validate-themes.mjs     # 21 paquetes festivos, 168 comprobaciones
```

En la hoja de ruta (aún no en el repositorio): `llms-full.txt`, servidor MCP y paquetes de distribución Agent Skill.

## Contenido

| AI Agent / Liquid glass / Cards / Inputs / Backgrounds / Navigation / Buttons / Promotions / Mobile / Text / Charts / Themes | 24/16/16/15/11/10/7/6/6/5/5/4 = **128** |

Más 21 paquetes temáticos festivos (themes/) y 7 familias de temas + modo de alto contraste, respetando prefers-reduced-motion. Los componentes se prueban en sitios reales de producción y se mantienen activamente.

## En producción

- **[GameWebHub](https://gamewebhub.com)** — GameWebHub (gamewebhub.com) — portal multilingüe de juegos de navegador (8 idiomas)
- **[TheToolWhiz](https://thetoolwhiz.com)** — TheToolWhiz (thetoolwhiz.com) — sitio multilingüe de herramientas en línea (8 idiomas, 240+ herramientas)

## Idiomas (i18n)

Nombres, resúmenes y categorías de componentes en 8 idiomas en i18n/: English (fuente), 中文, Deutsch, Português, Français, Español, 한국어, 日本語. El inglés es la fuente; los otros siete son traducción automática marcada pending native review: se agradecen correcciones por pull request.

## Inicio rápido

Abre cualquier componente directamente en el navegador o copia el archivo en tu proyecto y sobrescribe las variables --uiw-*.

```bash
open components/elastic-sliding-tabs/index.html
node tests/validate-component.mjs   # 128
node tests/validate-themes.mjs      # 21 packs, 168 checks
```

## Hoja de ruta

Servidor MCP y paquetes Agent Skill (en desarrollo); más componentes de agente/empresariales; más paquetes festivos y temas.

## Licencia

[Apache-2.0](LICENSE) — Apache-2.0 © CrossDIY. Licencia permisiva — apta para proyectos comerciales web, macOS y iOS App Store.
