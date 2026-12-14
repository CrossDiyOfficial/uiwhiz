# UIWhiz — Biblioteca de componentes de movimento de UI amigável para IA

**[English](README.md) · [中文](README.zh.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Español](README.es.md) · [한국어](README.ko.md) · [日本語](README.ja.md)**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

> ⚠️ Machine-translated from the [English README](README.md) — `pending native review`. Corrections via pull request are welcome.

**128 componentes de movimento de UI prontos para produção**, totalmente de código aberto sob Apache-2.0. Sem planos pagos, sem chaves de licença — toda a biblioteca pode ser usada, estudada, modificada e redistribuída sob Apache-2.0.

Feita para desenvolvedores independentes e fluxos de programação com IA: cada componente é um único arquivo HTML autossuficiente, sem dependências (≤30 KB), que você — ou seu agente de IA — pode copiar para qualquer projeto e adaptar.

## Por que "amigável para IA"

- **Arquivo único, zero dependências**
- **Tokens de design como fonte única da verdade (variáveis CSS `--uiw-*`, veja design-tokens.yaml)**
- **Especificações legíveis por máquina: docs/DESIGN.md e docs/INTERACTIONS.md**
- **Contrato de dados unificado (uiw-params + postMessage)**
- **Autoverificação: node tests/validate-component.mjs valida os 128 componentes**
- **24 componentes de interface para agentes de IA**

## Para agentes de IA

Esta biblioteca foi feita para ser implantada por agentes de codificação de IA, não apenas lida por humanos. Aponte seu agente para estes arquivos, nesta ordem:

1. [`llms.txt`](llms.txt) — ponto de entrada do agente: catálogo completo dos 128 componentes com resumos e links para cada página de especificação.
2. [`manifest.json`](manifest.json) — catálogo legível por máquina: metadados dos componentes, esquemas de parâmetros, famílias de temas e tokens de design.
3. [`design-tokens.yaml`](design-tokens.yaml) + [`site/assets/tokens.css`](site/assets/tokens.css) — fonte única de verdade dos tokens `--uiw-*`; sobrescreva variáveis em vez de editar componentes.
4. [`docs/DESIGN.md`](docs/DESIGN.md) e [`docs/INTERACTIONS.md`](docs/INTERACTIONS.md) — regras do sistema de design e de interação escritas para agentes consumirem diretamente.
5. `components/<slug>/README.md` + `components/<slug>/index.html` — cada componente é um arquivo único sem dependências; o bloco JSON `uiw-params` declara todos os parâmetros, e tema/contraste/variante seguem o contrato unificado `postMessage` + variáveis CSS. Copie o arquivo, defina os parâmetros, pronto — sem etapa de build.
6. [`i18n/`](i18n/) — nomes, resumos e categorias dos componentes em 8 idiomas (`en` fonte; `zh/de/pt/fr/es/ko/ja` pending native review).
7. [`themes/holidays.json`](themes/holidays.json) + `themes/<pack>/` — calendário de feriados legível por máquina e 21 pacotes de temas sazonais.

Depois, deixe o agente verificar o próprio trabalho:

```bash
node tools/validate.mjs            # todos os 128 componentes
node tests/validate-themes.mjs     # 21 pacotes de feriados, 168 verificações
```

No roteiro (ainda não no repositório): `llms-full.txt`, servidor MCP e pacotes de distribuição Agent Skill.

## Conteúdo

| AI Agent / Liquid glass / Cards / Inputs / Backgrounds / Navigation / Buttons / Promotions / Mobile / Text / Charts / Themes | 24/16/16/15/11/10/7/6/6/5/5/4 = **128** |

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
node tests/validate-component.mjs   # 128
node tests/validate-themes.mjs      # 21 packs, 168 checks
```

## Roteiro

Servidor MCP e pacotes Agent Skill (em desenvolvimento); mais componentes de agente/empresariais; mais pacotes de feriados e temas.

## Licença

[Apache-2.0](LICENSE) — Apache-2.0 © CrossDIY. Licença permissiva — adequada para projetos comerciais web, macOS e iOS App Store.
