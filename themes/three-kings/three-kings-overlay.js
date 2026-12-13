/* UIWhiz Three Kings Day overlay — Midnight blue under one bright guiding star, gold dust twinkling — Epiphany, January 6, when the Reyes Magos leave gifts in shoes across Spain and Latin America. (Pro asset of the Three Kings Day pack).
   Decorative only: aria-hidden, pointer-events none, no network requests.
   Auto-start rules (ALL must hold): no prefers-reduced-motion, no data-saver,
   hardwareConcurrency > 2, deviceMemory (when reported) > 2, viewport >= 1024px.
   Otherwise it stays OFF until explicitly enabled via window.UIWThreeKings.enable().
   prefers-reduced-motion wins over everything: enable() is then a no-op. */
(function () {
  'use strict';
  var STYLE_ID = 'uiw-three-kings-style';
  var ROOT_ID = 'uiw-three-kings-overlay';
  var enabled = false;
  var raf = 0;
  var cv = null;
  var cx = null;
  function W() { return window.innerWidth; }
  function H() { return window.innerHeight; }
  var CSS = "#uiw-three-kings-overlay { position: fixed; inset: 0; z-index: 9990; pointer-events: none; }\n#uiw-three-kings-overlay canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n#uiw-three-kings-overlay .uiw-three-kings-star { position: absolute; top: 40px; left: 12%; width: 11px; height: 11px; border-radius: 50%; background: #fffbe8; box-shadow: 0 0 26px 12px rgba(255,243,176,0.7); }\n#uiw-three-kings-overlay .uiw-three-kings-star::before, #uiw-three-kings-overlay .uiw-three-kings-star::after { content: \"\"; position: absolute; background: rgba(255,251,232,0.85); }\n#uiw-three-kings-overlay .uiw-three-kings-star::before { left: 50%; top: -16px; width: 2px; height: 43px; transform: translateX(-50%); }\n#uiw-three-kings-overlay .uiw-three-kings-star::after { top: 50%; left: -16px; height: 2px; width: 43px; transform: translateY(-50%); }\n";
  function reducedMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function autoOk() { if (reducedMotion()) return false; if (navigator.connection && navigator.connection.saveData) return false; if (!navigator.hardwareConcurrency || navigator.hardwareConcurrency <= 2) return false; if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false; if (window.innerWidth < 1024) return false; return true; }
  function build() {
    if (document.getElementById(ROOT_ID)) return;
    var style = document.createElement('style'); style.id = STYLE_ID; style.textContent = CSS; document.head.appendChild(style);
    var root = document.createElement('div'); root.id = ROOT_ID; root.setAttribute('aria-hidden', 'true');
    var star = document.createElement('div'); star.className = 'uiw-three-kings-star'; root.appendChild(star);
        cv = document.createElement('canvas'); root.appendChild(cv); document.body.appendChild(root);
    cx = cv.getContext('2d'); resize();
  }
  function resize() { if (!cv) return; var dpr = Math.min(window.devicePixelRatio || 1, 1.5); cv.width = Math.floor(W() * dpr); cv.height = Math.floor(H() * dpr); if (cx) cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  var CFG = { colors: ["#f2c14e","#fff3b0","#ffffff"], count: 70, speed: [0.2, 0.5], size: [1, 2.4], sway: 0.3, meteor: false, dust: true };
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick() { return CFG.colors[(Math.random() * CFG.colors.length) | 0]; }
  var ST = [], DS = [], MT = null, nextMeteor = 2500;
  function initFx() { ST = []; DS = []; MT = null; for (var i = 0; i < CFG.count; i++) ST.push({ x: Math.random() * W(), y: Math.random() * H(), r: rnd(0.7, 1.9), ph: Math.random() * Math.PI * 2, f: rnd(0.6, 1.6), c: pick() }); if (CFG.dust) for (var j = 0; j < 34; j++) DS.push({ x: Math.random() * W(), y: Math.random() * H(), s: rnd(CFG.speed[0], CFG.speed[1]), r: rnd(CFG.size[0], CFG.size[1]), c: pick(), drift: Math.random() * Math.PI * 2 }); }
  function frameFx(t) { cx.clearRect(0, 0, W(), H()); for (var i = 0; i < ST.length; i++) { var s = ST[i]; cx.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(t * 0.001 * s.f + s.ph)); cx.fillStyle = s.c || '#ffffff'; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, Math.PI * 2); cx.fill(); } for (var j = 0; j < DS.length; j++) { var d = DS[j]; d.y += d.s; d.drift += 0.01; d.x += Math.sin(d.drift) * CFG.sway; if (d.y > H() + 6) { d.y = -6; d.x = Math.random() * W(); } cx.globalAlpha = 0.8; cx.fillStyle = d.c; cx.beginPath(); cx.arc(d.x, d.y, d.r, 0, Math.PI * 2); cx.fill(); } if (CFG.meteor) { if (!MT && t > nextMeteor) MT = { x: rnd(W() * 0.55, W() * 0.95), y: rnd(0, H() * 0.25), vx: -9, vy: 4.5, life: 1 }; if (MT) { var g = cx.createLinearGradient(MT.x, MT.y, MT.x - MT.vx * 7, MT.y - MT.vy * 7); g.addColorStop(0, 'rgba(255,255,255,' + (0.9 * MT.life) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); cx.strokeStyle = g; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(MT.x, MT.y); cx.lineTo(MT.x - MT.vx * 7, MT.y - MT.vy * 7); cx.stroke(); MT.x += MT.vx; MT.y += MT.vy; MT.life -= 0.02; if (MT.life <= 0 || MT.x < -80) { MT = null; nextMeteor = t + rnd(4000, 9000); } } } cx.globalAlpha = 1; }
  
  function frame(t) { if (!enabled || !cx) return; frameFx(t || 0); raf = requestAnimationFrame(frame); }
  function enable() { if (reducedMotion()) return; if (enabled) return; if (!document.body) { document.addEventListener('DOMContentLoaded', enable, { once: true }); return; } build(); enabled = true; var root = document.getElementById(ROOT_ID); if (root) root.style.display = ''; initFx(); if (!raf) raf = requestAnimationFrame(frame); }
  function disable() { enabled = false; if (raf) cancelAnimationFrame(raf); raf = 0; var root = document.getElementById(ROOT_ID); if (root) root.style.display = 'none'; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; } else if (enabled && !raf) { raf = requestAnimationFrame(frame); } });
  if (window.matchMedia) { var prm = window.matchMedia('(prefers-reduced-motion: reduce)'); var onPrmChange = function () { if (prm.matches) disable(); }; if (prm.addEventListener) prm.addEventListener('change', onPrmChange); else if (prm.addListener) prm.addListener(onPrmChange); }
  window.addEventListener('resize', function () { if (enabled) { resize(); initFx(); } });
  window.UIWThreeKings = { enable: enable, disable: disable, toggle: function () { if (enabled) disable(); else enable(); }, isEnabled: function () { return enabled; } };
  if (autoOk()) enable();
})();
