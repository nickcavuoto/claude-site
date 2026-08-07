// Scroll-entrance reveals for [data-reveal] elements.
// Progressive enhancement: without JS (or with reduced motion / no IO support)
// nothing is hidden — elements simply render in place. JS applies .rv-wait
// before first paint, then an IntersectionObserver swaps it for .rv-in.
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (!nodes.length) return;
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
})();
