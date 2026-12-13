# UIWhiz — 对 AI 友好的 UI 动效组件库

**[English](README.md) · [中文](README.zh.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Español](README.es.md) · [한국어](README.ko.md) · [日本語](README.ja.md)**

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](LICENSE)

> ⚠️ Machine-translated from the [English README](README.md) — `pending native review`. Corrections via pull request are welcome.

**125 个可直接上生产的 UI 动效组件**, 完全开源，GPL-3.0 许可。无付费档、无许可证密钥——整库可按 GPL 自由使用、研究、修改与再分发。

面向独立开发者与 AI 编程工作流：每个组件都是单文件、零依赖（≤30 KB）的自包含 HTML，你或你的 AI 编程助手可直接复制进任何项目改造。

## 为什么对 AI 友好

- **单文件零依赖**
- **设计令牌为唯一真源（`--uiw-*` CSS 变量，见 design-tokens.yaml）**
- **机器可读规范 docs/DESIGN.md 与 docs/INTERACTIONS.md**
- **统一数据契约（uiw-params + postMessage）**
- **自验证：node tests/validate-component.mjs 全量校验 125 件**
- **AI Agent 界面品类 24 件**

## 内容构成

| AI Agent / Liquid glass / Cards / Inputs / Backgrounds / Navigation / Buttons / Promotions / Mobile / Text / Charts / Themes | 24/16/16/15/11/10/7/6/6/5/5/4 = **125** |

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
node tests/validate-component.mjs   # 125
node tests/validate-themes.mjs      # 21 packs, 168 checks
```

## 路线图

MCP 服务与 Agent Skill 分发包（开发中）；更多 Agent/企业组件；更多节日包与主题。

## 许可证

[GPL-3.0](LICENSE) — GPL-3.0 © CrossDIY。分发修改版须保持同一许可证。
