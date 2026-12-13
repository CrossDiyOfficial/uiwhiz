# UIWhiz — Biblioteca de componentes de movimento de UI amigável para IA

**[English](README.md) · [中文](README.zh.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Español](README.es.md) · [한국어](README.ko.md) · [日本語](README.ja.md)**

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](LICENSE)

> ⚠️ Machine-translated from the [English README](README.md) — `pending native review`. Corrections via pull request are welcome.

**125 componentes de movimento de UI prontos para produção**, totalmente de código aberto sob GPL-3.0. Sem planos pagos, sem chaves de licença — toda a biblioteca pode ser usada, estudada, modificada e redistribuída sob a GPL.

Feita para desenvolvedores independentes e fluxos de programação com IA: cada componente é um único arquivo HTML autossuficiente, sem dependências (≤30 KB), que você — ou seu agente de IA — pode copiar para qualquer projeto e adaptar.

## Por que "amigável para IA"

- **Arquivo único, zero dependências**
- **Tokens de design como fonte única da verdade (variáveis CSS `--uiw-*`, veja design-tokens.yaml)**
- **Especificações legíveis por máquina: docs/DESIGN.md e docs/INTERACTIONS.md**
- **Contrato de dados unificado (uiw-params + postMessage)**
- **Autoverificação: node tests/validate-component.mjs valida os 125 componentes**
- **24 componentes de interface para agentes de IA**

## Conteúdo

| AI Agent / Liquid glass / Cards / Inputs / Backgrounds / Navigation / Buttons / Promotions / Mobile / Text / Charts / Themes | 24/16/16/15/11/10/7/6/6/5/5/4 = **125** |

Mais 21 pacotes temáticos de feriados (themes/) e 7 famílias de temas + modo de alto contraste, respeitando prefers-reduced-motion. Os componentes são testados em sites reais de produção e mantidos ativamente.

## Em produção

- **[GameWebHub](https://gamewebhub.com)** — GameWebHub (gamewebhub.com) — portal multilíngue de jogos de navegador (8 idiomas)
- **[TheToolWhiz](https://thetoolwhiz.com)** — TheToolWhiz (thetoolwhiz.com) — site multilíngue de ferramentas online (8 idiomas, 240+ ferramentas)

## Idiomas (i18n)

Nomes, resumos e categorias dos componentes em 8 idiomas em i18n/: English (fonte), 中文, Deutsch, Português, Français, Español, 한국어, 日本語. O inglês é a fonte; os outros sete são tradução automática marcada como pending native review — correções via pull request são bem-vindas.

## Início rápido

Abra qualquer componente direto no navegador ou copie o arquivo para seu projeto e sobrescreva as variáveis --uiw-*.

```bash
open components/elastic-sliding-tabs/index.html
node tests/validate-component.mjs   # 125
node tests/validate-themes.mjs      # 21 packs, 168 checks
```

## Roteiro

Servidor MCP e pacotes Agent Skill (em desenvolvimento); mais componentes de agente/empresariais; mais pacotes de feriados e temas.

## Licença

[GPL-3.0](LICENSE) — GPL-3.0 © CrossDIY. Versões modificadas distribuídas devem manter a mesma licença.
