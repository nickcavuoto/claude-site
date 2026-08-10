(function () {
  'use strict';
  if (window.__ncConversionDock) return;
  window.__ncConversionDock = true;

  /* CONVERSION_DOCK_ENGINE_START */
  var DOCK_CONFIGS = {
    discovery: {
      mode: 'discovery', threshold: 0.30,
      eyebrow: 'A clearer next step', message: 'Not sure where to start?',
      label: 'Find your next move', href: '/work-with-nick/'
    },
    case: {
      mode: 'case', threshold: 0.28,
      eyebrow: 'After this case', message: 'See what this could unlock for you',
      label: 'Talk with Nick', href: 'https://calendly.com/nickcavuoto/15min'
    },
    offer: {
      mode: 'offer', threshold: 0.24,
      eyebrow: 'A direct conversation', message: 'Talk through whether this fits',
      label: 'Book 15 minutes', href: 'https://calendly.com/nickcavuoto/15min'
    }
  };

  var DISCOVERY_ROUTES = ['/', '/about/', '/results/', '/insights/', '/speaking/', '/second-to-none/'];
  var OFFER_ROUTES = ['/work-with-nick/', '/owners-bottleneck-score/', '/emergency-room/', '/private-advisory/', '/fractional-executive/', '/shoulder-to-shoulder/'];
  var CASE_ROUTES = ['/results/west-bay-pools/', '/results/bmi-imaging/', '/results/abundant-mines/', '/results/glass-therapy/', '/results/honey-rock/', '/results/lord-studio/', '/results/paychex/'];

  function resolveDockConfig(pathname) {
    if (CASE_ROUTES.indexOf(pathname) !== -1) return DOCK_CONFIGS.case;
    if (OFFER_ROUTES.indexOf(pathname) !== -1) return DOCK_CONFIGS.offer;
    if (DISCOVERY_ROUTES.indexOf(pathname) !== -1) return DOCK_CONFIGS.discovery;
    return null;
  }

  function shouldRevealDock(config, state) {
    return Boolean(config && (state.markerReached || state.progress >= config.threshold));
  }
  /* CONVERSION_DOCK_ENGINE_END */

  var config = resolveDockConfig(window.location.pathname);
  if (!config || !document.body) return;

  var dockState = { visible: false, compact: false, suppressed: false, dismissed: false, markerReached: false };
  var dock = document.createElement('aside');
  var action = null;
  var revealTimer = null;
  var revealed = false;
  var revealScrollTop = 0;
  var revealTime = 0;
  var suppression = { menu: false, lens: false, footer: false, content: false };
  var lastDockBounds = null;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  dock.className = 'sx-dock';
  dock.hidden = true;
  dock.setAttribute('data-sx-dock', '');
  dock.setAttribute('aria-label', 'Next step');
  dock.innerHTML = '<div class="sx-dock-copy"><span class="sx-dock-eyebrow">' + config.eyebrow + '</span><p>' + config.message + '</p></div>';
  if (reducedMotion) dock.style.transitionDuration = '1ms';

  if (config.mode === 'discovery') {
    action = document.createElement('button');
    action.type = 'button';
    action.textContent = config.label;
  } else {
    action = document.createElement('a');
    action.href = config.href;
    action.target = '_blank';
    action.rel = 'noopener';
    action.textContent = config.label;
  }
  action.className = 'sx-dock-action';
  action.setAttribute('data-sx-dock-action', '');
  dock.appendChild(action);

  var dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.className = 'sx-dock-dismiss';
  dismiss.setAttribute('data-sx-dock-dismiss', '');
  dismiss.setAttribute('aria-label', 'Dismiss this prompt');
  dismiss.innerHTML = '<span aria-hidden="true">&times;</span>';
  dock.appendChild(dismiss);
  document.body.appendChild(dock);

  function setDockState(name, value) {
    dockState[name] = value;
    dock.hidden = !dockState.visible || dockState.suppressed || dockState.dismissed;
    dock.classList.toggle('is-expanded', dockState.visible && !dockState.compact);
    dock.classList.toggle('is-compact', dockState.visible && dockState.compact);
  }

  function emitDockEvent(event, actionName) {
    window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: event, route: window.location.pathname, mode: config.mode, action: actionName || ''
    }}));
  }

  function setSuppression(reason, value) {
    suppression[reason] = value;
    setDockState('suppressed', suppression.menu || suppression.lens || suppression.footer || suppression.content);
  }

  function protectedContentOverlapsDock() {
    if (config.mode !== 'case') return false;
    var measuredBounds = dock.getBoundingClientRect();
    if (measuredBounds.width && measuredBounds.height) {
      lastDockBounds = {
        top: measuredBounds.top, right: measuredBounds.right,
        bottom: measuredBounds.bottom, left: measuredBounds.left
      };
    }
    var dockBounds = lastDockBounds || {
      top: window.innerHeight - 168,
      right: window.innerWidth - 14,
      bottom: window.innerHeight - 14,
      left: window.innerWidth > 620 ? window.innerWidth - 448 : 14
    };
    var protectedTargets = document.querySelectorAll('.case-evidence, .case-quote, .case-close, [data-accordion], [data-agents]');
    return Array.prototype.some.call(protectedTargets, function (target) {
      var bounds = target.getBoundingClientRect();
      return bounds.right > dockBounds.left && bounds.left < dockBounds.right &&
        bounds.bottom > dockBounds.top && bounds.top < dockBounds.bottom;
    });
  }

  function compactDock() {
    if (!dockState.visible || dockState.compact) return;
    setDockState('compact', true);
    emitDockEvent('dock-compact');
  }

  function revealDock() {
    if (revealed || dockState.dismissed) return;
    revealed = true;
    revealScrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    revealTime = Date.now();
    setDockState('visible', true);
    emitDockEvent('dock-reveal');
    revealTimer = window.setTimeout(compactDock, 6000);
  }

  function progress() {
    var root = document.documentElement;
    var max = root.scrollHeight - root.clientHeight;
    return max > 0 ? root.scrollTop / max : 0;
  }

  function updateFromScroll() {
    var top = window.scrollY || document.documentElement.scrollTop || 0;
    if (!revealed && top > 32 && shouldRevealDock(config, { markerReached: dockState.markerReached, progress: progress() })) revealDock();
    setSuppression('content', protectedContentOverlapsDock());
    if (revealed && Date.now() - revealTime > 300 && Math.abs(top - revealScrollTop) > 32) {
      if (revealTimer) { window.clearTimeout(revealTimer); revealTimer = null; }
      compactDock();
    }
  }

  try {
    if (window.sessionStorage.getItem('ncDockDismissed') === '1') setDockState('dismissed', true);
  } catch (error) {}

  dismiss.addEventListener('click', function () {
    if (revealTimer) window.clearTimeout(revealTimer);
    setDockState('dismissed', true);
    try { window.sessionStorage.setItem('ncDockDismissed', '1'); } catch (error) {}
    emitDockEvent('dock-dismiss');
  });

  action.addEventListener('click', function (event) {
    if (config.mode === 'discovery') {
      event.preventDefault();
      emitDockEvent('dock-action', 'strategic-lens');
      window.dispatchEvent(new CustomEvent('nc:lens-request-open', { detail: { returnFocus: action } }));
    } else {
      emitDockEvent('dock-action', 'calendly');
    }
  });

  window.addEventListener('nc:menu-open', function () { setSuppression('menu', true); });
  window.addEventListener('nc:menu-close', function () { setSuppression('menu', false); });
  window.addEventListener('nc:lens-open', function () { setSuppression('lens', true); });
  window.addEventListener('nc:lens-close', function () { setSuppression('lens', false); });

  var marker = document.querySelector('[data-dock-trigger]');
  var footer = document.querySelector('.site-footer');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === marker) {
          if (entry.isIntersecting) {
            setDockState('markerReached', true);
            updateFromScroll();
          }
        }
        if (entry.target === footer) setSuppression('footer', entry.isIntersecting);
      });
    }, { threshold: 0.15 });
    if (marker) observer.observe(marker);
    if (footer) observer.observe(footer);
  }

  if (!marker || !('IntersectionObserver' in window)) {
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    updateFromScroll();
  } else {
    window.addEventListener('scroll', updateFromScroll, { passive: true });
  }
  window.addEventListener('resize', updateFromScroll);
})();
