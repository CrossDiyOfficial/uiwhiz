/* UIWhiz Christmas overlay — garland lights + snow.
   Decorative only: aria-hidden, pointer-events none, no network requests.
   Auto-start rules (ALL must hold): no prefers-reduced-motion, no data-saver,
   hardwareConcurrency > 2, deviceMemory (when reported) > 2, viewport >= 1024px.
   Otherwise it stays OFF until explicitly enabled via window.UIWXmas.enable().
   prefers-reduced-motion wins over everything: enable() is then a no-op. */
(function () {
  'use strict';
  var STYLE_ID = 'uiw-xmas-style';
  var ROOT_ID = 'uiw-xmas-overlay';
  var enabled = false;
  var raf = 0;
  var flakes = [];
  var canvas = null;
  var ctx = null;

  var CSS = [
    '#' + ROOT_ID + ' { position: fixed; inset: 0; z-index: 9990; pointer-events: none; }',
    '#' + ROOT_ID + ' .uiw-xmas-garland { position: absolute; top: 0; left: 0; right: 0; height: 26px; display: flex; justify-content: space-around; }',
    '#' + ROOT_ID + ' .uiw-xmas-bulb { width: 9px; height: 13px; border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; margin-top: 5px; animation: uiw-xmas-glow 2.6s ease-in-out infinite; }',
    '#' + ROOT_ID + ' .uiw-xmas-bulb:nth-child(4n+1) { background: #e5484d; }',
    '#' + ROOT_ID + ' .uiw-xmas-bulb:nth-child(4n+2) { background: #f2c14e; animation-delay: .6s; }',
    '#' + ROOT_ID + ' .uiw-xmas-bulb:nth-child(4n+3) { background: #3fa34d; animation-delay: 1.2s; }',
    '#' + ROOT_ID + ' .uiw-xmas-bulb:nth-child(4n) { background: #6cb2ff; animation-delay: 1.8s; }',
    '@keyframes uiw-xmas-glow { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }',
    '#' + ROOT_ID + ' canvas { position: absolute; inset: 0; width: 100%; height: 100%; }'
  ].join('\n');

  function reducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function holidayMode() {
    var attr = document.documentElement && document.documentElement.getAttribute('data-holiday-mode');
    return attr || window.UIW_HOLIDAY_MODE || 'full';
  }
  function autoOk() {
    if (holidayMode() === 'off') return false;
    if (reducedMotion()) return false;
    if (navigator.connection && navigator.connection.saveData) return false;
    if (!navigator.hardwareConcurrency || navigator.hardwareConcurrency <= 2) return false;
    if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false;
    if (window.innerWidth < 1024) return false;
    return true;
  }
  function build() {
    if (document.getElementById(ROOT_ID)) return;
    var mode = holidayMode();
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
    var root = document.createElement('div');
    root.id = ROOT_ID;
    root.setAttribute('aria-hidden', 'true');
    if (mode === 'subtle') root.style.opacity = '0.45';
    var garland = document.createElement('div');
    garland.className = 'uiw-xmas-garland';
    var count = Math.max(8, Math.floor(window.innerWidth / 90));
    for (var i = 0; i < count; i++) {
      var bulb = document.createElement('span');
      bulb.className = 'uiw-xmas-bulb';
      garland.appendChild(bulb);
    }
    root.appendChild(garland);
    if (mode !== 'subtle') {
      canvas = document.createElement('canvas');
      root.appendChild(canvas);
    }
    document.body.appendChild(root);
    if (canvas) {
      ctx = canvas.getContext('2d');
      resize();
      seed();
    }
  }
  function resize() {
    if (!canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
  }
  function seed() {
    flakes = [];
    var n = 80;
    for (var i = 0; i < n; i++) {
      flakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1 + Math.random() * 2.2,
        s: 0.4 + Math.random() * 0.9,
        drift: Math.random() * Math.PI * 2
      });
    }
  }
  function frame() {
    if (!enabled || !ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.s;
      f.drift += 0.008;
      f.x += Math.sin(f.drift) * 0.4;
      if (f.y > window.innerHeight + 4) { f.y = -4; f.x = Math.random() * window.innerWidth; }
      ctx.beginPath();
      ctx.arc(f.x * dpr, f.y * dpr, f.r * dpr, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }
  function enable() {
    if (reducedMotion()) return; // reduced motion always wins
    if (enabled) return;
    if (!document.body) { // loaded from <head>: wait for the body to exist
      document.addEventListener('DOMContentLoaded', enable, { once: true });
      return;
    }
    build();
    enabled = true;
    document.getElementById(ROOT_ID).style.display = '';
    if (ctx && !raf) raf = requestAnimationFrame(frame);
  }
  function disable() {
    enabled = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    var root = document.getElementById(ROOT_ID);
    if (root) root.style.display = 'none';
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    } else if (enabled && ctx && !raf) {
      raf = requestAnimationFrame(frame);
    }
  });
  if (window.matchMedia) {
    var prm = window.matchMedia('(prefers-reduced-motion: reduce)');
    var onPrmChange = function () { if (prm.matches) disable(); };
    if (prm.addEventListener) prm.addEventListener('change', onPrmChange);
    else if (prm.addListener) prm.addListener(onPrmChange);
  }
  window.addEventListener('resize', function () { if (enabled) { resize(); seed(); } });

  window.UIWXmas = {
    enable: enable,
    disable: disable,
    toggle: function () { if (enabled) disable(); else enable(); },
    isEnabled: function () { return enabled; }
  };
  if (autoOk()) enable();
})();
