/* UIWhiz Bastille Day overlay — Tricolore bunting over a deep-blue skin, blue-white-red fireworks — le 14 juillet, bals des pompiers and the Champs-Élysées parade. (Pro asset of the Bastille Day pack).
   Decorative only: aria-hidden, pointer-events none, no network requests.
   Auto-start rules (ALL must hold): no prefers-reduced-motion, no data-saver,
   hardwareConcurrency > 2, deviceMemory (when reported) > 2, viewport >= 1024px.
   Otherwise it stays OFF until explicitly enabled via window.UIWBastilleDay.enable().
   prefers-reduced-motion wins over everything: enable() is then a no-op. */
(function () {
  'use strict';
  var STYLE_ID = 'uiw-bastille-day-style';
  var ROOT_ID = 'uiw-bastille-day-overlay';
  var enabled = false;
  var raf = 0;
  var cv = null;
  var cx = null;
  function W() { return window.innerWidth; }
  function H() { return window.innerHeight; }
  var CSS = "#uiw-bastille-day-overlay { position: fixed; inset: 0; z-index: 9990; pointer-events: none; }\n#uiw-bastille-day-overlay canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n#uiw-bastille-day-overlay .uiw-bastille-day-garland { position: absolute; top: 0; left: 0; right: 0; height: 30px; display: flex; justify-content: space-around; border-top: 2px solid rgba(255,255,255,0.25); padding-top: 2px; }\n#uiw-bastille-day-overlay .uiw-bastille-day-item { width: 0; height: 0; border-left: 9px solid transparent; border-right: 9px solid transparent; margin-top: 4px; }\n#uiw-bastille-day-overlay .uiw-bastille-day-item:nth-child(3n+1) { border-top: 15px solid #4f83cc; }\n#uiw-bastille-day-overlay .uiw-bastille-day-item:nth-child(3n+2) { border-top: 15px solid #ffffff; }\n#uiw-bastille-day-overlay .uiw-bastille-day-item:nth-child(3n+3) { border-top: 15px solid #e5484d; }\n@keyframes uiw-bastille-day-overlay-glow { 0%, 100% { opacity: .6; } 50% { opacity: 1; } }\n";
  function reducedMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function autoOk() { if (reducedMotion()) return false; if (navigator.connection && navigator.connection.saveData) return false; if (!navigator.hardwareConcurrency || navigator.hardwareConcurrency <= 2) return false; if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false; if (window.innerWidth < 1024) return false; return true; }
  function build() {
    if (document.getElementById(ROOT_ID)) return;
    var style = document.createElement('style'); style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);
    var root = document.createElement('div'); root.id = ROOT_ID; root.setAttribute('aria-hidden', 'true');
    var garland = document.createElement('div'); garland.className = 'uiw-bastille-day-garland'; var gn = Math.max(8, Math.floor(window.innerWidth / 90)); for (var gi = 0; gi < gn; gi++) { var it = document.createElement('span'); it.className = 'uiw-bastille-day-item'; garland.appendChild(it); } root.appendChild(garland);
        cv = document.createElement('canvas'); root.appendChild(cv); document.body.appendChild(root);
    cx = cv.getContext('2d'); resize();
  }
  function resize() { if (!cv) return; var dpr = Math.min(window.devicePixelRatio || 1, 1.5); cv.width = Math.floor(W() * dpr); cv.height = Math.floor(H() * dpr); if (cx) cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  var CFG = { colors: ["#4f83cc","#ffffff","#e5484d"], count: 2, speed: [0, 0], size: [0, 0], sway: 0, meteor: false, dust: false };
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
  window.UIWBastilleDay = { enable: enable, disable: disable, toggle: function () { if (enabled) disable(); else enable(); }, isEnabled: function () { return enabled; } };
  if (autoOk()) enable();
})();
