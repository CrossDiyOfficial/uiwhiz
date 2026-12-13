/* UIWhiz Independence Day (US) overlay — Navy-night skin with red-white-and-blue fireworks — the Fourth of July, backyard grills and summer sales. (Pro asset of the Independence Day (US) pack).
   Decorative only: aria-hidden, pointer-events none, no network requests.
   Auto-start rules (ALL must hold): no prefers-reduced-motion, no data-saver,
   hardwareConcurrency > 2, deviceMemory (when reported) > 2, viewport >= 1024px.
   Otherwise it stays OFF until explicitly enabled via window.UIWIndependenceDay.enable().
   prefers-reduced-motion wins over everything: enable() is then a no-op. */
(function () {
  'use strict';
  var STYLE_ID = 'uiw-independence-day-style';
  var ROOT_ID = 'uiw-independence-day-overlay';
  var enabled = false;
  var raf = 0;
  var cv = null;
  var cx = null;
  function W() { return window.innerWidth; }
  function H() { return window.innerHeight; }
  var CSS = "#uiw-independence-day-overlay { position: fixed; inset: 0; z-index: 9990; pointer-events: none; }\n#uiw-independence-day-overlay canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n";
  function reducedMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function autoOk() { if (reducedMotion()) return false; if (navigator.connection && navigator.connection.saveData) return false; if (!navigator.hardwareConcurrency || navigator.hardwareConcurrency <= 2) return false; if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false; if (window.innerWidth < 1024) return false; return true; }
  function build() {
    if (document.getElementById(ROOT_ID)) return;
    var style = document.createElement('style'); style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);
    var root = document.createElement('div'); root.id = ROOT_ID; root.setAttribute('aria-hidden', 'true');
        cv = document.createElement('canvas'); root.appendChild(cv); document.body.appendChild(root);
    cx = cv.getContext('2d'); resize();
  }
  function resize() { if (!cv) return; var dpr = Math.min(window.devicePixelRatio || 1, 1.5); cv.width = Math.floor(W() * dpr); cv.height = Math.floor(H() * dpr); if (cx) cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  var CFG = { colors: ["#e5484d","#ffffff","#6cb2ff"], count: 3, speed: [0, 0], size: [0, 0], sway: 0, meteor: false, dust: false };
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick() { return CFG.colors[(Math.random() * CFG.colors.length) | 0]; }
  var RK = [], SP = [], last = 0;
  function initFx() { RK = []; SP = []; last = 0; }
  function launch() { RK.push({ x: rnd(W() * 0.12, W() * 0.88), y: H() + 6, vy: -rnd(10, 13), target: rnd(H() * 0.16, H() * 0.45), c: pick() }); }
  function frameFx(t) { cx.clearRect(0, 0, W(), H()); if (RK.length < CFG.count && t - last > 700) { launch(); last = t; } for (var i = RK.length - 1; i >= 0; i--) { var r = RK[i]; r.y += r.vy; cx.globalAlpha = 0.9; cx.fillStyle = r.c; cx.beginPath(); cx.arc(r.x, r.y, 2, 0, Math.PI * 2); cx.fill(); if (r.y <= r.target) { for (var j = 0; j < 26; j++) { var an = Math.random() * Math.PI * 2, sp = rnd(1, 4.6); SP.push({ x: r.x, y: r.y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, life: 1, c: r.c }); } RK.splice(i, 1); } } for (var k = SP.length - 1; k >= 0; k--) { var s = SP[k]; s.vy += 0.045; s.x += s.vx; s.y += s.vy; s.life -= 0.013; if (s.life <= 0) { SP.splice(k, 1); continue; } cx.globalAlpha = s.life; cx.fillStyle = s.c; cx.beginPath(); cx.arc(s.x, s.y, 1.8, 0, Math.PI * 2); cx.fill(); } cx.globalAlpha = 1; }
  
  function frame(t) { if (!enabled || !cx) return; frameFx(t || 0); raf = requestAnimationFrame(frame); }
  function enable() { if (reducedMotion()) return; if (enabled) return; if (!document.body) { document.addEventListener('DOMContentLoaded', enable, { once: true }); return; } build(); enabled = true; var root = document.getElementById(ROOT_ID); if (root) root.style.display = ''; initFx(); if (!raf) raf = requestAnimationFrame(frame); }
  function disable() { enabled = false; if (raf) cancelAnimationFrame(raf); raf = 0; var root = document.getElementById(ROOT_ID); if (root) root.style.display = 'none'; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; } else if (enabled && !raf) { raf = requestAnimationFrame(frame); } });
  if (window.matchMedia) { var prm = window.matchMedia('(prefers-reduced-motion: reduce)'); var onPrmChange = function () { if (prm.matches) disable(); }; if (prm.addEventListener) prm.addEventListener('change', onPrmChange); else if (prm.addListener) prm.addListener(onPrmChange); }
  window.addEventListener('resize', function () { if (enabled) { resize(); initFx(); } });
  window.UIWIndependenceDay = { enable: enable, disable: disable, toggle: function () { if (enabled) disable(); else enable(); }, isEnabled: function () { return enabled; } };
  if (autoOk()) enable();
})();
