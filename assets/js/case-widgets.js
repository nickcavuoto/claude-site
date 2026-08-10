// Case-study widgets: scroll reveals, quote carousel, inventory accordion,
// AI-agent day selector. Restores the original /results/ interactivity
// (decision #26) with plain JS. Progressive enhancement: without JS the
// first quote, all accordion rows, and the default agent are visible.
(function () {
  'use strict';

  function json(id) {
    var el = document.getElementById(id);
    if (!el) return null;
    try { return JSON.parse(el.textContent); } catch (e) { return null; }
  }

  // ---- scroll reveals (same curve as the original runtime) ----
  if ('IntersectionObserver' in window &&
      !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    nodes.forEach(function (n) {
      n.style.opacity = '0';
      n.style.transform = 'translateY(20px)';
      n.style.transition = 'opacity .8s cubic-bezier(.2,.65,.2,1), transform .8s cubic-bezier(.2,.65,.2,1)';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.style.transitionDelay = (parseFloat(el.getAttribute('data-delay') || '0')) + 'ms';
        el.style.opacity = '1';
        el.style.transform = 'none';
        io.unobserve(el);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    nodes.forEach(function (n) { io.observe(n); });
  }

  // ---- quote carousel (one per page) ----
  var quotes = json('cw-quotes');
  if (quotes && quotes.length) {
    var qEl = document.querySelector('[data-cq-q]');
    var cEl = document.querySelector('[data-cq-c]');
    var nEl = document.querySelector('[data-cq-n]');
    var idx = 0;
    function paintQ() {
      if (qEl) qEl.textContent = quotes[idx].q;
      if (cEl) cEl.textContent = quotes[idx].c;
      if (nEl) nEl.textContent = (idx + 1) + ' / ' + quotes.length;
    }
    var prev = document.querySelector('[data-cq-prev]');
    var next = document.querySelector('[data-cq-next]');
    if (prev) prev.addEventListener('click', function () { idx = (idx - 1 + quotes.length) % quotes.length; paintQ(); });
    if (next) next.addEventListener('click', function () { idx = (idx + 1) % quotes.length; paintQ(); });
    paintQ();
  }

  // ---- inventory accordion (one open at a time; first open) ----
  var acc = document.querySelector('[data-accordion]');
  if (acc) {
    var rows = Array.prototype.slice.call(acc.querySelectorAll('[data-acc-row]'));
    function setOpen(openIdx) {
      rows.forEach(function (row, i) {
        var open = i === openIdx;
        var btn = row.querySelector('button');
        var panel = row.querySelector('[data-acc-panel]');
        var num = row.querySelector('[data-acc-num]');
        var chev = row.querySelector('[data-acc-chev]');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        panel.style.maxHeight = open ? panel.scrollHeight + 'px' : '0px';
        panel.style.opacity = open ? '1' : '0';
        if (num) num.style.color = open ? 'var(--accent,#1F8A5B)' : '#7A8492';
        if (chev) chev.style.transform = open ? 'rotate(45deg)' : 'none';
      });
    }
    rows.forEach(function (row, i) {
      row.querySelector('button').addEventListener('click', function () {
        var isOpen = row.querySelector('button').getAttribute('aria-expanded') === 'true';
        setOpen(isOpen ? -1 : i);
      });
    });
    setOpen(0);
  }

  // ---- AI agent day selector ----
  var agents = json('cw-agents');
  if (agents && agents.length) {
    var wrap = document.querySelector('[data-agents]');
    var aIdx = 1 < agents.length ? 1 : 0;
    function paintA() {
      var a = agents[aIdx];
      var set = function (sel, val) { var el = wrap.querySelector(sel); if (el) el.textContent = val; };
      set('[data-ag-time]', a.time);
      set('[data-ag-kind]', a.kind);
      set('[data-ag-name]', a.name);
      set('[data-ag-desc]', a.desc);
      set('[data-ag-receipt]', a.receipt);
      Array.prototype.forEach.call(wrap.querySelectorAll('[data-ag-tab]'), function (tab, i) {
        var on = i === aIdx;
        var labels = tab.querySelectorAll('span');
        tab.style.opacity = on ? '1' : '.55';
        var dot = tab.querySelector('[data-ag-dot]');
        if (dot) dot.style.background = on ? 'var(--accent,#1F8A5B)' : 'rgba(234,238,245,0.28)';
      });
    }
    if (wrap) {
      Array.prototype.forEach.call(wrap.querySelectorAll('[data-ag-tab]'), function (tab, i) {
        tab.addEventListener('click', function () { aIdx = i; paintA(); });
      });
      var ap = wrap.querySelector('[data-ag-prev]');
      var an = wrap.querySelector('[data-ag-next]');
      if (ap) ap.addEventListener('click', function () { aIdx = (aIdx - 1 + agents.length) % agents.length; paintA(); });
      if (an) an.addEventListener('click', function () { aIdx = (aIdx + 1) % agents.length; paintA(); });
      paintA();
    }
  }
})();
