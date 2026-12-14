# DESIGN.md — 设计令牌规范 v0.3

> Scope: UIWhiz Cross-Platform Design Token & Visual Language Specification (Web CSS + Apple SwiftUI).
> 风格基准：Apple macOS / iOS 设计语言（HIG）。令牌前缀统一 `--uiw-*`，与 UI 组件库 CSS 变量体系同名同义。
> 来源：apple-design-skill 核实备忘（HIG 关键数值）、开源 UI 库备忘（含 Glisse 节）、liquid-glass 吸收评估（玻璃走零 WebGL 烘焙折射路线 C）、UIWhiz 组件库规范（7 主题家族 + 高对比）、gamewebhub 现站 `src/assets/style.css`（生产实测值）；v0.3 增 Duoasa/Liquid-Glass-Design-Spec（MIT，macOS 26 原生 Liquid Glass 开放规范）三条细则与跨平台统一法。
> 冲突处理：多源不一致时本文件只定一个值，冲突与取舍记在文末附录 A。
> **跨平台 / 跨设备兼容是硬要求**（用户 2026-12-08 追加）：字体按平台原生栈、触控与指针分开定尺寸、安全区、悬停与触控的交互分工、深色 / 高对比 / 减少动态三类变体、低功耗降级值，全部在本文件内定死。

---

## 0. 机器可读令牌层（v0.2 新增，T1）

`design-tokens.yaml`（仓库根目录 `design-tokens.yaml`，由 `node tools/gen-tokens.mjs` 编译产出 `tokens.css`、`site/assets/tokens.css`、`dist/apple/UIWhizTokens.swift` 与 `dist/tokens.json`）是**令牌唯一真源**；tokens.css 的全部变量声明是生成物，由 `site-template/tools/gen-tokens.py` 生成 / 校验，生成物不手改——改令牌先改 YAML，再跑脚本校验（不一致非零退出）。

> **现状（2026-12-11 已落地，用户同日批准补建）**：YAML 真源已按现行 tokens.css 全量补建——80 枚 `--uiw-*` 令牌 + 17 枚 gamewebhub 别名，22 个上下文（基底 / 深色 / 高对比 / 断点档 / 减少动态与透明 / 低功耗降级 / 语言切换）共 205 条声明与 tokens.css 逐枚校验一致。§18.1 的跨平台生成以此文件为准；tokens.css 中非变量规则（body、.glass、媒体查询普通声明）仍手写维护，不在生成范围。

```yaml
# design-tokens.yaml 结构（字段级以文件头注释为准）
colors:     { bg: {css: "--uiw-bg", light: "#f5f5f7", dark: "#070a14"} }
typography: { font: {...}, size: {...}, line-height: {...} }
spacing:    { scale: {...}, layout: {...} }
rounded:    { s: {css: "--uiw-r-s", value: "12px"} }
motion:     { duration: {...}, easing: {...} }
components: { shadow: {...}, glass: {...}, control: {...}, safe-area: {...}, breakpoint: {...} }
aliases:    { bg: {css: "--bg", value: "{colors.bg}"} }  # 存量别名层，退役见附录 A-2
```

规则：

- 每枚令牌叶子含 `css`（对应变量名）+ 基底值（单值 `value` 或明暗双值 `light`/`dark`）+ 变体键（contrast-* / 断点档 / reduced-* / low-power / minimal / lang）；无变体键即该上下文不覆盖。
- 令牌引用一律 `{path.to.token}` 语法，生成为 `var(--uiw-*)`，禁止在引用处写死第二份数值副本。
- 导出目标：`tokens.css` 变量段由 YAML 生成（`gen-tokens.py --generate`）；将来 `tokens.json` 与各平台主题同源生成，生成物不手改。
- 七组固定：colors / typography / spacing / rounded / motion / components / aliases；新增组须先改本节。

### 0.1 站点 Overview 参照句式（v0.2 新增，T2）

每个站的品牌 Overview（DESIGN.md 站点覆盖层与站点首页气质定义）**必须含一句具体参照物**定义气质（如「像 Linear 的克制密度」「像宜家的明亮木质感」），禁止只用形容词串（modern / clean / premium 类）充数。参照物只定气质，不抄其令牌值。

---

## 1. 颜色令牌

默认主题 = **Native Auto**（随系统明暗）。其余 6 个主题家族只覆盖 `--uiw-accent*` 与表面色，结构令牌（间距/圆角/字阶/动效）全主题共用，见 §11。

### 1.1 浅色（Light）

```css
:root {
  --uiw-bg:            #f5f5f7;  /* 页面底，Apple 系统灰 */
  --uiw-bg-elevated:   #ffffff;  /* 卡片/浮层底 */
  --uiw-bg-secondary:  #e8e8ed;  /* 次级区块底 */
  --uiw-text:          #1d1d1f;  /* 主文本，对 --uiw-bg 对比 ≈15.9:1 */
  --uiw-text-2:        #6e6e73;  /* 次文本，对 --uiw-bg 对比 ≈5.4:1 */
  --uiw-text-3:        #86868b;  /* 弱文本，仅限大字/装饰，不用于正文 */
  --uiw-accent:        #0071e3;  /* 交互主色（链接/主按钮），白字对比 ≈4.6:1 */
  --uiw-accent-hover:  #0077ed;
  --uiw-accent-2:      #6e4bd8;  /* 渐变副色，仅装饰 */
  --uiw-hot:           #b25e00;  /* 强调/榜单，正文级对比达标的暗橙 */
  --uiw-stroke:        rgba(0,0,0,.14);
  --uiw-stroke-soft:   rgba(0,0,0,.08);
  --uiw-fill:          rgba(0,0,0,.045); /* 玻璃下填充/hover 底 */
  --uiw-fill-2:        rgba(0,0,0,.08);
  --uiw-on-accent:     #ffffff;  /* 主色块上的文字 */
  --uiw-focus:         #0071e3;  /* 焦点环 */
}
```

### 1.2 深色（Dark）

gamewebhub 生产值打底（已上线实测），仅把主色由品牌青换回系统蓝作模板默认（品牌覆盖见附录 A-1）。

```css
@media (prefers-color-scheme: dark) {
  :root {
    --uiw-bg:            #070a14;
    --uiw-bg-elevated:   #0b1020;
    --uiw-bg-secondary:  #11172a;
    --uiw-text:          #eef1f8;  /* 对 --uiw-bg 对比 ≈17:1 */
    --uiw-text-2:        #9aa5bd;  /* ≈7.6:1 */
    --uiw-text-3:        #6b7690;  /* ≈4.0:1，仅限大字/装饰 */
    --uiw-accent:        #0a84ff;
    --uiw-accent-hover:  #409cff;
    --uiw-accent-2:      #818cf8;
    --uiw-hot:           #fbbf24;
    --uiw-stroke:        rgba(255,255,255,.12);
    --uiw-stroke-soft:   rgba(255,255,255,.07);
    --uiw-fill:          rgba(255,255,255,.055);
    --uiw-fill-2:        rgba(255,255,255,.09);
    --uiw-on-accent:     #ffffff;
    --uiw-focus:         #0a84ff;
  }
}
```

### 1.3 对比度硬线（WCAG AA，无例外）

| 场景 | 最低对比 | 依据 |
|---|---|---|
| 正文文本（< 18pt / < 24px） | **≥ 4.5 : 1** | HIG accessibility 表（≤17pt 需 4.5:1） |
| 大字（≥ 18pt / 24px，或 ≥ 14pt 粗体 / 18.7px 粗体） | ≥ 3 : 1 | 同上（18pt/粗体 3:1） |
| 图标、控件边界、焦点环等非文本关键元素 | ≥ 3 : 1 | WCAG AA 非文本对比 |
| `--uiw-text-3` 一类弱文本 | 只许用于大字与纯装饰，**禁止承载信息** | 上两行推论 |

构建门禁：lint 阶段对令牌组合做对比度自动核查，不达标不许上线（并入模板 M10 门禁）。

### 1.4 功能色生成口径（v0.2 新增，T8）

功能色（文本/描边/状态色等承载信息的颜色）不靠手挑色值，改按**目标对比比率生成**：

- 生成输入 = 目标比率三档（3 / 4.5 / 7，对应 §1.3 的大字 / 正文 / 高对比线）+ 人选锚点色（品牌色、语义色相）。
- 机器按锚点派生满足目标比率的色阶，人只选锚点、不逐个手调派生值；派生结果仍须过 §1.3 实测兜底，不达标回炉重派生。
- 装饰色（渐变、光晕、插画）与功能色分开管：装饰色不受比率约束，但不得承载信息（与 §1.3 弱文本规则同理）。

---

## 2. 字体与字阶

### 2.1 平台原生字体栈（按语言 × 平台）

原则：**零 webfont 下载**，全走各平台系统字体（符合模板标准「字体自托管/本地化」且性能最优）。用 `:lang()` + 平台探测类（构建期 UA 分发或 JS 给 `<html>` 打 `data-os`）组合；无法判定平台时用跨平台合并栈（每语言第一行）。

```css
/* 合并栈（默认，不分平台） */
--uiw-font-latin: -apple-system, BlinkMacSystemFont, "SF Pro Text",
                  "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
--uiw-font-zh: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
               "Noto Sans CJK SC", "Source Han Sans SC", sans-serif;
--uiw-font-ja: "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic UI",
               "Yu Gothic", "Noto Sans CJK JP", sans-serif;
--uiw-font-ko: "Apple SD Gothic Neo", "Malgun Gothic",
               "Noto Sans CJK KR", sans-serif;
```

| 语言 | Apple 设备（macOS/iOS） | Windows | Android |
|---|---|---|---|
| en / de / pt / fr / es | `-apple-system` → SF Pro | `"Segoe UI"` | `Roboto`, `"Noto Sans"` |
| zh | `"PingFang SC"`, `"Hiragino Sans GB"` | `"Microsoft YaHei"` | `"Noto Sans CJK SC"` |
| ja | `"Hiragino Sans"` | `"Yu Gothic UI"`, `"Yu Gothic"` | `"Noto Sans CJK JP"` |
| ko | `"Apple SD Gothic Neo"` | `"Malgun Gothic"` | `"Noto Sans CJK KR"` |

语言映射：en/de/pt/fr/es → `--uiw-font-latin`；zh → `--uiw-font-zh`；ja → `--uiw-font-ja`；ko → `--uiw-font-ko`。西语/葡语重音字符走拉丁栈的系统覆盖，不另下字体。

### 2.2 字阶（Type Scale）

基准：正文 16px / 1.5（拉丁）、1.65（CJK）。HIG 桌面默认 13pt、iOS 默认 17pt 是原生应用口径，Web 侧取 16px 折中（冲突记附录 A-3）。

```css
:root {
  --uiw-fs-caption:  12px;  /* 脚注/角标 */
  --uiw-fs-footnote: 13px;
  --uiw-fs-subhead:  15px;
  --uiw-fs-body:     16px;  /* 正文基准 */
  --uiw-fs-headline: 17px;  /* 列表主行，加粗用 */
  --uiw-fs-title3:   20px;
  --uiw-fs-title2:   22px;
  --uiw-fs-title1:   28px;
  --uiw-fs-display:  34px;  /* 页面大标题上限，hero 特批 38px */
  --uiw-lh-tight: 1.15;     /* 标题 */
  --uiw-lh-body:  1.5;
  --uiw-lh-cjk:   1.65;
}
:lang(zh) body, :lang(ja) body, :lang(ko) body { line-height: var(--uiw-lh-cjk); }
/* CJK 禁止全大写与拉丁式字距拉伸（gamewebhub 生产规则，沿用） */
:lang(zh) .caps, :lang(ja) .caps, :lang(ko) .caps {
  text-transform: none; letter-spacing: 0;
}
```

字重只用 400 / 600 / 700 / 800 四档（系统字体全平台都有对应面）。

### 2.3 排版细则（数字 / 字距 / 截断 / 首字下沉）

```css
:root {
  --uiw-ls-display: -0.02em;  /* display/title 级拉丁标题收紧 */
  --uiw-ls-label:    0.02em;  /* 全大写拉丁小标签微放 */
}
```

- **数字等宽**：数据、价格、计时、表格与榜单数字一律 `font-variant-numeric: tabular-nums`，防位数变化引起跳动；正文叙述中的数字不用。
- **字距微调**：只有上表两档，正文恒 `letter-spacing: 0`；CJK 恒 0（§2.2 既有规则优先，不适用本条两档）。
- **文本截断**：单行截断 = 省略号 + 全文可达（展开入口或详情页，`title` 只作桌面补充不作唯一途径）；多行截断上限：卡片描述 2 行、列表摘要 3 行；价格、状态词、按钮文案等关键信息**禁止截断**，放不下就换行或缩字阶一档。
- **首字下沉**：仅长文正文首段（M8 合规长文、博客类页面），且仅拉丁字符——`::first-letter` 占 3 行行高、字重 700、颜色 `--uiw-text`；CJK 无此排版传统，禁用；列表、卡片、工具页一律禁用。

---

## 3. 间距与布局

```css
:root {
  /* 4pt 网格 */
  --uiw-sp-1: 4px;  --uiw-sp-2: 8px;  --uiw-sp-3: 12px; --uiw-sp-4: 16px;
  --uiw-sp-5: 20px; --uiw-sp-6: 24px; --uiw-sp-8: 32px; --uiw-sp-10: 40px;
  --uiw-sp-12: 48px; --uiw-sp-16: 64px;
  --uiw-page-pad: 22px;        /* 桌面页边距；手机 16px（见 §10） */
  --uiw-content-max: 1240px;   /* 内容最大宽（gamewebhub 生产值） */
  --uiw-nav-h: 62px;           /* 顶部玻璃栏高（生产值）；手机两行态 108px */
  --uiw-side-w: 228px;         /* 侧栏宽（生产值） */
}
```

---

## 4. 圆角

```css
:root {
  --uiw-r-xs: 8px;    /* 角标、缩略图 */
  --uiw-r-s:  12px;   /* 小卡、输入框（生产值 11px 归一为 12，附录 A-4） */
  --uiw-r-m:  16px;   /* 标准卡片（生产值） */
  --uiw-r-l:  22px;   /* hero / 大面板（生产值） */
  --uiw-r-xl: 28px;   /* 底部弹层 */
  --uiw-r-pill: 999px;
}
```

同心圆角公式（v0.3 成文，源 Duoasa 规范）：嵌套元素内层半径 = **max(0, 外半径 − 内边距)**。例：外层 `--uiw-r-m` 16px、内边距 4px → 内层 12px（正落 `--uiw-r-s`）；内边距 ≥ 外半径时内层为 0（直角），不强行保留最小圆角——v0.2「最小 4px」口径自 v0.3 起由本公式取代。公式只管几何同心，内层取值仍优先落现有圆角档（xs/s/m/l/xl/pill），算出非档位值时就近归档、偏差 ≤2px 可接受。

---

## 5. 阴影

```css
:root { /* 浅色 */
  --uiw-sh-1: 0 1px 2px rgba(0,0,0,.05);
  --uiw-sh-2: 0 4px 16px rgba(0,0,0,.08);
  --uiw-sh-3: 0 12px 40px rgba(0,0,0,.14);
}
@media (prefers-color-scheme: dark) {
  :root {
    --uiw-sh-1: 0 1px 2px rgba(0,0,0,.3);
    --uiw-sh-2: 0 4px 16px rgba(0,0,0,.35);
    --uiw-sh-3: 0 12px 40px rgba(0,0,0,.45); /* gamewebhub 生产值 */
  }
}
```

阴影只用于浮层与可拖/可浮元素；静态卡片靠描边（`--uiw-stroke-soft`）分层，不堆阴影（Apple 口径）。

### 5.1 Z 轴层级（z-index 令牌）

```css
:root {
  --uiw-z-base:   0;    /* 普通内容 */
  --uiw-z-raised: 10;   /* 浮起卡片、粘性区块头 */
  --uiw-z-sticky: 100;  /* 粘性玻璃栏 */
  --uiw-z-drawer: 200;  /* 抽屉侧栏及其遮罩 */
  --uiw-z-modal:  300;  /* 模态 / 弹层 / sheet 及其遮罩 */
  --uiw-z-menu:   400;  /* 下拉菜单 / popover（须压过其宿主浮层） */
  --uiw-z-toast:  500;  /* Toast / 全局提示，永远最上 */
}
```

规则：只许用令牌值，禁止随手写 999/9999；同层内按 DOM 顺序分先后，不再加偏移量。层级与阴影档位对应——raised 用 sh-1、sticky/drawer 用 sh-2、modal 用 sh-3，层级越高阴影越深，两套口径不得互相矛盾。

---

## 6. 玻璃 / 毛玻璃处理

实现路线已定（liquid-glass 吸收评估结论）：**CSS `backdrop-filter` 为主体；真折射走路线 C——SDF 位移场烘焙成 PNG 作 SVG `feDisplacementMap`，由 `backdrop-filter: url(…)` 弯折真实页面背景，运行时零 WebGL、零常驻 JS**。整机 WebGL 引擎（Glisse / bilalgursen 主引擎）不集成，只取规格与原理。

```css
:root {
  --uiw-glass-bg:       rgba(255,255,255,.68);  /* 浅色玻璃底 */
  --uiw-glass-blur:     20px;
  --uiw-glass-saturate: 1.6;
  --uiw-glass-stroke:   rgba(0,0,0,.08);
}
@media (prefers-color-scheme: dark) {
  :root {
    --uiw-glass-bg:     rgba(9,12,24,.72);      /* 生产值 */
    --uiw-glass-stroke: rgba(255,255,255,.07);
  }
}
.glass {
  background: var(--uiw-glass-bg);
  backdrop-filter: blur(var(--uiw-glass-blur)) saturate(var(--uiw-glass-saturate));
  -webkit-backdrop-filter: blur(var(--uiw-glass-blur)) saturate(var(--uiw-glass-saturate));
  border: 1px solid var(--uiw-glass-stroke);
}
/* 折射增强层：仅在特性检测通过时挂载（Chrome/Edge 的 backdrop-filter:url() 可用；
   Safari 支持不完整、Firefox 须实测，不支持自动只剩 blur，不报错） */
@supports (backdrop-filter: url("#uiw-refract")) {
  .glass-refract { backdrop-filter: url("#uiw-refract")
    blur(var(--uiw-glass-blur)) saturate(var(--uiw-glass-saturate)); }
}
```

位移图只在尺寸/圆角变化时重烘焙（约 +2–3KB/件），滚动与动画期间不重算。

### 6.1 粘性玻璃栏滚动细则（Glisse scroll-area 规格，自研实现）

顶部导航 / 工具栏做成粘性玻璃栏时，四条细节是验收项（对应模板 M2）：

1. **折射其下内容**：内容滚到栏下时被玻璃弯折（路线 C 折射层），不是单纯压一层半透明色。
2. **失焦 + 渐隐**：栏后内容随滚动失焦，且在栏的下缘用渐变遮罩淡出（`mask-image: linear-gradient(...)`，淡出带高 = 栏高 × 0.5），不出现硬切线。
3. **发丝线后显**：栏底 1px 发丝线（`--uiw-glass-stroke`）默认透明，页面滚动量 > 0 后才显现（滚动监听切 class，静止不跑 rAF）。
4. **滚动条起于栏下**：滚动容器顶部预留栏高（`padding-top: var(--uiw-nav-h)` 或栏做 sticky 占位），系统滚动条轨道从栏下方开始，不压玻璃。

### 6.2 玻璃不叠玻璃（v0.3 明文禁令，源 Duoasa 规范）

**玻璃层之上禁止再叠玻璃层**：已是 `.glass` / `.glass-refract` 的表面，其子元素与浮在其上的元素不得再用 `backdrop-filter` 玻璃（双层模糊既糊掉折射、又双倍合成开销，§12 降级表同理）。玻璃面上的次级分区改用 `--uiw-fill` / `--uiw-fill-2` 实色填充 + `--uiw-stroke-soft` 描边分层。

长阅读区（正文、文档、列表长文）同理收敛：**单层卡**承载，不套卡中卡；卡内分段用 **0.5pt 发丝线**分隔（Web 落地 1px，高密度屏可 0.5px，颜色 `--uiw-stroke-soft`），不用阴影、不用嵌套底色块分段。验收：任一长阅读页面 DOM 里玻璃层深度 ≤1、卡片嵌套深度 ≤1。

---

## 7. 动效

```css
:root {
  --uiw-dur-1: 100ms;  /* 按压、勾选 */
  --uiw-dur-2: 200ms;  /* hover、卡片浮起（生产值 150–200ms 归一） */
  --uiw-dur-3: 300ms;  /* 弹层、抽屉 */
  --uiw-dur-4: 500ms;  /* 页面级过渡上限 */
  --uiw-ease:      cubic-bezier(.32,.72,0,1);   /* iOS 标准减速曲线 */
  --uiw-ease-out:  cubic-bezier(.25,.8,.25,1);
  --uiw-spring:    cubic-bezier(.34,1.4,.44,1); /* 弹簧近似，仅小控件回弹 */
  --uiw-ease-out-expo:    cubic-bezier(.16,1,.3,1);  /* §7.1 别名 */
  --uiw-ease-inout-cubic: cubic-bezier(.65,0,.35,1); /* §7.1 别名 */
  --uiw-stagger-step: 40ms;  /* 错峰入场间隔（INTERACTIONS G-5） */
  --uiw-stagger-max: 8;      /* 错峰上限，超出直接显示 */
  --uiw-spring-stiffness: 500; /* JS 弹簧物理量（INTERACTIONS G-3） */
  --uiw-spring-damping: 32;
  --uiw-spring-mass: 1;
  --uiw-exit-ratio: 0.7;     /* 出场时长 = 入场 × 0.7（§7.1 65–75% 单值锚） */
}
```

规则：hover 位移幅度 ≤ 3px（生产值）；动画只动 `transform` / `opacity`；禁止全页常驻 rAF（玻璃节流同理：静止完全停）。

### 7.1 动效数值补全（v0.2 新增，T7）

| 项 | 口径 |
|---|---|
| 按元素时长 | 微控件（勾选/按压）100ms；小元素（chip/标签）150ms；卡片/列表行 200ms；弹层/抽屉 300ms；页面级 500ms 上限——元素越大时长越长，不许全站一个时长 |
| 出场折扣 | 出场（离场）时长 = 入场 × 65–75%，出场不许比入场慢 |
| 距离-时长缩放 | 位移距离越大时长越长（同档内线性缩放），禁止远距离瞬移式短动画 |
| 视差上限 | 滚动视差幅度 ≤ 8%，超出即砍；减少动态时视差全关（§11.2） |
| 缓动别名令牌 | `--uiw-ease-out-expo: cubic-bezier(.16,1,.3,1)`（easeOutExpo）、`--uiw-ease-inout-cubic: cubic-bezier(.65,0,.35,1)`，与 §7 既有三条并存，按场景选 |
| 移动端细则 | `-webkit-tap-highlight-color: transparent` 全局默认（高亮改由 `:active` 态承担）；可滚动容器显式 `touch-action`，禁止手势被浏览器默认行为劫持 |

---

## 8. 控件尺寸与交互（触控 / 指针分开定）

HIG 硬值：**iOS 触控目标 ≥ 44×44pt；macOS 指针控件高 ≥ 28pt**。Web 落地：

```css
:root {
  --uiw-tap-min: 44px;    /* 触控最小命中区，任何可点元素不得小于此 */
  --uiw-ctl-h-touch: 48px;  /* 触控主按钮高 */
  --uiw-ctl-h: 36px;        /* 指针环境默认控件高 */
  --uiw-ctl-h-dense: 28px;  /* 桌面密集工具栏下限（HIG macOS 值） */
  --uiw-ctl-h-mini: 20px;   /* v0.3 新增：行内微控件（见四档表） */
}
@media (pointer: coarse) { /* 触屏：一切交互元素按触控档 */
  button, a.btn, input, select, .chip { min-height: var(--uiw-tap-min); }
}
@media (pointer: fine) {   /* 鼠标/触控板：允许密集档，但不低于 28px */
  .dense button, .dense .chip { min-height: var(--uiw-ctl-h-dense); }
}
```

控件高度固定四档（v0.3 定版，源 Duoasa 规范的 macOS 四档 20/28/36/44pt）：

| 档 | macOS | Web | 令牌 | 用途 |
|---|---|---|---|---|
| mini | 20pt | 20px | `--uiw-ctl-h-mini` | 行内微控件：标签内按钮、表格行内操作、徽章内控件 |
| small | 28pt | 28px | `--uiw-ctl-h-dense` | 桌面密集工具栏、次级按钮 |
| regular | 36pt | 36px | `--uiw-ctl-h` | 指针环境默认控件 |
| large | 44pt | 44px | `--uiw-tap-min` | 触控档下限、大控件 |

换算依据：Apple 的 pt 是密度无关的逻辑点，Web 的 CSS px 是参考像素，两者在标准密度下 1:1 对应——本文件既有生产值已按此口径落地并验证（macOS 指针下限 28pt → `--uiw-ctl-h-dense: 28px`；iOS 触控目标 44pt → `--uiw-tap-min: 44px`），故四档整表 1pt = 1px 直换，不另乘系数；高密度屏的物理像素倍增由浏览器/系统缩放承担，令牌值不变。`--uiw-ctl-h-touch: 48px`（触控主按钮）是 large 档之上的主 CTA 特例，不构成第五档。四档之外禁止自创控件高度；mini 档仅限 `pointer: fine` 环境且命中区须靠内边距扩到 ≥28px，触屏一律回落 large 档（上表媒体查询优先）。

交互分工（硬规则）：

| 能力 | 规则 |
|---|---|
| hover | 只许做增强（变色/微浮起）；**任何信息与操作不得只在 hover 时出现**。hover 样式一律包在 `@media (hover: hover)` 内，触屏不触发粘滞 hover |
| 触控 | 触屏按触控档尺寸；长按菜单、滑动手势须有可见的按钮替代入口 |
| 焦点 | `:focus-visible` 必须有 2px 焦点环（`--uiw-focus`，偏移 2px，生产规则沿用）；键盘可达性与视觉顺序一致 |
| 输入框 | 字号 ≥ 16px（防 iOS Safari 聚焦自动放大），这是硬线 |

---

## 9. 安全区（刘海 / 挖孔 / 手势条）

```css
:root {
  --uiw-safe-t: env(safe-area-inset-top, 0px);
  --uiw-safe-r: env(safe-area-inset-right, 0px);
  --uiw-safe-b: env(safe-area-inset-bottom, 0px);
  --uiw-safe-l: env(safe-area-inset-left, 0px);
}
```

适用面（硬规则）：一切 `position: fixed/sticky` 的贴边元素——顶部玻璃栏、底部操作条、悬浮横幅（如语言建议条）、伪全屏层——内边距必须叠加对应方向安全区。gamewebhub 已在伪全屏与语言条上实装，此处升为模板通则。页面须声明 `viewport-fit=cover` 才有非零值。

---

## 10. 断点与设备矩阵

```css
:root {
  --uiw-bp-phone:  640px;
  --uiw-bp-tablet: 768px;
  --uiw-bp-laptop: 1024px;
  --uiw-bp-desk:   1280px;
}
```

| 设备档 | 宽度 | 布局 | 页边距 | 导航形态 | 备注 |
|---|---|---|---|---|---|
| 桌面 Desktop | ≥ 1280px | 内容居中 max 1240px，侧栏常驻 | 22px | 顶部玻璃栏 + 侧栏 | 指针档控件 |
| 笔记本 Laptop | 1024–1279px | 同上，侧栏可收窄至 200px | 20px | 同上 | — |
| 平板 Tablet | 768–1023px | 单栏，侧栏转抽屉 | 18px | 玻璃栏 + 汉堡 | 触控/指针混合，按 `(pointer)` 媒体查询分档，不按宽度猜 |
| 手机 Phone | < 768px | 单栏，网格降列（卡片 min 150px） | 16px | 玻璃栏两行态（高 108px，搜索独立行，生产规则） | 触控档 44px；安全区全量生效 |
| 小屏兜底 | < 360px | 字标可隐藏、只留图标（生产 330px 规则放宽至 360） | 12px | 同上 | 禁止横向滚动，任何元素不得溢出 |

生产断点 1080 / 860 为 gamewebhub 个站调校值，模板统一收敛到上表四档（附录 A-5）。

---

## 11. 主题家族与变体

### 11.1 七主题家族（UI 组件库定项，令牌层只换色）

默认 **Native Auto**（§1 全量定义）。其余家族只覆盖 `--uiw-accent` / `--uiw-accent-2` / 表面色三组，其余令牌继承：

| 家族 | accent 参考值 | 说明 |
|---|---|---|
| Glass Tinted | 随站点品牌色 | 玻璃染色版，结构同 Native |
| Monochrome Pro | #8e8e93 系单色 | 去彩，靠明度分层 |
| Catppuccin | #cba6f7（Mocha Mauve） | 社区流行配色 |
| Nord | #88c0d0 | 北欧冷色 |
| Gruvbox | #fabd2f | 复古暖色 |
| Dracula | #bd93f9 | 暗色紫 |

各家族 accent 换值后必须重跑 §1.3 对比度门禁，不达标就调明度，不许破线。

### 11.2 系统偏好三变体（自动响应，不做手动开关依赖）

```css
/* 高对比：系统开启「增强对比」时，文本与描边自动加强 */
@media (prefers-contrast: more) {
  :root {
    --uiw-text-2: #3f3f46;               /* 浅色：次文本加深至 ≥7:1 */
    --uiw-stroke: rgba(0,0,0,.32);
    --uiw-fill: rgba(0,0,0,.08);
  }
}
@media (prefers-contrast: more) and (prefers-color-scheme: dark) {
  :root {
    --uiw-text-2: #c3cadb;               /* 深色：次文本提亮至 ≥7:1 */
    --uiw-text-3: #9aa5bd;               /* 弱文本升格到达标区 */
    --uiw-stroke: rgba(255,255,255,.34);
    --uiw-fill: rgba(255,255,255,.12);
  }
}
/* 高对比独立主题（组件库「高对比模式」）= 上表取值的常开版，数值同此，不另立一套 */

/* 减少动态：一切过渡近零，弹簧与视差禁用，滚动行为改 auto */
@media (prefers-reduced-motion: reduce) {
  :root { --uiw-dur-1: 0ms; --uiw-dur-2: 0ms; --uiw-dur-3: 0ms; --uiw-dur-4: 0ms; }
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important;
    animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}

/* 减少透明：玻璃退化为不透明（见 §12 降级表） */
@media (prefers-reduced-transparency: reduce) {
  .glass, .glass-refract {
    background: var(--uiw-bg-elevated);
    backdrop-filter: none; -webkit-backdrop-filter: none;
  }
}
```

---

## 12. 低功耗 / 弱设备降级表（硬要求，逐项给兜底值）

触发条件任一命中即降级：`prefers-reduced-transparency`、`(update: slow)`、低端 Android（构建期 UA 名单）、或运行时帧率监测连续低于 30fps（可选）。

| 令牌 / 效果 | 标准值 | 降级值 | 说明 |
|---|---|---|---|
| `--uiw-glass-blur` | 20px | **10px**；再弱 → 0 + 不透明底 | blur 是合成器大头开销，优先降它 |
| 玻璃底色不透明度 | .68 / .72（深） | **1.0**（`--uiw-bg-elevated`） | 与减少透明变体共用一套兜底 |
| 折射层（路线 C） | 开 | **关**，只剩 blur | SVG 滤镜重采样在低端机最贵 |
| `--uiw-glass-saturate` | 1.6 | 1.0 | 随 blur 一起降 |
| 阴影 `--uiw-sh-3` | 0 12px 40px | 0 4px 16px（即 sh-2） | 大模糊半径阴影同理 |
| 背景装饰渐变 | 多层 radial-gradient | 单层纯色 `--uiw-bg` | gamewebhub 深色底的三层渐变在低端机降为纯色 |
| 动效时长 | §7 | 同 §11.2 减少动态处理 | 两条触发路径共用结果 |
| 图片/封面滤镜 | saturate(1.1) 等 | none | 列表页批量图片尤甚 |

降级只许改上表数值，不许改布局与信息结构——降级后页面必须功能与观感骨架不变（验收项）。

---

## 13. Voice & Content（文案与语气，v0.2 新增，T3）

- **语气**：结论先行、短句、无营销腔；英文站同理（先给结果，再给说明）。禁止无证据的最高级与效果承诺（「最好」「保证提升」类），不可核实的文案一律不写（与 unslop 文案禁令同源）。
- **称呼**：对用户用第二人称直呼（中文「你」、英文 "you"），不自称品牌名、不卖萌。
- **数字文案**：价格、计数、时长等数字写法全站一致——千分位、货币符号位置、小数位数按站点覆盖层定一次，不许同页两种写法；数字一律等宽（§2.3）。
- **错误与空态**：说清发生了什么 + 下一步能做什么，不道歉堆叠、不甩技术术语。

## 14. Iconography（图标规范，v0.2 新增，T6）

- 默认口径取 Lucide（ISC 许可）：**24×24 网格、描边 2px、圆头端点（round cap/join）**。
- 图标只许**逐个内联**所用图标的 SVG 路径，禁止整库打包引入、禁止图标字体。
- **禁品牌图标**：不收录、不仿画任何品牌 Logo 类图标（Lucide 本身亦无品牌图标，沿用此界）。
- 图标尺寸跟随字阶：行内图标 = 当前字号 × 1.2 归档到 16/20/24 三档，不随手写任意 px。

## 15. Components 令牌映射表（v0.2 新增，T5）

每类组件一行：所用令牌组 / 可覆盖项 / 禁改项。组件实现（UI 组件库仓）引用本表，不另立口径。

| 组件 | 所用令牌组 | 可覆盖 | 禁改 |
|---|---|---|---|
| 卡片 Card | colors 表面组、rounded.m、sh-1、spacing | accent 描边、圆角档 | 对比度门禁、截断规则（§2.3） |
| 玻璃导航 Nav | glass 全组、z-sticky、nav-h | 品牌 accent、字标 | 安全区叠加（§9）、发丝线后显（§6.1） |
| 按钮 Button | accent 组、rounded.s/pill、ctl-h 三档 | accent、圆角档 | 触控最小命中 44px（§8） |
| 输入 Input | stroke/fill 组、rounded.s、focus | 占位文案 | 字号 ≥16px（§8）、焦点环 |
| 弹层 Modal/Sheet | bg-elevated、rounded.xl、sh-3、z-modal | 宽度档 | z 层级令牌（§5.1）、减少透明降级 |
| Toast | z-toast、sh-2、dur 令牌组 | 语义色（走 §1.4 生成） | 永远最上层、时长档 |
| 表格/数据 Table | font 数字口径、stroke-soft、spacing | 列宽、斑马纹开关 | 数字等宽（§2.3） |
| 图表 Chart | accent + §1.4 派生色阶 | 色板锚点 | 数据色须过对比门禁、禁纯装饰色承载数据 |

## 16. Do's and Don'ts（集中负面清单，v0.2 新增，T4）

散落各节的禁区收拢于此；与各节原文冲突时以各节为准，本章只作索引与验收清单。

**Do**：令牌单源（§0）；功能色按比率生成（§1.4）；玻璃只走路线 C（§6）；hover 只做增强（§8）；降级只改数值不改结构（§12）。

**Don't**：

- 不下 webfont（品牌展示字自托管子集为例外，见字体口径备忘）；不同页两种数字写法（§13）
- 不手写 z-index 数字（§5.1）；不堆阴影分层（§5）；不全页常驻 rAF（§7）
- 不用弱文本承载信息（§1.3）；不截断价格/状态/按钮文案（§2.3）
- 不引整机 WebGL 玻璃引擎（附录 A-6）；不打包第三方品牌设计规范随库分发（只学格式与维度）
- 不叠玻璃（§6.2）；不自创四档之外的控件高度（§8）
- 不写不可核实的营销文案（§13）；不收录品牌图标（§14）
- 不全屏乱动（动效预算红线，2026-12-14 批一）：每屏主导动效 ≤ 1，装饰动效不抢信息层级；不给每个按钮/每行都加动效，动效只编码状态与因果（细则 INTERACTIONS §13 编排预算、§14 agent 状态语义）
- **去 AI 模板味构图七条红线（v0.4 新增，吸收 `gemini-frontend-design` 并固化）**：
  1. **禁眉标胶囊（Eyebrow）**：段落直接以 `<h1>`/`<h2>` 开篇，禁止在标题上方顶 `ALL CAPS` 胶囊或细线眉标。
  2. **禁卡片内非交互装饰 Tag / Badge**：卡片类别与元信息用克制的纯文字排版层级表达，胶囊/边框只留给真实交互控件或数据表语义状态。
  3. **禁 Hero 底部 KPI 统计条与 `Replay` 按钮**：商业门户 Hero 保持一句直击价值的标题 + 1–2 行 ≤ 25 词副文 + 单一主 CTA，严禁在 Hero 底部垫 `3-4` 列数字块。
  4. **工具页零营销 Hero**：工具站、控制台、文档与目录页（如 CADQuote、PropGuard、TheToolWhiz）必须直入工作台或搜索/列表本体，严禁把功能压到营销 Banner 下面。
  5. **禁按钮墙与卡片套娃**：每张卡片或区块最多 1 个实心主 CTA（次要操作用克制描边或纯文字链接），禁止双同权高亮实心按钮并排；优先用留白和 `1px` 发丝分割线分组，不套三层圆角框。
  6. **正文 3 档字号纪律 + 禁用 `transition: all`**：正文字号严格收敛在 3 档内，数字统一 `font-variant-numeric: tabular-nums`；所有过渡动画必须显式指定属性，严禁 `transition: all`。
  7. **节日覆盖层非侵入红线**：商业门户与工具站默认启用 `data-holiday-mode="subtle"`（严禁全屏遮字飘雪粒子，严禁在工具页顶部插入挤占首屏的倒计时框），所有节日色板必须通过 `accent`/`on-accent` ≥ 4.5:1 自动校验。
- **组件分类降权（Showcase-Only 清单）**：`animated-number-counter`、`spotlight-hover-card`、WebGL2 炫光背景与全屏节日粒子默认仅限 Demo/展示场景使用，**商业门户与 SaaS 产品页默认禁用**。

**omitted 机制**：某站不适用本文件某章时，须在该站覆盖层显式声明 `omitted: §X + 理由`，不许默默缺章。

### 16.1 纠正沉淀流程（v0.2 新增，T10）

用户每次设计纠正，**当轮**记入对应站 DESIGN.md 覆盖层或本文件的 Do's and Don'ts，格式 = 规则一句 + 理由一句；与站点台账维护规矩并行执行，不攒批、不隔夜。

## 17. 令牌完整度对表（v0.2 新增，T9）

以 open-props 分类为参照逐项对表，只补裁定通过项，维持令牌单源（§0）：

| 类别 | 现状 | 处置 |
|---|---|---|
| 缓动库 | §7 三条 + §7.1 别名两条 | 已补齐，关闭 |
| 分层阴影 | §5 三档 | 待补：内阴影（inset）一档，供凹陷控件用，列入下轮裁定 |
| 渐变库 | 仅 accent-2 装饰渐变 | 待补：命名渐变令牌组（光晕/榜单/hero 三类），列入下轮裁定 |
| 其余（字阶/间距/圆角/断点） | 已全覆盖 | 关闭 |

待补两项在裁定前不进 tokens.css，不许先用后补。

## 18. 跨平台统一（三层统一法，v0.3 新增）

跨 Web 站点群、OmniStudio 桌面端与将来原生壳，统一分三层、逐层定死「统什么、不统什么」，不许整包照搬也不许各搞一套：

### 18.1 设计层——完全统一

令牌、几何（圆角/间距/控件四档，§3/§4/§8）与设计原则**一份真源**：`design-tokens.yaml`（§0，v0.4 升级含 `editorial` 静奢主题、`--uiw-on-accent` 强对比对及组件别名桥）。由零依赖编译器 `tools/gen-tokens.mjs` 统一生成并校验全平台产物（强制拦截任何 WCAG AA `< 4.5:1` 配色）：
- **Web / OmniStudio (Tauri)**：`tokens.css`（根生产版）+ `site/assets/tokens.css`（8 主题组件嵌入块，消除双脑裂命名）
- **Apple 原生（macOS / iOS SwiftUI）**：`dist/apple/UIWhizTokens.swift`（自适应明暗 `Color`、4pt 间距、四档 HIG 控件高度、`Animation.interpolatingSpring`）
- **通用机器令牌**：`dist/tokens.json`（供 Android Compose / Flutter / AI Agent 直读）

任何平台不许手改生成物、不许私加未登记的 `--uiw-*` 变量；消费站点样式必须通过 `node tests/validate-site-css.mjs tokens.css <site.css>` 门禁验收。开源协议自 2026-12-14 起切换为 **Apache-2.0**，保障跨平台（含 Apple App Store 闭源商业应用）与社区协作零法律摩擦。

### 18.2 渲染层——效果对齐，不统一代码

同一视觉目标在各平台用各平台的手段实现，统一的是**视觉目标、启用条件与降级口径**：

| 效果 | macOS 原生 | Web（本文件口径） |
|---|---|---|
| 玻璃折射 | 系统 Liquid Glass 真折射 | 路线 C：SDF 位移图 + SVG `feDisplacementMap` 模拟（§6），桌面 Chrome/Edge 默认开、其余 blur 降级（附录 B-4） |
| 玻璃模糊/饱和 | 系统材质 | `backdrop-filter` blur 20px / saturate 1.6（§6），降级表 §12 |
| 减少透明/减少动态 | 系统辅助功能开关 | `prefers-reduced-transparency` / `prefers-reduced-motion`（§11.2） |

验收按效果对齐判（同场景截图比对观感骨架一致），不按代码一致判。

### 18.3 平台层——不统一，写明对应关系

原生控件行为（菜单、滚动物理、文本编辑）、真实光学（系统折射的色散与高光）、pt/px 密度各归平台，本规范只定对应关系：控件高度 macOS 20/28/36/44pt ↔ Web 20/28/36/44px（§8 四档表，1pt = 1px 依据见该节）；字号原生按 HIG 原值（iOS 17pt / macOS 13pt）、Web 正文 16px（附录 A-3）；触控目标 iOS 44pt ↔ Web `--uiw-tap-min` 44px。平台差异出现时先查本节对应表，表里没有的差异当轮补表，不许口头约定。

### 18.4 OmniStudio 的位置

OmniStudio 是 Tauri WebView，与 Web 站点同属 Web 渲染技术：令牌与组件近乎直共用（同一套 `--uiw-*` + 组件库实物），只在窗口铬层（标题栏、系统菜单、托盘等原生壳部分）走平台层口径。OmniStudio 界面整改以本文件为标尺，不另立桌面规范。

## 19. 平台覆盖图与顺序（v0.3 追加，用户 2026-12-11 批准）

§18 定的是统一法，本节定的是覆盖现状与推进顺序。状态如实记，不许把「待映射/未覆盖」写成已覆盖；每平台接入方式统一为：令牌真源（§18.1 `design-tokens.yaml`，已落地）生成该平台主题，渲染层按 §18.2 效果对齐，平台层按 §18.3 对应表。

| 平台 | 接入方式 | 当前状态 | 顺序 |
|---|---|---|---|
| Web | tokens.css 分发 `--uiw-*` CSS 变量，组件库实物直用；渲染层走 §18.2 Web 口径（路线 C 玻璃 + 降级表 §12） | **已落地**：5 个上线站同令牌、同组件、8 语齐全 | —（基准面） |
| Mac | OmniStudio（Tauri WebView）与 Web 同渲染技术：令牌经别名层映射到 `--uiw-*` 同名同义（附录 A-2/A-7 过渡法，先改名后对齐数值），窗口铬层走平台层（§18.4）；主题由真源生成 | **未落地（待映射）**：OmniStudio 现为自有令牌体系（三套命名并存，`--uiw-*` 引用为 0，见 2026-12-10 审核报告），别名映射未启动 | 第一 |
| iOS | 真源生成 Swift 侧令牌（§18.1）；SwiftUI 渲染层效果对齐（系统 Liquid Glass 真折射，§18.2）；平台层按 HIG（§18.3） | **未覆盖**：无已建应用；AI 写真 / Game A 立项时按本节接入 | 第二 |
| 安卓 | 真源生成 Android 主题（Compose 主题 / 资源文件）；渲染层效果对齐，玻璃走 blur 降级口径（§12） | **未覆盖**：无应用 | 第三 |
| 鸿蒙 | 令牌可共用（真源生成 ArkUI 主题资源）；ArkTS/ArkUI 为独立生态，组件渲染层另写，不复用 Web 组件代码 | **未覆盖**：国内线真启动再排 | 最后 |

顺序的依据：Mac 有现成应用且与 Web 同技术栈，映射成本最低、先行；iOS 有已登记的立项候选（AI 写真/Game A）；安卓无应用、无候选，排在其后；鸿蒙生态独立、渲染层要另写，且依赖国内线启动，放最后。任一平台状态变更（待映射→已落地、未覆盖→立项接入）当轮回写本表，不许口头更新。

## 附录 A：冲突与取舍记录

| # | 冲突 | 取舍 |
|---|---|---|
| A-1 | gamewebhub 生产 accent 是青 `#5eead4` + 紫 `#818cf8`；Apple 系统口径是蓝 `#0071e3/#0a84ff` | 模板默认取系统蓝（跨站统一优先）；各站品牌色走「站点覆盖层」只换 `--uiw-accent*`，gamewebhub 现站青色保留不动，回刷时再议 |
| A-2 | 组件库变量前缀 `--uiw-*` vs gamewebhub 现站无前缀（`--bg` 等） | 模板统一 `--uiw-*`；现站回刷时做一层别名映射过渡，不许两套并行长期共存 |
| A-7 | 组件仓实况前缀 `--ui-*` vs 本标准 `--uiw-*`（2026-12-09 自查提出） | **定 `--uiw-*` 为唯一标准**——品牌前缀（对标 Tailwind `--tw-`、Bootstrap `--bs-` 的通行做法），通用 `--ui-*` 有与宿主站第三方变量撞名之险 |
| A-3 | HIG 原生字号（iOS 17pt / macOS 13pt）vs Web 惯例 16px vs gamewebhub 生产 15px | Web 正文定 16px；gamewebhub 15px 为存量，回刷时升 16；原生应用（OmniStudio）仍按 HIG 原值，不受本条约束 |
| A-4 | gamewebhub 小圆角 11px、玻璃 blur 18px / saturate 1.5 | 归一为 12px / 20px / 1.6（4pt 网格与整数令牌优先），视觉差异在回刷验收时比对 |
| A-5 | gamewebhub 断点 1080/860/600/330（个站调校） | 模板收敛为 640/768/1024/1280 四档；个站特殊布局可在站内加私有断点，但不得改公共四档语义 |
| A-6 | Glisse / liquidGL 等 WebGL 玻璃（效果强、体积与架构不合）vs 路线 C 烘焙折射 | 定路线 C 为唯一玻璃折射实现；WebGL 方案只作规格参考（吸收评估结论），新站不许另引玻璃引擎 |

## 附录 B：拍板结果（用户 2026-12-08 21:46 定，全部按 Muse 推荐）

1. **模板默认主色**：**系统蓝**为模板默认；品牌色由各站自留 accent 位（gamewebhub 青色保留为其站 accent）。
2. **明暗默认**：**Native Auto 随系统**；纯深色站（如 gamewebhub）可单独声明 dark-first，不作全站群默认。
3. **令牌前缀迁移**：**保留别名层过渡**——现站回刷时旧变量名映射到 `--uiw-*`，不一次性全量改名，避免炸现站。
4. **折射层默认开启范围**：**桌面 Chrome/Edge 默认开**；Safari / Firefox 待实测过关后再开，其余环境只用 blur 降级。
5. **其余 6 个主题家族**：**不进 v1.0 必备验收**；v1.0 只保 Native Auto + 高对比，家族主题随 UI 组件库站交付节奏后补。

## 附录 C：v0.2 修订记录（用户 2026-12-08 23:46 拍板：T1–T10 全部采纳）

来源：公开开源动效工程模式整理。

| # | 内容 | 落点 |
|---|---|---|
| T1 | 机器可读令牌层（YAML + `{ref}` 引用 + 导出） | §0 |
| T2 | Overview 具体参照句式 | §0.1 |
| T3 | Voice & Content 章 | §13 |
| T4 | Do's and Don'ts 集中章 + omitted 机制 | §16 |
| T5 | Components 令牌映射表 | §15 |
| T6 | Iconography 章（Lucide 口径） | §14 |
| T7 | Motion 数值补全 | §7.1 |
| T8 | 功能色目标比率生成口径 | §1.4 |
| T9 | 令牌完整度对表（open-props 参照） | §17 |
| T10 | 纠正沉淀流程 | §16.1 |

v0.1 的 5 条拍板（附录 B）全部不变；v0.2 只增补规范层与校验层。

## 附录 D：v0.3 修订记录（用户 2026-12-11 01:29 批准）

来源：Duoasa/Liquid-Glass-Design-Spec（MIT，macOS 26 原生 Liquid Glass 开放规范；REFERENCE-INDEX 2026-12-11 条目）。只吸收细则与统一法，不引入其代码与令牌值。

| # | 内容 | 落点 |
|---|---|---|
| U1 | 跨平台统一三层法（设计层完全统一 / 渲染层效果对齐 / 平台层不统一写对应表）+ OmniStudio 定位 | §18（新增） |
| U2 | 同心圆角公式：内半径 = max(0, 外半径 − 内边距)，取代 v0.2「最小 4px」 | §4 |
| U3 | 玻璃不叠玻璃明文禁令 + 长阅读区单层卡、0.5pt 发丝线分隔 | §6.2（新增），§16 索引 |
| U4 | 控件高度固定四档 20/28/36/44（macOS pt ↔ Web px 1:1，依据见 §8），新增令牌 `--uiw-ctl-h-mini: 20px` | §8，tokens.css 同步 |
| U5 | `design-tokens.yaml` 现状核实：尚不存在，定性「令牌真源待补」，待补期 tokens.css 为唯一事实源 | §0、§18.1 |
| U6 | 平台覆盖图与顺序：Web 已落地 / Mac 待别名映射（顺序第一）/ iOS 未覆盖（第二）/ 安卓未覆盖（第三）/ 鸿蒙未覆盖（最后），现状如实记 | §19（新增，用户 2026-12-11 01:31 批准追加，同一 v0.3 升版内，不升 v0.4） |
| U7 | `design-tokens.yaml` 真源补建落地：80 枚令牌 + 17 枚别名全量入 YAML（七组结构），`tools/gen-tokens.py` 生成/校验，205 条声明与 tokens.css 逐枚一致；tokens.css 变量段自此为生成物（用户 2026-12-11 批准排产，同一 v0.3 内） | §0、§18.1、§19，site-template/design-tokens.yaml + tools/gen-tokens.py |

附录 B 的 5 条拍板与 v0.2 增补全部不变；v0.3 只增补跨平台口径与三条细则，令牌仅新增 `--uiw-ctl-h-mini` 一枚，无改名、无删除。

---
*版本：v0.3，2026-12-11（v0.1 定版 2026-12-08 21:46；v0.2 同日 23:46 拍板；v0.3 用户 2026-12-11 01:29 批准）。下一步：各站与 OmniStudio 按 §18 对表回刷（令牌真源 design-tokens.yaml 已落地，§0/§18.1）。
