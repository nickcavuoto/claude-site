// Scroll-entrance reveals for [data-reveal] elements.
// Progressive enhancement: without JS (or with reduced motion / no IO support)
// nothing is hidden — elements simply render in place. JS applies .rv-wait
// before first paint, then an IntersectionObserver swaps it for .rv-in.
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  nodes.forEach(function (n) { n.classList.add('rv-wait'); });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.remove('rv-wait');
      e.target.classList.add('rv-in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  nodes.forEach(function (n) { io.observe(n); });

  var metrics = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
  var metricObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      metricObserver.unobserve(entry.target);
      var target = Number(entry.target.getAttribute('data-count'));
      var decimals = Number(entry.target.getAttribute('data-decimals') || 0);
      if (!Number.isFinite(target) || target < 0 || !Number.isInteger(decimals) || decimals < 0 || decimals > 2) return;
      var started = null;
      entry.target.textContent = (0).toFixed(decimals);
      function animateMetric(time) {
        if (started === null) started = time;
        var progress = Math.min(1, (time - started) / 1200);
        var eased = 1 - Math.pow(1 - progress, 3);
        entry.target.textContent = (target * eased).toFixed(decimals);
        if (progress < 1) window.requestAnimationFrame(animateMetric);
      }
      window.requestAnimationFrame(animateMetric);
    });
  }, { threshold: 0.45 });
  metrics.forEach(function (metric) { metricObserver.observe(metric); });
})();
