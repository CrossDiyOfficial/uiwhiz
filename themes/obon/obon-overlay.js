/* UIWhiz Obon overlay — Quiet water at night: paper lanterns drift and glow on the surface — tōrō nagashi, the floating-lantern farewell of Obon. (Pro asset of the Obon pack).
   Decorative only: aria-hidden, pointer-events none, no network requests.
   Auto-start rules (ALL must hold): no prefers-reduced-motion, no data-saver,
   hardwareConcurrency > 2, deviceMemory (when reported) > 2, viewport >= 1024px.
   Otherwise it stays OFF until explicitly enabled via window.UIWObon.enable().
   prefers-reduced-motion wins over everything: enable() is then a no-op. */
(function () {
  'use strict';
  var STYLE_ID = 'uiw-obon-style';
  var ROOT_ID = 'uiw-obon-overlay';
  var enabled = false;
  var raf = 0;
  var cv = null;
  var cx = null;
  function W() { return window.innerWidth; }
  function H() { return window.innerHeight; }
  var CSS = "#uiw-obon-overlay { position: fixed; inset: 0; z-index: 9990; pointer-events: none; }\n#uiw-obon-overlay canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n";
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
  var CFG = { colors: ["#f2a541","#ffd9a0","#e8833a"], count: 9, speed: [0.1, 0.3], size: [26, 40], sway: 0, meteor: false, dust: false };
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick() { return CFG.colors[(Math.random() * CFG.colors.length) | 0]; }
  var LN = [];
  function initFx() { LN = []; for (var i = 0; i < CFG.count; i++) LN.push({ x: Math.random() * W(), y: rnd(H() * 0.52, H() * 0.82), w: rnd(CFG.size[0], CFG.size[1]), vx: rnd(0.08, 0.3) * (Math.random() < 0.5 ? -1 : 1), ph: Math.random() * Math.PI * 2, c: pick() }); }
  function frameFx(t) { cx.clearRect(0, 0, W(), H()); for (var i = 0; i < LN.length; i++) { var l = LN[i]; l.x += l.vx; if (l.x < -70) l.x = W() + 60; if (l.x > W() + 70) l.x = -60; var y = l.y + Math.sin(t * 0.0009 + l.ph) * 4; var h = l.w * 0.78; var g = cx.createRadialGradient(l.x, y, 2, l.x, y, l.w * 1.5); g.addColorStop(0, 'rgba(255,217,160,0.5)'); g.addColorStop(1, 'rgba(255,217,160,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(l.x, y, l.w * 1.5, 0, Math.PI * 2); cx.fill(); cx.globalAlpha = 0.16; cx.fillStyle = l.c; cx.fillRect(l.x - l.w * 0.5, y + h * 0.75, l.w, 3); cx.globalAlpha = 1; cx.fillStyle = l.c; if (cx.roundRect) { cx.beginPath(); cx.roundRect(l.x - l.w / 2, y - h / 2, l.w, h, 5); cx.fill(); } else cx.fillRect(l.x - l.w / 2, y - h / 2, l.w, h); cx.fillStyle = 'rgba(90,40,10,0.85)'; cx.fillRect(l.x - l.w / 2, y - h / 2, l.w, 3); cx.fillRect(l.x - l.w / 2, y + h / 2 - 3, l.w, 3); } }
  
  function frame(t) { if (!enabled || !cx) return; frameFx(t || 0); raf = requestAnimationFrame(frame); }
  function enable() { if (reducedMotion()) return; if (enabled) return; if (!document.body) { document.addEventListener('DOMContentLoaded', enable, { once: true }); return; } build(); enabled = true; var root = document.getElementById(ROOT_ID); if (root) root.style.display = ''; initFx(); if (!raf) raf = requestAnimationFrame(frame); }
  function disable() { enabled = false; if (raf) cancelAnimationFrame(raf); raf = 0; var root = document.getElementById(ROOT_ID); if (root) root.style.display = 'none'; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; } else if (enabled && !raf) { raf = requestAnimationFrame(frame); } });
  if (window.matchMedia) { var prm = window.matchMedia('(prefers-reduced-motion: reduce)'); var onPrmChange = function () { if (prm.matches) disable(); }; if (prm.addEventListener) prm.addEventListener('change', onPrmChange); else if (prm.addListener) prm.addListener(onPrmChange); }
  window.addEventListener('resize', function () { if (enabled) { resize(); initFx(); } });
  window.UIWObon = { enable: enable, disable: disable, toggle: function () { if (enabled) disable(); else enable(); }, isEnabled: function () { return enabled; } };
  if (autoOk()) enable();
})();
