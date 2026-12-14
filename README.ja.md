# UIWhiz — AIフレンドリーなUIモーションコンポーネントライブラリ

**[English](README.md) · [中文](README.zh.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Español](README.es.md) · [한국어](README.ko.md) · [日本語](README.ja.md)**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

> ⚠️ Machine-translated from the [English README](README.md) — `pending native review`. Corrections via pull request are welcome.

**本番投入可能なUIモーションコンポーネント128点**, Apache-2.0で完全オープンソース。有料プランもライセンスキーもありません — ライブラリ全体をApache-2.0のもと自由に利用・研究・改変・再配布できます。

個人開発者とAIコーディングワークフローのために作られました：各コンポーネントは依存関係ゼロの単一自己完結HTMLファイル（≤30KB）で、あなたやAIコーディングエージェントが任意のプロジェクトにコピーして適応できます。

## なぜ「AIフレンドリー」か

- **単一ファイル、依存関係ゼロ**
- **デザイントークンが唯一の真実源（`--uiw-*` CSS変数、design-tokens.yaml参照）**
- **機械可読な仕様 docs/DESIGN.md と docs/INTERACTIONS.md**
- **統一データ契約（uiw-params + postMessage）**
- **自己検証：node tests/validate-component.mjs が128点すべてを検証**
- **AIエージェントインターフェース24点**

## AIエージェントのために

このライブラリは、人間が読むだけでなくAIコーディングエージェントがデプロイするために作られています。エージェントに次のファイルを順番に読ませてください：

1. [`llms.txt`](llms.txt) — エージェントの入口：128コンポーネント全カタログ、概要、各仕様ページへのリンク。
2. [`manifest.json`](manifest.json) — 機械可読カタログ：コンポーネントのメタデータ、パラメータスキーマ、テーマファミリー、デザイントークン。
3. [`design-tokens.yaml`](design-tokens.yaml) + [`site/assets/tokens.css`](site/assets/tokens.css) — `--uiw-*` トークンの単一の真実源。コンポーネントを編集せず変数を上書きしてください。
4. [`docs/DESIGN.md`](docs/DESIGN.md) と [`docs/INTERACTIONS.md`](docs/INTERACTIONS.md) — エージェントが直接消費できるよう書かれたデザインシステムとインタラクション規則。
5. `components/<slug>/README.md` + `components/<slug>/index.html` — 各コンポーネントは依存関係のない単一ファイルで、`uiw-params` JSONブロックが全パラメータを宣言し、テーマ/コントラスト/バリアントは統一された `postMessage` + CSS変数契約に従います。ファイルをコピーしてパラメータを設定すれば完了 — ビルド不要。
6. [`i18n/`](i18n/) — コンポーネント名・概要・カテゴリを8言語で提供（`en` が原典；`zh/de/pt/fr/es/ko/ja` は pending native review）。
7. [`themes/holidays.json`](themes/holidays.json) + `themes/<pack>/` — 機械可読の祝日カレンダーと21の季節テーマパック。

その後、エージェント自身に検証させてください：

```bash
node tools/validate.mjs            # 128コンポーネント全件
node tests/validate-themes.mjs     # 祝日パック21件、168チェック
```

ロードマップ（まだリポジトリにありません）：`llms-full.txt`、MCPサーバー、Agent Skill配布パッケージ。

## 内容

| AI Agent / Liquid glass / Cards / Inputs / Backgrounds / Navigation / Buttons / Promotions / Mobile / Text / Charts / Themes | 24/16/16/15/11/10/7/6/6/5/5/4 = **128** |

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
node tests/validate-component.mjs   # 128
node tests/validate-themes.mjs      # 21 packs, 168 checks
```

## ロードマップ

MCPサーバーとAgent Skill配布パッケージ（開発中）；エージェント/エンタープライズコンポーネント追加；祝日パックとテーマ追加。

## ライセンス

[Apache-2.0](LICENSE) — Apache-2.0 © CrossDIY。商用 Web・macOS・iOS App Store アプリにも安心して利用できるパーミッシブライセンスです。
