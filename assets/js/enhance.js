// Sitewide experience layer (owner design-elevation round two):
// scroll progress, header glass, command palette (Cmd/Ctrl+K), case-study
// scrollspy, count-up stats, cursor spotlight. Progressive enhancement:
// nothing here is required to read or use the site.
(function () {
  'use strict';
  var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- scroll progress hairline ----
  var routeContext = window.NCRouteContext && window.NCRouteContext.resolve(window.location.pathname);
  var bar = null;
  if (routeContext && routeContext.progress) {
    bar = document.createElement('div');
    bar.className = 'sx-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
  }
  var ticking = false;
  function paintScroll() {
    ticking = false;
    var h = document.documentElement;
    if (bar) {
      var max = h.scrollHeight - h.clientHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, h.scrollTop / max) : 0) + ')';
    }
    var header = document.querySelector('.site-header');
    if (header) header.classList.toggle('sx-scrolled', h.scrollTop > 8);
    if (nav) { syncCaseNavMetrics(); spy(); }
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
  var kbar = null, kinput = null, klist = null, kstatus = null, kidx = 0, kmatches = ROUTES, quickNavReturnFocus = null, quickNavIsolated = [], quickNavIsolationObserver = null;

  /* MENU_OVERLAY_HANDOFF_ENGINE_START */
  function createMenuOverlayHandoff(eventTarget, documentLike) {
    var generation = 0;
    var pending = null;

    function menuIsCommittedClosed() {
      var menu = documentLike.getElementById('nc-menu');
      if (!menu) return true;
      var toggles = documentLike.querySelectorAll('[data-menu-toggle]');
      var togglesClosed = Array.prototype.every.call(toggles, function (toggle) {
        return toggle.getAttribute('aria-expanded') === 'false';
      });
      return Boolean(menu.hidden && menu.inert && menu.getAttribute('aria-hidden') === 'true' && togglesClosed);
    }

    function removePending(entry) {
      eventTarget.removeEventListener('nc:menu-closed', entry.onClosed);
      eventTarget.removeEventListener('nc:menu-close-cancelled', entry.onCancelled);
    }

    function cancelPending(replacementTarget) {
      if (!pending) return false;
      var entry = pending;
      pending = null;
      removePending(entry);
      if (entry.target !== replacementTarget) eventTarget.dispatchEvent(new CustomEvent(entry.cancelEvent));
      return true;
    }

    function begin(entry) {
      cancelPending(entry.target);
      entry.generation = ++generation;
      entry.onClosed = function () {
        if (!pending || pending.generation !== entry.generation) return;
        if (!menuIsCommittedClosed()) {
          cancelPending();
          return;
        }
        pending = null;
        removePending(entry);
        entry.open(entry.returnFocus);
      };
      entry.onCancelled = function () {
        if (pending && pending.generation === entry.generation) cancelPending();
      };

      var menu = documentLike.getElementById('nc-menu');
      if (!menu || menu.hidden) {
        if (menuIsCommittedClosed()) entry.open(entry.returnFocus);
        else eventTarget.dispatchEvent(new CustomEvent(entry.cancelEvent));
        return entry.generation;
      }

      pending = entry;
      eventTarget.addEventListener('nc:menu-closed', entry.onClosed);
      eventTarget.addEventListener('nc:menu-close-cancelled', entry.onCancelled);
      var menuToggle = documentLike.querySelector('[data-menu-toggle][aria-expanded="true"]');
      var menuClose = documentLike.querySelector('[data-menu-close]');
      if (menuToggle && menuClose) menuClose.click();
      else if (menu.getAttribute('aria-hidden') !== 'true') cancelPending();
      return entry.generation;
    }

    eventTarget.addEventListener('pagehide', function () { cancelPending(); });
    return { begin: begin, cancel: cancelPending, isCommittedClosed: menuIsCommittedClosed };
  }
  /* MENU_OVERLAY_HANDOFF_ENGINE_END */

  var menuOverlayHandoff = createMenuOverlayHandoff(window, document);
  window.__ncMenuOverlayHandoff = menuOverlayHandoff;

  /* QUICK_NAV_ENGINE_START */
  function quickNavTargetIsUsable(target) {
    if (!target || !document.contains(target) || !target.getClientRects || !target.getClientRects().length) return false;
    for (var node = target; node && node !== document; node = node.parentElement) {
      if (node.hidden || node.inert || (node.getAttribute && node.getAttribute('aria-hidden') === 'true')) return false;
    }
    return true;
  }
  function quickNavChooseReturnTarget(preferred, fallback) {
    return quickNavTargetIsUsable(preferred) ? preferred : (quickNavTargetIsUsable(fallback) ? fallback : null);
  }
  function quickNavOptionId(route) {
    var slug = String(route && route[1] || '').replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase();
    return 'sx-kbar-option-' + (slug || 'home');
  }
  function quickNavSelectionState(matches, index) {
    if (!matches.length) return { index: 0, activeId: '', announcement: 'No matching pages.' };
    var resolvedIndex = Math.max(0, Math.min(index, matches.length - 1));
    return {
      index: resolvedIndex,
      activeId: quickNavOptionId(matches[resolvedIndex]),
      announcement: matches.length + (matches.length === 1 ? ' page. ' : ' pages. ') + matches[resolvedIndex][0] + ' selected.'
    };
  }
  function quickNavSnapshotIsolation(elements) {
    return Array.prototype.map.call(elements, function (element) {
      return { element: element, inert: Boolean(element.inert), inertAttribute: element.hasAttribute('inert') };
    });
  }
  function quickNavSetInert(element, value) {
    element.inert = value;
    if (value) element.setAttribute('inert', '');
    else element.removeAttribute('inert');
  }
  function quickNavRestoreIsolation(snapshot, preserve) {
    snapshot.forEach(function (record) {
      if (preserve && preserve(record.element)) return;
      quickNavSetInert(record.element, record.inert);
      if (record.inertAttribute) record.element.setAttribute('inert', '');
    });
  }
  function quickNavMenuMustRemainInert(menu) {
    return Boolean(menu && (menu.hidden || menu.getAttribute('aria-hidden') === 'true'));
  }
  function quickNavPreserveMenuOwner(element, menu) {
    return (element === menu && !quickNavMenuMustRemainInert(menu)) || Boolean(element.matches && element.matches('header, main, footer, .skip-link'));
  }
  function quickNavRestoreWithClosedMenuBaseline(snapshot, menu, preserve) {
    quickNavRestoreIsolation(snapshot, preserve);
    if (quickNavMenuMustRemainInert(menu)) quickNavSetInert(menu, true);
  }
  function quickNavWrapFocus(event, focusable, activeElement) {
    if (event.key !== 'Tab' || !focusable.length) return false;
    var first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && (activeElement === first || focusable.indexOf(activeElement) === -1)) {
      event.preventDefault();
      last.focus();
      return true;
    }
    if (!event.shiftKey && (activeElement === last || focusable.indexOf(activeElement) === -1)) {
      event.preventDefault();
      first.focus();
      return true;
    }
    return false;
  }
  /* QUICK_NAV_ENGINE_END */

  function quickNavFocusable() {
    return Array.prototype.filter.call(
      kbar.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'),
      function (element) { return element.getClientRects().length > 0; }
    );
  }
  function quickNavIsolateBackground() {
    quickNavIsolated = quickNavSnapshotIsolation(Array.prototype.filter.call(document.body.children, function (element) {
      return element !== kbar;
    }));
    quickNavIsolated.forEach(function (record) { quickNavSetInert(record.element, true); });
    quickNavIsolationObserver = new MutationObserver(function (records) {
      records.forEach(function (record) {
        Array.prototype.forEach.call(record.addedNodes, function (element) {
          if (element.nodeType !== 1 || element === kbar || quickNavIsolated.some(function (item) { return item.element === element; })) return;
          var snapshot = quickNavSnapshotIsolation([element])[0];
          quickNavIsolated.push(snapshot);
          quickNavSetInert(element, true);
        });
      });
    });
    quickNavIsolationObserver.observe(document.body, { childList: true });
  }
  function quickNavReleaseBackground(preserveMenuIsolation) {
    if (quickNavIsolationObserver) { quickNavIsolationObserver.disconnect(); quickNavIsolationObserver = null; }
    var closingMenu = document.getElementById('nc-menu');
    quickNavRestoreWithClosedMenuBaseline(quickNavIsolated, closingMenu, preserveMenuIsolation ? function (element) {
      return quickNavPreserveMenuOwner(element, closingMenu);
    } : null);
    quickNavIsolated = [];
  }
  function buildKbar() {
    kbar = document.createElement('div');
    kbar.className = 'sx-kbar';
    kbar.setAttribute('role', 'dialog');
    kbar.setAttribute('aria-modal', 'true');
    kbar.setAttribute('aria-hidden', 'true');
    kbar.setAttribute('aria-label', 'Quick navigation');
    kbar.innerHTML = '<div class="panel"><label class="sx-kbar-label" for="sx-kbar-input">Quick Navigation</label><input id="sx-kbar-input" type="text" placeholder="Where to?" role="combobox" aria-autocomplete="list" aria-controls="sx-kbar-results" aria-expanded="false"><ul id="sx-kbar-results" role="listbox" aria-label="Pages"></ul>' +
      '<div class="sx-kbar-status" aria-live="polite" aria-atomic="true"></div><div class="hint"><span><b>&#8593;&#8595;</b> navigate</span><span><b>&#8629;</b> open</span><span><b>esc</b> close</span></div></div>';
    document.body.appendChild(kbar);
    kinput = kbar.querySelector('input');
    klist = kbar.querySelector('ul');
    kstatus = kbar.querySelector('.sx-kbar-status');
    kinput.addEventListener('input', function () { kidx = 0; renderK(); });
    kinput.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); moveQuickNavSelection(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveQuickNavSelection(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); followActiveQuickNav(); }
    });
    kbar.addEventListener('keydown', function (e) { quickNavWrapFocus(e, quickNavFocusable(), document.activeElement); });
    kbar.addEventListener('click', function (e) {
      if (e.target === kbar) { closeK(); return; }
      if (e.target.closest && e.target.closest('a[href]')) closeK({ returnFocus: false });
    });
    renderK();
  }
  function renderK() {
    var q = (kinput.value || '').trim().toLowerCase();
    kmatches = ROUTES.filter(function (r) { return r[0].toLowerCase().indexOf(q) !== -1; });
    var selection = quickNavSelectionState(kmatches, kidx);
    kidx = selection.index;
    klist.innerHTML = kmatches.map(function (r, i) {
      var selected = i === kidx;
      return '<li class="' + (selected ? 'on' : '') + '" role="none"><a id="' + quickNavOptionId(r) + '" role="option" aria-selected="' + selected + '" href="' + r[1] + '"><span>' + r[0] + '</span><span class="k">' + r[1] + '</span></a></li>';
    }).join('');
    if (selection.activeId) kinput.setAttribute('aria-activedescendant', selection.activeId);
    else kinput.removeAttribute('aria-activedescendant');
    kstatus.textContent = selection.announcement;
  }
  function moveQuickNavSelection(delta) {
    if (!kmatches.length) return;
    kidx = Math.max(0, Math.min(kidx + delta, kmatches.length - 1));
    renderK();
    var active = document.getElementById(quickNavOptionId(kmatches[kidx]));
    if (active) active.scrollIntoView({ block: 'nearest' });
  }
  function followActiveQuickNav() {
    if (!klist) return;
    var active = klist.querySelector('[role="option"][aria-selected="true"]');
    if (active) active.click();
  }
  function openK(fromEl) {
    if (!kbar) buildKbar();
    quickNavReturnFocus = fromEl || document.activeElement;
    kbar.classList.add('open');
    kbar.removeAttribute('aria-hidden');
    kinput.setAttribute('aria-expanded', 'true');
    window.dispatchEvent(new CustomEvent('nc:quicknav-open'));
    quickNavIsolateBackground();
    kinput.value = '';
    kidx = 0;
    renderK();
    kinput.focus();
  }
  function closeK(options) {
    if (!kbar || !kbar.classList.contains('open')) return;
    var preserveMenuIsolation = options && options.type === 'nc:menu-open';
    var shouldRestoreFocus = !(options && (options.returnFocus === false || options.type === 'nc:menu-open' || options.type === 'nc:menu-request-open' || options.type === 'nc:lens-open'));
    kbar.classList.remove('open');
    kbar.setAttribute('aria-hidden', 'true');
    kinput.setAttribute('aria-expanded', 'false');
    kinput.removeAttribute('aria-activedescendant');
    quickNavReleaseBackground(preserveMenuIsolation);
    window.dispatchEvent(new CustomEvent('nc:quicknav-close'));
    if (!shouldRestoreFocus) return;
    var menuOpener = document.querySelector('[data-menu-toggle]');
    var returnTarget = quickNavChooseReturnTarget(quickNavReturnFocus, menuOpener);
    if (returnTarget) returnTarget.focus();
  }
  function requestQuickNav(trigger) {
    window.dispatchEvent(new CustomEvent('nc:quicknav-request-open'));
    var menu = document.getElementById('nc-menu');
    var headerToggle = document.querySelector('[data-menu-toggle]');
    var returnTarget = menu && !menu.hidden ? quickNavChooseReturnTarget(headerToggle, trigger) : trigger;
    menuOverlayHandoff.begin({
      target: 'quicknav',
      cancelEvent: 'nc:quicknav-request-cancel',
      returnFocus: returnTarget,
      open: openK
    });
  }
  document.addEventListener('click', function (event) {
    var trigger = event.target.closest && event.target.closest('[data-nc-quicknav-open]');
    if (!trigger) return;
    event.preventDefault();
    requestQuickNav(trigger);
  });
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); (kbar && kbar.classList.contains('open')) ? closeK() : requestQuickNav(document.activeElement); }
    else if (e.key === 'Escape') closeK();
  });

  if (/Mac/.test(navigator.platform || '')) document.documentElement.classList.add('nc-macos');
  window.addEventListener('pagehide', function () { closeK({ returnFocus: false }); });
  window.addEventListener('nc:menu-request-open', closeK);
  window.addEventListener('nc:menu-open', closeK);
  window.addEventListener('nc:lens-open', closeK);
  Array.prototype.forEach.call(document.querySelectorAll('[data-nc-quicknav-open]'), function (trigger) {
    trigger.removeAttribute('hidden');
  });

  // ---- case-study scrollspy nav (present only when markup exists) ----
  var nav = document.querySelector('.sx-casenav');
  var spyTargets = [];
  if (nav) {
    spyTargets = Array.prototype.map.call(nav.querySelectorAll('a[href^="#"]'), function (a) {
      return { a: a, el: document.getElementById(a.getAttribute('href').slice(1)) };
    }).filter(function (t) { return t.el; });
  }
  var activeSpyTarget = null;
  var caseStickyOffset = 120;
  function syncCaseNavMetrics() {
    if (!nav) return;
    var header = document.querySelector('.site-header');
    var headerHeight = header ? header.getBoundingClientRect().height : 0;
    var navHeight = nav.getBoundingClientRect().height;
    var headerValue = Math.ceil(headerHeight) + 'px';
    var navValue = Math.ceil(navHeight) + 'px';
    if (document.documentElement.style.getPropertyValue('--case-header-h') !== headerValue) {
      document.documentElement.style.setProperty('--case-header-h', headerValue);
    }
    if (document.documentElement.style.getPropertyValue('--case-nav-h') !== navValue) {
      document.documentElement.style.setProperty('--case-nav-h', navValue);
    }
    caseStickyOffset = Math.ceil(headerHeight + navHeight + 16);
  }
  function spy() {
    var y = window.scrollY + caseStickyOffset;
    var current = spyTargets.length ? spyTargets[0] : null;
    spyTargets.forEach(function (t) { if (t.el.offsetTop <= y) current = t; });
    spyTargets.forEach(function (t) {
      var active = t === current;
      t.a.classList.toggle('on', active);
      if (active) t.a.setAttribute('aria-current', 'location');
      else t.a.removeAttribute('aria-current');
    });
    if (!current || current === activeSpyTarget) return;
    activeSpyTarget = current;
    var row = nav.querySelector('.row') || nav;
    var rowBounds = row.getBoundingClientRect();
    var linkBounds = current.a.getBoundingClientRect();
    if (linkBounds.left < rowBounds.left || linkBounds.right > rowBounds.right) {
      current.a.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
    window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: 'case_chapter',
      route: window.location.pathname,
      mode: 'case',
      caseId: document.querySelector('.case-page')?.getAttribute('data-case') || '',
      state: 'current',
      action: current.a.getAttribute('href').slice(1)
    }}));
  }
  if (nav) {
    syncCaseNavMetrics();
    window.addEventListener('resize', syncCaseNavMetrics);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncCaseNavMetrics);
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

// ---- Strategic Lens 2.0 ----
(function () {
  'use strict';
  if (window.__ncStrategicLens) return;
  window.__ncStrategicLens = true;

  /* STRATEGIC_LENS_ENGINE_START */
  var LENS_ORDER = ['bottleneck', 'emergency', 'advisory', 'fractional', 'shoulder', 'speaking'];

  var LENS_QUESTIONS = [
    {
      id: 'pressure',
      title: 'Where is the pressure?',
      help: 'Choose the statement that feels closest. You can change it later.',
      options: [
        ['owner', 'Too much depends on me'],
        ['urgent', 'One urgent decision is blocking movement'],
        ['execution', 'Execution or revenue needs an owner'],
        ['advisor', 'I need an ongoing strategic counterpart'],
        ['peers', 'I need perspective from other owners'],
        ['room', 'I need to move a room or leadership team']
      ]
    },
    {
      id: 'horizon',
      title: 'What time horizon fits the situation?',
      help: 'Choose the pace the situation is asking of you.',
      options: [
        ['now', 'Right now'],
        ['quarter', 'This quarter'],
        ['ongoing', 'Ongoing'],
        ['long', 'The next 12 to 18 months'],
        ['event', 'A specific event or gathering']
      ]
    },
    {
      id: 'support',
      title: 'What kind of support would help most?',
      help: 'Choose the level of involvement that feels useful today.',
      options: [
        ['diagnostic', 'A self-guided diagnostic'],
        ['session', 'One focused working session'],
        ['advisory', 'Private ongoing advisory'],
        ['embedded', 'Embedded executive leadership'],
        ['peer', 'A trusted peer room'],
        ['speaking', 'Speaking or facilitation']
      ]
    }
  ];

  var LENS_WEIGHTS = [
    {
      owner: { bottleneck: 4, advisory: 2, shoulder: 1 },
      urgent: { emergency: 4, advisory: 1 },
      execution: { fractional: 4, advisory: 2 },
      advisor: { advisory: 4, emergency: 1 },
      peers: { shoulder: 4, advisory: 1 },
      room: { speaking: 4, advisory: 1 }
    },
    {
      now: { emergency: 3, bottleneck: 2 },
      quarter: { advisory: 3, emergency: 1, fractional: 1 },
      ongoing: { advisory: 3, shoulder: 2 },
      long: { fractional: 3, advisory: 1 },
      event: { speaking: 3 }
    },
    {
      diagnostic: { bottleneck: 8 },
      session: { emergency: 8 },
      advisory: { advisory: 8 },
      embedded: { fractional: 8 },
      peer: { shoulder: 8 },
      speaking: { speaking: 8 }
    }
  ];

  var LENS_RESULTS = {
    bottleneck: {
      id: 'bottleneck',
      title: 'Start with the Owner&rsquo;s Bottleneck Score.',
      copy: 'See where the business still depends on you before adding another initiative or engagement.',
      primary: ['Explore the Bottleneck Score', '/owners-bottleneck-score/'],
      alternative: ['Explore Private 1:1 Advisory', '/private-advisory/'],
      supporting: ['Read Nick&rsquo;s Insights', '/insights/']
    },
    emergency: {
      id: 'emergency',
      title: 'Bring it to The Emergency Room.',
      copy: 'Turn one live problem or decision into the clearest useful move in a focused 60-minute session.',
      primary: ['Enter The Emergency Room', '/emergency-room/'],
      alternative: ['Explore Private 1:1 Advisory', '/private-advisory/'],
      supporting: ['See Selected Results', '/results/']
    },
    advisory: {
      id: 'advisory',
      title: 'Explore Private 1:1 Advisory.',
      copy: 'Work with a strategic counterpart who stays close to the connected decisions shaping the business.',
      primary: ['Explore Private 1:1 Advisory', '/private-advisory/'],
      alternative: ['Start with one focused session', '/emergency-room/'],
      supporting: ['See Selected Results', '/results/']
    },
    fractional: {
      id: 'fractional',
      title: 'Start an executive conversation.',
      copy: 'Bring in executive ownership for a cross-functional initiative that must move from strategy into measurable execution.',
      primary: ['Explore Fractional Executive', '/fractional-executive/'],
      alternative: ['Compare Private Advisory', '/private-advisory/'],
      supporting: ['See Selected Results', '/results/']
    },
    shoulder: {
      id: 'shoulder',
      title: 'Step into Shoulder to Shoulder.',
      copy: 'Get perspective and accountability inside a private room of owners who understand the weight of the seat.',
      primary: ['Explore Shoulder to Shoulder', '/shoulder-to-shoulder/'],
      alternative: ['Explore Private 1:1 Advisory', '/private-advisory/'],
      supporting: ['Discover Second to None', '/second-to-none/']
    },
    speaking: {
      id: 'speaking',
      title: 'Bring Nick into the room.',
      copy: 'Give a leadership team or audience a sharper way to see the pattern and act on what matters next.',
      primary: ['Explore Speaking', '/speaking/'],
      alternative: ['Start a Speaking Inquiry', '/speaking-inquiry/'],
      supporting: ['Discover Second to None', '/second-to-none/']
    }
  };

  var LENS_REASONS = {
    owner: 'Too many decisions still depend on you',
    urgent: 'The decision is already active',
    execution: 'The issue needs ownership across execution or revenue',
    advisor: 'The work needs continuity, not another isolated opinion',
    peers: 'You want perspective from people who understand the seat',
    room: 'The outcome depends on shared understanding in the room',
    now: 'The moment calls for a useful move now',
    quarter: 'The next quarter needs sustained movement',
    ongoing: 'You are looking for an ongoing source of perspective',
    long: 'The initiative needs leadership across a longer horizon',
    event: 'A specific room or gathering creates the decision point',
    diagnostic: 'You want clarity before adding an engagement',
    session: 'A contained working session matches the moment',
    advisory: 'A private strategic counterpart fits the level of support',
    embedded: 'The team needs an executive who can own the outcome',
    peer: 'A trusted peer room fits how you want to work',
    speaking: 'Speaking or facilitation is the clearest delivery format'
  };

  function scoreLens(answers) {
    if (!answers || answers.length !== 3 || !answers[0] || !answers[1] || !answers[2]) return null;
    var scores = { bottleneck: 0, emergency: 0, advisory: 0, fractional: 0, shoulder: 0, speaking: 0 };
    answers.forEach(function (answer, index) {
      var weights = LENS_WEIGHTS[index][answer];
      if (!weights) return;
      Object.keys(weights).forEach(function (id) { scores[id] += weights[id]; });
    });
    var ranked = LENS_ORDER.slice().sort(function (a, b) {
      return scores[b] - scores[a] || LENS_ORDER.indexOf(a) - LENS_ORDER.indexOf(b);
    });
    return { id: ranked[0], scores: scores, ranked: ranked };
  }

  function getLensResult(answers) {
    var scored = scoreLens(answers);
    return scored ? LENS_RESULTS[scored.id] : null;
  }

  function dispatchLensResultEvents(target, result, strategicDetail) {
    if (!target || typeof target.dispatchEvent !== 'function' || !result ||
        LENS_ORDER.indexOf(result.id) === -1 || !strategicDetail || typeof strategicDetail !== 'object') return false;
    try {
      target.dispatchEvent(new CustomEvent('nc:strategic-lens-result', { detail: strategicDetail }));
    } catch (error) {}
    try {
      target.dispatchEvent(new CustomEvent('nc:lens-result', { detail: { id: result.id } }));
    } catch (error) {}
    return true;
  }
  /* STRATEGIC_LENS_ENGINE_END */

  var LENS_EXCLUDED = /\/(?:speaking-inquiry|fractional-executive-inquiry|private-advisory-application)\/?$/;
  if (LENS_EXCLUDED.test(window.location.pathname)) return;

  var lensState = {
    step: 0,
    answers: [null, null, null],
    lastFocus: null,
    bodyOverflow: '',
    isolated: []
  };
  var lensDialog = null;
  var lensView = null;
  var lensLive = null;
  var menuOverlayHandoff = window.__ncMenuOverlayHandoff;

  function lensFocusable() {
    if (!lensDialog) return [];
    return Array.prototype.filter.call(
      lensDialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      function (element) { return element.getClientRects().length > 0; });
  }

  function lensPair(pair, fallback) {
    if (!pair || pair.length !== 2 || typeof pair[1] !== 'string' || pair[1].charAt(0) !== '/') return fallback;
    return pair;
  }

  function lensOptionLabel(questionIndex, value) {
    var options = LENS_QUESTIONS[questionIndex].options;
    for (var i = 0; i < options.length; i += 1) {
      if (options[i][0] === value) return options[i][1];
    }
    return '';
  }

  function lensTitle(title) {
    var words = title.split(' ');
    if (words.length < 3) return title;
    return '<span class="sx-lens-dim">' + words.slice(0, 2).join(' ') + '</span> ' + words.slice(2).join(' ');
  }

  function lensFocusHeading() {
    lensDialog.scrollTop = 0;
    window.requestAnimationFrame(function () {
      var heading = lensView && lensView.querySelector('#sx-lens-title');
      if (heading) heading.focus({ preventScroll: true });
    });
  }

  function renderLensQuestion() {
    if (!lensView || lensState.step < 0 || lensState.step >= LENS_QUESTIONS.length) {
      lensState.step = 0;
      lensState.answers = [null, null, null];
    }
    var question = LENS_QUESTIONS[lensState.step];
    var answer = lensState.answers[lensState.step];
    lensDialog.className = 'sx-lens sx-lens-step-' + (lensState.step + 1);
    lensView.className = 'sx-lens-main';
    lensView.innerHTML = '<div class="sx-lens-progress" aria-hidden="true"><strong>0' + (lensState.step + 1) + '</strong><span>/ 03</span><i style="--sx-progress:' + (((lensState.step + 1) / 3) * 100) + '%"></i></div>' +
      '<h2 class="sx-lens-title" id="sx-lens-title" tabindex="-1">' + question.title + '</h2>' +
      '<p class="sx-lens-help">' + question.help + '</p>' +
      '<div class="sx-lens-options" role="group" aria-labelledby="sx-lens-title">' +
      question.options.map(function (option) {
        var selected = answer === option[0];
        return '<button class="sx-lens-option" type="button" data-sx-lens-option="' + option[0] + '" aria-pressed="' + selected + '"><span>' + option[1] + '</span><span class="sx-lens-radio" aria-hidden="true"></span></button>';
      }).join('') + '</div>' +
      '<div class="sx-lens-actions"><button class="sx-lens-button" type="button" data-sx-lens-back ' + (lensState.step === 0 ? 'disabled' : '') + '>Back</button><button class="sx-lens-button sx-lens-button-primary" type="button" data-sx-lens-next ' + (answer ? '' : 'disabled') + '>Continue <span class="sx-lens-arrow" aria-hidden="true">&#8594;</span></button></div>' +
      '<p class="sx-lens-reassurance">No form. No email. Just a clearer next step.</p>';
    lensLive.textContent = 'Step ' + (lensState.step + 1) + ' of 3. ' + question.title;
    lensFocusHeading();
  }

  function renderLensResult() {
    var scored = scoreLens(lensState.answers);
    var result = getLensResult(lensState.answers);
    if (!scored || !result) {
      lensState.step = 0;
      lensState.answers = [null, null, null];
      renderLensQuestion();
      return;
    }
    var fallback = ['See every way to work together', '/work-with-nick/'];
    var primary = lensPair(result.primary, fallback);
    var alternative = lensPair(result.alternative, fallback);
    var supporting = lensPair(result.supporting, ['Learn more about Nick', '/about/']);
    var reasons = lensState.answers.map(function (answer) { return LENS_REASONS[answer]; }).filter(Boolean);

    lensDialog.className = 'sx-lens sx-lens-result-state';
    lensView.className = 'sx-lens-main sx-lens-main-result';
    lensView.innerHTML = '<div class="sx-lens-result"><div class="sx-lens-result-copy"><div class="sx-lens-kicker">Your next move</div><h2 class="sx-lens-title" id="sx-lens-title" tabindex="-1">' + lensTitle(result.title) + '</h2><p class="sx-lens-copy">' + result.copy + '</p></div>' +
      '<div class="sx-lens-readout"><div class="sx-lens-target" aria-hidden="true"><i></i></div><h3>Why this fits</h3>' + reasons.map(function (reason) { return '<div class="sx-lens-reason">' + reason + '</div>'; }).join('') + '</div>' +
      '<div class="sx-lens-result-actions"><a class="sx-lens-button sx-lens-button-signal" href="' + primary[1] + '">' + primary[0] + ' <span class="sx-lens-arrow" aria-hidden="true">&#8594;</span></a><a class="sx-lens-button" href="' + alternative[1] + '">' + alternative[0] + ' <span class="sx-lens-arrow" aria-hidden="true">&#8594;</span></a><a class="sx-lens-supporting" href="' + supporting[1] + '">' + supporting[0] + ' <span aria-hidden="true">&#8599;</span></a><button class="sx-lens-restart" type="button" data-sx-lens-restart>Start over <span aria-hidden="true">&#8635;</span></button></div></div>' +
      '<p class="sx-lens-reassurance">A recommendation, not a commitment.</p>';
    lensLive.textContent = 'Your recommendation is ' + result.title.replace(/&rsquo;/g, '\u2019');
    lensFocusHeading();
    dispatchLensResultEvents(window, result, {
      pressure: lensOptionLabel(0, lensState.answers[0]),
      horizon: lensOptionLabel(1, lensState.answers[1]),
      support: lensOptionLabel(2, lensState.answers[2]),
      recommendation: result.id,
      ranked: scored.ranked.slice()
    });
  }

  function isolateLensBackground() {
    lensState.isolated = [];
    Array.prototype.forEach.call(document.body.children, function (element) {
      if (element === lensDialog) return;
      lensState.isolated.push({
        element: element,
        inert: Boolean(element.inert),
        ariaHidden: element.getAttribute('aria-hidden')
      });
      element.inert = true;
      element.setAttribute('aria-hidden', 'true');
    });
  }

  function restoreLensBackground() {
    lensState.isolated.forEach(function (record) {
      record.element.inert = record.inert;
      if (record.ariaHidden === null) record.element.removeAttribute('aria-hidden');
      else record.element.setAttribute('aria-hidden', record.ariaHidden);
    });
    lensState.isolated = [];
  }

  function openLens(opener) {
    if (!lensDialog || !lensDialog.hidden) return;
    window.dispatchEvent(new CustomEvent('nc:lens-open'));
    document.dispatchEvent(new CustomEvent('nc:lens-open'));
    lensState.lastFocus = opener || document.activeElement;
    lensState.step = 0;
    lensState.answers = [null, null, null];
    lensState.bodyOverflow = document.body.style.overflow;
    lensDialog.hidden = false;
    document.documentElement.classList.add('sx-lens-open');
    isolateLensBackground();
    document.body.style.overflow = 'hidden';
    renderLensQuestion();
  }

  function closeLens(options) {
    if (!lensDialog || lensDialog.hidden) return;
    lensDialog.hidden = true;
    document.documentElement.classList.remove('sx-lens-open');
    restoreLensBackground();
    document.body.style.overflow = lensState.bodyOverflow;
    lensLive.textContent = '';
    window.dispatchEvent(new CustomEvent('nc:lens-close'));
    if (!(options && options.returnFocus === false) && lensState.lastFocus && document.contains(lensState.lastFocus)) lensState.lastFocus.focus();
  }

  function requestLens(opener) {
    if (!menuOverlayHandoff) {
      openLens(opener);
      return;
    }
    var menu = document.getElementById('nc-menu');
    var headerToggle = document.querySelector('[data-menu-toggle]');
    var returnTarget = menu && !menu.hidden && headerToggle ? headerToggle : opener;
    menuOverlayHandoff.begin({
      target: 'lens',
      cancelEvent: 'nc:lens-request-cancel',
      returnFocus: returnTarget,
      open: openLens
    });
  }

  function onLensClick(event) {
    var open = event.target.closest && event.target.closest('[data-sx-lens-open]');
    if (open) {
      var request = new CustomEvent('nc:lens-request-open', { cancelable: true, detail: { returnFocus: open } });
      if (window.dispatchEvent(request) === false) event.preventDefault();
      return;
    }
    if (!lensDialog || lensDialog.hidden) return;
    var option = event.target.closest && event.target.closest('[data-sx-lens-option]');
    if (option) {
      lensState.answers[lensState.step] = option.getAttribute('data-sx-lens-option');
      Array.prototype.forEach.call(lensView.querySelectorAll('[data-sx-lens-option]'), function (button) {
        button.setAttribute('aria-pressed', button === option ? 'true' : 'false');
      });
      var next = lensView.querySelector('[data-sx-lens-next]');
      if (next) next.disabled = false;
      return;
    }
    if (event.target.closest('[data-sx-lens-close]')) { closeLens(); return; }
    if (event.target.closest('[data-sx-lens-back]')) {
      lensState.step = Math.max(0, lensState.step - 1);
      renderLensQuestion();
      return;
    }
    if (event.target.closest('[data-sx-lens-next]')) {
      if (!lensState.answers[lensState.step]) return;
      lensState.step += 1;
      if (lensState.step < LENS_QUESTIONS.length) renderLensQuestion();
      else renderLensResult();
      return;
    }
    if (event.target.closest('[data-sx-lens-restart]')) {
      lensState.step = 0;
      lensState.answers = [null, null, null];
      renderLensQuestion();
    }
  }

  function onLensKeydown(event) {
    if (!lensDialog || lensDialog.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopImmediatePropagation();
      closeLens();
      return;
    }
    if (event.key !== 'Tab') return;
    var focusable = lensFocusable();
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !lensDialog.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !lensDialog.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }

  function buildLens() {
    lensDialog = document.createElement('div');
    lensDialog.id = 'sx-strategic-lens';
    lensDialog.className = 'sx-lens';
    lensDialog.hidden = true;
    lensDialog.setAttribute('role', 'dialog');
    lensDialog.setAttribute('aria-modal', 'true');
    lensDialog.setAttribute('aria-labelledby', 'sx-lens-title');
    lensDialog.innerHTML = '<div class="sx-lens-shell"><header class="sx-lens-head"><div class="sx-lens-brand">Nick Cavuoto</div><div class="sx-lens-utility">The Strategic Lens</div><button class="sx-lens-close" type="button" data-sx-lens-close><span>Close</span><span class="sx-lens-x" aria-hidden="true"></span></button></header><div class="sx-lens-main" data-sx-lens-view></div><div class="sx-lens-sr" aria-live="polite" aria-atomic="true"></div></div>';
    document.body.appendChild(lensDialog);
    lensView = lensDialog.querySelector('[data-sx-lens-view]');
    lensLive = lensDialog.querySelector('.sx-lens-sr');

    document.addEventListener('click', onLensClick);
    document.addEventListener('keydown', onLensKeydown, true);
    window.addEventListener('pageshow', function (event) { if (event.persisted) closeLens(); });
  }

  window.addEventListener('nc:lens-request-open', function (event) {
    if (!lensDialog) return;
    event.preventDefault();
    requestLens(event.detail && event.detail.returnFocus);
  });
  window.addEventListener('nc:menu-request-open', function () { closeLens({ returnFocus: false }); });
  window.addEventListener('nc:quicknav-open', function () { closeLens({ returnFocus: false }); });

  buildLens();
})();
