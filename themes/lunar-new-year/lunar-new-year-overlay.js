/* UIWhiz Lunar New Year overlay — Deep lacquer-red skin, a row of glowing lanterns and drifting gold dust — Spring Festival in China, Seollal in Korea. (Pro asset of the Lunar New Year pack).
   Decorative only: aria-hidden, pointer-events none, no network requests.
   Auto-start rules (ALL must hold): no prefers-reduced-motion, no data-saver,
   hardwareConcurrency > 2, deviceMemory (when reported) > 2, viewport >= 1024px.
   Otherwise it stays OFF until explicitly enabled via window.UIWLunarNewYear.enable().
   prefers-reduced-motion wins over everything: enable() is then a no-op. */
(function () {
  'use strict';
  var STYLE_ID = 'uiw-lunar-new-year-style';
  var ROOT_ID = 'uiw-lunar-new-year-overlay';
  var enabled = false;
  var raf = 0;
  var cv = null;
  var cx = null;
  function W() { return window.innerWidth; }
  function H() { return window.innerHeight; }
  var CSS = "#uiw-lunar-new-year-overlay { position: fixed; inset: 0; z-index: 9990; pointer-events: none; }\n#uiw-lunar-new-year-overlay canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n#uiw-lunar-new-year-overlay .uiw-lunar-new-year-garland { position: absolute; top: 0; left: 0; right: 0; height: 30px; display: flex; justify-content: space-around; border-top: 2px solid rgba(255,255,255,0.25); padding-top: 2px; }\n#uiw-lunar-new-year-overlay .uiw-lunar-new-year-item { width: 15px; height: 19px; border-radius: 45%; border-top: 3px solid #f2c14e; border-bottom: 3px solid #f2c14e; animation: uiw-lunar-new-year-overlay-glow 2.8s ease-in-out infinite; }\n#uiw-lunar-new-year-overlay .uiw-lunar-new-year-item:nth-child(4n+1) { background: #e63329; box-shadow: 0 0 12px #e63329; animation-delay: 0s; }\n#uiw-lunar-new-year-overlay .uiw-lunar-new-year-item:nth-child(4n+2) { background: #d42a20; box-shadow: 0 0 12px #d42a20; animation-delay: 0.5s; }\n#uiw-lunar-new-year-overlay .uiw-lunar-new-year-item:nth-child(4n+3) { background: #e63329; box-shadow: 0 0 12px #e63329; animation-delay: 1s; }\n#uiw-lunar-new-year-overlay .uiw-lunar-new-year-item:nth-child(4n+4) { background: #c22418; box-shadow: 0 0 12px #c22418; animation-delay: 1.5s; }\n@keyframes uiw-lunar-new-year-overlay-glow { 0%, 100% { opacity: .6; } 50% { opacity: 1; } }\n";
  function reducedMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function autoOk() { if (reducedMotion()) return false; if (navigator.connection && navigator.connection.saveData) return false; if (!navigator.hardwareConcurrency || navigator.hardwareConcurrency <= 2) return false; if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false; if (window.innerWidth < 1024) return false; return true; }
  function build() {
    if (document.getElementById(ROOT_ID)) return;
    var style = document.createElement('style'); style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);
    var root = document.createElement('div'); root.id = ROOT_ID; root.setAttribute('aria-hidden', 'true');
    var garland = document.createElement('div'); garland.className = 'uiw-lunar-new-year-garland'; var gn = Math.max(8, Math.floor(window.innerWidth / 90)); for (var gi = 0; gi < gn; gi++) { var it = document.createElement('span'); it.className = 'uiw-lunar-new-year-item'; garland.appendChild(it); } root.appendChild(garland);
        cv = document.createElement('canvas'); root.appendChild(cv); document.body.appendChild(root);
    cx = cv.getContext('2d'); resize();
  }
  function resize() { if (!cv) return; var dpr = Math.min(window.devicePixelRatio || 1, 1.5); cv.width = Math.floor(W() * dpr); cv.height = Math.floor(H() * dpr); if (cx) cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  var CFG = { colors: ["#f2c14e","#ffd94d","#e8b23a"], count: 55, speed: [0.3, 0.9], size: [1, 2.6], sway: 0.4, meteor: false, dust: false };
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick() { return CFG.colors[(Math.random() * CFG.colors.length) | 0]; }
  var PS = [];
  function makeP(init) { return { x: Math.random() * W(), y: init ? Math.random() * H() : (-24), s: rnd(CFG.speed[0], CFG.speed[1]), r: rnd(CFG.size[0], CFG.size[1]), drift: Math.random() * Math.PI * 2, rot: Math.random() * Math.PI * 2, vr: rnd(-0.02, 0.02), c: pick(), a: rnd(0.55, 1) }; }
  function initFx() { PS = []; for (var i = 0; i < CFG.count; i++) PS.push(makeP(true)); }
  function drawShape(f) { cx.beginPath(); cx.arc(0, 0, f.r, 0, Math.PI * 2); cx.fillStyle = f.c; cx.fill(); }
  function frameFx() { cx.clearRect(0, 0, W(), H()); for (var i = 0; i < PS.length; i++) { var f = PS[i]; f.y += f.s * 1; f.drift += 0.01; f.x += Math.sin(f.drift) * CFG.sway; f.rot += f.vr; if (f.y > H() + 26) PS[i] = makeP(false); cx.save(); cx.globalAlpha = f.a; cx.translate(f.x, f.y); cx.rotate(f.rot); drawShape(f); cx.restore(); } }
  
  function frame(t) { if (!enabled || !cx) return; frameFx(t || 0); raf = requestAnimationFrame(frame); }
  function enable() { if (reducedMotion()) return; if (enabled) return; if (!document.body) { document.addEventListener('DOMContentLoaded', enable, { once: true }); return; } build(); enabled = true; var root = document.getElementById(ROOT_ID); if (root) root.style.display = ''; initFx(); if (!raf) raf = requestAnimationFrame(frame); }
  function disable() { enabled = false; if (raf) cancelAnimationFrame(raf); raf = 0; var root = document.getElementById(ROOT_ID); if (root) root.style.display = 'none'; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; } else if (enabled && !raf) { raf = requestAnimationFrame(frame); } });
  if (window.matchMedia) { var prm = window.matchMedia('(prefers-reduced-motion: reduce)'); var onPrmChange = function () { if (prm.matches) disable(); }; if (prm.addEventListener) prm.addEventListener('change', onPrmChange); else if (prm.addListener) prm.addListener(onPrmChange); }
  window.addEventListener('resize', function () { if (enabled) { resize(); initFx(); } });
  window.UIWLunarNewYear = { enable: enable, disable: disable, toggle: function () { if (enabled) disable(); else enable(); }, isEnabled: function () { return enabled; } };
  if (autoOk()) enable();
})();
