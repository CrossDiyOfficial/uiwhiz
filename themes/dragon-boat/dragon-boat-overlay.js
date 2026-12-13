/* UIWhiz Dragon Boat Festival overlay — Deep river-teal skin: slow ripples spreading, leaves drifting — dragon boats, zongzi and mugwort on the fifth day of the fifth moon. (Pro asset of the Dragon Boat Festival pack).
   Decorative only: aria-hidden, pointer-events none, no network requests.
   Auto-start rules (ALL must hold): no prefers-reduced-motion, no data-saver,
   hardwareConcurrency > 2, deviceMemory (when reported) > 2, viewport >= 1024px.
   Otherwise it stays OFF until explicitly enabled via window.UIWDragonBoat.enable().
   prefers-reduced-motion wins over everything: enable() is then a no-op. */
(function () {
  'use strict';
  var STYLE_ID = 'uiw-dragon-boat-style';
  var ROOT_ID = 'uiw-dragon-boat-overlay';
  var enabled = false;
  var raf = 0;
  var cv = null;
  var cx = null;
  function W() { return window.innerWidth; }
  function H() { return window.innerHeight; }
  var CSS = "#uiw-dragon-boat-overlay { position: fixed; inset: 0; z-index: 9990; pointer-events: none; }\n#uiw-dragon-boat-overlay canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n";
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
  var CFG = { colors: ["#57b25e","#2a9d8f","#8fd0a8"], count: 14, speed: [0.1, 0.35], size: [5, 8], sway: 0.3, meteor: false, dust: false };
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick() { return CFG.colors[(Math.random() * CFG.colors.length) | 0]; }
  var RG = [], LV = [], last = 0;
  function initFx() { RG = []; LV = []; last = 0; for (var i = 0; i < CFG.count; i++) LV.push({ x: Math.random() * W(), y: Math.random() * H(), vx: rnd(CFG.speed[0], CFG.speed[1]), r: rnd(CFG.size[0], CFG.size[1]), rot: Math.random() * Math.PI * 2, ph: Math.random() * Math.PI * 2, c: pick() }); }
  function frameFx(t) { cx.clearRect(0, 0, W(), H()); if (t - last > 850) { RG.push({ x: rnd(W() * 0.08, W() * 0.92), y: rnd(H() * 0.15, H() * 0.9), r: 3, a: 0.42, c: pick() }); last = t; } for (var i = RG.length - 1; i >= 0; i--) { var g = RG[i]; g.r += 0.75; g.a -= 0.0055; if (g.a <= 0) { RG.splice(i, 1); continue; } cx.globalAlpha = g.a; cx.strokeStyle = g.c; cx.lineWidth = 1.6; cx.beginPath(); cx.ellipse(g.x, g.y, g.r, g.r * 0.42, 0, 0, Math.PI * 2); cx.stroke(); } for (var j = 0; j < LV.length; j++) { var l = LV[j]; l.x += l.vx; if (l.x > W() + 20) { l.x = -20; l.y = Math.random() * H(); } var yy = l.y + Math.sin(t * 0.001 + l.ph) * 3; cx.save(); cx.globalAlpha = 0.85; cx.translate(l.x, yy); cx.rotate(l.rot + Math.sin(t * 0.0007 + l.ph) * 0.25); cx.beginPath(); cx.moveTo(0, -l.r * 1.2); cx.quadraticCurveTo(l.r * 0.9, -l.r * 0.2, 0, l.r * 1.2); cx.quadraticCurveTo(-l.r * 0.9, -l.r * 0.2, 0, -l.r * 1.2); cx.fillStyle = l.c; cx.fill(); cx.restore(); } cx.globalAlpha = 1; }
  
  function frame(t) { if (!enabled || !cx) return; frameFx(t || 0); raf = requestAnimationFrame(frame); }
  function enable() { if (reducedMotion()) return; if (enabled) return; if (!document.body) { document.addEventListener('DOMContentLoaded', enable, { once: true }); return; } build(); enabled = true; var root = document.getElementById(ROOT_ID); if (root) root.style.display = ''; initFx(); if (!raf) raf = requestAnimationFrame(frame); }
  function disable() { enabled = false; if (raf) cancelAnimationFrame(raf); raf = 0; var root = document.getElementById(ROOT_ID); if (root) root.style.display = 'none'; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; } else if (enabled && !raf) { raf = requestAnimationFrame(frame); } });
  if (window.matchMedia) { var prm = window.matchMedia('(prefers-reduced-motion: reduce)'); var onPrmChange = function () { if (prm.matches) disable(); }; if (prm.addEventListener) prm.addEventListener('change', onPrmChange); else if (prm.addListener) prm.addListener(onPrmChange); }
  window.addEventListener('resize', function () { if (enabled) { resize(); initFx(); } });
  window.UIWDragonBoat = { enable: enable, disable: disable, toggle: function () { if (enabled) disable(); else enable(); }, isEnabled: function () { return enabled; } };
  if (autoOk()) enable();
})();
