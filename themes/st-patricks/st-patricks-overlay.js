/* UIWhiz St Patrick’s Day overlay — Deep emerald skin with shamrocks drifting down — March 17, parades from Dublin to Chicago. (Pro asset of the St Patrick’s Day pack).
   Decorative only: aria-hidden, pointer-events none, no network requests.
   Auto-start rules (ALL must hold): no prefers-reduced-motion, no data-saver,
   hardwareConcurrency > 2, deviceMemory (when reported) > 2, viewport >= 1024px.
   Otherwise it stays OFF until explicitly enabled via window.UIWStPatricks.enable().
   prefers-reduced-motion wins over everything: enable() is then a no-op. */
(function () {
  'use strict';
  var STYLE_ID = 'uiw-st-patricks-style';
  var ROOT_ID = 'uiw-st-patricks-overlay';
  var enabled = false;
  var raf = 0;
  var cv = null;
  var cx = null;
  function W() { return window.innerWidth; }
  function H() { return window.innerHeight; }
  var CSS = "#uiw-st-patricks-overlay { position: fixed; inset: 0; z-index: 9990; pointer-events: none; }\n#uiw-st-patricks-overlay canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n";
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
  var CFG = { colors: ["#3fa34d","#2fbf71","#57d977","#2e8b47"], count: 40, speed: [0.7, 1.5], size: [4, 7], sway: 0.7, meteor: false, dust: false };
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick() { return CFG.colors[(Math.random() * CFG.colors.length) | 0]; }
  var PS = [];
  function makeP(init) { return { x: Math.random() * W(), y: init ? Math.random() * H() : (-24), s: rnd(CFG.speed[0], CFG.speed[1]), r: rnd(CFG.size[0], CFG.size[1]), drift: Math.random() * Math.PI * 2, rot: Math.random() * Math.PI * 2, vr: rnd(-0.02, 0.02), c: pick(), a: rnd(0.55, 1) }; }
  function initFx() { PS = []; for (var i = 0; i < CFG.count; i++) PS.push(makeP(true)); }
  function drawShape(f) { cx.fillStyle = f.c; for (var k = 0; k < 3; k++) { var an = -Math.PI / 2 + k * (Math.PI * 2 / 3); cx.beginPath(); cx.arc(Math.cos(an) * f.r * 0.52, Math.sin(an) * f.r * 0.52, f.r * 0.58, 0, Math.PI * 2); cx.fill(); } cx.strokeStyle = f.c; cx.lineWidth = 1.4; cx.beginPath(); cx.moveTo(0, f.r * 0.3); cx.quadraticCurveTo(f.r * 0.15, f.r * 0.9, f.r * 0.45, f.r * 1.25); cx.stroke(); }
  function frameFx() { cx.clearRect(0, 0, W(), H()); for (var i = 0; i < PS.length; i++) { var f = PS[i]; f.y += f.s * 1; f.drift += 0.01; f.x += Math.sin(f.drift) * CFG.sway; f.rot += f.vr; if (f.y > H() + 26) PS[i] = makeP(false); cx.save(); cx.globalAlpha = f.a; cx.translate(f.x, f.y); cx.rotate(f.rot); drawShape(f); cx.restore(); } }
  
  function frame(t) { if (!enabled || !cx) return; frameFx(t || 0); raf = requestAnimationFrame(frame); }
  function enable() { if (reducedMotion()) return; if (enabled) return; if (!document.body) { document.addEventListener('DOMContentLoaded', enable, { once: true }); return; } build(); enabled = true; var root = document.getElementById(ROOT_ID); if (root) root.style.display = ''; initFx(); if (!raf) raf = requestAnimationFrame(frame); }
  function disable() { enabled = false; if (raf) cancelAnimationFrame(raf); raf = 0; var root = document.getElementById(ROOT_ID); if (root) root.style.display = 'none'; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; } else if (enabled && !raf) { raf = requestAnimationFrame(frame); } });
  if (window.matchMedia) { var prm = window.matchMedia('(prefers-reduced-motion: reduce)'); var onPrmChange = function () { if (prm.matches) disable(); }; if (prm.addEventListener) prm.addEventListener('change', onPrmChange); else if (prm.addListener) prm.addListener(onPrmChange); }
  window.addEventListener('resize', function () { if (enabled) { resize(); initFx(); } });
  window.UIWStPatricks = { enable: enable, disable: disable, toggle: function () { if (enabled) disable(); else enable(); }, isEnabled: function () { return enabled; } };
  if (autoOk()) enable();
})();
