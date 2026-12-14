# UIWhiz — 对 AI 友好的 UI 动效组件库

**[English](README.md) · [中文](README.zh.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Español](README.es.md) · [한국어](README.ko.md) · [日本語](README.ja.md)**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

> ⚠️ Machine-translated from the [English README](README.md) — `pending native review`. Corrections via pull request are welcome.

**128 个可直接上生产的 UI 动效组件**, 完全开源，Apache-2.0 宽松开源许可。无付费档、无许可证密钥——支持商业 Web、macOS 与 iOS App Store 项目自由使用、修改与分发。

面向独立开发者与 AI 编程工作流：每个组件都是单文件、零依赖（≤30 KB）的自包含 HTML，你或你的 AI 编程助手可直接复制进任何项目改造。

## 为什么对 AI 友好

- **单文件零依赖**
- **设计令牌为唯一真源（`--uiw-*` CSS 变量，见 design-tokens.yaml）**
- **机器可读规范 docs/DESIGN.md 与 docs/INTERACTIONS.md**
- **统一数据契约（uiw-params + postMessage）**
- **自验证：node tests/validate-component.mjs 全量校验 128 件**
- **AI Agent 界面品类 24 件**

## 给 AI Agent

本库是为 AI 编程 Agent 部署而建，不只是给人读的。让你的 Agent 按顺序读这些文件：

1. [`llms.txt`](llms.txt) — Agent 入口：128 件组件全目录、摘要与每件规格页链接。
2. [`manifest.json`](manifest.json) — 机器可读目录：组件元数据、参数 schema、主题家族与设计令牌。
3. [`design-tokens.yaml`](design-tokens.yaml) + [`site/assets/tokens.css`](site/assets/tokens.css) — `--uiw-*` 令牌唯一真源；改变量即可，不要改组件本体。
4. [`docs/DESIGN.md`](docs/DESIGN.md) 与 [`docs/INTERACTIONS.md`](docs/INTERACTIONS.md) — 写给 Agent 直接消费的设计系统与交互规则。
5. `components/<slug>/README.md` + `components/<slug>/index.html` — 每件组件是单文件零依赖；`uiw-params` JSON 块声明全部参数，主题/对比度/变体走统一 `postMessage` + CSS 变量契约。复制文件、设参数即可，无构建步骤。
6. [`i18n/`](i18n/) — 组件名、摘要与类名 8 国语言（`en` 为源；`zh/de/pt/fr/es/ko/ja` 待母语校对）。
7. [`themes/holidays.json`](themes/holidays.json) + `themes/<pack>/` — 机器可读节日日历与 21 个节日氛围包。

然后让 Agent 自验：

```bash
node tools/validate.mjs            # 全部 128 件组件
node tests/validate-themes.mjs     # 21 个节日包，168 项检查
```

路线图（尚未入仓）：`llms-full.txt`、MCP server 与 Agent Skill 分发包。

## 内容构成

| AI Agent / Liquid glass / Cards / Inputs / Backgrounds / Navigation / Buttons / Promotions / Mobile / Text / Charts / Themes | 24/16/16/15/11/10/7/6/6/5/5/4 = **128** |

另有 21 个节日主题包（themes/）与 7 个主题家族 + 高对比模式，尊重 prefers-reduced-motion。组件先在真实生产站点验证后才入库，持续维护更新。

## 生产实证

- **[GameWebHub](https://gamewebhub.com)** — GameWebHub（gamewebhub.com）——8 语浏览器游戏门户
- **[TheToolWhiz](https://thetoolwhiz.com)** — TheToolWhiz（thetoolwhiz.com）——8 语在线工具站，240+ 工具

## 语言（i18n）

组件名、摘要与类名提供 8 国语言，见 i18n/：English（源）、中文、Deutsch、Português、Français、Español、한국어、日本語。英文为真源，其余 7 语为机翻，标注 pending native review，欢迎 PR 校正。

## 快速开始

直接用浏览器打开任一组件，或复制文件进项目覆盖 --uiw-* 变量换肤。

```bash
open components/elastic-sliding-tabs/index.html
node tests/validate-component.mjs   # 128
node tests/validate-themes.mjs      # 21 packs, 168 checks
```

## 路线图

MCP 服务与 Agent Skill 分发包（开发中）；更多 Agent/企业组件；更多节日包与主题。

## 许可证

[Apache-2.0](LICENSE) — Apache-2.0 © CrossDIY。允许商业闭源与 App Store 分发（保留版权与许可声明即可）。
