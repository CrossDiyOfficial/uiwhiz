# HOLIDAY-CALENDAR — UIWhiz 节日氛围包日历

8 国语言（EN / zh / de / pt / fr / es / ko / ja）主要节日全覆盖：共 **21 个节日包**（圣诞包为既有范式 + 本批新增 20 个）。每个包 = 一套 `themes/<slug>/<slug>-tokens.css`（`data-theme="<slug>"` 全站换装）+ `<slug>-overlay.js`（氛围 overlay），均为 **Pro 主题资产、不计组件件数**（全库仍 100 件）。促销 6 件 #66–#71 为通用件，与每个节日包直接搭配使用。

机器可读版：`themes/holidays.json`（网站构建副本 `web/src/data/holidays.json`，两者同源、由 `tools/gen-holiday-packs.mjs` 生成）。下游站点按本日历的「建议启用窗口」在节前翻 `data-theme`、挂 overlay，节后撤下即可。

## 日历总表（按年内时间排序）

| # | 节日包 slug | 节日 | 适用语言/文化圈 | 日期规则 | 2026 | 2027 | 2028 | 建议启用窗口 |
|---|---|---|---|---|---|---|---|---|
| 1 | new-year | 元旦 / New Year | 全部 8 语 | 公历固定 1 月 1 日 | Jan 1 | Jan 1 | Jan 1 | 节前 5 天 – 节后 2 天 |
| 2 | three-kings | 三王节 Día de los Reyes Magos | es | 公历固定 1 月 6 日（主显节）；游行在 1 月 5 日晚 | Jan 6 | Jan 6 | Jan 6 | 节前 3 天 – 节后 1 天 |
| 3 | lunar-new-year | 春节 / Seollal | zh, ko | 农历正月初一；节庆至元宵（正月十五） | Feb 17 | Feb 6 | Jan 26 | 节前 7 天 – 节后 15 天 |
| 4 | valentines | 情人节 | 全部 8 语 | 公历固定 2 月 14 日 | Feb 14 | Feb 14 | Feb 14 | 节前 7 天 – 节后 1 天 |
| 5 | carnival | 狂欢节 Carnaval / Karneval | pt, de, fr, es, en | 计算：忏悔星期二（Mardi Gras）= 复活节 − 47 天；主游行日为此前周五至周二 | Feb 17 (Tue) | Feb 9 (Tue) | Feb 29 (Tue) | 节前 5 天 – 节后 1 天 |
| 6 | st-patricks | 圣帕特里克节 | en | 公历固定 3 月 17 日 | Mar 17 | Mar 17 | Mar 17 | 节前 4 天 – 节后 1 天 |
| 7 | hanami | 樱花季 花見 | ja | 浮动：随气候与纬度移动，东京约 3 月下旬–4 月初；以当年开花预报为准 | ≈ Mar 27 – Apr 4（东京） | ≈ 3 月下旬（预报） | ≈ 3 月下旬（预报） | 名义节前 7 天 – 节后 7 天 |
| 8 | easter | 复活节 Ostern / Páscoa / Pâques / Pascua | de, pt, fr, es, en | 计算（西方 computus）：3 月 21 日后首个满月后的首个星期日；耶稣受难日 −2 天、复活节周一 +1 天 | Apr 5 | Mar 28 | Apr 16 | 节前 7 天 – 节后 1 天 |
| 9 | dragon-boat | 端午节 | zh | 农历五月初五 | Jun 19 | Jun 9 | May 28 | 节前 3 天 – 节后 1 天 |
| 10 | sao-joao | 圣约翰节 / 六月节 São João | pt | 固定季：六月节贯穿 6 月，高峰 6 月 23–24 日夜 | Jun 23–24 | Jun 23–24 | Jun 23–24 | 节前 11 天 – 节后 6 天（覆盖 6 月中下旬） |
| 11 | independence-day | 美国独立日 Fourth of July | en | 公历固定 7 月 4 日 | Jul 4 | Jul 4 | Jul 4 | 节前 3 天 – 节后 1 天 |
| 12 | bastille-day | 法国国庆 Fête nationale | fr | 公历固定 7 月 14 日 | Jul 14 | Jul 14 | Jul 14 | 节前 3 天 – 节后 1 天 |
| 13 | star-festival | 七夕 / たなばた | zh, ja | 双日期共用一包：日本七夕公历 7 月 7 日；中国七夕农历七月初七 | Jul 7（七夕祭）· Aug 19（七夕） | Jul 7 · Aug 8 | Jul 7 · Jul 27 | 各自节前 3 天 – 节后 1 天 |
| 14 | obon | 盂兰盆 お盆 | ja | 浮动（地区差）：多数地区 8 月 13–16 日；东京部分地区等为 7 月 13–15 日 | Aug 13–16 | Aug 13–16 | Aug 13–16 | 节前 3 天 – 节后 1 天 |
| 15 | mid-autumn | 中秋节 / Chuseok | zh, ko | 农历八月十五（满月）；韩国秋夕同日、前后各有假期 | Sep 25 | Sep 15 | Oct 3 | 节前 3 天 – 节后 1 天 |
| 16 | oktoberfest | 啤酒节 Oktoberfest | de | 计算：9 月中下旬某个星期六开幕，10 月第一个星期日闭幕（如 10 月 3 日德国统一日更晚则延至该日） | Sep 19 – Oct 4 | Sep 18 – Oct 3 | Sep 16 – Oct 1 | 节前 2 天 – 节后 0 天 |
| 17 | china-national-day | 中国国庆节 | zh | 公历固定 10 月 1 日；黄金周 10 月 1–7 日 | Oct 1 | Oct 1 | Oct 1 | 节前 2 天 – 节后 6 天 |
| 18 | halloween | 万圣节 | en 为主、全球 | 公历固定 10 月 31 日 | Oct 31 | Oct 31 | Oct 31 | 节前 7 天 – 节后 1 天 |
| 19 | dia-de-muertos | 亡灵节 Día de Muertos | es | 公历固定 11 月 1–2 日（1 日小亡灵、2 日大亡灵） | Nov 1–2 | Nov 1–2 | Nov 1–2 | 节前 4 天 – 节后 1 天 |
| 20 | thanksgiving | 感恩节（美国） | en | 计算：11 月第四个星期四（美国联邦规则） | Nov 26 | Nov 25 | Nov 23 | 节前 4 天 – 节后 1 天 |
| 21 | christmas | 圣诞节（既有包） | 全部 8 语 | 公历固定 12 月 25 日；促销季通常 12 月 1 日开启 | Dec 25 | Dec 25 | Dec 25 | 节前 24 天 – 节后 1 天 |

## 浮动 / 计算日期速记

- **农历节日**（春节、端午、中秋、七夕）：以中国农历为准；春节与 Seollal、中秋与 Chuseok 同日。上表已给 2026–2028 三年日期；更远年份查农历年历后回填 `themes/holidays.json` 并重跑生成器。
- **复活节**：西方 computus（春分 3 月 21 日后首个满月后的首个星期日）；狂欢节高峰日 = 复活节 − 47 天（忏悔星期二）。
- **感恩节（美）**：11 月第四个星期四。
- **啤酒节**：9 月第三个星期六前后开幕（2026–2028 分别为 9/19、9/18、9/16），10 月第一个星期日闭幕，逢德国统一日（10 月 3 日）为周一/周二时顺延至该日——2026 年闭幕为 10 月 4 日（周日）。
- **樱花季 / 盂兰盆**：无固定公历日；樱花按当年气象预报（东京标本木）定，盂兰盆按目标地区惯例（8 月盆 / 7 月盆）二选一启用。
- **七夕双日期**：同一包服务两个日期窗口，日语站用 7 月 7 日、中文站用农历七夕，不要同时长开。

## 下游站点动作

- 按窗口翻 `data-theme="<slug>"` 并按需加载 `<slug>-overlay.js`；促销场景叠 #66–#71 通用促销件。
- overlay 自带兜底：Reduce Motion 恒胜出、省流量/低核低内存/小屏默认不开、隐藏标签页暂停、装饰层 `aria-hidden`——站点侧无需再做适配。
