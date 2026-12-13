/* UIWhiz Día de Muertos overlay — Deep purple skin, marigold petals falling and candlelight flickering along the bottom — ofrendas, remembrance and colour, Nov 1–2. (Pro asset of the Día de Muertos pack).
   Decorative only: aria-hidden, pointer-events none, no network requests.
   Auto-start rules (ALL must hold): no prefers-reduced-motion, no data-saver,
   hardwareConcurrency > 2, deviceMemory (when reported) > 2, viewport >= 1024px.
   Otherwise it stays OFF until explicitly enabled via window.UIWDiaDeMuertos.enable().
   prefers-reduced-motion wins over everything: enable() is then a no-op. */
(function () {
  'use strict';
  var STYLE_ID = 'uiw-dia-de-muertos-style';
  var ROOT_ID = 'uiw-dia-de-muertos-overlay';
  var enabled = false;
  var raf = 0;
  var cv = null;
  var cx = null;
  function W() { return window.innerWidth; }
  function H() { return window.innerHeight; }
  var CSS = "#uiw-dia-de-muertos-overlay { position: fixed; inset: 0; z-index: 9990; pointer-events: none; }\n#uiw-dia-de-muertos-overlay canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n#uiw-dia-de-muertos-overlay .uiw-dia-de-muertos-candles { position: absolute; bottom: 10px; left: 0; right: 0; display: flex; justify-content: space-around; }\n#uiw-dia-de-muertos-overlay .uiw-dia-de-muertos-flame { width: 7px; height: 11px; border-radius: 50% 50% 50% 50% / 62% 62% 38% 38%; background: #ffd9a0; box-shadow: 0 0 14px 4px rgba(242,165,65,0.55); animation: uiw-dia-de-muertos-overlay-flick 1.9s ease-in-out infinite; }\n@keyframes uiw-dia-de-muertos-overlay-flick { 0%, 100% { opacity: .65; } 45% { opacity: 1; } 70% { opacity: .8; } }\n";
  function reducedMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function autoOk() { if (reducedMotion()) return false; if (navigator.connection && navigator.connection.saveData) return false; if (!navigator.hardwareConcurrency || navigator.hardwareConcurrency <= 2) return false; if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false; if (window.innerWidth < 1024) return false; return true; }
  function build() {
    if (document.getElementById(ROOT_ID)) return;
    var style = document.createElement('style'); style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);
    var root = document.createElement('div'); root.id = ROOT_ID; root.setAttribute('aria-hidden', 'true');
    var candles = document.createElement('div'); candles.className = 'uiw-dia-de-muertos-candles'; var cn = Math.max(8, Math.floor(window.innerWidth / 110)); for (var ci = 0; ci < cn; ci++) { var fl = document.createElement('span'); fl.className = 'uiw-dia-de-muertos-flame'; fl.style.animationDelay = (ci * 0.23) + 's'; candles.appendChild(fl); } root.appendChild(candles);
        cv = document.createElement('canvas'); root.appendChild(cv); document.body.appendChild(root);
    cx = cv.getContext('2d'); resize();
  }
  function resize() { if (!cv) return; var dpr = Math.min(window.devicePixelRatio || 1, 1.5); cv.width = Math.floor(W() * dpr); cv.height = Math.floor(H() * dpr); if (cx) cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  var CFG = { colors: ["#f59e0c","#f2762e","#f2c14e","#e8833a"], count: 46, speed: [0.6, 1.2], size: [3.5, 6], sway: 0.9, meteor: false, dust: false };
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick() { return CFG.colors[(Math.random() * CFG.colors.length) | 0]; }
  var PS = [];
  function makeP(init) { return { x: Math.random() * W(), y: init ? Math.random() * H() : (-24), s: rnd(CFG.speed[0], CFG.speed[1]), r: rnd(CFG.size[0], CFG.size[1]), drift: Math.random() * Math.PI * 2, rot: Math.random() * Math.PI * 2, vr: rnd(-0.02, 0.02), c: pick(), a: rnd(0.55, 1) }; }
  function initFx() { PS = []; for (var i = 0; i < CFG.count; i++) PS.push(makeP(true)); }
  function drawShape(f) { for (var k = 0; k < 5; k++) { var an3 = k * (Math.PI * 2 / 5); cx.beginPath(); cx.arc(Math.cos(an3) * f.r * 0.55, Math.sin(an3) * f.r * 0.55, f.r * 0.52, 0, Math.PI * 2); cx.fillStyle = f.c; cx.fill(); } cx.beginPath(); cx.arc(0, 0, f.r * 0.34, 0, Math.PI * 2); cx.fillStyle = '#fff3b0'; cx.fill(); }
  function frameFx() { cx.clearRect(0, 0, W(), H()); for (var i = 0; i < PS.length; i++) { var f = PS[i]; f.y += f.s * 1; f.drift += 0.01; f.x += Math.sin(f.drift) * CFG.sway; f.rot += f.vr; if (f.y > H() + 26) PS[i] = makeP(false); cx.save(); cx.globalAlpha = f.a; cx.translate(f.x, f.y); cx.rotate(f.rot); drawShape(f); cx.restore(); } }
  
  function frame(t) { if (!enabled || !cx) return; frameFx(t || 0); raf = requestAnimationFrame(frame); }
  function enable() { if (reducedMotion()) return; if (enabled) return; if (!document.body) { document.addEventListener('DOMContentLoaded', enable, { once: true }); return; } build(); enabled = true; var root = document.getElementById(ROOT_ID); if (root) root.style.display = ''; initFx(); if (!raf) raf = requestAnimationFrame(frame); }
  function disable() { enabled = false; if (raf) cancelAnimationFrame(raf); raf = 0; var root = document.getElementById(ROOT_ID); if (root) root.style.display = 'none'; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; } else if (enabled && !raf) { raf = requestAnimationFrame(frame); } });
  if (window.matchMedia) { var prm = window.matchMedia('(prefers-reduced-motion: reduce)'); var onPrmChange = function () { if (prm.matches) disable(); }; if (prm.addEventListener) prm.addEventListener('change', onPrmChange); else if (prm.addListener) prm.addListener(onPrmChange); }
  window.addEventListener('resize', function () { if (enabled) { resize(); initFx(); } });
  window.UIWDiaDeMuertos = { enable: enable, disable: disable, toggle: function () { if (enabled) disable(); else enable(); }, isEnabled: function () { return enabled; } };
  if (autoOk()) enable();
})();
