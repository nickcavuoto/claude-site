(function () {
  'use strict';

  /* CONTACT_ROUTER_ENGINE_START */
  function selectContactRoute(routes, id) {
    if (!Array.isArray(routes) || typeof id !== 'string' || !/^[a-z]+$/.test(id)) return null;
    for (var index = 0; index < routes.length; index += 1) {
      var route = routes[index];
      if (route && route.id === id) return route;
    }
    return null;
  }

  function mapContactIntent(intent) {
    if (typeof intent !== 'string' || !/^[a-z]+$/.test(intent)) return null;
    var intentRoutes = Object.assign(Object.create(null), {
      emergency: 'business',
      advisory: 'business',
      shoulder: 'business',
      fractional: 'executive',
      speaking: 'speaking',
      media: 'media',
      show: 'show',
      general: 'general'
    });
    return Object.prototype.hasOwnProperty.call(intentRoutes, intent) ? intentRoutes[intent] : null;
  }
  /* CONTACT_ROUTER_ENGINE_END */

  var routeModel = [
    { id: 'business', href: '/work-with-nick/' },
    { id: 'executive', href: '/fractional-executive-inquiry/' },
    { id: 'speaking', href: '/speaking-inquiry/' },
    { id: 'media', href: '/media-inquiries/' },
    { id: 'show', href: '/second-to-none/' },
    { id: 'general', href: '#general-inquiry' }
  ];

  var suggestionCopy = Object.assign(Object.create(null), {
    query: 'Suggested from this link',
    lens: 'Suggested by the Strategic Lens',
    referrer: 'Suggested from the page you came from'
  });

  function descriptionTokens(anchor) {
    return String(anchor.getAttribute('aria-describedby') || '').trim().split(/\s+/).filter(Boolean);
  }

  function addDescription(anchor, id) {
    var tokens = descriptionTokens(anchor);
    if (tokens.indexOf(id) === -1) tokens.push(id);
    anchor.setAttribute('aria-describedby', tokens.join(' '));
  }

  function removeDescription(anchor, id) {
    var tokens = descriptionTokens(anchor).filter(function (token) { return token !== id; });
    if (tokens.length) anchor.setAttribute('aria-describedby', tokens.join(' '));
    else anchor.removeAttribute('aria-describedby');
  }

  function initializeContactRouter() {
    var root = document.querySelector('[data-contact-router]');
    if (!root || root.getAttribute('data-contact-router-ready') === 'true') return;
    if (!window.NCRouteContext || typeof window.NCRouteContext.readIntent !== 'function') return;
    if (typeof window.addEventListener !== 'function' || typeof window.dispatchEvent !== 'function') return;
    if (typeof fetch !== 'function' || typeof FormData !== 'function' || typeof URLSearchParams !== 'function') return;

    var anchors = Array.prototype.slice.call(root.querySelectorAll('[data-contact-route]'));
    if (anchors.length !== routeModel.length) return;

    var routes = [];
    for (var index = 0; index < routeModel.length; index += 1) {
      var expected = routeModel[index];
      var anchor = anchors[index];
      if (!anchor || anchor.getAttribute('data-contact-route') !== expected.id || anchor.getAttribute('href') !== expected.href) return;
      var suggestion = anchor.querySelector('[data-contact-suggestion]');
      var choice = anchor.querySelector('[data-contact-choice]');
      if (!suggestion || suggestion.id !== 'contact-suggestion-' + expected.id) return;
      if (!choice || choice.id !== 'contact-choice-' + expected.id) return;
      routes.push({
        id: expected.id,
        href: expected.href,
        anchor: anchor,
        suggestion: suggestion,
        choice: choice
      });
    }

    var general = document.querySelector('[data-general-inquiry]');
    var heading = general && general.querySelector('#general-inquiry-title');
    var form = general && general.querySelector('form[name="contact"]');
    var success = document.querySelector('[data-success]');
    var error = form && form.querySelector('[data-error]');
    var button = form && form.querySelector('[data-submit]');
    if (!general || general.id !== 'general-inquiry' || !heading || heading.id !== 'general-inquiry-title') return;
    if (!form || !success || !error || !button || typeof form.addEventListener !== 'function') return;
    if (form.getAttribute('name') !== 'contact' || String(form.getAttribute('method') || '').toUpperCase() !== 'POST') return;
    if (form.getAttribute('data-netlify') !== 'true' || form.getAttribute('netlify-honeypot') !== 'bot-field') return;
    var requiredFields = ['form-name', 'bot-field', 'name', 'email', 'company', 'message'];
    for (var fieldIndex = 0; fieldIndex < requiredFields.length; fieldIndex += 1) {
      if (!form.querySelector('[name="' + requiredFields[fieldIndex] + '"]')) return;
    }

    var initialIntent;
    try {
      initialIntent = window.NCRouteContext.readIntent({
        search: window.location.search,
        referrer: document.referrer,
        lensResult: ''
      });
    } catch (initialError) {
      return;
    }

    var suggestedRoute = null;
    var explicitRoute = null;
    var busy = false;

    function applySuggestion(intent) {
      if (!intent || typeof intent !== 'object') return;
      var routeId = mapContactIntent(intent.value);
      var sourceText = typeof intent.source === 'string' && Object.prototype.hasOwnProperty.call(suggestionCopy, intent.source)
        ? suggestionCopy[intent.source]
        : null;
      var nextRoute = routeId ? selectContactRoute(routes, routeId) : null;
      if (!nextRoute || !sourceText) return;

      if (suggestedRoute) {
        suggestedRoute.anchor.classList.remove('is-suggested');
        suggestedRoute.suggestion.hidden = true;
        suggestedRoute.suggestion.textContent = '';
        removeDescription(suggestedRoute.anchor, suggestedRoute.suggestion.id);
      }
      nextRoute.anchor.classList.add('is-suggested');
      nextRoute.suggestion.textContent = 'Suggested route · ' + sourceText;
      nextRoute.suggestion.hidden = false;
      addDescription(nextRoute.anchor, nextRoute.suggestion.id);
      suggestedRoute = nextRoute;
    }

    function setExplicitRoute(route) {
      if (!route || explicitRoute === route) return false;
      if (explicitRoute) {
        explicitRoute.anchor.classList.remove('is-selected');
        explicitRoute.choice.hidden = true;
        explicitRoute.choice.textContent = '';
        removeDescription(explicitRoute.anchor, explicitRoute.choice.id);
      }
      route.anchor.classList.add('is-selected');
      route.choice.textContent = 'Selected route';
      route.choice.hidden = false;
      addDescription(route.anchor, route.choice.id);
      explicitRoute = route;
      return true;
    }

    function emitRouteSelection(route) {
      window.dispatchEvent(new CustomEvent('nc:experience', {
        detail: {
          event: 'contact_route_select',
          route: window.location.pathname,
          mode: 'contact',
          state: 'selected',
          action: route.id
        }
      }));
    }

    function handleRouteClick(event) {
      var anchor = event.target && typeof event.target.closest === 'function'
        ? event.target.closest('[data-contact-route]')
        : null;
      var route = anchor ? selectContactRoute(routes, anchor.getAttribute('data-contact-route')) : null;
      if (!route || route.anchor !== anchor) return;

      var changed = setExplicitRoute(route);
      if (route.id === 'general') {
        event.preventDefault();
        general.hidden = false;
        route.anchor.setAttribute('aria-expanded', 'true');
        if (changed) heading.focus();
      }
      if (changed) emitRouteSelection(route);
    }

    function restoreFormAfterFailure() {
      busy = false;
      form.setAttribute('aria-busy', 'false');
      button.disabled = false;
      button.textContent = 'Send the message';
      error.hidden = false;
      error.focus();
    }

    function handleFormSubmit(event) {
      if (busy) {
        event.preventDefault();
        return;
      }
      if (typeof form.checkValidity === 'function' && !form.checkValidity()) return;

      event.preventDefault();
      busy = true;
      error.hidden = true;
      form.setAttribute('aria-busy', 'true');
      button.disabled = true;
      button.textContent = 'Sending…';

      var request;
      try {
        request = fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(form)).toString()
        });
      } catch (requestError) {
        restoreFormAfterFailure();
        return;
      }

      Promise.resolve(request).then(function (response) {
        if (!response || !response.ok) throw new Error(response ? String(response.status) : 'No response');
        busy = false;
        form.setAttribute('aria-busy', 'false');
        form.hidden = true;
        success.hidden = false;
        success.setAttribute('tabindex', '-1');
        success.focus();
      }).catch(restoreFormAfterFailure);
    }

    function handleLensResult(event) {
      var lensResult = event && event.detail && typeof event.detail.id === 'string' ? event.detail.id : '';
      var intent;
      try {
        intent = window.NCRouteContext.readIntent({ search: '', referrer: '', lensResult: lensResult });
      } catch (lensError) {
        return;
      }
      applySuggestion(intent);
    }

    root.addEventListener('click', handleRouteClick);
    form.addEventListener('submit', handleFormSubmit);
    window.addEventListener('nc:lens-result', handleLensResult);
    root.setAttribute('data-contact-router-ready', 'true');
    root.classList.add('is-enhanced');

    var preserveGeneral = window.location.hash === '#general-inquiry';
    general.hidden = !preserveGeneral;
    selectContactRoute(routes, 'general').anchor.setAttribute('aria-expanded', String(preserveGeneral));
    applySuggestion(initialIntent);
  }

  initializeContactRouter();
})();
