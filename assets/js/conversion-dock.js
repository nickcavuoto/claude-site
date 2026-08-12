(function () {
  'use strict';
  if (window.__ncConversionDock) return;
  window.__ncConversionDock = true;

  /* CONVERSION_DOCK_ENGINE_START */
  var DOCK_REVEAL_THRESHOLDS = {
    '/': 0.30, '/about/': 0.30, '/results/': 0.30, '/insights/': 0.30,
    '/speaking/': 0.30, '/second-to-none/': 0.30, '/media-inquiries/': 0.30,
    '/work-with-nick/': 0.24, '/owners-bottleneck-score/': 0.24,
    '/emergency-room/': 0.24, '/private-advisory/': 0.24,
    '/fractional-executive/': 0.24, '/shoulder-to-shoulder/': 0.24,
    '/results/west-bay-pools/': 0.28, '/results/bmi-imaging/': 0.28,
    '/results/abundant-mines/': 0.28, '/results/paychex/': 0.28,
    '/results/glass-therapy/': 0.28, '/results/honey-rock/': 0.28,
    '/results/lord-studio/': 0.28
  };

  function resolveDockRouteContext(pathname) {
    return window.NCRouteContext && window.NCRouteContext.resolve(pathname);
  }

  function resolveDockConfig(pathname) {
    var context = resolveDockRouteContext(pathname);
    return context ? context.dock : null;
  }

  function dockRevealThreshold(pathname) {
    return DOCK_REVEAL_THRESHOLDS[pathname] === undefined ? 0.30 : DOCK_REVEAL_THRESHOLDS[pathname];
  }

  function isCaseDockRoute(context) {
    return Boolean(context && context.family === 'case');
  }

  function dockProtectedContentSelector(context) {
    var selectors = ['[data-dock-protect]'];
    if (isCaseDockRoute(context)) {
      selectors.push('.case-evidence', '.case-quote', '.case-close', '[data-accordion]', '[data-agents]');
    }
    return selectors.join(', ');
  }

  function protectedContentOverlapsDockBounds(targets, dockBounds) {
    if (!targets || !dockBounds) return false;
    return Array.prototype.some.call(targets, function (target) {
      var bounds = target.getBoundingClientRect();
      return bounds.right > dockBounds.left && bounds.left < dockBounds.right &&
        bounds.bottom > dockBounds.top && bounds.top < dockBounds.bottom;
    });
  }

  function shouldRevealDock(config, state, threshold) {
    return Boolean(config && (state.markerReached || state.progress >= (threshold === undefined ? 0.30 : threshold)));
  }

  function reconcileDockFooter(state, bounds, viewportHeight) {
    var intersecting = Boolean(bounds && bounds.bottom > 0 && bounds.top < viewportHeight);
    updateDockLifecycle(state, 'suppress', { reason: 'footer', value: intersecting });
    return intersecting;
  }

  function shouldRevealDockNow(config, state, position, threshold) {
    return Boolean(!state.suppression.footer && position.top > 32 && shouldRevealDock(config, {
      markerReached: state.markerReached,
      progress: position.progress
    }, threshold));
  }

  function isExternalDockDestination(href) {
    return /^https?:\/\//i.test(href || '');
  }

  function activateDockAnchor(config, doc, locationLike) {
    if (!config || config.action !== 'anchor' || !/^#[A-Za-z][\w:.-]*$/.test(config.href || '')) return false;
    var target = doc && doc.getElementById ? doc.getElementById(config.href.slice(1)) : null;
    if (!target) return false;
    if (locationLike && locationLike.hash !== config.href) locationLike.hash = config.href;
    if (target.scrollIntoView) target.scrollIntoView({ block: 'start' });
    return true;
  }

  function registerDockOverlaySuppression(eventTarget, setSuppression) {
    [
      ['nc:menu-request-open', 'menu', true], ['nc:menu-open', 'menu', true], ['nc:menu-closed', 'menu', false],
      ['nc:lens-request-open', 'lens', true], ['nc:lens-request-cancel', 'lens', false], ['nc:lens-open', 'lens', true], ['nc:lens-close', 'lens', false],
      ['nc:quicknav-request-open', 'quicknav', true], ['nc:quicknav-request-cancel', 'quicknav', false], ['nc:quicknav-open', 'quicknav', true], ['nc:quicknav-close', 'quicknav', false]
    ].forEach(function (binding) {
      eventTarget.addEventListener(binding[0], function () { setSuppression(binding[1], binding[2]); });
    });
  }

  function registerDockGeometryRefresh(eventTarget, pathname, refresh) {
    if (pathname !== '/results/' || !eventTarget || typeof eventTarget.addEventListener !== 'function' || typeof refresh !== 'function') return false;
    eventTarget.addEventListener('nc:experience', function (event) {
      var detail = event && event.detail;
      if (!detail || detail.event !== 'results_filter' || detail.route !== pathname || detail.mode !== 'results') return;
      refresh();
    });
    return true;
  }

  function createDockContentSuppressionState() {
    return { geometry: false, focus: false };
  }

  function setDockContentSuppression(state, source, value) {
    if (source === 'geometry' || source === 'focus') state[source] = Boolean(value);
    return Boolean(state.geometry || state.focus);
  }

  function isDockFocusProtectedTarget(target) {
    return Boolean(target && target.closest && target.closest('form, [data-dock-protect]'));
  }

  var DOCK_SUPPRESSION_REASONS = ['menu', 'lens', 'quicknav', 'footer', 'content'];

  function createDockLifecycleState() {
    return {
      visible: false, compact: false, dismissed: false, suppressed: false, markerReached: false,
      suppression: { menu: false, lens: false, quicknav: false, footer: false, content: false }
    };
  }

  function updateDockLifecycle(state, event, detail) {
    detail = detail || {};
    if (event === 'reveal' && !state.dismissed) state.visible = true;
    if (event === 'compact' && state.visible && !state.dismissed) state.compact = true;
    if (event === 'dismiss') {
      state.dismissed = true;
      state.visible = false;
    }
    if (event === 'suppress' && DOCK_SUPPRESSION_REASONS.indexOf(detail.reason) !== -1) {
      state.suppression[detail.reason] = Boolean(detail.value);
    }
    state.suppressed = DOCK_SUPPRESSION_REASONS.some(function (reason) {
      return state.suppression[reason];
    });
    return state;
  }

  function isDockRenderable(state) {
    return Boolean(state.visible && !state.suppressed && !state.dismissed);
  }

  function dockComponentState(state) {
    if (state.dismissed) return 'dismissed';
    if (state.suppressed) return 'suppressed';
    if (!state.visible) return 'hidden';
    return state.compact ? 'compact' : 'expanded';
  }

  function createDockPresentationState() {
    return { impressionEmitted: false };
  }

  function noteDockPresentation(state, presentation) {
    if (!isDockRenderable(state) || presentation.impressionEmitted) return false;
    presentation.impressionEmitted = true;
    return true;
  }

  function insertDockInReadingOrder(dock, doc) {
    var main = doc.querySelector('main');
    if (main) doc.body.insertBefore(dock, main);
    else doc.body.appendChild(dock);
  }

  function dockDismissFocusTarget(doc) {
    return doc.querySelector('#main-content') || doc.querySelector('main') || null;
  }

  function requestStrategicLens(target, returnFocus) {
    var request = new CustomEvent('nc:lens-request-open', {
      cancelable: true,
      detail: { returnFocus: returnFocus }
    });
    return target.dispatchEvent(request) === false;
  }

  function createDockVisibleTimer(options) {
    var duration = options.duration;
    var remainingTime = duration;
    var deadline = 0;
    var timerId = null;
    var started = false;
    var cancelled = false;
    var elapsed = false;

    function currentRemaining() {
      if (timerId !== null) return Math.max(0, deadline - options.now());
      return remainingTime;
    }

    function pause() {
      if (timerId === null) return;
      remainingTime = currentRemaining();
      options.clearTimeout(timerId);
      timerId = null;
    }

    function resume() {
      if (!started || cancelled || elapsed || timerId !== null) return;
      if (remainingTime <= 0) {
        elapsed = true;
        options.onElapsed();
        return;
      }
      deadline = options.now() + remainingTime;
      timerId = options.setTimeout(function () {
        timerId = null;
        remainingTime = 0;
        elapsed = true;
        options.onElapsed();
      }, remainingTime);
    }

    return {
      start: function () {
        if (started || cancelled) return;
        started = true;
        remainingTime = duration;
        resume();
      },
      pause: pause,
      resume: resume,
      sync: function (readable) { if (readable) resume(); else pause(); },
      cancel: function () {
        pause();
        cancelled = true;
      },
      remaining: currentRemaining
    };
  }

  function createDockCompactionTimer(clock, onElapsed) {
    return createDockVisibleTimer({
      duration: 6000,
      now: clock.now,
      setTimeout: clock.setTimeout,
      clearTimeout: clock.clearTimeout,
      onElapsed: onElapsed
    });
  }

  function createDockReadabilityState(documentVisible) {
    return { documentVisible: documentVisible !== false, pageActive: true };
  }

  function updateDockDocumentVisibility(readability, hidden) {
    readability.documentVisible = !hidden;
    return readability;
  }

  function isDockReadable(state, readability) {
    return Boolean(isDockRenderable(state) && !state.compact && readability.documentVisible && readability.pageActive);
  }

  function syncDockTimerForLifecycle(timer, state, readability) {
    timer.sync(isDockReadable(state, readability));
  }

  function startDockTimerForLifecycle(timer, state, readability) {
    timer.start();
    syncDockTimerForLifecycle(timer, state, readability);
  }

  function handleDockPageLifecycle(timer, state, readability, type, persisted) {
    if (type === 'pagehide') {
      readability.pageActive = false;
      if (persisted) timer.pause();
      else timer.cancel();
      return;
    }
    if (type === 'pageshow' && persisted) {
      readability.pageActive = true;
      syncDockTimerForLifecycle(timer, state, readability);
    }
  }

  function createScrollCompactionState() {
    return { armed: false, inputActive: false, gestureActive: false, anchor: 0, lastTop: 0 };
  }

  function noteDockReveal(state, top) {
    state.armed = false;
    state.gestureActive = false;
    state.anchor = top;
    state.lastTop = top;
  }

  function beginDockScrollGesture(state) {
    state.inputActive = true;
    if (state.armed) state.gestureActive = true;
  }

  function endDockScrollGesture(state) {
    state.inputActive = false;
  }

  function noteDockScroll(state, top) {
    state.lastTop = top;
    return Boolean(state.armed && state.gestureActive && Math.abs(top - state.anchor) > 32);
  }

  function armDockScrollCompaction(state) {
    if (state.inputActive) return false;
    state.armed = true;
    state.gestureActive = false;
    state.anchor = state.lastTop;
    return true;
  }

  function cancelDockScrollCandidate(state) {
    state.armed = false;
    state.inputActive = false;
    state.gestureActive = false;
    state.anchor = state.lastTop;
  }

  function isInteractiveInputTarget(target) {
    if (!target) return false;
    if (target.isContentEditable) return true;
    return Boolean(target.closest && target.closest('a, button, input, select, textarea, summary, [role="button"], [role="link"], [contenteditable="true"]'));
  }

  function isDockActivationKey(event) {
    return Boolean(event && !event.metaKey && !event.ctrlKey && !event.altKey &&
      (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') &&
      isInteractiveInputTarget(event.target));
  }

  function isPageScrollKey(event) {
    if (!event || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || isDockActivationKey(event)) return false;
    var target = event.target;
    if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return false;
    return ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Spacebar'].indexOf(event.key) !== -1;
  }

  function beginDockKeyboardIntent(state, event) {
    if (isDockActivationKey(event)) {
      cancelDockScrollCandidate(state);
      return 'activation';
    }
    if (!isPageScrollKey(event)) return 'none';
    beginDockScrollGesture(state);
    return 'scroll';
  }

  function endDockKeyboardIntent(state, event) {
    if (isDockActivationKey(event)) return 'activation';
    if (!isPageScrollKey(event)) return 'none';
    endDockScrollGesture(state);
    return 'scroll';
  }

  function createDockDirectIntentState() {
    return { active: false, type: '', interactive: false, confirmed: false, wasArmed: false, startX: 0, startY: 0, anchor: 0 };
  }

  function resetDockDirectIntent(intent) {
    intent.active = false;
    intent.type = '';
    intent.interactive = false;
    intent.confirmed = false;
    intent.wasArmed = false;
    return intent;
  }

  function beginDockDirectIntent(intent, scrollState, detail) {
    if (intent.active) return false;
    intent.active = true;
    intent.type = detail.type || '';
    intent.interactive = Boolean(detail.interactive);
    intent.confirmed = !intent.interactive;
    intent.wasArmed = scrollState.armed;
    intent.startX = detail.x || 0;
    intent.startY = detail.y || 0;
    intent.anchor = scrollState.lastTop;
    if (intent.interactive) cancelDockScrollCandidate(scrollState);
    else beginDockScrollGesture(scrollState);
    return true;
  }

  function moveDockDirectIntent(intent, scrollState, x, y, type) {
    if (!intent.active || (type && intent.type !== type)) return false;
    if (intent.confirmed) return true;
    var deltaX = x - intent.startX;
    var deltaY = y - intent.startY;
    if ((deltaX * deltaX) + (deltaY * deltaY) < 144) return false;
    intent.confirmed = true;
    if (intent.wasArmed) {
      scrollState.armed = true;
      scrollState.anchor = intent.anchor;
    }
    beginDockScrollGesture(scrollState);
    return true;
  }

  function endDockDirectIntent(intent, scrollState, type) {
    if (!intent.active || (type && intent.type !== type)) return 'none';
    var result = intent.interactive && !intent.confirmed ? 'activation' : 'scroll';
    if (result === 'scroll') endDockScrollGesture(scrollState);
    resetDockDirectIntent(intent);
    return result;
  }

  function resolvedPixel(value) {
    if (value === null || value === undefined || value === '' || value === 'auto' || value === 'none') return null;
    var parsed = parseFloat(value);
    return isFinite(parsed) ? Math.max(0, parsed) : null;
  }

  function resolveDockGeometry(probeStyles, dockStyles) {
    return {
      left: resolvedPixel(probeStyles.width),
      right: resolvedPixel(probeStyles.borderRightWidth),
      bottom: resolvedPixel(probeStyles.height),
      maxWidth: resolvedPixel(dockStyles.maxWidth)
    };
  }

  function dockBoundsForViewport(size, viewport, resolved) {
    resolved = resolved || {};
    var leftInset = resolved.left === null || resolved.left === undefined ? 0 : resolved.left;
    var rightInset = resolved.right === null || resolved.right === undefined ? 0 : resolved.right;
    var bottomInset = resolved.bottom === null || resolved.bottom === undefined ? 0 : resolved.bottom;
    var availableWidth = Math.max(0, viewport.width - leftInset - rightInset);
    var maxWidth = resolved.maxWidth === null || resolved.maxWidth === undefined ? availableWidth : Math.min(availableWidth, resolved.maxWidth);
    var width = Math.min(size && size.width ? size.width : 0, maxWidth);
    var height = Math.min(size && size.height ? size.height : 0, Math.max(0, viewport.height - bottomInset));
    var right = viewport.width - rightInset;
    var bottom = viewport.height - bottomInset;
    var left = Math.max(leftInset, right - width);
    return {
      top: bottom - height, right: right, bottom: bottom, left: left,
      width: right - left, height: height
    };
  }
  /* CONVERSION_DOCK_ENGINE_END */

  var routeContext = resolveDockRouteContext(window.location.pathname);
  var config = routeContext ? routeContext.dock : null;
  if (!config || !document.body) return;

  var dockState = createDockLifecycleState();
  var dockReadability = createDockReadabilityState(!document.hidden);
  var dockPresentation = createDockPresentationState();
  var contentSuppression = createDockContentSuppressionState();
  var scrollCompaction = createScrollCompactionState();
  var directScrollIntent = createDockDirectIntentState();
  var dock = document.createElement('aside');
  var footer = document.querySelector('.site-footer');
  var action = null;
  var scrollIdleTimer = null;
  var wheelIdleTimer = null;
  var revealCheckTimer = null;
  var contentReleaseTimer = null;
  var revealed = false;
  var lastDockSize = null;
  var activeScrollInputs = { touch: false, pointer: false, keyboard: false, wheel: false };
  var revealThreshold = dockRevealThreshold(window.location.pathname);
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var compactTimer = createDockCompactionTimer({
    now: function () { return Date.now(); },
    setTimeout: function (callback, delay) { return window.setTimeout(callback, delay); },
    clearTimeout: function (timerId) { window.clearTimeout(timerId); }
  }, function () { compactDock('timer'); });

  dock.className = 'sx-dock';
  dock.hidden = true;
  dock.setAttribute('data-sx-dock', '');
  dock.setAttribute('aria-label', 'Next step');
  dock.innerHTML = '<div class="sx-dock-copy"><span class="sx-dock-eyebrow">' + config.eyebrow + '</span><p>' + config.message + '</p></div>';
  var geometryProbe = document.createElement('span');
  geometryProbe.className = 'sx-dock-geometry';
  geometryProbe.setAttribute('aria-hidden', 'true');
  dock.appendChild(geometryProbe);
  if (reducedMotion) dock.style.transitionDuration = '1ms';

  action = document.createElement('a');
  action.href = config.href;
  if (config.action === 'lens') {
    var lensController = document.getElementById('sx-strategic-lens');
    if (lensController && lensController.getAttribute('role') === 'dialog') {
      action.setAttribute('aria-haspopup', 'dialog');
      action.setAttribute('aria-controls', lensController.id);
    }
  } else if (isExternalDockDestination(config.href)) {
    action.target = '_blank';
    action.rel = 'noopener';
  }
  action.textContent = config.label;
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
  insertDockInReadingOrder(dock, document);

  function renderDockState() {
    dock.hidden = !isDockRenderable(dockState);
    dock.classList.toggle('is-expanded', dockState.visible && !dockState.compact);
    dock.classList.toggle('is-compact', dockState.visible && dockState.compact);
  }

  function commitDockLifecycle() {
    renderDockState();
    syncDockTimerForLifecycle(compactTimer, dockState, dockReadability);
    if (noteDockPresentation(dockState, dockPresentation)) onFirstDockVisibility();
  }

  function applyDockLifecycle(event, detail) {
    updateDockLifecycle(dockState, event, detail);
    commitDockLifecycle();
  }

  function emitDockEvent(event, actionName) {
    window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: event, route: window.location.pathname, mode: config.mode,
      state: dockComponentState(dockState), action: actionName || ''
    }}));
  }

  function setSuppression(reason, value) {
    applyDockLifecycle('suppress', { reason: reason, value: value });
  }

  function syncContentSuppression() {
    setSuppression('content', Boolean(contentSuppression.geometry || contentSuppression.focus));
  }

  function syncGeometricContentSuppression() {
    var overlaps = protectedContentOverlapsDock();
    if (overlaps) {
      if (contentReleaseTimer) window.clearTimeout(contentReleaseTimer);
      contentReleaseTimer = null;
      setDockContentSuppression(contentSuppression, 'geometry', true);
      syncContentSuppression();
      return;
    }
    if (!contentSuppression.geometry) return;
    if (contentReleaseTimer) window.clearTimeout(contentReleaseTimer);
    contentReleaseTimer = window.setTimeout(function () {
      contentReleaseTimer = null;
      if (protectedContentOverlapsDock()) return;
      setDockContentSuppression(contentSuppression, 'geometry', false);
      syncContentSuppression();
    }, 320);
  }

  function syncFooterSuppression() {
    var bounds = footer ? footer.getBoundingClientRect() : null;
    reconcileDockFooter(dockState, bounds, window.innerHeight);
    commitDockLifecycle();
  }

  function protectedContentOverlapsDock() {
    var protectedTargets = document.querySelectorAll(dockProtectedContentSelector(routeContext));
    if (!protectedTargets.length) return false;
    var wasHidden = dock.hidden;
    var previousVisibility = dock.style.visibility;
    var previousPointerEvents = dock.style.pointerEvents;
    if (wasHidden) {
      dock.style.visibility = 'hidden';
      dock.style.pointerEvents = 'none';
      dock.hidden = false;
    }
    var measuredBounds = dock.getBoundingClientRect();
    var resolvedGeometry = resolveDockGeometry(window.getComputedStyle(geometryProbe), window.getComputedStyle(dock));
    if (wasHidden) {
      dock.hidden = true;
      dock.style.visibility = previousVisibility;
      dock.style.pointerEvents = previousPointerEvents;
    }
    if (measuredBounds.width && measuredBounds.height) {
      lastDockSize = { width: measuredBounds.width, height: measuredBounds.height };
    }
    if (!lastDockSize) return false;
    var dockBounds = dockBoundsForViewport(
      lastDockSize,
      { width: window.innerWidth, height: window.innerHeight },
      resolvedGeometry
    );
    return protectedContentOverlapsDockBounds(protectedTargets, dockBounds);
  }

  function compactDock(reason) {
    if (!isDockReadable(dockState, dockReadability) || dockState.compact) return;
    if (scrollIdleTimer) { window.clearTimeout(scrollIdleTimer); scrollIdleTimer = null; }
    compactTimer.cancel();
    applyDockLifecycle('compact', { reason: reason || 'scroll' });
    emitDockEvent('dock-compact', reason || 'scroll');
  }

  function revealDock() {
    if (revealed || dockState.dismissed) return;
    syncFooterSuppression();
    if (dockState.suppression.footer) return;
    if (revealCheckTimer) window.clearTimeout(revealCheckTimer);
    revealCheckTimer = null;
    revealed = true;
    applyDockLifecycle('reveal');
    startDockTimerForLifecycle(compactTimer, dockState, dockReadability);
  }

  function onFirstDockVisibility() {
    noteDockReveal(scrollCompaction, window.scrollY || document.documentElement.scrollTop || 0);
    emitDockEvent('dock-reveal');
    scheduleScrollIdle();
  }

  function progress() {
    var root = document.documentElement;
    var max = root.scrollHeight - root.clientHeight;
    return max > 0 ? root.scrollTop / max : 0;
  }

  function cancelDockRevealCheck() {
    if (revealCheckTimer) window.clearTimeout(revealCheckTimer);
    revealCheckTimer = null;
  }

  function scheduleDockRevealCheck() {
    cancelDockRevealCheck();
    revealCheckTimer = window.setTimeout(function () {
      revealCheckTimer = null;
      syncFooterSuppression();
      syncGeometricContentSuppression();
      var top = window.scrollY || document.documentElement.scrollTop || 0;
      if (shouldRevealDockNow(config, dockState, { top: top, progress: progress() }, revealThreshold)) revealDock();
    }, 180);
  }

  function scheduleScrollIdle() {
    if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer);
    if (!isDockReadable(dockState, dockReadability)) {
      scrollIdleTimer = null;
      return;
    }
    scrollIdleTimer = window.setTimeout(function () {
      scrollIdleTimer = null;
      if (!isDockReadable(dockState, dockReadability)) return;
      if (!armDockScrollCompaction(scrollCompaction)) scheduleScrollIdle();
    }, 220);
  }

  function syncScrollInputState() {
    var active = activeScrollInputs.touch || activeScrollInputs.pointer || activeScrollInputs.keyboard || activeScrollInputs.wheel;
    if (active) beginDockScrollGesture(scrollCompaction);
    else {
      endDockScrollGesture(scrollCompaction);
      if (isDockReadable(dockState, dockReadability)) scheduleScrollIdle();
    }
  }

  function setScrollInput(type, active) {
    activeScrollInputs[type] = active;
    syncScrollInputState();
  }

  function onWheel() {
    setScrollInput('wheel', true);
    if (wheelIdleTimer) window.clearTimeout(wheelIdleTimer);
    wheelIdleTimer = window.setTimeout(function () {
      wheelIdleTimer = null;
      setScrollInput('wheel', false);
    }, 140);
  }

  function directPoint(event, type) {
    var touch = type === 'touch' && event.touches && event.touches[0];
    return { x: touch ? touch.clientX : event.clientX || 0, y: touch ? touch.clientY : event.clientY || 0 };
  }

  function clearScrollCandidateTimers() {
    if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer);
    if (wheelIdleTimer) window.clearTimeout(wheelIdleTimer);
    scrollIdleTimer = null;
    wheelIdleTimer = null;
  }

  function onDirectStart(event, type) {
    if (type === 'pointer' && event.button !== undefined && event.button !== 0) return;
    var point = directPoint(event, type);
    var began = beginDockDirectIntent(directScrollIntent, scrollCompaction, {
      type: type,
      interactive: isInteractiveInputTarget(event.target),
      x: point.x,
      y: point.y
    });
    if (!began) return;
    clearScrollCandidateTimers();
    activeScrollInputs.touch = false;
    activeScrollInputs.pointer = false;
    if (directScrollIntent.interactive) {
      activeScrollInputs.keyboard = false;
      activeScrollInputs.wheel = false;
    }
  }

  function onDirectMove(event, type) {
    var point = directPoint(event, type);
    moveDockDirectIntent(directScrollIntent, scrollCompaction, point.x, point.y, type);
  }

  function onDirectEnd(type) {
    var result = endDockDirectIntent(directScrollIntent, scrollCompaction, type);
    if (result !== 'none' && isDockReadable(dockState, dockReadability)) scheduleScrollIdle();
  }

  function onTouchStart(event) { onDirectStart(event, 'touch'); }
  function onTouchMove(event) { onDirectMove(event, 'touch'); }
  function onTouchEnd() { onDirectEnd('touch'); }
  function onPointerDown(event) { onDirectStart(event, 'pointer'); }
  function onPointerMove(event) { onDirectMove(event, 'pointer'); }
  function onPointerUp() { onDirectEnd('pointer'); }
  function onKeyDown(event) {
    var intent = beginDockKeyboardIntent(scrollCompaction, event);
    if (intent === 'activation') {
      clearScrollCandidateTimers();
      activeScrollInputs.touch = false;
      activeScrollInputs.pointer = false;
      activeScrollInputs.keyboard = false;
      activeScrollInputs.wheel = false;
    } else if (intent === 'scroll') {
      activeScrollInputs.keyboard = true;
    }
  }
  function onKeyUp(event) {
    var intent = endDockKeyboardIntent(scrollCompaction, event);
    if (intent === 'scroll') activeScrollInputs.keyboard = false;
    if (intent !== 'none' && isDockReadable(dockState, dockReadability)) scheduleScrollIdle();
  }

  function updateFromScroll() {
    var top = window.scrollY || document.documentElement.scrollTop || 0;
    syncFooterSuppression();
    syncGeometricContentSuppression();
    if (!revealed) {
      if (shouldRevealDockNow(config, dockState, { top: top, progress: progress() }, revealThreshold)) scheduleDockRevealCheck();
      else cancelDockRevealCheck();
    }
    if (isDockReadable(dockState, dockReadability) && noteDockScroll(scrollCompaction, top)) {
      compactDock('scroll');
    }
    if (isDockReadable(dockState, dockReadability)) scheduleScrollIdle();
  }

  function updateFromResize() {
    var top = window.scrollY || document.documentElement.scrollTop || 0;
    scrollCompaction.lastTop = top;
    if (scrollCompaction.armed) scrollCompaction.anchor = top;
    syncFooterSuppression();
    syncGeometricContentSuppression();
    if (!revealed) {
      if (shouldRevealDockNow(config, dockState, { top: top, progress: progress() }, revealThreshold)) scheduleDockRevealCheck();
      else cancelDockRevealCheck();
    }
  }

  try {
    if (window.sessionStorage.getItem('ncDockDismissed') === '1') applyDockLifecycle('dismiss');
  } catch (error) {}

  dismiss.addEventListener('click', function () {
    if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer);
    cancelDockRevealCheck();
    applyDockLifecycle('dismiss');
    compactTimer.cancel();
    try { window.sessionStorage.setItem('ncDockDismissed', '1'); } catch (error) {}
    emitDockEvent('dock-dismiss');
    var focusTarget = dockDismissFocusTarget(document);
    if (focusTarget) focusTarget.focus({ preventScroll: true });
  });

  action.addEventListener('click', function (event) {
    if (config.action === 'lens') {
      emitDockEvent('dock-action', 'strategic-lens');
      if (requestStrategicLens(window, action)) event.preventDefault();
    } else if (config.action === 'anchor') {
      emitDockEvent('dock-action', 'anchor');
      if (activateDockAnchor(config, document, window.location)) event.preventDefault();
    } else {
      emitDockEvent('dock-action', config.action);
    }
  });

  registerDockOverlaySuppression(window, setSuppression);
  registerDockGeometryRefresh(window, window.location.pathname, function () {
    syncFooterSuppression();
    syncGeometricContentSuppression();
  });

  document.addEventListener('focusin', function (event) {
    setDockContentSuppression(contentSuppression, 'focus', isDockFocusProtectedTarget(event.target));
    syncContentSuppression();
  }, true);
  document.addEventListener('focusout', function () {
    window.requestAnimationFrame(function () {
      setDockContentSuppression(contentSuppression, 'focus', isDockFocusProtectedTarget(document.activeElement));
      syncContentSuppression();
    });
  });

  var marker = document.querySelector('[data-dock-trigger]');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === marker) {
          if (entry.isIntersecting) {
            dockState.markerReached = true;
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
  } else {
    window.addEventListener('scroll', updateFromScroll, { passive: true });
  }
  updateFromScroll();
  window.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: true });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('pointercancel', onPointerUp, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('resize', updateFromResize);
  function clearTransientTimers() {
    clearScrollCandidateTimers();
    cancelDockRevealCheck();
    if (contentReleaseTimer) window.clearTimeout(contentReleaseTimer);
    contentReleaseTimer = null;
    activeScrollInputs.touch = false;
    activeScrollInputs.pointer = false;
    activeScrollInputs.keyboard = false;
    activeScrollInputs.wheel = false;
    resetDockDirectIntent(directScrollIntent);
    cancelDockScrollCandidate(scrollCompaction);
  }

  document.addEventListener('visibilitychange', function () {
    updateDockDocumentVisibility(dockReadability, document.hidden);
    if (document.hidden) clearTransientTimers();
    else updateFromResize();
    syncDockTimerForLifecycle(compactTimer, dockState, dockReadability);
    if (!document.hidden && isDockReadable(dockState, dockReadability)) scheduleScrollIdle();
  });

  window.addEventListener('pagehide', function (event) {
    clearTransientTimers();
    handleDockPageLifecycle(compactTimer, dockState, dockReadability, 'pagehide', event.persisted);
  });
  window.addEventListener('pageshow', function (event) {
    if (!event.persisted) return;
    updateDockDocumentVisibility(dockReadability, document.hidden);
    updateFromResize();
    handleDockPageLifecycle(compactTimer, dockState, dockReadability, 'pageshow', true);
    if (isDockReadable(dockState, dockReadability)) scheduleScrollIdle();
  });
})();
