// NCMotion — shared GSAP/Lenis motion engine for nickcavuoto.com
// Lenis smooth scroll, ring cursor, SplitText hero reveals, odometer preloader, tile-wipe transitions.
// Idempotent via window guards so pages with their own engine (About) can coexist.
(function () {
  var tries = 0;
  function boot() {
    if (!(window.gsap && window.Lenis)) {
      if (tries++ < 120) return void setTimeout(boot, 100);
      return;
    }
    var g = window.gsap;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.getElementById('nc-lenis-css')) {
      var st = document.createElement('style');
      st.id = 'nc-lenis-css';
      st.textContent = 'html.lenis,html.lenis body{height:auto}.lenis.lenis-smooth{scroll-behavior:auto !important}.lenis.lenis-smooth [data-lenis-prevent]{overscroll-behavior:contain}.lenis.lenis-stopped{overflow:hidden}';
      document.head.appendChild(st);
    }

    // ---- Odometer preloader (first visit this session) ----
    var firstVisit = false;
    try { firstVisit = !sessionStorage.getItem('nc_visited'); } catch (e) {}
    if (firstVisit && !reduce && !window.__ncOdo) {
      window.__ncOdo = true;
      var pre = document.createElement('div');
      pre.setAttribute('aria-hidden', 'true');
      pre.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#0A121C;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;';
      pre.innerHTML = '<div style="font:600 11px \'PP Neue Montreal\',sans-serif;letter-spacing:0.3em;text-transform:uppercase;color:#7A8492;">Loading</div>' +
        '<div id="nc-odo" style="font-family:\'Anton\',sans-serif;font-size:clamp(64px,12vw,140px);line-height:1;color:#EAEEF5;">0</div>';
      document.body.appendChild(pre);
      var num = pre.querySelector('#nc-odo');
      var o = { v: 0 };
      g.to(o, {
        v: 100, duration: 1.6, ease: 'power2.inOut',
        onUpdate: function () { num.textContent = Math.round(o.v); },
        onComplete: function () {
          g.to(pre, {
            yPercent: -100, duration: 0.8, ease: 'power3.inOut', delay: 0.15,
            onComplete: function () { pre.remove(); },
          });
        },
      });
    }

    // ---- Tile-wipe page transitions ----
    function tileGrid(color) {
      var wrap = document.createElement('div');
      wrap.setAttribute('aria-hidden', 'true');
      wrap.style.cssText = 'position:fixed;inset:0;z-index:99998;display:grid;grid-template-columns:repeat(10,1fr);grid-template-rows:repeat(3,1fr);pointer-events:none;';
      for (var i = 0; i < 30; i++) {
        var t = document.createElement('div');
        t.style.cssText = 'background:' + color + ';transform:scale(0,1.02);transform-origin:left center;';
        wrap.appendChild(t);
      }
      document.body.appendChild(wrap);
      return wrap;
    }
    // Wipe-in: reveal the page if we arrived via an internal wipe
    var arrived = false;
    try { arrived = sessionStorage.getItem('nc_wipe') === '1'; sessionStorage.removeItem('nc_wipe'); } catch (e) {}
    if (arrived && !reduce) {
      var inWrap = tileGrid('#0E1826');
      Array.prototype.forEach.call(inWrap.children, function (t) { t.style.transform = 'scale(1,1.02)'; t.style.transformOrigin = 'right center'; });
      g.to(inWrap.children, {
        scaleX: 0, duration: 0.6, ease: 'power3.inOut', stagger: 0.012, delay: 0.1,
        onComplete: function () { inWrap.remove(); },
      });
    }
    // Wipe-out: intercept internal navigations
    if (!window.__ncWipeBound) {
      window.__ncWipeBound = true;
      document.addEventListener('click', function (e) {
        if (reduce || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        var a = e.target && e.target.closest && e.target.closest('a[href]');
        if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
        var href = a.getAttribute('href');
        if (!href || href.charAt(0) === '#' || /^[a-z]+:/i.test(href) && href.indexOf(location.origin) !== 0) return;
        if (!/\.dc\.html/.test(href) && !/\.html/.test(href)) return;
        e.preventDefault();
        var outWrap = tileGrid('#0E1826');
        g.to(outWrap.children, {
          scaleX: 1, duration: 0.5, ease: 'power3.inOut', stagger: 0.012,
          onComplete: function () {
            try { sessionStorage.setItem('nc_wipe', '1'); } catch (err) {}
            location.href = href;
          },
        });
      }, true);
    }

    // ---- Smooth scroll ----
    if (!window.__ncLenis && !reduce) {
      var lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 1 });
      window.__ncLenis = lenis;
      if (window.ScrollTrigger) lenis.on('scroll', window.ScrollTrigger.update);
      var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }

    // ---- Ring cursor ----
    var fine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!window.__ncRing && fine && !reduce) {
      var ring = document.createElement('div');
      ring.setAttribute('aria-hidden', 'true');
      ring.style.cssText = 'position:fixed;top:0;left:0;width:30px;height:30px;margin:-15px 0 0 -15px;border:1px solid rgba(234,238,245,0.55);border-radius:50%;pointer-events:none;z-index:9999;opacity:0;will-change:transform;';
      document.body.appendChild(ring);
      window.__ncRing = ring;
      var xTo = g.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
      var yTo = g.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });
      var on = false, scaleState = 1;
      window.addEventListener('mousemove', function (e) {
        xTo(e.clientX); yTo(e.clientY);
        if (!on) { on = true; g.to(ring, { opacity: 1, duration: 0.4 }); }
        var over = e.target && e.target.closest && e.target.closest('a,button');
        var want = over ? 2.1 : 1;
        if (want !== scaleState) {
          scaleState = want;
          g.to(ring, { scale: want, borderColor: over ? 'rgba(234,238,245,0.9)' : 'rgba(234,238,245,0.55)', duration: 0.4, ease: 'power3.out' });
        }
      }, { passive: true });
      document.addEventListener('mouseleave', function () { on = false; g.to(ring, { opacity: 0, duration: 0.3 }); });
    }

    // ---- Scrubbed parallax on [data-parallax] backgrounds ----
    if (window.ScrollTrigger && !reduce) {
      Array.prototype.forEach.call(document.querySelectorAll('[data-parallax]'), function (el) {
        if (el.__ncPar) return;
        el.__ncPar = true;
        g.fromTo(el, { yPercent: -5 }, {
          yPercent: 5, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }

    // ---- Masked char reveal on [data-split] headlines ----
    var splitRecords = [];
    var runSplit = function () {
      if (!window.SplitText || reduce) return;
      Array.prototype.forEach.call(document.querySelectorAll('[data-split]'), function (h) {
        if (h.__ncSplit) return;
        h.__ncSplit = true;
        try {
          var split = new window.SplitText(h, { type: 'lines,chars', mask: 'lines' });
          var rec = { el: h, chars: split.chars, tween: null };
          var build = function (delay) {
            var cfg = { yPercent: 115, duration: 1.2, ease: 'power3.out', stagger: 0.015 };
            if (window.ScrollTrigger && rec.el.getBoundingClientRect().top > window.innerHeight * 0.85) {
              cfg.scrollTrigger = { trigger: rec.el, start: 'top 88%' };
            } else if (delay) {
              cfg.delay = delay;
            }
            rec.tween = g.from(rec.chars, cfg);
          };
          rec.build = build;
          build(firstVisit ? 1.7 : 0);
          splitRecords.push(rec);
        } catch (err) { /* headline stays static */ }
      });
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    };
    // Heal: React re-renders can kill a reveal tween's ScrollTrigger, leaving chars
    // frozen inside their clip masks. Re-arm dead tweens; final pass forces end state.
    var healSplits = function (final) {
      splitRecords.forEach(function (rec) {
        var t = rec.tween;
        var pending = t && t.progress() < 1;
        if (!pending) return;
        var stDead = t.scrollTrigger && window.ScrollTrigger &&
          window.ScrollTrigger.getAll().indexOf(t.scrollTrigger) === -1;
        var timeDead = !t.scrollTrigger && !t.isActive() && t.progress() === 0 && t.time() === 0 && final;
        if (stDead || timeDead) {
          try { t.kill(); } catch (err) {}
          if (final) {
            g.set(rec.chars, { yPercent: 0, clearProps: 'transform' });
          } else {
            rec.build(0);
          }
        }
      });
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(runSplit); else runSplit();
    setTimeout(runSplit, 2400);
    setTimeout(function () { healSplits(false); }, 2600);
    setTimeout(function () { healSplits(false); }, 4200);
    // Last-resort failsafe: nothing may stay clipped
    setTimeout(function () {
      splitRecords.forEach(function (rec) {
        var t = rec.tween;
        var stDead = t && t.scrollTrigger && window.ScrollTrigger &&
          window.ScrollTrigger.getAll().indexOf(t.scrollTrigger) === -1;
        var noTrigger = t && !t.scrollTrigger && t.progress() < 1 && !t.isActive();
        if (stDead || noTrigger) {
          try { t.kill(); } catch (err) {}
          g.set(rec.chars, { yPercent: 0, clearProps: 'transform' });
        }
      });
    }, 8000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

// ---- Overlay menu for static-header pages ----
(function () {
  if (window.__ncMenuBound) return;
  window.__ncMenuBound = true;
  function setMenu(open) {
    var m = document.getElementById('nc-menu');
    if (!m) return;
    m.style.transform = open ? 'translateY(0)' : 'translateY(-100%)';
    m.style.opacity = open ? '1' : '0';
    m.style.pointerEvents = open ? 'auto' : 'none';
    m.setAttribute('aria-hidden', open ? 'false' : 'true');
  }
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-menu-toggle],[data-menu-close]') : null;
    if (!t) return;
    e.preventDefault();
    if (t.hasAttribute('data-menu-close')) return setMenu(false);
    var m = document.getElementById('nc-menu');
    setMenu(!(m && m.style.pointerEvents === 'auto'));
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
})();
