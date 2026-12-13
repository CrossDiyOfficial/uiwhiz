#!/usr/bin/env node
/* UIWhiz holiday theme-pack generator — zero deps.
   Emits, for every pack in PACKS (plus the pre-existing christmas pack in the
   calendar only):
     themes/<slug>/<slug>-tokens.css
     themes/<slug>/<slug>-overlay.js
     themes/<slug>/demo.html
     themes/<slug>/README.md
     themes/holidays.json          (machine-readable festival calendar)
     web/src/data/holidays.json    (same payload, for the /festivals/ pages)
   Every pack follows the Christmas paradigm exactly: a data-theme token block
   that re-skins the whole library, plus a decorative overlay that is
   aria-hidden, pointer-events none, network-free, and auto-starts only when
   there is no prefers-reduced-motion, no data-saver, >2 cores, >2GB memory
   (when reported) and a >=1024px viewport. Reduced motion always wins.
   Run: node tools/gen-holiday-packs.mjs   (from the repo root) */
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/* ---------- contrast helpers (same math as tests/validate-component.mjs) ---------- */
function lum(hex) {
  const c = hex.replace('#', '');
  const v = [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16) / 255)
    .map(s => s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

/* ---------- pack specifications ---------- */
/* mode: fall | rise | fireworks | twinkle | drift | ripples | bats
   shape (fall): circle | heart | confetti | clover | petal | leaf | star | flower
   shape (rise): heart | balloon | bubble                                        */
const PACKS = [
  {
    slug: 'new-year', api: 'UIWNewYear', name: 'New Year', native: 'New Year’s Day · 元旦',
    cultures: ['en', 'zh', 'de', 'pt', 'fr', 'es', 'ko', 'ja'],
    palette: { bg: '#0a1030', surface: '#131c46', surface2: '#1e2a5e', text: '#f7f3e3', muted: '#c9c4a8', border: '#33407a', accent: '#f2c14e', accent2: '#ff5d5d', success: '#57d977', error: '#ff8589' },
    deco: [['gold', '#f2c14e'], ['silver', '#dfe6f5'], ['red', '#ff5d5d']],
    garland: null, extra: null, mode: 'fireworks', colors: ['#f2c14e', '#dfe6f5', '#ff5d5d', '#6cb2ff'], count: 3,
    blurb: 'Midnight-navy skin with gold fireworks and falling confetti light — for the January 1 countdown and any “new year, new start” moment.',
    calendar: { type: 'fixed', rule: 'Fixed: January 1 (Gregorian).', dates: { 2026: 'Jan 1', 2027: 'Jan 1', 2028: 'Jan 1' }, before: 5, after: 2 },
  },
  {
    slug: 'lunar-new-year', api: 'UIWLunarNewYear', name: 'Lunar New Year', native: '春节 · 설날 (Seollal)',
    cultures: ['zh', 'ko'],
    palette: { bg: '#33100e', surface: '#471714', surface2: '#5f2019', text: '#fdf3d8', muted: '#e3c9a0', border: '#7a3226', accent: '#e63329', accent2: '#f2c14e', success: '#7dd956', error: '#ff9d8a' },
    deco: [['red', '#e63329'], ['gold', '#f2c14e'], ['jade', '#3fa34d']],
    garland: { type: 'lantern', colors: ['#e63329', '#d42a20', '#e63329', '#c22418'] }, extra: null,
    mode: 'fall', shape: 'circle', colors: ['#f2c14e', '#ffd94d', '#e8b23a'], count: 55,
    blurb: 'Deep lacquer-red skin, a row of glowing lanterns and drifting gold dust — Spring Festival in China, Seollal in Korea.',
    calendar: { type: 'lunar', rule: 'Lunar: 1st day of the 1st lunar month (Chinese lunisolar calendar; Seollal falls on the same day). Season runs to the Lantern Festival (lunar 1/15).', dates: { 2026: 'Feb 17', 2027: 'Feb 6', 2028: 'Jan 26' }, before: 7, after: 15 },
  },
  {
    slug: 'valentines', api: 'UIWValentines', name: 'Valentine’s Day', native: 'Valentine’s Day · 情人节',
    cultures: ['en', 'zh', 'de', 'pt', 'fr', 'es', 'ko', 'ja'],
    palette: { bg: '#2a0f1e', surface: '#3d1629', surface2: '#521e36', text: '#fdeef4', muted: '#e3b7c8', border: '#6e2f4a', accent: '#ff5c8a', accent2: '#ffb3c8', success: '#6fe3a5', error: '#ff8589' },
    deco: [['rose', '#ff5c8a'], ['blush', '#ffb3c8'], ['wine', '#a4133c']],
    garland: null, extra: null, mode: 'rise', shape: 'heart', colors: ['#ff5c8a', '#ffb3c8', '#ff7ba3', '#e5484d'], count: 26,
    blurb: 'Deep wine skin with hearts floating up — February 14, and the white-day / rose-day echoes that follow it in East Asia.',
    calendar: { type: 'fixed', rule: 'Fixed: February 14 (Gregorian).', dates: { 2026: 'Feb 14', 2027: 'Feb 14', 2028: 'Feb 14' }, before: 7, after: 1 },
  },
  {
    slug: 'carnival', api: 'UIWCarnival', name: 'Carnival', native: 'Carnaval · Karneval · Carnaval',
    cultures: ['pt', 'de', 'fr', 'es', 'en'],
    palette: { bg: '#1d0b2e', surface: '#2a1242', surface2: '#381a58', text: '#fdf6e3', muted: '#d5c2e8', border: '#55307e', accent: '#f2c14e', accent2: '#2fbf71', success: '#57d977', error: '#ff8589' },
    deco: [['purple', '#9b5de5'], ['green', '#2fbf71'], ['gold', '#f2c14e']],
    garland: null, extra: null, mode: 'fall', shape: 'confetti', colors: ['#9b5de5', '#2fbf71', '#f2c14e', '#ff5c8a'], count: 80,
    blurb: 'Royal-purple skin under a rain of purple-green-gold confetti — Rio and Salvador, Cologne and Mainz, Nice and New Orleans.',
    calendar: { type: 'computed', rule: 'Computed: the season peaks on Shrove Tuesday (Mardi Gras), the day before Ash Wednesday = Easter Sunday − 47 days. Main parade days run the preceding Friday to Tuesday.', dates: { 2026: 'Feb 17 (Tue)', 2027: 'Feb 9 (Tue)', 2028: 'Feb 29 (Tue)' }, before: 5, after: 1 },
  },
  {
    slug: 'st-patricks', api: 'UIWStPatricks', name: 'St Patrick’s Day', native: 'St Patrick’s Day',
    cultures: ['en'],
    palette: { bg: '#0d2417', surface: '#14331f', surface2: '#1d4529', text: '#f2f7e8', muted: '#bfd6ae', border: '#2f5c3a', accent: '#3fa34d', accent2: '#f2c14e', success: '#57d977', error: '#ff8589' },
    deco: [['green', '#3fa34d'], ['emerald', '#2fbf71'], ['gold', '#f2c14e']],
    garland: null, extra: null, mode: 'fall', shape: 'clover', colors: ['#3fa34d', '#2fbf71', '#57d977', '#2e8b47'], count: 40,
    blurb: 'Deep emerald skin with shamrocks drifting down — March 17, parades from Dublin to Chicago.',
    calendar: { type: 'fixed', rule: 'Fixed: March 17 (Gregorian).', dates: { 2026: 'Mar 17', 2027: 'Mar 17', 2028: 'Mar 17' }, before: 4, after: 1 },
  },
  {
    slug: 'easter', api: 'UIWEaster', name: 'Easter', native: 'Ostern · Páscoa · Pâques · Pascua',
    cultures: ['de', 'pt', 'fr', 'es', 'en'],
    palette: { bg: '#fdf6ec', surface: '#ffffff', surface2: '#f7e8d5', text: '#3d2c1e', muted: '#6b543f', border: '#e3cdb2', accent: '#d96c9e', accent2: '#7fb069', success: '#2e7d32', error: '#c81e1e' },
    deco: [['pink', '#f2a7c3'], ['lilac', '#b8a9e8'], ['mint', '#a8d5ba'], ['butter', '#f7d774']],
    garland: null, extra: null, mode: 'fall', shape: 'petal', colors: ['#f2a7c3', '#b8a9e8', '#a8d5ba', '#f7d774', '#ffffff'], count: 45,
    blurb: 'A rare light skin: warm cream, pastel petals drifting past — Easter eggs, spring flowers and long-weekend sales.',
    calendar: { type: 'computed', rule: 'Computed (Western computus): the first Sunday after the first full moon on or after March 21. Good Friday is −2 days, Easter Monday +1 day.', dates: { 2026: 'Apr 5', 2027: 'Mar 28', 2028: 'Apr 16' }, before: 7, after: 1 },
  },
  {
    slug: 'hanami', api: 'UIWHanami', name: 'Hanami (Cherry Blossom)', native: '花見 (Hanami)',
    cultures: ['ja'],
    palette: { bg: '#fdf3f5', surface: '#ffffff', surface2: '#f9e2e8', text: '#40262e', muted: '#75525f', border: '#eccdd6', accent: '#e56b9f', accent2: '#f2a7c3', success: '#2e7d32', error: '#c81e1e' },
    deco: [['sakura', '#f7a8b8'], ['pink', '#e56b9f'], ['bark', '#8a5a44']],
    garland: null, extra: null, mode: 'fall', shape: 'petal', colors: ['#f7a8b8', '#fbd0da', '#f2a7c3', '#ffffff'], count: 55,
    blurb: 'Pale-blossom light skin, sakura petals swaying down — the few short weeks when Japan picnics under the cherry trees.',
    calendar: { type: 'floating', rule: 'Floating: peak bloom moves with the weather and latitude — roughly late March to early April in Tokyo (earlier in the south, later in the north). Nominal window below; check the year’s bloom forecast before scheduling.', dates: { 2026: '≈ Mar 27 – Apr 4 (Tokyo)', 2027: '≈ late Mar (forecast)', 2028: '≈ late Mar (forecast)' }, before: 7, after: 7 },
  },
  {
    slug: 'dragon-boat', api: 'UIWDragonBoat', name: 'Dragon Boat Festival', native: '端午节 (Duānwǔ)',
    cultures: ['zh'],
    palette: { bg: '#0b2622', surface: '#123832', surface2: '#1a4a41', text: '#eef7ee', muted: '#b9d6c5', border: '#276355', accent: '#57b25e', accent2: '#f2c14e', success: '#57d977', error: '#ff8589' },
    deco: [['teal', '#2a9d8f'], ['leaf', '#57b25e'], ['red', '#e5484d']],
    garland: null, extra: null, mode: 'ripples', colors: ['#57b25e', '#2a9d8f', '#8fd0a8'], count: 14,
    blurb: 'Deep river-teal skin: slow ripples spreading, leaves drifting — dragon boats, zongzi and mugwort on the fifth day of the fifth moon.',
    calendar: { type: 'lunar', rule: 'Lunar: 5th day of the 5th lunar month (Chinese lunisolar calendar).', dates: { 2026: 'Jun 19', 2027: 'Jun 9', 2028: 'May 28' }, before: 3, after: 1 },
  },
  {
    slug: 'star-festival', api: 'UIWStarFestival', name: 'Star Festival (Qixi / Tanabata)', native: '七夕 · 七夕 (Tanabata)',
    cultures: ['zh', 'ja'],
    palette: { bg: '#0d1233', surface: '#161d47', surface2: '#20295e', text: '#f2f0ff', muted: '#c2bfe0', border: '#333d78', accent: '#8ab6ff', accent2: '#ffb3d9', success: '#57d977', error: '#ff8589' },
    deco: [['altair', '#8ab6ff'], ['vega', '#ffb3d9'], ['gold', '#f2c14e']],
    garland: null, extra: null, mode: 'twinkle', colors: ['#ffffff', '#8ab6ff', '#ffb3d9', '#f2c14e'], count: 90,
    blurb: 'Milky-Way indigo: twinkling stars and the odd meteor — the one night a year the Weaver and the Cowherd cross the star bridge.',
    calendar: { type: 'mixed', rule: 'Two dates share one pack: Japan’s Tanabata is fixed on July 7 (Gregorian); China’s Qixi is lunar 7/7. Enable for either window.', dates: { 2026: 'Jul 7 (Tanabata) · Aug 19 (Qixi)', 2027: 'Jul 7 (Tanabata) · Aug 8 (Qixi)', 2028: 'Jul 7 (Tanabata) · Jul 27 (Qixi)' }, before: 3, after: 1 },
  },
  {
    slug: 'independence-day', api: 'UIWIndependenceDay', name: 'Independence Day (US)', native: 'Fourth of July',
    cultures: ['en'],
    palette: { bg: '#0a1430', surface: '#121f42', surface2: '#1b2c58', text: '#f7f4ec', muted: '#c6c9d9', border: '#2f3f6e', accent: '#e5484d', accent2: '#6cb2ff', success: '#57d977', error: '#ff8589' },
    deco: [['red', '#e5484d'], ['white', '#ffffff'], ['blue', '#6cb2ff']],
    garland: null, extra: null, mode: 'fireworks', colors: ['#e5484d', '#ffffff', '#6cb2ff'], count: 3,
    blurb: 'Navy-night skin with red-white-and-blue fireworks — the Fourth of July, backyard grills and summer sales.',
    calendar: { type: 'fixed', rule: 'Fixed: July 4 (Gregorian).', dates: { 2026: 'Jul 4', 2027: 'Jul 4', 2028: 'Jul 4' }, before: 3, after: 1 },
  },
  {
    slug: 'bastille-day', api: 'UIWBastilleDay', name: 'Bastille Day', native: 'Fête nationale du 14 juillet',
    cultures: ['fr'],
    palette: { bg: '#0e1e3d', surface: '#17294d', surface2: '#21365f', text: '#f5f2ea', muted: '#c3cbdd', border: '#33497a', accent: '#4f83cc', accent2: '#e5484d', success: '#57d977', error: '#ff8589' },
    deco: [['blue', '#4f83cc'], ['white', '#ffffff'], ['red', '#e5484d']],
    garland: { type: 'triangle', colors: ['#4f83cc', '#ffffff', '#e5484d'] }, extra: null,
    mode: 'fireworks', colors: ['#4f83cc', '#ffffff', '#e5484d'], count: 2,
    blurb: 'Tricolore bunting over a deep-blue skin, blue-white-red fireworks — le 14 juillet, bals des pompiers and the Champs-Élysées parade.',
    calendar: { type: 'fixed', rule: 'Fixed: July 14 (Gregorian).', dates: { 2026: 'Jul 14', 2027: 'Jul 14', 2028: 'Jul 14' }, before: 3, after: 1 },
  },
  {
    slug: 'sao-joao', api: 'UIWSaoJoao', name: 'São João / Festas Juninas', native: 'São João · Festa Junina',
    cultures: ['pt'],
    palette: { bg: '#241233', surface: '#331a47', surface2: '#452259', text: '#fdf3e0', muted: '#dec9a8', border: '#5c3578', accent: '#f2762e', accent2: '#f2c14e', success: '#57d977', error: '#ff8589' },
    deco: [['orange', '#f2762e'], ['pink', '#ff5c8a'], ['green', '#3fa34d'], ['blue', '#6cb2ff']],
    garland: { type: 'flag', colors: ['#f2762e', '#ff5c8a', '#3fa34d', '#6cb2ff', '#f2c14e'] }, extra: null,
    mode: 'rise', shape: 'balloon', colors: ['#f2762e', '#ff5c8a', '#3fa34d', '#6cb2ff', '#f2c14e'], count: 14,
    blurb: 'Warm June-night skin: strings of paper flags overhead and little balloons rising — bonfires, quadrilha dances and sweet corn.',
    calendar: { type: 'fixed', rule: 'Fixed season: Festas Juninas run through June; São João peaks on the night of June 23–24.', dates: { 2026: 'Jun 23–24', 2027: 'Jun 23–24', 2028: 'Jun 23–24' }, before: 11, after: 6 },
  },
  {
    slug: 'mid-autumn', api: 'UIWMidAutumn', name: 'Mid-Autumn Festival', native: '中秋节 · 추석 (Chuseok)',
    cultures: ['zh', 'ko'],
    palette: { bg: '#101a33', surface: '#1a2745', surface2: '#25355c', text: '#f7f1de', muted: '#cfc9a8', border: '#37497a', accent: '#f2c14e', accent2: '#e8833a', success: '#57d977', error: '#ff8589' },
    deco: [['moon', '#f7d774'], ['gold', '#f2c14e'], ['leaf', '#e8833a']],
    garland: null, extra: 'moon', mode: 'fall', shape: 'leaf', colors: ['#e8833a', '#f2c14e', '#d96c3a', '#f7d774'], count: 34,
    blurb: 'A full moon hangs over an indigo skin while autumn leaves drift down — mooncakes, family reunions and Chuseok harvest thanks.',
    calendar: { type: 'lunar', rule: 'Lunar: 15th day of the 8th lunar month (full moon; Chuseok falls on the same day, with holidays either side in Korea).', dates: { 2026: 'Sep 25', 2027: 'Sep 15', 2028: 'Oct 3' }, before: 3, after: 1 },
  },
  {
    slug: 'obon', api: 'UIWObon', name: 'Obon', native: 'お盆 (Obon)',
    cultures: ['ja'],
    palette: { bg: '#0b1e2a', surface: '#122a38', surface2: '#1a3a4c', text: '#eef6f2', muted: '#bcd2cc', border: '#26506b', accent: '#f2a541', accent2: '#7fd1c0', success: '#57d977', error: '#ff8589' },
    deco: [['amber', '#f2a541'], ['glow', '#ffd9a0'], ['water', '#7fd1c0']],
    garland: null, extra: null, mode: 'drift', colors: ['#f2a541', '#ffd9a0', '#e8833a'], count: 9,
    blurb: 'Quiet water at night: paper lanterns drift and glow on the surface — tōrō nagashi, the floating-lantern farewell of Obon.',
    calendar: { type: 'floating', rule: 'Floating by region: most of Japan observes Obon in mid-August (Aug 13–16); some regions (parts of Tokyo, Shizuoka, Kanazawa) use mid-July (Jul 13–15).', dates: { 2026: 'Aug 13–16', 2027: 'Aug 13–16', 2028: 'Aug 13–16' }, before: 3, after: 1 },
  },
  {
    slug: 'oktoberfest', api: 'UIWOktoberfest', name: 'Oktoberfest', native: 'Oktoberfest (Wiesn)',
    cultures: ['de'],
    palette: { bg: '#1c1410', surface: '#2a1f16', surface2: '#3a2c1e', text: '#faf3e3', muted: '#dcc9a3', border: '#57432c', accent: '#4f83cc', accent2: '#f2c14e', success: '#57d977', error: '#ff8589' },
    deco: [['blue', '#4f83cc'], ['white', '#ffffff'], ['gold', '#f2c14e'], ['brown', '#8a5a33']],
    garland: { type: 'triangle', colors: ['#4f83cc', '#ffffff'] }, extra: null,
    mode: 'rise', shape: 'bubble', colors: ['#fdf6dd', '#f2c14e', '#ffffff'], count: 40,
    blurb: 'Bavarian blue-and-white bunting over a warm beer-hall brown, foam bubbles rising — O’zapft is!',
    calendar: { type: 'computed', rule: 'Computed: opens on a Saturday in mid-to-late September and closes on the first Sunday of October (extended to Oct 3, German Unity Day, when that falls later).', dates: { 2026: 'Sep 19 – Oct 4', 2027: 'Sep 18 – Oct 3', 2028: 'Sep 16 – Oct 1' }, before: 2, after: 0 },
  },
  {
    slug: 'china-national-day', api: 'UIWChinaNationalDay', name: 'China National Day', native: '国庆节 (Guóqìng)',
    cultures: ['zh'],
    palette: { bg: '#330d0d', surface: '#471212', surface2: '#5f1a1a', text: '#fdf6dd', muted: '#ecc9a3', border: '#7d2a24', accent: '#e63329', accent2: '#f2c14e', success: '#7dd956', error: '#ff9d8a' },
    deco: [['red', '#e63329'], ['gold', '#f2c14e'], ['star', '#ffd94d']],
    garland: { type: 'star', colors: ['#f2c14e', '#ffd94d'] }, extra: null,
    mode: 'fall', shape: 'star', colors: ['#ffd94d', '#f2c14e', '#e8b23a'], count: 42,
    blurb: 'Flag-red skin (brighter than the Lunar New Year lacquer) with gold stars tumbling down — Golden Week, October 1.',
    calendar: { type: 'fixed', rule: 'Fixed: October 1 (Gregorian); the Golden Week holiday runs Oct 1–7.', dates: { 2026: 'Oct 1', 2027: 'Oct 1', 2028: 'Oct 1' }, before: 2, after: 6 },
  },
  {
    slug: 'halloween', api: 'UIWHalloween', name: 'Halloween', native: 'Halloween',
    cultures: ['en', 'zh', 'de', 'pt', 'fr', 'es', 'ko', 'ja'],
    palette: { bg: '#120a1e', surface: '#1d1130', surface2: '#2a1a45', text: '#f5efe0', muted: '#cfc0a8', border: '#453064', accent: '#f2762e', accent2: '#9b5de5', success: '#57d977', error: '#ff8589' },
    deco: [['orange', '#f2762e'], ['purple', '#9b5de5'], ['slime', '#7dd956']],
    garland: null, extra: 'pumpkinglow', mode: 'bats', colors: ['#1a0f28', '#f2762e'], count: 6,
    blurb: 'Near-black purple skin: bats flap through drifting fog while pumpkin light glows in the corners — October 31.',
    calendar: { type: 'fixed', rule: 'Fixed: October 31 (Gregorian).', dates: { 2026: 'Oct 31', 2027: 'Oct 31', 2028: 'Oct 31' }, before: 7, after: 1 },
  },
  {
    slug: 'dia-de-muertos', api: 'UIWDiaDeMuertos', name: 'Día de Muertos', native: 'Día de los Muertos',
    cultures: ['es'],
    palette: { bg: '#1e0b26', surface: '#2c1238', surface2: '#3d1a4c', text: '#fdf3e3', muted: '#dec39a', border: '#572a6e', accent: '#f2762e', accent2: '#f2c14e', success: '#57d977', error: '#ff8589' },
    deco: [['marigold', '#f59e0c'], ['gold', '#f2c14e'], ['pink', '#ff5c8a'], ['teal', '#2ec4b6']],
    garland: null, extra: 'candles', mode: 'fall', shape: 'flower', colors: ['#f59e0c', '#f2762e', '#f2c14e', '#e8833a'], count: 46,
    blurb: 'Deep purple skin, marigold petals falling and candlelight flickering along the bottom — ofrendas, remembrance and colour, Nov 1–2.',
    calendar: { type: 'fixed', rule: 'Fixed: November 1–2 (Gregorian; Nov 1 Día de los Angelitos, Nov 2 Día de los Fieles Difuntos).', dates: { 2026: 'Nov 1–2', 2027: 'Nov 1–2', 2028: 'Nov 1–2' }, before: 4, after: 1 },
  },
  {
    slug: 'thanksgiving', api: 'UIWThanksgiving', name: 'Thanksgiving (US)', native: 'Thanksgiving',
    cultures: ['en'],
    palette: { bg: '#241407', surface: '#331d0b', surface2: '#452810', text: '#faf0dd', muted: '#dec39a', border: '#5f3d1c', accent: '#e8833a', accent2: '#c8432b', success: '#7dd956', error: '#ff9d8a' },
    deco: [['orange', '#e8833a'], ['red', '#c8432b'], ['gold', '#f2c14e'], ['brown', '#8a5a33']],
    garland: null, extra: null, mode: 'fall', shape: 'leaf', colors: ['#e8833a', '#c8432b', '#f2c14e', '#a85b2a'], count: 38,
    blurb: 'Harvest-brown skin with autumn leaves tumbling down — the fourth Thursday of November, and the shopping weekend that follows it.',
    calendar: { type: 'computed', rule: 'Computed: the fourth Thursday of November (US federal rule).', dates: { 2026: 'Nov 26', 2027: 'Nov 25', 2028: 'Nov 23' }, before: 4, after: 1 },
  },
  {
    slug: 'three-kings', api: 'UIWThreeKings', name: 'Three Kings Day', native: 'Día de los Reyes Magos · Epifanía',
    cultures: ['es'],
    palette: { bg: '#0b1030', surface: '#141b42', surface2: '#1e2858', text: '#f7f2df', muted: '#cdc49e', border: '#323c74', accent: '#f2c14e', accent2: '#9b5de5', success: '#57d977', error: '#ff8589' },
    deco: [['gold', '#f2c14e'], ['royal', '#9b5de5'], ['star', '#fff3b0']],
    garland: null, extra: 'star', mode: 'twinkle', colors: ['#f2c14e', '#fff3b0', '#ffffff'], count: 70,
    blurb: 'Midnight blue under one bright guiding star, gold dust twinkling — Epiphany, January 6, when the Reyes Magos leave gifts in shoes across Spain and Latin America.',
    calendar: { type: 'fixed', rule: 'Fixed: January 6 (Gregorian, Epiphany). Parades (cabalgatas) run on the evening of January 5.', dates: { 2026: 'Jan 6', 2027: 'Jan 6', 2028: 'Jan 6' }, before: 3, after: 1 },
  },
];

/* The pre-existing pack, calendar entry only (files already in the repo). */
const CHRISTMAS = {
  slug: 'christmas', api: 'UIWXmas', name: 'Christmas', native: 'Christmas · Weihnachten · Natal · Noël · Navidad · 성탄절 · クリスマス',
  cultures: ['en', 'zh', 'de', 'pt', 'fr', 'es', 'ko', 'ja'],
  palette: { bg: '#12211a', surface: '#1b2f23', surface2: '#274434', text: '#f6f0dd', muted: '#cfc39f', border: '#3d5c46', accent: '#e5484d', accent2: '#f2c14e', success: '#57d977', error: '#ff8589' },
  blurb: 'Deep pine, warm cream, holly red and gold — plus the six promotion components (#66–#71) that ship with the pack.',
  calendar: { type: 'fixed', rule: 'Fixed: December 25 (Gregorian). Promotion season typically opens December 1.', dates: { 2026: 'Dec 25', 2027: 'Dec 25', 2028: 'Dec 25' }, before: 24, after: 1 },
};

/* ---------- per-pack effect tuning ---------- */
const FX = {
  'new-year':          { speed: [0, 0], size: [0, 0], sway: 0 },
  'lunar-new-year':    { speed: [0.3, 0.9], size: [1, 2.6], sway: 0.4 },
  'valentines':        { speed: [0.5, 1.1], size: [5, 9], sway: 0.6 },
  'carnival':          { speed: [1.2, 2.6], size: [3, 5.5], sway: 0.8 },
  'st-patricks':       { speed: [0.7, 1.5], size: [4, 7], sway: 0.7 },
  'easter':            { speed: [0.5, 1.1], size: [4, 7], sway: 1.1 },
  'hanami':            { speed: [0.6, 1.3], size: [4, 7.5], sway: 1.4 },
  'dragon-boat':       { speed: [0.1, 0.35], size: [5, 8], sway: 0.3 },
  'star-festival':     { speed: [0, 0], size: [0, 0], sway: 0, meteor: true, dust: false },
  'independence-day':  { speed: [0, 0], size: [0, 0], sway: 0 },
  'bastille-day':      { speed: [0, 0], size: [0, 0], sway: 0 },
  'sao-joao':          { speed: [0.35, 0.7], size: [8, 13], sway: 0.5 },
  'mid-autumn':        { speed: [0.8, 1.7], size: [5, 8.5], sway: 1.0 },
  'obon':              { speed: [0.1, 0.3], size: [26, 40], sway: 0 },
  'oktoberfest':       { speed: [0.4, 0.9], size: [2.5, 6], sway: 0.5 },
  'china-national-day': { speed: [0.6, 1.3], size: [3.5, 6], sway: 0.6 },
  'halloween':         { speed: [1.2, 2.0], size: [7, 11], sway: 0 },
  'dia-de-muertos':    { speed: [0.6, 1.2], size: [3.5, 6], sway: 0.9 },
  'thanksgiving':      { speed: [0.8, 1.7], size: [5, 8.5], sway: 1.0 },
  'three-kings':       { speed: [0.2, 0.5], size: [1, 2.4], sway: 0.3, meteor: false, dust: true },
};

/* ---------- overlay mode code (ES5, no template literals inside) ---------- */
const SHAPES = {
  circle: "cx.beginPath(); cx.arc(0, 0, f.r, 0, Math.PI * 2); cx.fillStyle = f.c; cx.fill();",
  heart: "cx.beginPath(); cx.moveTo(0, f.r * 0.95); cx.bezierCurveTo(-f.r * 1.5, -f.r * 0.1, -f.r * 0.62, -f.r * 1.35, 0, -f.r * 0.42); cx.bezierCurveTo(f.r * 0.62, -f.r * 1.35, f.r * 1.5, -f.r * 0.1, 0, f.r * 0.95); cx.fillStyle = f.c; cx.fill();",
  confetti: "cx.fillStyle = f.c; cx.fillRect(-f.r, -f.r * 0.55, f.r * 2, f.r * 1.1);",
  clover: "cx.fillStyle = f.c; for (var k = 0; k < 3; k++) { var an = -Math.PI / 2 + k * (Math.PI * 2 / 3); cx.beginPath(); cx.arc(Math.cos(an) * f.r * 0.52, Math.sin(an) * f.r * 0.52, f.r * 0.58, 0, Math.PI * 2); cx.fill(); } cx.strokeStyle = f.c; cx.lineWidth = 1.4; cx.beginPath(); cx.moveTo(0, f.r * 0.3); cx.quadraticCurveTo(f.r * 0.15, f.r * 0.9, f.r * 0.45, f.r * 1.25); cx.stroke();",
  petal: "cx.beginPath(); cx.ellipse(0, 0, f.r * 0.68, f.r * 1.15, 0, 0, Math.PI * 2); cx.fillStyle = f.c; cx.fill();",
  leaf: "cx.beginPath(); cx.moveTo(0, -f.r * 1.2); cx.quadraticCurveTo(f.r * 0.9, -f.r * 0.2, 0, f.r * 1.2); cx.quadraticCurveTo(-f.r * 0.9, -f.r * 0.2, 0, -f.r * 1.2); cx.fillStyle = f.c; cx.fill(); cx.strokeStyle = f.c; cx.lineWidth = 1.1; cx.beginPath(); cx.moveTo(0, f.r * 0.6); cx.lineTo(0, f.r * 1.45); cx.stroke();",
  star: "cx.beginPath(); for (var k = 0; k < 10; k++) { var an2 = -Math.PI / 2 + k * Math.PI / 5; var rr = k % 2 ? f.r * 0.52 : f.r * 1.15; var px = Math.cos(an2) * rr, py = Math.sin(an2) * rr; if (k) cx.lineTo(px, py); else cx.moveTo(px, py); } cx.closePath(); cx.fillStyle = f.c; cx.fill();",
  flower: "for (var k = 0; k < 5; k++) { var an3 = k * (Math.PI * 2 / 5); cx.beginPath(); cx.arc(Math.cos(an3) * f.r * 0.55, Math.sin(an3) * f.r * 0.55, f.r * 0.52, 0, Math.PI * 2); cx.fillStyle = f.c; cx.fill(); } cx.beginPath(); cx.arc(0, 0, f.r * 0.34, 0, Math.PI * 2); cx.fillStyle = '#fff3b0'; cx.fill();",
  balloon: "cx.beginPath(); cx.ellipse(0, 0, f.r * 0.85, f.r, 0, 0, Math.PI * 2); cx.fillStyle = f.c; cx.fill(); cx.beginPath(); cx.moveTo(-f.r * 0.18, f.r * 0.98); cx.lineTo(f.r * 0.18, f.r * 0.98); cx.lineTo(0, f.r * 1.3); cx.closePath(); cx.fill(); cx.strokeStyle = 'rgba(255,255,255,0.55)'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(0, f.r * 1.3); cx.quadraticCurveTo(f.r * 0.4, f.r * 1.9, 0, f.r * 2.5); cx.stroke();",
  bubble: "cx.beginPath(); cx.arc(0, 0, f.r, 0, Math.PI * 2); cx.strokeStyle = f.c; cx.globalAlpha = f.a * 0.75; cx.lineWidth = 1.2; cx.stroke(); cx.beginPath(); cx.arc(-f.r * 0.35, -f.r * 0.35, f.r * 0.28, 0, Math.PI * 2); cx.fillStyle = 'rgba(255,255,255,0.5)'; cx.fill();",
};

function modeCode(p) {
  const fx = FX[p.slug];
  const cfg = "var CFG = { colors: " + JSON.stringify(p.colors) + ", count: " + p.count + ", speed: [" + fx.speed.join(', ') + "], size: [" + fx.size.join(', ') + "], sway: " + (fx.sway || 0) + ", meteor: " + !!fx.meteor + ", dust: " + !!fx.dust + " };\n"
    + "function rnd(a, b) { return a + Math.random() * (b - a); }\n"
    + "function pick() { return CFG.colors[(Math.random() * CFG.colors.length) | 0]; }\n";
  if (p.mode === 'fall' || p.mode === 'rise') {
    const dir = p.mode === 'fall' ? 1 : -1;
    return cfg
      + "var PS = [];\n"
      + "function makeP(init) { return { x: Math.random() * W(), y: init ? Math.random() * H() : (" + (dir > 0 ? '-24' : 'H() + 24') + "), s: rnd(CFG.speed[0], CFG.speed[1]), r: rnd(CFG.size[0], CFG.size[1]), drift: Math.random() * Math.PI * 2, rot: Math.random() * Math.PI * 2, vr: rnd(-0.02, 0.02), c: pick(), a: rnd(0.55, 1) }; }\n"
      + "function initFx() { PS = []; for (var i = 0; i < CFG.count; i++) PS.push(makeP(true)); }\n"
      + "function drawShape(f) { " + SHAPES[p.shape] + " }\n"
      + "function frameFx() { cx.clearRect(0, 0, W(), H()); for (var i = 0; i < PS.length; i++) { var f = PS[i]; f.y += f.s * " + dir + "; f.drift += 0.01; f.x += Math.sin(f.drift) * CFG.sway; f.rot += f.vr; if (" + (dir > 0 ? 'f.y > H() + 26' : 'f.y < -30') + ") PS[i] = makeP(false); cx.save(); cx.globalAlpha = f.a; cx.translate(f.x, f.y); cx.rotate(f.rot); drawShape(f); cx.restore(); } }\n";
  }
  if (p.mode === 'fireworks') {
    return cfg
      + "var RK = [], SP = [], last = 0;\n"
      + "function initFx() { RK = []; SP = []; last = 0; }\n"
      + "function launch() { RK.push({ x: rnd(W() * 0.12, W() * 0.88), y: H() + 6, vy: -rnd(10, 13), target: rnd(H() * 0.16, H() * 0.45), c: pick() }); }\n"
      + "function frameFx(t) { cx.clearRect(0, 0, W(), H()); if (RK.length < CFG.count && t - last > 700) { launch(); last = t; } "
      + "for (var i = RK.length - 1; i >= 0; i--) { var r = RK[i]; r.y += r.vy; cx.globalAlpha = 0.9; cx.fillStyle = r.c; cx.beginPath(); cx.arc(r.x, r.y, 2, 0, Math.PI * 2); cx.fill(); if (r.y <= r.target) { for (var j = 0; j < 26; j++) { var an = Math.random() * Math.PI * 2, sp = rnd(1, 4.6); SP.push({ x: r.x, y: r.y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, life: 1, c: r.c }); } RK.splice(i, 1); } } "
      + "for (var k = SP.length - 1; k >= 0; k--) { var s = SP[k]; s.vy += 0.045; s.x += s.vx; s.y += s.vy; s.life -= 0.013; if (s.life <= 0) { SP.splice(k, 1); continue; } cx.globalAlpha = s.life; cx.fillStyle = s.c; cx.beginPath(); cx.arc(s.x, s.y, 1.8, 0, Math.PI * 2); cx.fill(); } cx.globalAlpha = 1; }\n";
  }
  if (p.mode === 'twinkle') {
    return cfg
      + "var ST = [], DS = [], MT = null, nextMeteor = 2500;\n"
      + "function initFx() { ST = []; DS = []; MT = null; for (var i = 0; i < CFG.count; i++) ST.push({ x: Math.random() * W(), y: Math.random() * H(), r: rnd(0.7, 1.9), ph: Math.random() * Math.PI * 2, f: rnd(0.6, 1.6), c: pick() }); if (CFG.dust) for (var j = 0; j < 34; j++) DS.push({ x: Math.random() * W(), y: Math.random() * H(), s: rnd(CFG.speed[0], CFG.speed[1]), r: rnd(CFG.size[0], CFG.size[1]), c: pick(), drift: Math.random() * Math.PI * 2 }); }\n"
      + "function frameFx(t) { cx.clearRect(0, 0, W(), H()); for (var i = 0; i < ST.length; i++) { var s = ST[i]; cx.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(t * 0.001 * s.f + s.ph)); cx.fillStyle = s.c || '#ffffff'; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, Math.PI * 2); cx.fill(); } "
      + "for (var j = 0; j < DS.length; j++) { var d = DS[j]; d.y += d.s; d.drift += 0.01; d.x += Math.sin(d.drift) * CFG.sway; if (d.y > H() + 6) { d.y = -6; d.x = Math.random() * W(); } cx.globalAlpha = 0.8; cx.fillStyle = d.c; cx.beginPath(); cx.arc(d.x, d.y, d.r, 0, Math.PI * 2); cx.fill(); } "
      + "if (CFG.meteor) { if (!MT && t > nextMeteor) MT = { x: rnd(W() * 0.55, W() * 0.95), y: rnd(0, H() * 0.25), vx: -9, vy: 4.5, life: 1 }; if (MT) { var g = cx.createLinearGradient(MT.x, MT.y, MT.x - MT.vx * 7, MT.y - MT.vy * 7); g.addColorStop(0, 'rgba(255,255,255,' + (0.9 * MT.life) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); cx.strokeStyle = g; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(MT.x, MT.y); cx.lineTo(MT.x - MT.vx * 7, MT.y - MT.vy * 7); cx.stroke(); MT.x += MT.vx; MT.y += MT.vy; MT.life -= 0.02; if (MT.life <= 0 || MT.x < -80) { MT = null; nextMeteor = t + rnd(4000, 9000); } } } cx.globalAlpha = 1; }\n"
      ;
  }
  if (p.mode === 'drift') {
    return cfg
      + "var LN = [];\n"
      + "function initFx() { LN = []; for (var i = 0; i < CFG.count; i++) LN.push({ x: Math.random() * W(), y: rnd(H() * 0.52, H() * 0.82), w: rnd(CFG.size[0], CFG.size[1]), vx: rnd(0.08, 0.3) * (Math.random() < 0.5 ? -1 : 1), ph: Math.random() * Math.PI * 2, c: pick() }); }\n"
      + "function frameFx(t) { cx.clearRect(0, 0, W(), H()); for (var i = 0; i < LN.length; i++) { var l = LN[i]; l.x += l.vx; if (l.x < -70) l.x = W() + 60; if (l.x > W() + 70) l.x = -60; var y = l.y + Math.sin(t * 0.0009 + l.ph) * 4; var h = l.w * 0.78; var g = cx.createRadialGradient(l.x, y, 2, l.x, y, l.w * 1.5); g.addColorStop(0, 'rgba(255,217,160,0.5)'); g.addColorStop(1, 'rgba(255,217,160,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(l.x, y, l.w * 1.5, 0, Math.PI * 2); cx.fill(); cx.globalAlpha = 0.16; cx.fillStyle = l.c; cx.fillRect(l.x - l.w * 0.5, y + h * 0.75, l.w, 3); cx.globalAlpha = 1; cx.fillStyle = l.c; if (cx.roundRect) { cx.beginPath(); cx.roundRect(l.x - l.w / 2, y - h / 2, l.w, h, 5); cx.fill(); } else cx.fillRect(l.x - l.w / 2, y - h / 2, l.w, h); cx.fillStyle = 'rgba(90,40,10,0.85)'; cx.fillRect(l.x - l.w / 2, y - h / 2, l.w, 3); cx.fillRect(l.x - l.w / 2, y + h / 2 - 3, l.w, 3); } }\n";
  }
  if (p.mode === 'ripples') {
    return cfg
      + "var RG = [], LV = [], last = 0;\n"
      + "function initFx() { RG = []; LV = []; last = 0; for (var i = 0; i < CFG.count; i++) LV.push({ x: Math.random() * W(), y: Math.random() * H(), vx: rnd(CFG.speed[0], CFG.speed[1]), r: rnd(CFG.size[0], CFG.size[1]), rot: Math.random() * Math.PI * 2, ph: Math.random() * Math.PI * 2, c: pick() }); }\n"
      + "function frameFx(t) { cx.clearRect(0, 0, W(), H()); if (t - last > 850) { RG.push({ x: rnd(W() * 0.08, W() * 0.92), y: rnd(H() * 0.15, H() * 0.9), r: 3, a: 0.42, c: pick() }); last = t; } "
      + "for (var i = RG.length - 1; i >= 0; i--) { var g = RG[i]; g.r += 0.75; g.a -= 0.0055; if (g.a <= 0) { RG.splice(i, 1); continue; } cx.globalAlpha = g.a; cx.strokeStyle = g.c; cx.lineWidth = 1.6; cx.beginPath(); cx.ellipse(g.x, g.y, g.r, g.r * 0.42, 0, 0, Math.PI * 2); cx.stroke(); } "
      + "for (var j = 0; j < LV.length; j++) { var l = LV[j]; l.x += l.vx; if (l.x > W() + 20) { l.x = -20; l.y = Math.random() * H(); } var yy = l.y + Math.sin(t * 0.001 + l.ph) * 3; cx.save(); cx.globalAlpha = 0.85; cx.translate(l.x, yy); cx.rotate(l.rot + Math.sin(t * 0.0007 + l.ph) * 0.25); cx.beginPath(); cx.moveTo(0, -l.r * 1.2); cx.quadraticCurveTo(l.r * 0.9, -l.r * 0.2, 0, l.r * 1.2); cx.quadraticCurveTo(-l.r * 0.9, -l.r * 0.2, 0, -l.r * 1.2); cx.fillStyle = l.c; cx.fill(); cx.restore(); } cx.globalAlpha = 1; }\n";
  }
  if (p.mode === 'bats') {
    return cfg
      + "var BT = [], FG = [];\n"
      + "function initFx() { BT = []; FG = []; for (var i = 0; i < CFG.count; i++) { var dir = Math.random() < 0.5 ? 1 : -1; BT.push({ x: Math.random() * W(), y: rnd(H() * 0.12, H() * 0.5), vx: dir * rnd(CFG.speed[0], CFG.speed[1]), r: rnd(CFG.size[0], CFG.size[1]), ph: Math.random() * Math.PI * 2 }); } for (var j = 0; j < 5; j++) FG.push({ x: Math.random() * W(), y: rnd(H() * 0.45, H() * 0.95), r: rnd(130, 230), vx: rnd(0.08, 0.22) * (Math.random() < 0.5 ? -1 : 1) }); }\n"
      + "function frameFx(t) { cx.clearRect(0, 0, W(), H()); for (var j = 0; j < FG.length; j++) { var f = FG[j]; f.x += f.vx; if (f.x < -f.r) f.x = W() + f.r; if (f.x > W() + f.r) f.x = -f.r; var g = cx.createRadialGradient(f.x, f.y, 10, f.x, f.y, f.r); g.addColorStop(0, 'rgba(205,195,225,0.055)'); g.addColorStop(1, 'rgba(205,195,225,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, Math.PI * 2); cx.fill(); } "
      + "for (var i = 0; i < BT.length; i++) { var b = BT[i]; b.x += b.vx; if (b.x < -50) { b.x = W() + 40; b.y = rnd(H() * 0.1, H() * 0.5); } if (b.x > W() + 50) { b.x = -40; b.y = rnd(H() * 0.1, H() * 0.5); } var yy = b.y + Math.sin(t * 0.0016 + b.ph) * 16; var flap = Math.sin(t * 0.02 + b.ph) * b.r * 0.55; cx.save(); cx.translate(b.x, yy); if (b.vx < 0) cx.scale(-1, 1); cx.fillStyle = 'rgba(16,8,26,0.92)'; cx.beginPath(); cx.moveTo(0, 0); cx.quadraticCurveTo(-b.r * 1.1, -b.r * 0.7 - flap, -b.r * 2.1, flap * 0.4); cx.quadraticCurveTo(-b.r * 1.05, b.r * 0.28, 0, b.r * 0.4); cx.quadraticCurveTo(b.r * 1.05, b.r * 0.28, b.r * 2.1, flap * 0.4); cx.quadraticCurveTo(b.r * 1.1, -b.r * 0.7 - flap, 0, 0); cx.fill(); cx.beginPath(); cx.ellipse(0, b.r * 0.12, b.r * 0.34, b.r * 0.46, 0, 0, Math.PI * 2); cx.fill(); cx.restore(); } }\n";
  }
  throw new Error('unknown mode ' + p.mode);
}

/* ---------- garland + extras ---------- */
function garlandCss(p, P) {
  if (!p.garland) return '';
  const g = p.garland, item = '#' + P + ' .uiw-' + p.slug + '-item';
  let css = '#' + P + ' .uiw-' + p.slug + '-garland { position: absolute; top: 0; left: 0; right: 0; height: 30px; display: flex; justify-content: space-around; border-top: 2px solid rgba(255,255,255,0.25); padding-top: 2px; }\n';
  if (g.type === 'lantern') {
    css += item + ' { width: 15px; height: 19px; border-radius: 45%; border-top: 3px solid #f2c14e; border-bottom: 3px solid #f2c14e; animation: ' + P + '-glow 2.8s ease-in-out infinite; }\n';
    g.colors.forEach((c, i) => { css += item + ':nth-child(4n+' + (i + 1) + ') { background: ' + c + '; box-shadow: 0 0 12px ' + c + '; animation-delay: ' + (i * 0.5) + 's; }\n'; });
  } else if (g.type === 'triangle') {
    css += item + ' { width: 0; height: 0; border-left: 9px solid transparent; border-right: 9px solid transparent; margin-top: 4px; }\n';
    g.colors.forEach((c, i) => { css += item + ':nth-child(' + g.colors.length + 'n+' + (i + 1) + ') { border-top: 15px solid ' + c + '; }\n'; });
  } else if (g.type === 'flag') {
    css += item + ' { width: 13px; height: 17px; margin-top: 3px; }\n' + item + ':nth-child(even) { transform: rotate(4deg); }\n' + item + ':nth-child(odd) { transform: rotate(-4deg); }\n';
    g.colors.forEach((c, i) => { css += item + ':nth-child(' + g.colors.length + 'n+' + (i + 1) + ') { background: ' + c + '; }\n'; });
  } else if (g.type === 'star') {
    css += item + ' { width: 16px; height: 16px; margin-top: 3px; clip-path: polygon(50% 0%, 63% 37%, 100% 37%, 69% 60%, 81% 100%, 50% 76%, 19% 100%, 31% 60%, 0% 37%, 37% 37%); animation: ' + P + '-glow 3s ease-in-out infinite; }\n';
    g.colors.forEach((c, i) => { css += item + ':nth-child(' + g.colors.length + 'n+' + (i + 1) + ') { background: ' + c + '; animation-delay: ' + (i * 0.7) + 's; }\n'; });
  }
  css += '@keyframes ' + P + '-glow { 0%, 100% { opacity: .6; } 50% { opacity: 1; } }\n';
  return css;
}
function extraCss(p, P) {
  if (p.extra === 'moon') return '#' + P + ' .uiw-' + p.slug + '-moon { position: absolute; top: 26px; right: 6%; width: 92px; height: 92px; border-radius: 50%; background: radial-gradient(circle, #fffbe8 0%, #f7d774 52%, rgba(247,215,116,0) 74%); }\n';
  if (p.extra === 'star') return '#' + P + ' .uiw-' + p.slug + '-star { position: absolute; top: 40px; left: 12%; width: 11px; height: 11px; border-radius: 50%; background: #fffbe8; box-shadow: 0 0 26px 12px rgba(255,243,176,0.7); }\n'
    + '#' + P + ' .uiw-' + p.slug + '-star::before, #' + P + ' .uiw-' + p.slug + '-star::after { content: ""; position: absolute; background: rgba(255,251,232,0.85); }\n'
    + '#' + P + ' .uiw-' + p.slug + '-star::before { left: 50%; top: -16px; width: 2px; height: 43px; transform: translateX(-50%); }\n'
    + '#' + P + ' .uiw-' + p.slug + '-star::after { top: 50%; left: -16px; height: 2px; width: 43px; transform: translateY(-50%); }\n';
  if (p.extra === 'candles') return '#' + P + ' .uiw-' + p.slug + '-candles { position: absolute; bottom: 10px; left: 0; right: 0; display: flex; justify-content: space-around; }\n'
    + '#' + P + ' .uiw-' + p.slug + '-flame { width: 7px; height: 11px; border-radius: 50% 50% 50% 50% / 62% 62% 38% 38%; background: #ffd9a0; box-shadow: 0 0 14px 4px rgba(242,165,65,0.55); animation: ' + P + '-flick 1.9s ease-in-out infinite; }\n'
    + '@keyframes ' + P + '-flick { 0%, 100% { opacity: .65; } 45% { opacity: 1; } 70% { opacity: .8; } }\n';
  if (p.extra === 'pumpkinglow') return '#' + P + '::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 190px; background: radial-gradient(240px 130px at 6% 100%, rgba(242,118,46,0.35), rgba(242,118,46,0) 70%), radial-gradient(240px 130px at 94% 100%, rgba(242,118,46,0.35), rgba(242,118,46,0) 70%); }\n';
  return '';
}
function extraHtml(p) {
  if (p.extra === 'moon') return "var moon = document.createElement('div'); moon.className = 'uiw-" + p.slug + "-moon'; root.appendChild(moon);\n    ";
  if (p.extra === 'star') return "var star = document.createElement('div'); star.className = 'uiw-" + p.slug + "-star'; root.appendChild(star);\n    ";
  if (p.extra === 'candles') return "var candles = document.createElement('div'); candles.className = 'uiw-" + p.slug + "-candles'; var cn = Math.max(8, Math.floor(window.innerWidth / 110)); for (var ci = 0; ci < cn; ci++) { var fl = document.createElement('span'); fl.className = 'uiw-" + p.slug + "-flame'; fl.style.animationDelay = (ci * 0.23) + 's'; candles.appendChild(fl); } root.appendChild(candles);\n    ";
  return '';
}
function garlandHtml(p) {
  if (!p.garland) return '';
  return "var garland = document.createElement('div'); garland.className = 'uiw-" + p.slug + "-garland'; var gn = Math.max(8, Math.floor(window.innerWidth / 90)); for (var gi = 0; gi < gn; gi++) { var it = document.createElement('span'); it.className = 'uiw-" + p.slug + "-item'; garland.appendChild(it); } root.appendChild(garland);\n    ";
}

/* ---------- overlay assembly ---------- */
function overlayJs(p) {
  const P = 'uiw-' + p.slug;
  const css = '#' + P + '-overlay { position: fixed; inset: 0; z-index: 9990; pointer-events: none; }\n'
    + '#' + P + '-overlay canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n'
    + garlandCss(p, P + '-overlay') + extraCss(p, P + '-overlay');
  return '/* UIWhiz ' + p.name + ' overlay — ' + p.blurb + ' (Pro asset of the ' + p.name + ' pack).\n'
    + '   Decorative only: aria-hidden, pointer-events none, no network requests.\n'
    + '   Auto-start rules (ALL must hold): no prefers-reduced-motion, no data-saver,\n'
    + '   hardwareConcurrency > 2, deviceMemory (when reported) > 2, viewport >= 1024px.\n'
    + '   Otherwise it stays OFF until explicitly enabled via window.' + p.api + '.enable().\n'
    + '   prefers-reduced-motion wins over everything: enable() is then a no-op. */\n'
    + '(function () {\n'
    + "  'use strict';\n"
    + "  var STYLE_ID = '" + P + "-style';\n"
    + "  var ROOT_ID = '" + P + "-overlay';\n"
    + '  var enabled = false;\n  var raf = 0;\n  var cv = null;\n  var cx = null;\n'
    + '  function W() { return window.innerWidth; }\n  function H() { return window.innerHeight; }\n'
    + '  var CSS = ' + JSON.stringify(css) + ';\n'
    + "  function reducedMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }\n"
    + '  function autoOk() { if (reducedMotion()) return false; if (navigator.connection && navigator.connection.saveData) return false; if (!navigator.hardwareConcurrency || navigator.hardwareConcurrency <= 2) return false; if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false; if (window.innerWidth < 1024) return false; return true; }\n'
    + '  function build() {\n'
    + '    if (document.getElementById(ROOT_ID)) return;\n'
    + "    var style = document.createElement('style'); style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);\n"
    + "    var root = document.createElement('div'); root.id = ROOT_ID; root.setAttribute('aria-hidden', 'true');\n"
    + '    ' + garlandHtml(p) + extraHtml(p)
    + "    cv = document.createElement('canvas'); root.appendChild(cv); document.body.appendChild(root);\n"
    + "    cx = cv.getContext('2d'); resize();\n"
    + '  }\n'
    + '  function resize() { if (!cv) return; var dpr = Math.min(window.devicePixelRatio || 1, 1.5); cv.width = Math.floor(W() * dpr); cv.height = Math.floor(H() * dpr); if (cx) cx.setTransform(dpr, 0, 0, dpr, 0, 0); }\n'
    + modeCode(p).split('\n').map(l => '  ' + l).join('\n') + '\n'
    + '  function frame(t) { if (!enabled || !cx) return; frameFx(t || 0); raf = requestAnimationFrame(frame); }\n'
    + '  function enable() { if (reducedMotion()) return; if (enabled) return; if (!document.body) { document.addEventListener(\'DOMContentLoaded\', enable, { once: true }); return; } build(); enabled = true; var root = document.getElementById(ROOT_ID); if (root) root.style.display = \'\'; initFx(); if (!raf) raf = requestAnimationFrame(frame); }\n'
    + '  function disable() { enabled = false; if (raf) cancelAnimationFrame(raf); raf = 0; var root = document.getElementById(ROOT_ID); if (root) root.style.display = \'none\'; }\n'
    + "  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; } else if (enabled && !raf) { raf = requestAnimationFrame(frame); } });\n"
    + "  if (window.matchMedia) { var prm = window.matchMedia('(prefers-reduced-motion: reduce)'); var onPrmChange = function () { if (prm.matches) disable(); }; if (prm.addEventListener) prm.addEventListener('change', onPrmChange); else if (prm.addListener) prm.addListener(onPrmChange); }\n"
    + "  window.addEventListener('resize', function () { if (enabled) { resize(); initFx(); } });\n"
    + '  window.' + p.api + ' = { enable: enable, disable: disable, toggle: function () { if (enabled) disable(); else enable(); }, isEnabled: function () { return enabled; } };\n'
    + '  if (autoOk()) enable();\n'
    + '})();\n';
}

/* ---------- tokens CSS ---------- */
function tokensCss(p) {
  const pal = p.palette, pre = p.slug.replace(/-/g, '');
  const rt = ratio(pal.text, pal.bg).toFixed(1), rm = ratio(pal.muted, pal.bg).toFixed(1);
  const deco = p.deco.map(([label, hex]) => '  --uiw-' + pre + '-' + label + ': ' + hex + ';').join('\n');
  return '/* UIWhiz ' + p.name + ' skin — theme tokens (Pro asset of the ' + p.name + ' pack).\n'
    + '   Integration: include this file AFTER the canonical UIWhiz tokens, then set\n'
    + '   data-theme="' + p.slug + '" on <html>. Every component that reads the shared\n'
    + '   --uiw-* tokens re-skins at once.\n'
    + '   Palette contrast (on --uiw-bg ' + pal.bg + '): --uiw-text ' + pal.text + ' ~= ' + rt + ':1,\n'
    + '   --uiw-text-muted ' + pal.muted + ' ~= ' + rm + ':1 — above the 4.5:1 house minimum. */\n'
    + ':root {\n' + deco + '\n}\n'
    + ':root[data-theme="' + p.slug + '"] {\n'
    + '  --uiw-bg: ' + pal.bg + '; --uiw-surface: ' + pal.surface + '; --uiw-surface-2: ' + pal.surface2 + ';\n'
    + '  --uiw-text: ' + pal.text + '; --uiw-text-muted: ' + pal.muted + '; --uiw-border: ' + pal.border + ';\n'
    + '  --uiw-accent: ' + pal.accent + '; --uiw-accent-2: ' + pal.accent2 + ';\n'
    + '  --uiw-success: ' + pal.success + '; --uiw-error: ' + pal.error + ';\n}\n';
}

/* ---------- demo page ---------- */
function demoHtml(p) {
  return '<!DOCTYPE html>\n<html lang="en" data-theme="' + p.slug + '">\n'
    + '<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + p.name + ' skin demo · UIWhiz</title>\n'
    + '<link rel="stylesheet" href="' + p.slug + '-tokens.css">\n'
    + '<style>\n'
    + ':root { --uiw-radius: 12px; --uiw-radius-lg: 20px; --uiw-blur: 16px; --uiw-shadow: 0 12px 32px rgba(0,0,0,.18); --uiw-duration: .35s; --uiw-easing: cubic-bezier(.22,1,.36,1); --uiw-font: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }\n'
    + ':root, :root[data-theme="native-auto"] { --uiw-bg: #f7f8fa; --uiw-surface: #ffffff; --uiw-surface-2: #eceff3; --uiw-text: #16191d; --uiw-text-muted: #4d5764; --uiw-border: #d4dae1; --uiw-accent: #0b5fff; --uiw-accent-2: #7c3aed; --uiw-success: #067647; --uiw-error: #c81e1e; }\n'
    + '* { box-sizing: border-box; }\n'
    + 'body { margin: 0; min-height: 100vh; background: var(--uiw-bg); color: var(--uiw-text); font: 16px/1.6 var(--uiw-font); display: grid; place-items: center; padding: 3rem 1rem; }\n'
    + '.card { width: min(100%, 520px); background: var(--uiw-surface); border: 1px solid var(--uiw-border); border-radius: var(--uiw-radius-lg); box-shadow: var(--uiw-shadow); padding: 1.75rem; }\n'
    + '.eyebrow { font-size: .75rem; letter-spacing: .14em; text-transform: uppercase; color: var(--uiw-accent-2); }\n'
    + 'button { cursor: pointer; font: inherit; color: var(--uiw-text); background: var(--uiw-surface-2); border: 1px solid var(--uiw-border); border-radius: var(--uiw-radius); padding: .55rem .9rem; }\n'
    + 'button.primary { background: var(--uiw-accent); color: #ffffff; border: none; font-weight: 700; }\n'
    + ':focus-visible { outline: 3px solid var(--uiw-accent-2); outline-offset: 3px; }\n'
    + '.row { display: flex; gap: .6rem; flex-wrap: wrap; margin-top: 1rem; }\n'
    + '</style></head>\n<body>\n<main class="card">\n'
    + '  <span class="eyebrow">UIWhiz ' + p.name + ' skin</span>\n'
    + '  <h1>One attribute, whole new outfit.</h1>\n'
    + '  <p>This page wears <code>data-theme="' + p.slug + '"</code>. The card, text and buttons read the shared <code>--uiw-*</code> tokens, so the skin recolours them without touching their markup. The atmosphere comes from <code>' + p.slug + '-overlay.js</code>.</p>\n'
    + '  <div class="row">\n'
    + '    <button class="primary" type="button" id="overlay-toggle">Toggle overlay</button>\n'
    + '    <button type="button" id="theme-toggle">Back to native-auto</button>\n'
    + '  </div>\n'
    + '  <p id="state" role="status"></p>\n</main>\n'
    + '<script src="' + p.slug + '-overlay.js"></script>\n'
    + '<script>\n'
    + "const state = document.getElementById('state');\n"
    + "function report() { state.textContent = 'Overlay: ' + (window." + p.api + ' && ' + p.api + ".isEnabled() ? 'on' : 'off') + ' · Theme: ' + document.documentElement.dataset.theme; }\n"
    + "document.getElementById('overlay-toggle').addEventListener('click', () => { " + p.api + ".toggle(); report(); });\n"
    + "document.getElementById('theme-toggle').addEventListener('click', (e) => {\n"
    + '  const root = document.documentElement;\n'
    + "  const next = root.dataset.theme === '" + p.slug + "' ? 'native-auto' : '" + p.slug + "';\n"
    + '  root.dataset.theme = next;\n'
    + "  e.currentTarget.textContent = next === '" + p.slug + "' ? 'Back to native-auto' : 'Wear the " + p.name + " skin';\n"
    + '  report();\n});\nreport();\n</script>\n</body></html>\n';
}

/* ---------- README ---------- */
function readmeMd(p) {
  const pal = p.palette;
  const rt = ratio(pal.text, pal.bg).toFixed(1), rm = ratio(pal.muted, pal.bg).toFixed(1);
  const rows = [['--uiw-bg', pal.bg], ['--uiw-surface', pal.surface], ['--uiw-surface-2', pal.surface2], ['--uiw-text', pal.text], ['--uiw-text-muted', pal.muted], ['--uiw-border', pal.border], ['--uiw-accent', pal.accent], ['--uiw-accent-2', pal.accent2], ['--uiw-success', pal.success], ['--uiw-error', pal.error]]
    .map(([k, v]) => '| `' + k + '` | `' + v + '` |' + (k === '--uiw-text' ? ' ≈' + rt + ':1 on bg' : k === '--uiw-text-muted' ? ' ≈' + rm + ':1 on bg' : '') + ' |').join('\n');
  const deco = p.deco.map(([label, hex]) => '`--uiw-' + p.slug.replace(/-/g, '') + '-' + label + ' ' + hex + '`').join(', ');
  const cal = p.calendar;
  return '# ' + p.name + ' theme pack (Pro asset)\n\n'
    + p.blurb + '\n\n'
    + 'A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a\ntheme asset, not a component, and is not counted in the component total.\n\n'
    + '## Contents\n\n| File | What it is |\n| --- | --- |\n'
    + '| `' + p.slug + '-tokens.css` | The `data-theme="' + p.slug + '"` token block plus decorative `--uiw-' + p.slug.replace(/-/g, '') + '-*` variables. |\n'
    + '| `' + p.slug + '-overlay.js` | Self-contained decorative overlay with the `window.' + p.api + '` API. No network requests. |\n'
    + '| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |\n\n'
    + '## Integration (3 steps)\n\n'
    + '1. Include `' + p.slug + '-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a\n   theme block and decorative variables; it overrides nothing else).\n'
    + '2. Set `data-theme="' + p.slug + '"` on `<html>` — every component reading the shared\n   `--uiw-*` tokens re-skins at once.\n'
    + '3. Optionally load `' + p.slug + '-overlay.js` and drive it with\n   `' + p.api + '.enable() / disable() / toggle() / isEnabled()`.\n\n'
    + '## Palette and contrast\n\n| Token | Value | Notes |\n| --- | --- | --- |\n' + rows + '\n\n'
    + 'Decorative variables: ' + deco + '.\n\n'
    + '## Season window\n\n'
    + '- Cultures / languages: ' + p.cultures.join(', ') + ' (' + p.native + ')\n'
    + '- Date rule: ' + cal.rule + '\n'
    + '- Dates: 2026 — ' + cal.dates[2026] + '; 2027 — ' + cal.dates[2027] + '; 2028 — ' + cal.dates[2028] + '.\n'
    + '- Suggested enable window: ' + cal.before + ' days before to ' + cal.after + ' days after. Machine-readable\n  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).\n\n'
    + '## Overlay rules\n\n'
    + 'The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It\nauto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,\n`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least\n1024px wide. On low-end devices it stays off by default until a host explicitly calls\n`' + p.api + '.enable()` — and `prefers-reduced-motion` overrides even that. The\nanimation loop pauses while the tab is hidden.\n\n'
    + '## Downstream notes\n\n'
    + '- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip\n  `data-theme` inside the season window above, drop in the overlay script — no\n  component changes. The promotion components (#66–#71) pair with every pack.\n'
    + '- The skin is a Pro asset of the ' + p.name + ' pack.\n';
}

/* ---------- calendar JSON ---------- */
const ORDER = ['new-year', 'three-kings', 'lunar-new-year', 'valentines', 'carnival', 'st-patricks', 'hanami', 'easter', 'dragon-boat', 'sao-joao', 'independence-day', 'bastille-day', 'star-festival', 'obon', 'mid-autumn', 'oktoberfest', 'china-national-day', 'halloween', 'dia-de-muertos', 'thanksgiving', 'christmas'];
function calendarEntry(p) {
  return {
    slug: p.slug, name: p.name, native: p.native, tier: 'pro', api: p.api,
    cultures: p.cultures,
    palette: { bg: p.palette.bg, surface: p.palette.surface, text: p.palette.text, accent: p.palette.accent, accent2: p.palette.accent2 },
    blurb: p.blurb,
    calendar: { type: p.calendar.type, rule: p.calendar.rule, dates: p.calendar.dates, window: { before: p.calendar.before, after: p.calendar.after } },
    files: { tokens: 'themes/' + p.slug + '/' + p.slug + '-tokens.css', overlay: 'themes/' + p.slug + '/' + p.slug + '-overlay.js' },
  };
}

/* ---------- main ---------- */
let bad = 0;
for (const p of PACKS) {
  const rt = ratio(p.palette.text, p.palette.bg), rm = ratio(p.palette.muted, p.palette.bg);
  if (rt < 4.5 || rm < 4.5) { console.log('CONTRAST FAIL ' + p.slug + ': text ' + rt.toFixed(2) + ', muted ' + rm.toFixed(2)); bad++; }
}
if (bad) { console.log('aborting: ' + bad + ' palette(s) below 4.5:1'); process.exit(1); }

for (const p of PACKS) {
  const dir = join(ROOT, 'themes', p.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, p.slug + '-tokens.css'), tokensCss(p));
  writeFileSync(join(dir, p.slug + '-overlay.js'), overlayJs(p));
  writeFileSync(join(dir, 'demo.html'), demoHtml(p));
  writeFileSync(join(dir, 'README.md'), readmeMd(p));
  console.log('generated themes/' + p.slug + '/');
}
const all = [...PACKS, CHRISTMAS].sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));
const payload = JSON.stringify({ version: 1, generated: 'tools/gen-holiday-packs.mjs', note: 'Festival calendar for all UIWhiz holiday theme packs. window = suggested enable window in days around the festival date(s). Lunar/computed/floating rules are spelled out per pack.', packs: all.map(calendarEntry) }, null, 2) + '\n';
writeFileSync(join(ROOT, 'themes', 'holidays.json'), payload);
writeFileSync(join(ROOT, 'web', 'src', 'data', 'holidays.json'), payload);
console.log('wrote themes/holidays.json + web/src/data/holidays.json (' + all.length + ' packs)');
