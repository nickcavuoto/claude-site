// Sitewide experience layer (owner design-elevation round two):
// scroll progress, header glass, command palette (Cmd/Ctrl+K), case-study
// scrollspy, count-up stats, cursor spotlight. Progressive enhancement:
// nothing here is required to read or use the site.
(function () {
  'use strict';
  var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- scroll progress hairline ----
  var bar = document.createElement('div');
  bar.className = 'sx-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  var ticking = false;
  function paintScroll() {
    ticking = false;
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, h.scrollTop / max) : 0) + ')';
    var header = document.querySelector('.site-header');
    if (header) header.classList.toggle('sx-scrolled', h.scrollTop > 8);
    if (nav) spy();
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(paintScroll); } }
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- command palette ----
  var ROUTES = [
    ['Home', '/'], ['Work With Nick', '/work-with-nick/'], ['The Emergency Room', '/emergency-room/'],
    ['Private 1:1 Advisory', '/private-advisory/'], ['Fractional Executive', '/fractional-executive/'],
    ['Shoulder to Shoulder', '/shoulder-to-shoulder/'], ['Results', '/results/'],
    ['About', '/about/'], ['Speaking', '/speaking/'], ['Second to None', '/second-to-none/'],
    ['Insights', '/insights/'], ['Bottleneck Score', '/owners-bottleneck-score/'],
    ['Media Inquiries', '/media-inquiries/'], ['Contact', '/contact/'],
    ['West Bay Pools case', '/results/west-bay-pools/'], ['BMI Imaging case', '/results/bmi-imaging/'],
    ['Abundant Mines case', '/results/abundant-mines/'], ['Glass Therapy case', '/results/glass-therapy/'],
    ['Honey Rock case', '/results/honey-rock/'], ['Lord Studio case', '/results/lord-studio/'],
    ['Paychex case', '/results/paychex/']
  ];
  var kbar = null, kinput = null, klist = null, kidx = 0, kmatches = ROUTES;
  function buildKbar() {
    kbar = document.createElement('div');
    kbar.className = 'sx-kbar';
    kbar.setAttribute('role', 'dialog');
    kbar.setAttribute('aria-label', 'Quick navigation');
    kbar.innerHTML = '<div class="panel"><input type="text" placeholder="Where to?" aria-label="Search pages"><ul></ul>' +
      '<div class="hint"><span><b>&#8593;&#8595;</b> navigate</span><span><b>&#8629;</b> open</span><span><b>esc</b> close</span></div></div>';
    document.body.appendChild(kbar);
    kinput = kbar.querySelector('input');
    klist = kbar.querySelector('ul');
    kinput.addEventListener('input', function () { kidx = 0; renderK(); });
    kinput.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); kidx = Math.min(kidx + 1, kmatches.length - 1); renderK(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); kidx = Math.max(kidx - 1, 0); renderK(); }
      else if (e.key === 'Enter' && kmatches[kidx]) { window.location.href = kmatches[kidx][1]; }
    });
    kbar.addEventListener('click', function (e) { if (e.target === kbar) closeK(); });
    renderK();
  }
  function renderK() {
    var q = (kinput.value || '').trim().toLowerCase();
    kmatches = ROUTES.filter(function (r) { return r[0].toLowerCase().indexOf(q) !== -1; });
    klist.innerHTML = kmatches.map(function (r, i) {
      return '<li class="' + (i === kidx ? 'on' : '') + '"><a href="' + r[1] + '"><span>' + r[0] + '</span><span class="k">' + r[1] + '</span></a></li>';
    }).join('');
  }
  function openK() { if (!kbar) buildKbar(); kbar.classList.add('open'); kinput.value = ''; kidx = 0; renderK(); kinput.focus(); }
  function closeK() { if (kbar) kbar.classList.remove('open'); }
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); (kbar && kbar.classList.contains('open')) ? closeK() : openK(); }
    else if (e.key === 'Escape') closeK();
  });

  // ---- case-study scrollspy nav (present only when markup exists) ----
  var nav = document.querySelector('.sx-casenav');
  var spyTargets = [];
  if (nav) {
    spyTargets = Array.prototype.map.call(nav.querySelectorAll('a[href^="#"]'), function (a) {
      return { a: a, el: document.getElementById(a.getAttribute('href').slice(1)) };
    }).filter(function (t) { return t.el; });
  }
  function spy() {
    var y = window.scrollY + 120;
    var current = null;
    spyTargets.forEach(function (t) { if (t.el.offsetTop <= y) current = t; });
    spyTargets.forEach(function (t) { t.a.classList.toggle('on', t === current); });
  }

  // ---- count-up stats (Anton numerals in case stat bands) ----
  if (!rm && 'IntersectionObserver' in window) {
    var nodes = Array.prototype.filter.call(
      document.querySelectorAll("div[style*='Anton']"),
      function (el) {
        if (el.children.length) return false;
        var t = (el.textContent || '').trim();
        return /^[+\-~$]?[\d.,]+\s?[A-Za-z%+]{0,4}$/.test(t) && /\d/.test(t);
      });
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        var full = (e.target.textContent || '').trim();
        var m = full.match(/^([+\-~$]?)([\d.,]+)(.*)$/);
        if (!m) return;
        var target = parseFloat(m[2].replace(/,/g, ''));
        var decimals = (m[2].split('.')[1] || '').length;
        var hasComma = m[2].indexOf(',') !== -1;
        var t0 = null;
        function frame(ts) {
          if (t0 === null) t0 = ts;
          var p = Math.min(1, (ts - t0) / 900);
          var eased = 1 - Math.pow(1 - p, 3);
          var v = (target * eased).toFixed(decimals);
          if (hasComma) v = Number(v).toLocaleString('en-US', { minimumFractionDigits: decimals });
          e.target.textContent = m[1] + v + m[3];
          if (p < 1) requestAnimationFrame(frame); else e.target.textContent = full;
        }
        requestAnimationFrame(frame);
      });
    }, { threshold: 0.4 });
    nodes.forEach(function (n) { cio.observe(n); });
  }

  // ---- cursor spotlight ----
  document.addEventListener('pointermove', function (e) {
    var card = e.target.closest && e.target.closest('.sx-spot');
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty('--sx-mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--sx-my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  paintScroll();
})();
