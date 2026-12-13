/* UIWhiz China National Day overlay — Flag-red skin (brighter than the Lunar New Year lacquer) with gold stars tumbling down — Golden Week, October 1. (Pro asset of the China National Day pack).
   Decorative only: aria-hidden, pointer-events none, no network requests.
   Auto-start rules (ALL must hold): no prefers-reduced-motion, no data-saver,
   hardwareConcurrency > 2, deviceMemory (when reported) > 2, viewport >= 1024px.
   Otherwise it stays OFF until explicitly enabled via window.UIWChinaNationalDay.enable().
   prefers-reduced-motion wins over everything: enable() is then a no-op. */
(function () {
  'use strict';
  var STYLE_ID = 'uiw-china-national-day-style';
  var ROOT_ID = 'uiw-china-national-day-overlay';
  var enabled = false;
  var raf = 0;
  var cv = null;
  var cx = null;
  function W() { return window.innerWidth; }
  function H() { return window.innerHeight; }
  var CSS = "#uiw-china-national-day-overlay { position: fixed; inset: 0; z-index: 9990; pointer-events: none; }\n#uiw-china-national-day-overlay canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n#uiw-china-national-day-overlay .uiw-china-national-day-garland { position: absolute; top: 0; left: 0; right: 0; height: 30px; display: flex; justify-content: space-around; border-top: 2px solid rgba(255,255,255,0.25); padding-top: 2px; }\n#uiw-china-national-day-overlay .uiw-china-national-day-item { width: 16px; height: 16px; margin-top: 3px; clip-path: polygon(50% 0%, 63% 37%, 100% 37%, 69% 60%, 81% 100%, 50% 76%, 19% 100%, 31% 60%, 0% 37%, 37% 37%); animation: uiw-china-national-day-overlay-glow 3s ease-in-out infinite; }\n#uiw-china-national-day-overlay .uiw-china-national-day-item:nth-child(2n+1) { background: #f2c14e; animation-delay: 0s; }\n#uiw-china-national-day-overlay .uiw-china-national-day-item:nth-child(2n+2) { background: #ffd94d; animation-delay: 0.7s; }\n@keyframes uiw-china-national-day-overlay-glow { 0%, 100% { opacity: .6; } 50% { opacity: 1; } }\n";
  function reducedMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function autoOk() { if (reducedMotion()) return false; if (navigator.connection && navigator.connection.saveData) return false; if (!navigator.hardwareConcurrency || navigator.hardwareConcurrency <= 2) return false; if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false; if (window.innerWidth < 1024) return false; return true; }
  function build() {
    if (document.getElementById(ROOT_ID)) return;
    var style = document.createElement('style'); style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);
    var root = document.createElement('div'); root.id = ROOT_ID; root.setAttribute('aria-hidden', 'true');
    var garland = document.createElement('div'); garland.className = 'uiw-china-national-day-garland'; var gn = Math.max(8, Math.floor(window.innerWidth / 90)); for (var gi = 0; gi < gn; gi++) { var it = document.createElement('span'); it.className = 'uiw-china-national-day-item'; garland.appendChild(it); } root.appendChild(garland);
        cv = document.createElement('canvas'); root.appendChild(cv); document.body.appendChild(root);
    cx = cv.getContext('2d'); resize();
  }
  function resize() { if (!cv) return; var dpr = Math.min(window.devicePixelRatio || 1, 1.5); cv.width = Math.floor(W() * dpr); cv.height = Math.floor(H() * dpr); if (cx) cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  var CFG = { colors: ["#ffd94d","#f2c14e","#e8b23a"], count: 42, speed: [0.6, 1.3], size: [3.5, 6], sway: 0.6, meteor: false, dust: false };
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick() { return CFG.colors[(Math.random() * CFG.colors.length) | 0]; }
  var PS = [];
  function makeP(init) { return { x: Math.random() * W(), y: init ? Math.random() * H() : (-24), s: rnd(CFG.speed[0], CFG.speed[1]), r: rnd(CFG.size[0], CFG.size[1]), drift: Math.random() * Math.PI * 2, rot: Math.random() * Math.PI * 2, vr: rnd(-0.02, 0.02), c: pick(), a: rnd(0.55, 1) }; }
  function initFx() { PS = []; for (var i = 0; i < CFG.count; i++) PS.push(makeP(true)); }
  function drawShape(f) { cx.beginPath(); for (var k = 0; k < 10; k++) { var an2 = -Math.PI / 2 + k * Math.PI / 5; var rr = k % 2 ? f.r * 0.52 : f.r * 1.15; var px = Math.cos(an2) * rr, py = Math.sin(an2) * rr; if (k) cx.lineTo(px, py); else cx.moveTo(px, py); } cx.closePath(); cx.fillStyle = f.c; cx.fill(); }
  function frameFx() { cx.clearRect(0, 0, W(), H()); for (var i = 0; i < PS.length; i++) { var f = PS[i]; f.y += f.s * 1; f.drift += 0.01; f.x += Math.sin(f.drift) * CFG.sway; f.rot += f.vr; if (f.y > H() + 26) PS[i] = makeP(false); cx.save(); cx.globalAlpha = f.a; cx.translate(f.x, f.y); cx.rotate(f.rot); drawShape(f); cx.restore(); } }
  
  function frame(t) { if (!enabled || !cx) return; frameFx(t || 0); raf = requestAnimationFrame(frame); }
  function enable() { if (reducedMotion()) return; if (enabled) return; if (!document.body) { document.addEventListener('DOMContentLoaded', enable, { once: true }); return; } build(); enabled = true; var root = document.getElementById(ROOT_ID); if (root) root.style.display = ''; initFx(); if (!raf) raf = requestAnimationFrame(frame); }
  function disable() { enabled = false; if (raf) cancelAnimationFrame(raf); raf = 0; var root = document.getElementById(ROOT_ID); if (root) root.style.display = 'none'; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; } else if (enabled && !raf) { raf = requestAnimationFrame(frame); } });
  if (window.matchMedia) { var prm = window.matchMedia('(prefers-reduced-motion: reduce)'); var onPrmChange = function () { if (prm.matches) disable(); }; if (prm.addEventListener) prm.addEventListener('change', onPrmChange); else if (prm.addListener) prm.addListener(onPrmChange); }
  window.addEventListener('resize', function () { if (enabled) { resize(); initFx(); } });
  window.UIWChinaNationalDay = { enable: enable, disable: disable, toggle: function () { if (enabled) disable(); else enable(); }, isEnabled: function () { return enabled; } };
  if (autoOk()) enable();
})();
