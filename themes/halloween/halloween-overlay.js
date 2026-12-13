/* UIWhiz Halloween overlay — Near-black purple skin: bats flap through drifting fog while pumpkin light glows in the corners — October 31. (Pro asset of the Halloween pack).
   Decorative only: aria-hidden, pointer-events none, no network requests.
   Auto-start rules (ALL must hold): no prefers-reduced-motion, no data-saver,
   hardwareConcurrency > 2, deviceMemory (when reported) > 2, viewport >= 1024px.
   Otherwise it stays OFF until explicitly enabled via window.UIWHalloween.enable().
   prefers-reduced-motion wins over everything: enable() is then a no-op. */
(function () {
  'use strict';
  var STYLE_ID = 'uiw-halloween-style';
  var ROOT_ID = 'uiw-halloween-overlay';
  var enabled = false;
  var raf = 0;
  var cv = null;
  var cx = null;
  function W() { return window.innerWidth; }
  function H() { return window.innerHeight; }
  var CSS = "#uiw-halloween-overlay { position: fixed; inset: 0; z-index: 9990; pointer-events: none; }\n#uiw-halloween-overlay canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n#uiw-halloween-overlay::after { content: \"\"; position: absolute; left: 0; right: 0; bottom: 0; height: 190px; background: radial-gradient(240px 130px at 6% 100%, rgba(242,118,46,0.35), rgba(242,118,46,0) 70%), radial-gradient(240px 130px at 94% 100%, rgba(242,118,46,0.35), rgba(242,118,46,0) 70%); }\n";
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
  var CFG = { colors: ["#1a0f28","#f2762e"], count: 6, speed: [1.2, 2], size: [7, 11], sway: 0, meteor: false, dust: false };
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick() { return CFG.colors[(Math.random() * CFG.colors.length) | 0]; }
  var BT = [], FG = [];
  function initFx() { BT = []; FG = []; for (var i = 0; i < CFG.count; i++) { var dir = Math.random() < 0.5 ? 1 : -1; BT.push({ x: Math.random() * W(), y: rnd(H() * 0.12, H() * 0.5), vx: dir * rnd(CFG.speed[0], CFG.speed[1]), r: rnd(CFG.size[0], CFG.size[1]), ph: Math.random() * Math.PI * 2 }); } for (var j = 0; j < 5; j++) FG.push({ x: Math.random() * W(), y: rnd(H() * 0.45, H() * 0.95), r: rnd(130, 230), vx: rnd(0.08, 0.22) * (Math.random() < 0.5 ? -1 : 1) }); }
  function frameFx(t) { cx.clearRect(0, 0, W(), H()); for (var j = 0; j < FG.length; j++) { var f = FG[j]; f.x += f.vx; if (f.x < -f.r) f.x = W() + f.r; if (f.x > W() + f.r) f.x = -f.r; var g = cx.createRadialGradient(f.x, f.y, 10, f.x, f.y, f.r); g.addColorStop(0, 'rgba(205,195,225,0.055)'); g.addColorStop(1, 'rgba(205,195,225,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, Math.PI * 2); cx.fill(); } for (var i = 0; i < BT.length; i++) { var b = BT[i]; b.x += b.vx; if (b.x < -50) { b.x = W() + 40; b.y = rnd(H() * 0.1, H() * 0.5); } if (b.x > W() + 50) { b.x = -40; b.y = rnd(H() * 0.1, H() * 0.5); } var yy = b.y + Math.sin(t * 0.0016 + b.ph) * 16; var flap = Math.sin(t * 0.02 + b.ph) * b.r * 0.55; cx.save(); cx.translate(b.x, yy); if (b.vx < 0) cx.scale(-1, 1); cx.fillStyle = 'rgba(16,8,26,0.92)'; cx.beginPath(); cx.moveTo(0, 0); cx.quadraticCurveTo(-b.r * 1.1, -b.r * 0.7 - flap, -b.r * 2.1, flap * 0.4); cx.quadraticCurveTo(-b.r * 1.05, b.r * 0.28, 0, b.r * 0.4); cx.quadraticCurveTo(b.r * 1.05, b.r * 0.28, b.r * 2.1, flap * 0.4); cx.quadraticCurveTo(b.r * 1.1, -b.r * 0.7 - flap, 0, 0); cx.fill(); cx.beginPath(); cx.ellipse(0, b.r * 0.12, b.r * 0.34, b.r * 0.46, 0, 0, Math.PI * 2); cx.fill(); cx.restore(); } }
  
  function frame(t) { if (!enabled || !cx) return; frameFx(t || 0); raf = requestAnimationFrame(frame); }
  function enable() { if (reducedMotion()) return; if (enabled) return; if (!document.body) { document.addEventListener('DOMContentLoaded', enable, { once: true }); return; } build(); enabled = true; var root = document.getElementById(ROOT_ID); if (root) root.style.display = ''; initFx(); if (!raf) raf = requestAnimationFrame(frame); }
  function disable() { enabled = false; if (raf) cancelAnimationFrame(raf); raf = 0; var root = document.getElementById(ROOT_ID); if (root) root.style.display = 'none'; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; } else if (enabled && !raf) { raf = requestAnimationFrame(frame); } });
  if (window.matchMedia) { var prm = window.matchMedia('(prefers-reduced-motion: reduce)'); var onPrmChange = function () { if (prm.matches) disable(); }; if (prm.addEventListener) prm.addEventListener('change', onPrmChange); else if (prm.addListener) prm.addListener(onPrmChange); }
  window.addEventListener('resize', function () { if (enabled) { resize(); initFx(); } });
  window.UIWHalloween = { enable: enable, disable: disable, toggle: function () { if (enabled) disable(); else enable(); }, isEnabled: function () { return enabled; } };
  if (autoOk()) enable();
})();
