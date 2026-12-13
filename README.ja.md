# UIWhiz — AIフレンドリーなUIモーションコンポーネントライブラリ

**[English](README.md) · [中文](README.zh.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Español](README.es.md) · [한국어](README.ko.md) · [日本語](README.ja.md)**

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](LICENSE)

> ⚠️ Machine-translated from the [English README](README.md) — `pending native review`. Corrections via pull request are welcome.

**本番投入可能なUIモーションコンポーネント125点**, GPL-3.0で完全オープンソース。有料プランもライセンスキーもありません — ライブラリ全体をGPLのもと自由に利用・研究・改変・再配布できます。

個人開発者とAIコーディングワークフローのために作られました：各コンポーネントは依存関係ゼロの単一自己完結HTMLファイル（≤30KB）で、あなたやAIコーディングエージェントが任意のプロジェクトにコピーして適応できます。

## なぜ「AIフレンドリー」か

- **単一ファイル、依存関係ゼロ**
- **デザイントークンが唯一の真実源（`--uiw-*` CSS変数、design-tokens.yaml参照）**
- **機械可読な仕様 docs/DESIGN.md と docs/INTERACTIONS.md**
- **統一データ契約（uiw-params + postMessage）**
- **自己検証：node tests/validate-component.mjs が125点すべてを検証**
- **AIエージェントインターフェース24点**

## 内容

| AI Agent / Liquid glass / Cards / Inputs / Backgrounds / Navigation / Buttons / Promotions / Mobile / Text / Charts / Themes | 24/16/16/15/11/10/7/6/6/5/5/4 = **125** |

祝日テーマパック21点（themes/）とテーマファミリー7種＋ハイコントラストモード、prefers-reduced-motionを尊重。コンポーネントは実際の本番サイトで検証されてから収録され、活発に保守されています。

## 本番稼働中

- **[GameWebHub](https://gamewebhub.com)** — GameWebHub (gamewebhub.com) — 8言語のブラウザゲームポータル
- **[TheToolWhiz](https://thetoolwhiz.com)** — TheToolWhiz (thetoolwhiz.com) — 8言語のオンラインツールサイト、240以上のツール

## 言語（i18n）

コンポーネント名・概要・カテゴリをi18n/に8言語で提供：English（原典）、中文、Deutsch、Português、Français、Español、한국어、日本語。英語が原典で、他の7言語は機械翻訳のため pending native review と明記 — プルリクエストでの修正歓迎。

## クイックスタート

ブラウザでコンポーネントを直接開くか、ファイルをプロジェクトにコピーして --uiw-* 変数を上書きしてください。

```bash
open components/elastic-sliding-tabs/index.html
node tests/validate-component.mjs   # 125
node tests/validate-themes.mjs      # 21 packs, 168 checks
```

## ロードマップ

MCPサーバーとAgent Skill配布パッケージ（開発中）；エージェント/エンタープライズコンポーネント追加；祝日パックとテーマ追加。

## ライセンス

[GPL-3.0](LICENSE) — GPL-3.0 © CrossDIY。改変版を配布する場合は同じライセンスを維持してください。
