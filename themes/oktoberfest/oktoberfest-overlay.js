/* UIWhiz Oktoberfest overlay — Bavarian blue-and-white bunting over a warm beer-hall brown, foam bubbles rising — O’zapft is! (Pro asset of the Oktoberfest pack).
   Decorative only: aria-hidden, pointer-events none, no network requests.
   Auto-start rules (ALL must hold): no prefers-reduced-motion, no data-saver,
   hardwareConcurrency > 2, deviceMemory (when reported) > 2, viewport >= 1024px.
   Otherwise it stays OFF until explicitly enabled via window.UIWOktoberfest.enable().
   prefers-reduced-motion wins over everything: enable() is then a no-op. */
(function () {
  'use strict';
  var STYLE_ID = 'uiw-oktoberfest-style';
  var ROOT_ID = 'uiw-oktoberfest-overlay';
  var enabled = false;
  var raf = 0;
  var cv = null;
  var cx = null;
  function W() { return window.innerWidth; }
  function H() { return window.innerHeight; }
  var CSS = "#uiw-oktoberfest-overlay { position: fixed; inset: 0; z-index: 9990; pointer-events: none; }\n#uiw-oktoberfest-overlay canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n#uiw-oktoberfest-overlay .uiw-oktoberfest-garland { position: absolute; top: 0; left: 0; right: 0; height: 30px; display: flex; justify-content: space-around; border-top: 2px solid rgba(255,255,255,0.25); padding-top: 2px; }\n#uiw-oktoberfest-overlay .uiw-oktoberfest-item { width: 0; height: 0; border-left: 9px solid transparent; border-right: 9px solid transparent; margin-top: 4px; }\n#uiw-oktoberfest-overlay .uiw-oktoberfest-item:nth-child(2n+1) { border-top: 15px solid #4f83cc; }\n#uiw-oktoberfest-overlay .uiw-oktoberfest-item:nth-child(2n+2) { border-top: 15px solid #ffffff; }\n@keyframes uiw-oktoberfest-overlay-glow { 0%, 100% { opacity: .6; } 50% { opacity: 1; } }\n";
  function reducedMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function autoOk() { if (reducedMotion()) return false; if (navigator.connection && navigator.connection.saveData) return false; if (!navigator.hardwareConcurrency || navigator.hardwareConcurrency <= 2) return false; if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false; if (window.innerWidth < 1024) return false; return true; }
  function build() {
    if (document.getElementById(ROOT_ID)) return;
    var style = document.createElement('style'); style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);
    var root = document.createElement('div'); root.id = ROOT_ID; root.setAttribute('aria-hidden', 'true');
    var garland = document.createElement('div'); garland.className = 'uiw-oktoberfest-garland'; var gn = Math.max(8, Math.floor(window.innerWidth / 90)); for (var gi = 0; gi < gn; gi++) { var it = document.createElement('span'); it.className = 'uiw-oktoberfest-item'; garland.appendChild(it); } root.appendChild(garland);
        cv = document.createElement('canvas'); root.appendChild(cv); document.body.appendChild(root);
    cx = cv.getContext('2d'); resize();
  }
  function resize() { if (!cv) return; var dpr = Math.min(window.devicePixelRatio || 1, 1.5); cv.width = Math.floor(W() * dpr); cv.height = Math.floor(H() * dpr); if (cx) cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  var CFG = { colors: ["#fdf6dd","#f2c14e","#ffffff"], count: 40, speed: [0.4, 0.9], size: [2.5, 6], sway: 0.5, meteor: false, dust: false };
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick() { return CFG.colors[(Math.random() * CFG.colors.length) | 0]; }
  var PS = [];
  function makeP(init) { return { x: Math.random() * W(), y: init ? Math.random() * H() : (H() + 24), s: rnd(CFG.speed[0], CFG.speed[1]), r: rnd(CFG.size[0], CFG.size[1]), drift: Math.random() * Math.PI * 2, rot: Math.random() * Math.PI * 2, vr: rnd(-0.02, 0.02), c: pick(), a: rnd(0.55, 1) }; }
  function initFx() { PS = []; for (var i = 0; i < CFG.count; i++) PS.push(makeP(true)); }
  function drawShape(f) { cx.beginPath(); cx.arc(0, 0, f.r, 0, Math.PI * 2); cx.strokeStyle = f.c; cx.globalAlpha = f.a * 0.75; cx.lineWidth = 1.2; cx.stroke(); cx.beginPath(); cx.arc(-f.r * 0.35, -f.r * 0.35, f.r * 0.28, 0, Math.PI * 2); cx.fillStyle = 'rgba(255,255,255,0.5)'; cx.fill(); }
  function frameFx() { cx.clearRect(0, 0, W(), H()); for (var i = 0; i < PS.length; i++) { var f = PS[i]; f.y += f.s * -1; f.drift += 0.01; f.x += Math.sin(f.drift) * CFG.sway; f.rot += f.vr; if (f.y < -30) PS[i] = makeP(false); cx.save(); cx.globalAlpha = f.a; cx.translate(f.x, f.y); cx.rotate(f.rot); drawShape(f); cx.restore(); } }
  
  function frame(t) { if (!enabled || !cx) return; frameFx(t || 0); raf = requestAnimationFrame(frame); }
  function enable() { if (reducedMotion()) return; if (enabled) return; if (!document.body) { document.addEventListener('DOMContentLoaded', enable, { once: true }); return; } build(); enabled = true; var root = document.getElementById(ROOT_ID); if (root) root.style.display = ''; initFx(); if (!raf) raf = requestAnimationFrame(frame); }
  function disable() { enabled = false; if (raf) cancelAnimationFrame(raf); raf = 0; var root = document.getElementById(ROOT_ID); if (root) root.style.display = 'none'; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; } else if (enabled && !raf) { raf = requestAnimationFrame(frame); } });
  if (window.matchMedia) { var prm = window.matchMedia('(prefers-reduced-motion: reduce)'); var onPrmChange = function () { if (prm.matches) disable(); }; if (prm.addEventListener) prm.addEventListener('change', onPrmChange); else if (prm.addListener) prm.addListener(onPrmChange); }
  window.addEventListener('resize', function () { if (enabled) { resize(); initFx(); } });
  window.UIWOktoberfest = { enable: enable, disable: disable, toggle: function () { if (enabled) disable(); else enable(); }, isEnabled: function () { return enabled; } };
  if (autoOk()) enable();
})();
