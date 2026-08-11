// Overlay menu state machine — the one implementation for every route (brief §6.4).
// Contract: opener [data-menu-toggle aria-controls=nc-menu], overlay #nc-menu, a
// [data-menu-close] inside. Closed -> hidden+inert, openers aria-expanded=false.
// Open -> background (header/main/footer/skip link) inert, body scroll locked, focus
// moves to the close control, Tab is contained, Escape closes, focus returns to opener.
//
// The DCLogic runtime re-renders body content after load and may replace the menu
// node (dropping boolean attributes), so the node is resolved live on every
// operation and the closed baseline is re-enforced whenever the DOM changes.
(function () {
  'use strict';
  if (window.__ncMenuMachine) return;
  window.__ncMenuMachine = true;

  var OPEN_MS = 240, CLOSE_MS = 160;
  var isOpen = false, opener = null, closing = null, closingGeneration = 0, closeGeneration = 0, scrollY = 0;

  function getMenu() { return document.getElementById('nc-menu'); }
  function reduced() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function background() {
    return Array.prototype.slice.call(
      document.querySelectorAll('header, main, footer, .skip-link'));
  }
  function focusables(m) {
    return Array.prototype.filter.call(
      m.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'),
      function (el) { return el.getClientRects().length > 0; });
  }
  function setDur(m, ms) {
    m.style.transitionDuration = reduced() ? '0ms' : ms + 'ms, ' + ms + 'ms';
  }
  function enforceClosed(m) {
    m.hidden = true;
    m.inert = true;
    m.setAttribute('aria-hidden', 'true');
    m.style.transform = 'translateY(-100%)';
    m.style.opacity = '0';
    m.style.pointerEvents = 'none';
  }
  function lockScroll() {
    scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    document.body.style.position = 'fixed';
    document.body.style.top = -scrollY + 'px';
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
  }
  function unlockScroll() {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    window.scrollTo(0, scrollY);
  }
  function setExpanded(val) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-menu-toggle]'), function (t) {
      t.setAttribute('aria-expanded', val ? 'true' : 'false');
    });
  }

  function open(fromEl) {
    var m = getMenu();
    if (isOpen || !m) return;
    var cancelledGeneration = 0;
    if (closing) {
      clearTimeout(closing);
      closing = null;
      cancelledGeneration = closingGeneration;
      closingGeneration = 0;
    }
    window.dispatchEvent(new CustomEvent('nc:menu-request-open'));
    if (cancelledGeneration) {
      window.dispatchEvent(new CustomEvent('nc:menu-close-cancelled', { detail: { generation: cancelledGeneration } }));
    }
    isOpen = true;
    opener = fromEl || document.querySelector('[data-menu-toggle]');
    m.hidden = false;
    m.inert = false;
    m.removeAttribute('aria-hidden');
    void m.offsetHeight; // commit hidden->visible before animating
    setDur(m, OPEN_MS);
    m.style.transform = 'translateY(0)';
    m.style.opacity = '1';
    m.style.pointerEvents = 'auto';
    m.style.overscrollBehavior = 'contain';
    background().forEach(function (el) { el.inert = true; });
    lockScroll();
    setExpanded(true);
    window.dispatchEvent(new CustomEvent('nc:menu-open'));
    var close = m.querySelector('[data-menu-close]') || focusables(m)[0];
    if (close) close.focus();
    document.addEventListener('keydown', onKeydown, true);
  }

  function close() {
    var m = getMenu();
    if (!isOpen) return;
    isOpen = false;
    document.removeEventListener('keydown', onKeydown, true);
    background().forEach(function (el) { el.inert = false; });
    unlockScroll();
    setExpanded(false);
    window.dispatchEvent(new CustomEvent('nc:menu-close'));
    // Restore focus BEFORE hiding — never hide an element that contains focus.
    if (opener && document.contains(opener)) opener.focus();
    if (!m) return;
    setDur(m, CLOSE_MS);
    m.style.transform = 'translateY(-100%)';
    m.style.opacity = '0';
    m.style.pointerEvents = 'none';
    m.setAttribute('aria-hidden', 'true');
    var wait = reduced() ? 0 : CLOSE_MS;
    var generation = ++closeGeneration;
    closingGeneration = generation;
    closing = setTimeout(function () {
      var mm = getMenu();
      if (mm && !isOpen && closingGeneration === generation) {
        enforceClosed(mm);
        window.dispatchEvent(new CustomEvent('nc:menu-closed', { detail: { generation: generation } }));
      }
      if (closingGeneration === generation) {
        closing = null;
        closingGeneration = 0;
      }
    }, wait);
  }

  function onKeydown(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    var m = getMenu();
    if (!m) return;
    var f = focusables(m);
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !m.contains(document.activeElement))) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !m.contains(document.activeElement))) {
      e.preventDefault(); first.focus();
    }
  }

  function boot() {
    var m = getMenu();
    if (m) enforceClosed(m);
    setExpanded(false);
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-menu-toggle], [data-menu-close]') : null;
      if (!t) return;
      e.preventDefault();
      if (t.hasAttribute('data-menu-close') || isOpen) close(); else open(t);
    });
    // DCLogic may replace the menu node during/after its render: keep the
    // closed contract on whatever node currently holds the id.
    var mo = new MutationObserver(function () {
      if (isOpen) return;
      var mm = getMenu();
      if (mm && !mm.hidden) enforceClosed(mm);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('pageshow', function (ev) {
      if (ev.persisted) { isOpen = true; close(); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
