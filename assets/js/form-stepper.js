// Progressive enhancement for the two private task forms, plus the existing
// Speaking Inquiry compatibility flow. Native submission remains available
// until every capability and every durable form contract has been proven.
(function () {
  'use strict';

  var MODE_REGISTRY = {
    'private-advisory-application': 'task5-private',
    'fractional-executive-inquiry': 'task5-fractional',
    'speaking-inquiry': 'speaking-compat'
  };

  var CONFIG = {
    'task5-private': {
      name: 'private-advisory-application',
      route: '/private-advisory-application/',
      mode: 'advisory-application',
      progressLabel: 'Application progress',
      submitLabel: 'Submit application',
      steps: [
        ['you-business', 'You and the business'],
        ['current-state', 'Current state'],
        ['primary-constraint', 'The primary constraint'],
        ['readiness', 'Readiness'],
        ['review-submit', 'Review and submit']
      ],
      controls: [
        ['paa-name', 'name', 'text', 1, 0], ['paa-email', 'email', 'email', 1, 0], ['paa-phone', 'phone', 'tel', 0, 0],
        ['paa-business', 'business', 'text', 1, 0], ['paa-website', 'website', 'url', 0, 0], ['paa-location', 'location', 'text', 0, 0],
        ['paa-what_you_sell', 'what_you_sell', 'textarea', 1, 0], ['paa-revenue', 'revenue', 'select-one', 0, 0],
        ['paa-team_size', 'team_size', 'text', 0, 0], ['paa-years', 'years', 'text', 0, 0],
        ['paa-working_well', 'working_well', 'textarea', 0, 1], ['paa-should_be_better', 'should_be_better', 'textarea', 0, 1],
        ['paa-depends_on_you', 'depends_on_you', 'textarea', 0, 1],
        ['paa-top_problems', 'top_problems', 'textarea', 1, 2], ['paa-core_constraint', 'core_constraint', 'textarea', 0, 2],
        ['paa-already_tried', 'already_tried', 'textarea', 0, 2], ['paa-12mo_result', '12mo_result', 'textarea', 0, 2],
        ['paa-personal_meaning', 'personal_meaning', 'textarea', 0, 2], ['paa-delayed_decision', 'delayed_decision', 'textarea', 0, 2],
        ['paa-other_decision_makers', 'other_decision_makers', 'text', 0, 3],
        ['paa-share_financials-0', 'share_financials', 'radio', 0, 3], ['paa-share_financials-1', 'share_financials', 'radio', 0, 3],
        ['paa-share_financials-2', 'share_financials', 'radio', 0, 3], ['paa-pace', 'pace', 'select-one', 0, 3],
        ['paa-openness', 'openness', 'range', 0, 3], ['paa-support-0', 'support_strategy', 'checkbox', 0, 3],
        ['paa-support-1', 'support_revenue', 'checkbox', 0, 3], ['paa-support-2', 'support_marketing', 'checkbox', 0, 3],
        ['paa-support-3', 'support_team', 'checkbox', 0, 3], ['paa-support-4', 'support_systems', 'checkbox', 0, 3],
        ['paa-support-5', 'support_ai', 'checkbox', 0, 3], ['paa-prior_experience', 'prior_experience', 'textarea', 0, 3],
        ['paa-ready_to_invest-0', 'ready_to_invest', 'radio', 0, 3], ['paa-ready_to_invest-1', 'ready_to_invest', 'radio', 0, 3],
        ['paa-ready_to_invest-2', 'ready_to_invest', 'radio', 0, 3], ['paa-why_nick', 'why_nick', 'textarea', 0, 3],
        ['paa-how_heard', 'how_heard', 'text', 0, 3], ['paa-anything_else', 'anything_else', 'textarea', 0, 3]
      ]
    },
    'task5-fractional': {
      name: 'fractional-executive-inquiry',
      route: '/fractional-executive-inquiry/',
      mode: 'fractional-inquiry',
      progressLabel: 'Inquiry progress',
      submitLabel: 'Submit inquiry',
      steps: [
        ['company-sponsor', 'Company and executive sponsor'],
        ['outcome-obstacle', 'The outcome and the obstacle'],
        ['scope-authority-timing', 'Scope, authority, and timing'],
        ['review-submit', 'Review and submit']
      ],
      controls: [
        ['fei-name', 'name', 'text', 1, 0], ['fei-title', 'title', 'text', 0, 0], ['fei-company', 'company', 'text', 1, 0],
        ['fei-email', 'email', 'email', 1, 0], ['fei-phone', 'phone', 'tel', 0, 0], ['fei-website', 'website', 'url', 0, 0],
        ['fei-location', 'location', 'text', 0, 0], ['fei-revenue', 'revenue', 'select-one', 0, 0],
        ['fei-employees', 'employees', 'text', 0, 0], ['fei-ownership', 'ownership', 'select-one', 0, 0],
        ['fei-sponsor', 'sponsor', 'text', 0, 0], ['fei-outcome_needed', 'outcome_needed', 'textarea', 1, 1],
        ['fei-why_not_now', 'why_not_now', 'textarea', 0, 1], ['fei-functions-0', 'fn_revenue', 'checkbox', 0, 1],
        ['fei-functions-1', 'fn_marketing', 'checkbox', 0, 1], ['fei-functions-2', 'fn_sales', 'checkbox', 0, 1],
        ['fei-functions-3', 'fn_ai', 'checkbox', 0, 1], ['fei-functions-4', 'fn_ops', 'checkbox', 0, 1],
        ['fei-functions-5', 'fn_leadership', 'checkbox', 0, 1], ['fei-role_type', 'role_type', 'select-one', 0, 1],
        ['fei-authority', 'authority', 'textarea', 0, 2], ['fei-internal_resources', 'internal_resources', 'textarea', 0, 2],
        ['fei-start_date', 'start_date', 'date', 0, 2], ['fei-length', 'length', 'text', 0, 2],
        ['fei-budget', 'budget', 'text', 0, 2], ['fei-success_definition', 'success_definition', 'textarea', 0, 2],
        ['fei-cost_of_delay', 'cost_of_delay', 'textarea', 0, 2], ['fei-how_heard', 'how_heard', 'text', 0, 2],
        ['fei-additional_context', 'additional_context', 'textarea', 0, 2]
      ]
    },
    'speaking-compat': {
      name: 'speaking-inquiry',
      route: '/speaking-inquiry/',
      mode: 'speaking-compat',
      submitLabel: 'Submit speaking inquiry',
      steps: [
        ['', 'Organizer and event'], ['', 'Audience, format, and outcome'],
        ['', 'Budget, production, and travel'], ['', 'Review your answers']
      ],
      controls: [
        ['spk-name', 'name', 'text', 1, 0], ['spk-organization', 'organization', 'text', 1, 0], ['spk-role', 'role', 'text', 0, 0],
        ['spk-email', 'email', 'email', 1, 0], ['spk-phone', 'phone', 'tel', 0, 0], ['spk-event_name', 'event_name', 'text', 0, 0],
        ['spk-event_date', 'event_date', 'date', 0, 0], ['spk-event_location', 'event_location', 'text', 0, 0],
        ['spk-audience_size', 'audience_size', 'text', 0, 1], ['spk-audience_description', 'audience_description', 'textarea', 0, 1],
        ['spk-talk', 'talk', 'select-one', 0, 1], ['spk-format', 'format', 'select-one', 0, 1], ['spk-topic', 'topic', 'text', 0, 1],
        ['spk-desired_outcome', 'desired_outcome', 'textarea', 0, 1], ['spk-length', 'length', 'text', 0, 1],
        ['spk-budget', 'budget', 'text', 0, 2], ['spk-travel_production', 'travel_production', 'textarea', 0, 2],
        ['spk-links', 'links', 'url', 0, 2], ['spk-how_heard', 'how_heard', 'text', 0, 2],
        ['spk-additional_context', 'additional_context', 'textarea', 0, 2]
      ]
    }
  };

  function list(root, selector) {
    return Array.prototype.slice.call(root.querySelectorAll(selector));
  }

  function one(root, selector) {
    var matches = list(root, selector);
    return matches.length === 1 ? matches[0] : null;
  }

  function isFunction(value) {
    return typeof value === 'function';
  }

  function hasMethods(target, names) {
    if (!target) return false;
    for (var i = 0; i < names.length; i += 1) if (!isFunction(target[names[i]])) return false;
    return true;
  }

  function hasProperties(target, names) {
    if (!target) return false;
    for (var i = 0; i < names.length; i += 1) if (typeof target[names[i]] === 'undefined') return false;
    return true;
  }

  function text(value) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
  }

  function stripAnnotation(value) {
    return text(value).replace(/\s*\((?:required|optional)\)\s*/gi, ' ').replace(/\s+/g, ' ').trim();
  }

  function applyAllowedPrefill(form, search) {
    var controls = list(form, '[data-prefill-param]');
    if (!controls.length) return true;
    var params;
    try { params = new URLSearchParams(search || ''); } catch (error) { return false; }
    var commits = [];
    for (var i = 0; i < controls.length; i += 1) {
      var control = controls[i];
      var key = control.getAttribute('data-prefill-param');
      var values = params.getAll(key);
      if (values.length !== 1) continue;
      var value = values[0];
      var allowed = (control.getAttribute('data-prefill-values') || '').split(/\s+/).filter(Boolean);
      if (allowed.indexOf(value) !== -1) commits.push([control, value]);
    }
    try {
      for (var c = 0; c < commits.length; c += 1) {
        commits[c][0].value = commits[c][1];
        if (isFunction(commits[c][0].dispatchEvent) && typeof Event === 'function') commits[c][0].dispatchEvent(new Event('change', { bubbles: true }));
      }
    } catch (error) {
      return false;
    }
    return true;
  }

  function valueForReview(element) {
    if (element.tagName === 'SELECT' && typeof element.selectedIndex === 'number' && element.selectedIndex >= 0 && element.options[element.selectedIndex]) {
      return text(element.options[element.selectedIndex].textContent || element.options[element.selectedIndex].text);
    }
    return text(element.value);
  }

  function generatedNodeContract(task5) {
    var specs = [
      ['p', task5 ? ['setAttribute', 'getAttribute'] : [], task5 ? ['textContent', 'parentNode'] : ['textContent'], ['add']],
      ['section', ['appendChild'], [], ['add']],
      ['h3', [], ['textContent'], []],
      ['button', ['setAttribute', 'addEventListener'], task5 ? ['textContent', 'disabled'] : ['textContent'], ['add']],
      ['div', ['appendChild'], [], ['add']],
      ['dl', ['appendChild'], [], []],
      ['dt', [], ['textContent'], []],
      ['dd', [], ['textContent'], []]
    ];
    if (task5) {
      specs.push(['h2', ['setAttribute'], ['textContent'], []]);
      specs.push(['ul', ['appendChild'], [], []]);
      specs.push(['li', ['appendChild'], [], []]);
      specs.push(['a', ['setAttribute', 'addEventListener'], ['textContent'], []]);
    }
    try {
      for (var i = 0; i < specs.length; i += 1) {
        var node = document.createElement(specs[i][0]);
        if (!hasMethods(node, specs[i][1]) || !hasProperties(node, specs[i][2])) return false;
        if (specs[i][3].length && (!node.classList || !hasMethods(node.classList, specs[i][3]))) return false;
      }
    } catch (error) {
      return false;
    }
    return true;
  }

  function capabilityContract(form, refs, task5) {
    var formMethods = ['requestSubmit', 'addEventListener', 'removeEventListener', 'querySelectorAll', 'getAttribute', 'setAttribute', 'removeAttribute'];
    if (task5) formMethods.push('reset');
    if (!hasMethods(form, formMethods) || !hasProperties(form, ['elements', 'hidden']) || typeof form.elements.length !== 'number') return false;
    if (!isFunction(document.createElement) || !isFunction(window.scrollTo) || !generatedNodeContract(task5)) return false;
    if (typeof window.location.pathname !== 'string') return false;
    if (typeof fetch !== 'function' || typeof FormData !== 'function' || typeof URLSearchParams !== 'function') return false;
    if (task5) {
      if (typeof CustomEvent !== 'function' || !isFunction(window.dispatchEvent)) return false;
      try { new CustomEvent('nc:experience', { detail: {} }); } catch (error) { return false; }
    }

    if (!hasProperties(refs.nav, ['hidden']) || !hasProperties(refs.counter, ['hidden', 'textContent'])) return false;
    if (!hasMethods(refs.back, ['addEventListener', 'removeEventListener']) || !hasProperties(refs.back, ['hidden', 'disabled'])) return false;
    if (!hasMethods(refs.next, ['addEventListener', 'removeEventListener']) || !hasProperties(refs.next, ['type', 'disabled', 'textContent'])) return false;
    if (!hasMethods(refs.reviewList, ['replaceChildren']) || (task5 && !hasProperties(refs.reviewList, ['children']))) return false;
    if (!hasMethods(refs.errorReceipt, ['focus']) || !hasProperties(refs.errorReceipt, ['hidden'])) return false;
    if (!hasMethods(refs.success, task5 ? ['focus'] : ['setAttribute', 'focus']) || !hasProperties(refs.success, ['hidden'])) return false;
    if (!hasMethods(refs.identity, ['getAttribute']) || !hasProperties(refs.identity, ['value', 'name', 'disabled'])) return false;
    if (!hasMethods(refs.honeypot, ['getAttribute']) || !hasProperties(refs.honeypot, ['value', 'name', 'disabled'])) return false;

    for (var s = 0; s < refs.steps.length; s += 1) {
      var stepMethods = ['querySelector', 'hasAttribute'];
      if (task5) stepMethods.push('getAttribute');
      if (!hasMethods(refs.steps[s], stepMethods) || !hasProperties(refs.steps[s], ['hidden'])) return false;
      if (!hasMethods(refs.headings[s], ['setAttribute', 'focus', 'getBoundingClientRect']) || !hasProperties(refs.headings[s], ['textContent'])) return false;
    }
    for (var g = 0; g < refs.groups.length; g += 1) if (!hasMethods(refs.groups[g], ['querySelector'])) return false;
    for (var l = 0; l < refs.legends.length; l += 1) if (!hasProperties(refs.legends[l], ['textContent'])) return false;
    for (var a = 0; a < refs.labels.length; a += 1) if (!hasProperties(refs.labels[a], ['textContent'])) return false;
    for (var u = 0; u < refs.outputs.length; u += 1) if (!hasProperties(refs.outputs[u], ['textContent'])) return false;

    for (var c = 0; c < refs.controls.length; c += 1) {
      var control = refs.controls[c];
      var controlMethods = ['closest', 'getAttribute', 'checkValidity'];
      if (task5) controlMethods.push('setAttribute', 'removeAttribute', 'focus', 'getBoundingClientRect');
      else controlMethods.push('reportValidity');
      var controlProperties = ['value', 'name', 'type', 'required', 'disabled'];
      if (task5) controlProperties.push('parentNode', 'validity');
      if (!hasMethods(control, controlMethods) || !hasProperties(control, controlProperties)) return false;
      if ((control.type === 'radio' || control.type === 'checkbox') && typeof control.checked === 'undefined') return false;
      if (task5 && !hasMethods(control.parentNode, ['appendChild', 'removeChild'])) return false;
      if (control.type === 'select-one') {
        if (!control.options || typeof control.options.length !== 'number') return false;
        for (var o = 0; o < control.options.length; o += 1) {
          var optionProperties = ['value', 'text', 'textContent'];
          if (task5) optionProperties.push('selected');
          if (!hasProperties(control.options[o], optionProperties)) return false;
        }
      }
    }

    if (task5) {
      if (!form.classList || !hasMethods(form.classList, ['add', 'remove'])) return false;
      if (!hasMethods(refs.progress, ['getAttribute']) || !hasProperties(refs.progress, ['hidden'])) return false;
      if (!hasProperties(refs.currentName, ['textContent']) || !hasProperties(refs.progressList, ['children'])) return false;
      for (var p = 0; p < refs.progressItems.length; p += 1) {
        if (!hasMethods(refs.progressItems[p], ['getAttribute', 'setAttribute', 'removeAttribute']) || !hasProperties(refs.progressItems[p], ['textContent'])) return false;
      }
      if (!hasMethods(refs.errorSummary, ['replaceChildren', 'focus', 'getBoundingClientRect']) || !hasProperties(refs.errorSummary, ['hidden', 'children'])) return false;
      if (!hasProperties(refs.nextLabel, ['textContent'])) return false;
    }
    return true;
  }

  function collect(form, config, task5) {
    var refs = {};
    refs.steps = list(form, '[data-step]');
    refs.controls = list(form, 'input, select, textarea').filter(function (control) {
      return control.getAttribute('name') !== 'form-name' && control.getAttribute('name') !== 'bot-field';
    });
    refs.headings = refs.steps.map(function (step) { return step.querySelector('legend, h2, h3'); });
    refs.groups = list(form, 'fieldset').filter(function (group) { return refs.steps.indexOf(group) < 0; });
    refs.legends = list(form, 'legend');
    refs.labels = list(form, 'label');
    refs.outputs = list(form, 'output');
    refs.meta = refs.controls.map(function (control) {
      var id = control.getAttribute('id');
      var owner = control.closest('[data-step]');
      var group = control.type === 'radio' || control.type === 'checkbox' ? control.closest('fieldset') : null;
      return {
        owner: owner,
        group: group && refs.steps.indexOf(group) < 0 ? group : null,
        legend: group && refs.steps.indexOf(group) < 0 ? group.querySelector('legend') : null,
        label: id ? one(form, 'label[for="' + id + '"]') : null,
        output: control.type === 'range' && id ? one(form, 'output[for="' + id + '"]') : null,
        question: '', option: '', options: [], stepIndex: -1
      };
    });
    refs.nav = one(form, '[data-fnav]');
    refs.back = one(form, '[data-back]');
    refs.next = one(form, '[data-next]');
    refs.counter = one(form, '[data-counter]');
    refs.reviewList = one(form, '[data-review-list]');
    refs.errorReceipt = one(form, '[data-error]');
    refs.success = document.querySelector('[data-success]');
    refs.identity = one(form, 'input[name="form-name"]');
    refs.honeypot = one(form, '[name="bot-field"]');
    if (task5) {
      refs.progress = one(form, '[data-stepper-progress]');
      refs.currentName = one(form, '[data-stepper-current]');
      refs.progressList = one(form, '[data-stepper-list]');
      refs.progressItems = list(form, '[data-stepper-progress-item]');
      refs.errorSummary = one(form, '[data-error-summary]');
      refs.nextLabel = one(refs.next || form, '[data-next-label]');
    }
    return refs;
  }

  function structureContract(form, config, refs, task5) {
    if (form.getAttribute('name') !== config.name || String(form.getAttribute('method')).toUpperCase() !== 'POST') return false;
    if (!refs.nav || !refs.back || !refs.next || !refs.counter || !refs.reviewList || !refs.errorReceipt || !refs.success || !refs.identity || !refs.honeypot) return false;
    if (refs.identity.value !== config.name || refs.identity.getAttribute('name') !== 'form-name') return false;
    if (refs.honeypot.getAttribute('name') !== 'bot-field') return false;
    if (refs.steps.length !== config.steps.length || refs.controls.length !== config.controls.length) return false;
    if (!refs.steps[refs.steps.length - 1].hasAttribute('data-review')) return false;

    if (task5) {
      if (form.getAttribute('data-persist') !== 'none' || form.getAttribute('aria-busy') !== 'false') return false;
      if (!refs.progress || !refs.currentName || !refs.progressList || !refs.errorSummary || !refs.nextLabel) return false;
      if (refs.progress.getAttribute('aria-label') !== config.progressLabel || refs.progressItems.length !== config.steps.length) return false;
      if (refs.progress.hidden !== true || refs.counter.hidden !== true || refs.back.hidden !== true || refs.nav.hidden !== false) return false;
      if (refs.next.type !== 'submit' || refs.nextLabel.textContent !== config.submitLabel) return false;
    } else {
      if (refs.nav.hidden !== true || refs.back.hidden !== true || refs.next.type !== 'button' || refs.next.textContent !== 'Continue') return false;
    }

    for (var s = 0; s < config.steps.length; s += 1) {
      if (!refs.headings[s]) return false;
      var expectedTitle = s === config.steps.length - 1 && task5 ? 'Review your answers' : config.steps[s][1];
      if (text(refs.headings[s].textContent) !== expectedTitle) return false;
      if (task5) {
        if (refs.steps[s].getAttribute('data-step-id') !== config.steps[s][0] || refs.steps[s].getAttribute('data-step-title') !== config.steps[s][1]) return false;
        if (refs.progressItems[s].getAttribute('data-stepper-progress-item') !== config.steps[s][0] || text(refs.progressItems[s].textContent) !== config.steps[s][1]) return false;
      }
    }

    for (var c = 0; c < config.controls.length; c += 1) {
      var expected = config.controls[c];
      var control = refs.controls[c];
      var meta = refs.meta[c];
      var owner = meta.owner;
      if (!owner || owner !== refs.steps[expected[4]]) return false;
      if (control.getAttribute('id') !== expected[0] || control.name !== expected[1] || control.type !== expected[2] || Boolean(control.required) !== Boolean(expected[3])) return false;
      if (!meta.label) return false;
      if ((control.type === 'radio' || control.type === 'checkbox') && (!meta.group || !meta.legend)) return false;
      if (task5 && control.type === 'range' && !meta.output) return false;
      meta.stepIndex = expected[4];
      meta.question = stripAnnotation(typeof control.questionLabel === 'string' ? control.questionLabel : meta.legend ? meta.legend.textContent : meta.label.textContent);
      meta.option = text(typeof control.optionLabel === 'string' ? control.optionLabel : meta.label.textContent);
      if (!meta.question || !meta.option) return false;
      if (control.type === 'select-one') {
        for (var o = 0; o < control.options.length; o += 1) {
          meta.options.push({ value: String(control.options[o].value), text: text(control.options[o].textContent || control.options[o].text) });
        }
      }
    }
    return true;
  }

  function installTask5(form, config, refs) {
    var current = 0;
    var submitting = false;
    var completed = {};
    var errors = [];
    var authoredAria = [];
    var listeners = [];
    var reviewEdits = [];
    var persistInSession = form.getAttribute('data-persist') === 'session';
    if (persistInSession) return false;

    function listen(target, eventName, handler) {
      target.addEventListener(eventName, handler);
      listeners.push([target, eventName, handler]);
    }

    function emit(state, action) {
      try {
        window.dispatchEvent(new CustomEvent('nc:experience', {
          detail: { event: 'private_form_flow', route: config.route, mode: config.mode, state: state, action: action }
        }));
      } catch (error) {
        return false;
      }
      return true;
    }

    function headingFor(index) {
      return refs.headings[index];
    }

    function scrollToTarget(target) {
      var rect = target.getBoundingClientRect();
      window.scrollTo({ top: rect.top + window.scrollY - 120, behavior: 'auto' });
    }

    function updateRange(target) {
      if (!target || target.type !== 'range') return;
      var meta = metaFor(target);
      if (meta && meta.output) meta.output.textContent = target.value;
    }

    function setNextLabel(value) {
      refs.nextLabel.textContent = value;
    }

    function updateProgress(index) {
      refs.currentName.textContent = config.steps[index][1];
      refs.counter.textContent = 'Step ' + (index + 1) + ' of ' + refs.steps.length;
      for (var i = 0; i < refs.progressItems.length; i += 1) {
        if (i < index) {
          refs.progressItems[i].setAttribute('data-state', 'complete');
          refs.progressItems[i].removeAttribute('aria-current');
        } else if (i === index) {
          refs.progressItems[i].setAttribute('data-state', 'current');
          refs.progressItems[i].setAttribute('aria-current', 'step');
        } else {
          refs.progressItems[i].removeAttribute('data-state');
          refs.progressItems[i].removeAttribute('aria-current');
        }
      }
    }

    function navigationSnapshot() {
      return {
        current: current,
        stepHidden: refs.steps.map(function (step) { return step.hidden; }),
        backHidden: refs.back.hidden,
        nextLabel: refs.nextLabel.textContent,
        currentName: refs.currentName.textContent,
        counter: refs.counter.textContent,
        progress: refs.progressItems.map(function (item) {
          return { state: item.getAttribute('data-state'), current: item.getAttribute('aria-current') };
        }),
        reviewChildren: Array.prototype.slice.call(refs.reviewList.children),
        reviewEdits: reviewEdits.slice()
      };
    }

    function restoreNavigation(snapshot) {
      current = snapshot.current;
      for (var i = 0; i < refs.steps.length; i += 1) safely(function (index) { return function () { refs.steps[index].hidden = snapshot.stepHidden[index]; }; }(i));
      safely(function () { refs.back.hidden = snapshot.backHidden; });
      safely(function () { refs.nextLabel.textContent = snapshot.nextLabel; });
      safely(function () { refs.currentName.textContent = snapshot.currentName; });
      safely(function () { refs.counter.textContent = snapshot.counter; });
      for (var p = 0; p < refs.progressItems.length; p += 1) {
        restoreAttribute(refs.progressItems[p], 'data-state', snapshot.progress[p].state);
        restoreAttribute(refs.progressItems[p], 'aria-current', snapshot.progress[p].current);
      }
      safely(function () { refs.reviewList.replaceChildren.apply(refs.reviewList, snapshot.reviewChildren); });
      reviewEdits = snapshot.reviewEdits;
    }

    function show(index, focusHeading) {
      var target = Math.max(0, Math.min(index, refs.steps.length - 1));
      var review = null;
      var snapshot = navigationSnapshot();
      try {
        if (refs.steps[target].hasAttribute('data-review')) review = createReview();
        current = target;
        for (var i = 0; i < refs.steps.length; i += 1) refs.steps[i].hidden = i !== current;
        refs.back.hidden = current === 0;
        setNextLabel(current === refs.steps.length - 1 ? config.submitLabel : 'Continue');
        updateProgress(current);
        if (review) {
          refs.reviewList.replaceChildren.apply(refs.reviewList, review.nodes);
          reviewEdits = review.edits;
        }
        if (focusHeading) {
          var heading = headingFor(current);
          heading.setAttribute('tabindex', '-1');
          heading.focus();
          scrollToTarget(heading);
        }
      } catch (error) {
        restoreNavigation(snapshot);
        return false;
      }
      return true;
    }

    function controllerRecord(control) {
      for (var i = 0; i < authoredAria.length; i += 1) if (authoredAria[i].control === control) return authoredAria[i];
      var record = {
        control: control,
        describedBy: control.getAttribute('aria-describedby'),
        invalid: control.getAttribute('aria-invalid')
      };
      authoredAria.push(record);
      return record;
    }

    function metaFor(control) {
      var index = refs.controls.indexOf(control);
      return index < 0 ? null : refs.meta[index];
    }

    function labelFor(control) {
      var meta = metaFor(control);
      return meta ? meta.question : text(control.name);
    }

    function optionLabel(control) {
      var meta = metaFor(control);
      return meta ? meta.option : text(control.value);
    }

    function errorMessage(control) {
      var label = labelFor(control);
      var validity = control.validity || {};
      if (validity.valueMissing) return label + ' is required.';
      if (validity.typeMismatch && control.type === 'email') return 'Enter an email address in the expected format.';
      if (validity.typeMismatch && control.type === 'url') return 'Enter a complete website address, including https://.';
      return 'Correct ' + label + '.';
    }

    function findError(control) {
      for (var i = 0; i < errors.length; i += 1) if (errors[i].control === control) return errors[i];
      return null;
    }

    function addFieldError(control) {
      var existing = findError(control);
      if (existing) {
        existing.node.textContent = errorMessage(control);
        return existing;
      }
      var record = controllerRecord(control);
      var id = control.getAttribute('id');
      var node = document.createElement('p');
      node.classList.add('nc-form-field-error');
      node.setAttribute('id', id + '-stepper-error');
      node.setAttribute('data-stepper-error-for', id);
      node.textContent = errorMessage(control);
      var parent = control.parentNode;
      existing = { control: control, node: node };
      errors.push(existing);
      try {
        parent.appendChild(node);
        control.setAttribute('aria-invalid', 'true');
        control.setAttribute('aria-describedby', text((record.describedBy || '') + ' ' + node.getAttribute('id')));
      } catch (error) {
        errors.splice(errors.indexOf(existing), 1);
        safely(function () { parent.removeChild(node); });
        throw error;
      }
      return existing;
    }

    function removeFieldError(control) {
      var existing = findError(control);
      if (!existing) return;
      if (existing.node.parentNode) existing.node.parentNode.removeChild(existing.node);
      errors.splice(errors.indexOf(existing), 1);
      var record = controllerRecord(control);
      if (record.invalid == null) control.removeAttribute('aria-invalid');
      else control.setAttribute('aria-invalid', record.invalid);
      if (record.describedBy == null) control.removeAttribute('aria-describedby');
      else control.setAttribute('aria-describedby', record.describedBy);
    }

    function stepIndexFor(control) {
      var meta = metaFor(control);
      return meta ? meta.stepIndex : -1;
    }

    function revealAndFocus(control) {
      if (!show(stepIndexFor(control), false)) return;
      control.focus();
      scrollToTarget(control);
    }

    function rebuildSummary(focusSummary) {
      if (!errors.length) {
        refs.errorSummary.replaceChildren();
        refs.errorSummary.hidden = true;
        return true;
      }
      var title = document.createElement('h2');
      title.setAttribute('id', config.name + '-error-title');
      title.textContent = 'Check the following answers';
      var intro = document.createElement('p');
      intro.textContent = 'Some answers need your attention before you continue.';
      var items = document.createElement('ul');
      for (var i = 0; i < errors.length; i += 1) {
        (function (entry) {
          var item = document.createElement('li');
          var link = document.createElement('a');
          var id = entry.control.getAttribute('id');
          link.setAttribute('href', '#' + id);
          link.setAttribute('data-stepper-summary-for', id);
          link.textContent = entry.node.textContent;
          link.addEventListener('click', function (event) {
            event.preventDefault();
            revealAndFocus(entry.control);
          });
          item.appendChild(link);
          items.appendChild(item);
        }(errors[i]));
      }
      refs.errorSummary.replaceChildren(title, intro, items);
      refs.errorSummary.hidden = false;
      if (focusSummary) {
        refs.errorSummary.focus();
        scrollToTarget(refs.errorSummary);
      }
      return true;
    }

    function validationSnapshot() {
      return {
        errors: errors.slice(),
        errorState: errors.map(function (entry) { return { entry: entry, parent: entry.node.parentNode, text: entry.node.textContent }; }),
        authoredAria: authoredAria.slice(),
        controls: refs.controls.map(function (control) {
          return { invalid: control.getAttribute('aria-invalid'), describedBy: control.getAttribute('aria-describedby') };
        }),
        summaryChildren: Array.prototype.slice.call(refs.errorSummary.children),
        summaryHidden: refs.errorSummary.hidden
      };
    }

    function restoreValidation(snapshot) {
      for (var i = 0; i < errors.length; i += 1) {
        if (snapshot.errors.indexOf(errors[i]) < 0 && errors[i].node.parentNode) safely(function (entry) { return function () { entry.node.parentNode.removeChild(entry.node); }; }(errors[i]));
      }
      for (var e = 0; e < snapshot.errorState.length; e += 1) {
        (function (state) {
          safely(function () { state.entry.node.textContent = state.text; });
          if (!state.entry.node.parentNode && state.parent) safely(function () { state.parent.appendChild(state.entry.node); });
        }(snapshot.errorState[e]));
      }
      errors = snapshot.errors.slice();
      authoredAria = snapshot.authoredAria.slice();
      for (var c = 0; c < refs.controls.length; c += 1) {
        restoreAttribute(refs.controls[c], 'aria-invalid', snapshot.controls[c].invalid);
        restoreAttribute(refs.controls[c], 'aria-describedby', snapshot.controls[c].describedBy);
      }
      safely(function () { refs.errorSummary.replaceChildren.apply(refs.errorSummary, snapshot.summaryChildren); });
      safely(function () { refs.errorSummary.hidden = snapshot.summaryHidden; });
    }

    function validateControls(controls, focusSummary) {
      var snapshot = validationSnapshot();
      var valid = true;
      try {
        for (var i = 0; i < controls.length; i += 1) {
          if (controls[i].checkValidity()) removeFieldError(controls[i]);
          else { valid = false; addFieldError(controls[i]); }
        }
        rebuildSummary(focusSummary);
      } catch (error) {
        restoreValidation(snapshot);
        return false;
      }
      return valid;
    }

    function controlsForStep(index) {
      return refs.controls.filter(function (control, controlIndex) { return refs.meta[controlIndex].stepIndex === index; });
    }

    function selectedText(control) {
      if (control.type === 'select-one') {
        if (!String(control.value).trim()) return '';
        var meta = metaFor(control);
        for (var i = 0; meta && i < meta.options.length; i += 1) {
          if (meta.options[i].value === String(control.value)) return meta.options[i].text;
        }
      }
      return String(control.value == null ? '' : control.value);
    }

    function rowsForStep(index) {
      var controls = controlsForStep(index);
      var rows = [];
      var seenRadio = {};
      for (var i = 0; i < controls.length; i += 1) {
        var control = controls[i];
        if (control.type === 'radio') {
          if (seenRadio[control.name]) continue;
          seenRadio[control.name] = true;
          var selected = refs.controls.filter(function (candidate) { return candidate.name === control.name && candidate.checked; });
          if (selected.length) rows.push([labelFor(control), selected.map(optionLabel).join(', ')]);
        } else if (control.type === 'checkbox') {
          if (control.checked) rows.push([labelFor(control), optionLabel(control)]);
        } else {
          var value = selectedText(control);
          if (control.type === 'range' || value.trim()) rows.push([labelFor(control), value]);
        }
      }
      return rows;
    }

    function createReview() {
      var nodes = [];
      var edits = [];
      for (var i = 0; i < refs.steps.length - 1; i += 1) {
        (function (index) {
          var group = document.createElement('section');
          group.classList.add('rev-group');
          var heading = document.createElement('h3');
          heading.textContent = config.steps[index][1];
          var edit = document.createElement('button');
          edit.setAttribute('type', 'button');
          edit.classList.add('rev-edit');
          edit.textContent = 'Edit ' + config.steps[index][1];
          edit.addEventListener('click', function () { show(index, true); });
          edits.push(edit);
          var head = document.createElement('div');
          head.classList.add('rev-actions');
          head.appendChild(heading);
          head.appendChild(edit);
          group.appendChild(head);
          var rows = rowsForStep(index);
          if (!rows.length) {
            var empty = document.createElement('p');
            empty.classList.add('rev-empty');
            empty.textContent = 'Nothing entered yet.';
            group.appendChild(empty);
          } else {
            var definitions = document.createElement('dl');
            for (var r = 0; r < rows.length; r += 1) {
              var term = document.createElement('dt');
              var description = document.createElement('dd');
              term.textContent = rows[r][0];
              description.textContent = rows[r][1];
              definitions.appendChild(term);
              definitions.appendChild(description);
            }
            group.appendChild(definitions);
          }
          nodes.push(group);
        }(i));
      }
      return { nodes: nodes, edits: edits };
    }

    function refreshReview() {
      var oldChildren = Array.prototype.slice.call(refs.reviewList.children);
      var oldEdits = reviewEdits.slice();
      try {
        var review = createReview();
        refs.reviewList.replaceChildren.apply(refs.reviewList, review.nodes);
        reviewEdits = review.edits;
      } catch (error) {
        safely(function () { refs.reviewList.replaceChildren.apply(refs.reviewList, oldChildren); });
        reviewEdits = oldEdits;
        return false;
      }
      return true;
    }

    function setReviewEditsDisabled(disabled) {
      for (var i = 0; i < reviewEdits.length; i += 1) reviewEdits[i].disabled = disabled;
    }

    function setBusy(busy) {
      form.setAttribute('aria-busy', busy ? 'true' : 'false');
      if (busy) form.classList.add('nc-form-busy');
      else form.classList.remove('nc-form-busy');
      refs.next.disabled = busy;
      refs.back.disabled = busy;
      setReviewEditsDisabled(busy);
      setNextLabel(busy ? 'Sending…' : config.submitLabel);
    }

    function fail() {
      submitting = false;
      safely(function () { form.hidden = false; });
      safely(function () { refs.success.hidden = true; });
      safely(function () { form.setAttribute('aria-busy', 'false'); });
      safely(function () { form.classList.remove('nc-form-busy'); });
      safely(function () { refs.next.disabled = false; });
      safely(function () { refs.back.disabled = false; });
      for (var i = 0; i < reviewEdits.length; i += 1) safely(function (edit) { return function () { edit.disabled = false; }; }(reviewEdits[i]));
      safely(function () { setNextLabel(config.submitLabel); });
      safely(function () { refs.errorReceipt.hidden = false; });
      safely(function () { refs.errorReceipt.focus(); });
      emit('failed', 'submit');
    }

    function clearAllErrors() {
      while (errors.length) removeFieldError(errors[0].control);
      refs.errorSummary.replaceChildren();
      refs.errorSummary.hidden = true;
    }

    function successSnapshot() {
      var elements = [refs.identity, refs.honeypot].concat(refs.controls);
      return {
        elements: elements.map(function (element) {
          var options = element.options && typeof element.options.length === 'number' ? Array.prototype.slice.call(element.options) : [];
          return {
            element: element,
            value: element.value,
            hasChecked: typeof element.checked !== 'undefined',
            checked: element.checked,
            options: options.map(function (option) { return { option: option, selected: option.selected }; })
          };
        }),
        outputs: refs.outputs.map(function (output) { return { output: output, text: output.textContent }; }),
        validation: validationSnapshot(),
        navigation: navigationSnapshot(),
        completed: Object.assign({}, completed),
        formHidden: form.hidden,
        successHidden: refs.success.hidden,
        errorHidden: refs.errorReceipt.hidden,
        formClass: form.getAttribute('class'),
        busy: form.getAttribute('aria-busy'),
        nextDisabled: refs.next.disabled,
        backDisabled: refs.back.disabled,
        editDisabled: reviewEdits.map(function (edit) { return edit.disabled; })
      };
    }

    function restoreSuccess(snapshot) {
      for (var i = 0; i < snapshot.elements.length; i += 1) {
        (function (state) {
          safely(function () { state.element.value = state.value; });
          if (state.hasChecked) safely(function () { state.element.checked = state.checked; });
          for (var o = 0; o < state.options.length; o += 1) safely(function (optionState) { return function () { optionState.option.selected = optionState.selected; }; }(state.options[o]));
        }(snapshot.elements[i]));
      }
      for (var u = 0; u < snapshot.outputs.length; u += 1) safely(function (state) { return function () { state.output.textContent = state.text; }; }(snapshot.outputs[u]));
      restoreValidation(snapshot.validation);
      restoreNavigation(snapshot.navigation);
      completed = Object.assign({}, snapshot.completed);
      safely(function () { form.hidden = snapshot.formHidden; });
      safely(function () { refs.success.hidden = snapshot.successHidden; });
      safely(function () { refs.errorReceipt.hidden = snapshot.errorHidden; });
      restoreAttribute(form, 'class', snapshot.formClass);
      restoreAttribute(form, 'aria-busy', snapshot.busy);
      safely(function () { refs.next.disabled = snapshot.nextDisabled; });
      safely(function () { refs.back.disabled = snapshot.backDisabled; });
      for (var e = 0; e < reviewEdits.length; e += 1) safely(function (index) { return function () { reviewEdits[index].disabled = snapshot.editDisabled[index]; }; }(e));
    }

    function succeed() {
      var snapshot;
      try {
        snapshot = successSnapshot();
        form.reset();
        for (var i = 0; i < refs.controls.length; i += 1) updateRange(refs.controls[i]);
        clearAllErrors();
        refs.reviewList.replaceChildren();
        reviewEdits = [];
        refs.errorReceipt.hidden = true;
        submitting = false;
        setBusy(false);
        completed = {};
        if (!show(0, false)) throw new Error('Unable to reset form navigation');
        form.hidden = true;
        refs.success.hidden = false;
        refs.success.focus();
      } catch (error) {
        if (snapshot) restoreSuccess(snapshot);
        fail();
        return;
      }
      emit('succeeded', 'submit');
    }

    function submit(event) {
      event.preventDefault();
      if (submitting) return;
      if (!validateControls(refs.controls, false)) {
        var first = errors.length ? errors[0].control : null;
        if (first) show(stepIndexFor(first), false);
        if (!refs.errorSummary.hidden) safely(function () { refs.errorSummary.focus(); scrollToTarget(refs.errorSummary); });
        emit('validation_failed', 'full-form');
        return;
      }
      submitting = true;
      refs.errorReceipt.hidden = true;
      setBusy(true);
      emit('submitting', 'submit');
      var request;
      try {
        request = fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(form)).toString()
        });
      } catch (error) {
        fail();
        return;
      }
      if (!request || !isFunction(request.then)) {
        fail();
        return;
      }
      request.then(function (response) {
        if (!response || !response.ok) throw new Error('Submission failed');
        succeed();
      }).catch(fail);
    }

    function next(event) {
      event.preventDefault();
      if (submitting) return;
      if (current === refs.steps.length - 1) {
        if (!validateControls(refs.controls, false)) {
          var first = errors.length ? errors[0].control : null;
          if (first) show(stepIndexFor(first), false);
          if (!refs.errorSummary.hidden) safely(function () { refs.errorSummary.focus(); scrollToTarget(refs.errorSummary); });
          emit('validation_failed', 'full-form');
          return;
        }
        form.requestSubmit();
        return;
      }
      var controls = controlsForStep(current);
      if (!validateControls(controls, true)) {
        emit('validation_failed', config.steps[current][0]);
        return;
      }
      var action = config.steps[current][0];
      if (!show(current + 1, true)) return;
      if (!completed[action]) {
        completed[action] = true;
        emit('step_completed', action);
      }
    }

    function back(event) {
      event.preventDefault();
      if (!submitting) show(current - 1, true);
    }

    function update(event) {
      var control = event.target || null;
      if (!control || refs.controls.indexOf(control) < 0) return;
      safely(function () { updateRange(control); });
      if (control.checkValidity()) safely(function () { removeFieldError(control); rebuildSummary(false); });
      if (current === refs.steps.length - 1) refreshReview();
    }

    var authored = {
      stepHidden: refs.steps.map(function (step) { return step.hidden; }),
      progressHidden: refs.progress.hidden,
      progressCurrent: refs.currentName.textContent,
      progressStates: refs.progressItems.map(function (item) { return item.getAttribute('data-state'); }),
      progressAriaCurrent: refs.progressItems.map(function (item) { return item.getAttribute('aria-current'); }),
      counterHidden: refs.counter.hidden,
      counterText: refs.counter.textContent,
      navHidden: refs.nav.hidden,
      backHidden: refs.back.hidden,
      backDisabled: refs.back.disabled,
      nextType: refs.next.type,
      nextDisabled: refs.next.disabled,
      nextLabel: refs.nextLabel.textContent,
      ready: form.getAttribute('data-stepper-ready')
    };

    function safely(operation) {
      try { operation(); } catch (error) { return false; }
      return true;
    }

    function restoreAttribute(node, name, value) {
      safely(function () {
        if (value == null) node.removeAttribute(name);
        else node.setAttribute(name, value);
      });
    }

    try {
      listen(form, 'submit', submit);
      listen(form, 'input', update);
      listen(form, 'change', update);
      listen(refs.next, 'click', next);
      listen(refs.back, 'click', back);
      refs.next.type = 'button';
      refs.nav.hidden = false;
      refs.counter.hidden = false;
      refs.progress.hidden = false;
      form.setAttribute('data-stepper-ready', 'true');
      if (!show(0, false)) throw new Error('Unable to initialize form');
      for (var r = 0; r < refs.controls.length; r += 1) updateRange(refs.controls[r]);
      return true;
    } catch (error) {
      for (var l = listeners.length - 1; l >= 0; l -= 1) {
        (function (record) { safely(function () { record[0].removeEventListener(record[1], record[2]); }); }(listeners[l]));
      }
      for (var h = 0; h < refs.steps.length; h += 1) {
        (function (index) { safely(function () { refs.steps[index].hidden = authored.stepHidden[index]; }); }(h));
      }
      for (var p = refs.progressItems.length - 1; p >= 0; p -= 1) {
        restoreAttribute(refs.progressItems[p], 'aria-current', authored.progressAriaCurrent[p]);
        restoreAttribute(refs.progressItems[p], 'data-state', authored.progressStates[p]);
      }
      safely(function () { refs.progress.hidden = authored.progressHidden; });
      safely(function () { refs.currentName.textContent = authored.progressCurrent; });
      safely(function () { refs.counter.hidden = authored.counterHidden; });
      safely(function () { refs.counter.textContent = authored.counterText; });
      safely(function () { refs.nav.hidden = authored.navHidden; });
      safely(function () { refs.back.hidden = authored.backHidden; });
      safely(function () { refs.back.disabled = authored.backDisabled; });
      safely(function () { refs.next.type = authored.nextType; });
      safely(function () { refs.next.disabled = authored.nextDisabled; });
      safely(function () { refs.nextLabel.textContent = authored.nextLabel; });
      restoreAttribute(form, 'data-stepper-ready', authored.ready);
      return false;
    }
  }

  function installSpeaking(form, config, refs) {
    var current = 0;
    var submitting = false;
    var listeners = [];
    var persistInSession = form.getAttribute('data-persist') === 'session';
    var prefillValues = refs.controls.map(function (control) { return control.value; });
    if (persistInSession) return false;

    function listen(target, eventName, handler) {
      target.addEventListener(eventName, handler);
      listeners.push([target, eventName, handler]);
    }

    function scrollToTarget(target) {
      var rect = target.getBoundingClientRect();
      window.scrollTo({ top: rect.top + window.scrollY - 120, behavior: 'auto' });
    }

    function metaFor(control) {
      var index = refs.controls.indexOf(control);
      return index < 0 ? null : refs.meta[index];
    }

    function labelFor(control) {
      var meta = metaFor(control);
      return meta ? meta.question : text(control.name);
    }

    function optionLabel(control) {
      var meta = metaFor(control);
      return meta ? meta.option : text(control.value);
    }

    function controlsForStep(index) {
      return refs.controls.filter(function (control, controlIndex) { return refs.meta[controlIndex].stepIndex === index; });
    }

    function createReview() {
      var nodes = [];
      for (var i = 0; i < refs.steps.length - 1; i += 1) {
        (function (index) {
          var rows = [];
          var controls = controlsForStep(index);
          for (var c = 0; c < controls.length; c += 1) {
            var control = controls[c];
            if ((control.type === 'checkbox' || control.type === 'radio') && control.checked) rows.push([labelFor(control), optionLabel(control)]);
            else if (control.type !== 'checkbox' && control.type !== 'radio' && String(control.value).trim()) rows.push([labelFor(control), valueForReview(control)]);
          }
          if (!rows.length) return;
          var group = document.createElement('section');
          group.classList.add('rev-group');
          var heading = document.createElement('h3');
          heading.textContent = config.steps[index][1];
          var edit = document.createElement('button');
          edit.setAttribute('type', 'button');
          edit.classList.add('rev-edit');
          edit.textContent = 'Edit';
          edit.setAttribute('aria-label', 'Edit ' + config.steps[index][1]);
          edit.addEventListener('click', function () { show(index, true); });
          var head = document.createElement('div');
          head.classList.add('rev-actions');
          head.appendChild(heading);
          head.appendChild(edit);
          group.appendChild(head);
          var definitions = document.createElement('dl');
          for (var r = 0; r < rows.length; r += 1) {
            var term = document.createElement('dt');
            var description = document.createElement('dd');
            term.textContent = rows[r][0];
            description.textContent = rows[r][1];
            definitions.appendChild(term);
            definitions.appendChild(description);
          }
          group.appendChild(definitions);
          nodes.push(group);
        }(i));
      }
      if (!nodes.length) {
        var empty = document.createElement('p');
        empty.classList.add('rev-empty');
        empty.textContent = 'Nothing entered yet.';
        nodes.push(empty);
      }
      return nodes;
    }

    function show(index, focusHeading) {
      var target = Math.max(0, Math.min(index, refs.steps.length - 1));
      var review = null;
      try {
        if (refs.steps[target].hasAttribute('data-review')) review = createReview();
        current = target;
        for (var i = 0; i < refs.steps.length; i += 1) refs.steps[i].hidden = i !== current;
        refs.back.hidden = current === 0;
        refs.counter.textContent = 'Step ' + (current + 1) + ' of ' + refs.steps.length;
        refs.next.textContent = current === refs.steps.length - 1 ? config.submitLabel : 'Continue';
        if (review) refs.reviewList.replaceChildren.apply(refs.reviewList, review);
        if (focusHeading) {
          refs.headings[current].setAttribute('tabindex', '-1');
          refs.headings[current].focus();
          scrollToTarget(refs.headings[current]);
        }
      } catch (error) {
        return false;
      }
      return true;
    }

    function stepValid(index) {
      var controls = controlsForStep(index);
      for (var i = 0; i < controls.length; i += 1) {
        if (!controls[i].checkValidity()) {
          controls[i].reportValidity();
          return false;
        }
      }
      return true;
    }

    function fail() {
      submitting = false;
      form.hidden = false;
      refs.success.hidden = true;
      refs.next.disabled = false;
      refs.back.disabled = false;
      refs.next.textContent = config.submitLabel;
      refs.errorReceipt.hidden = false;
      refs.errorReceipt.focus();
    }

    function succeed() {
      submitting = false;
      refs.success.setAttribute('tabindex', '-1');
      form.hidden = true;
      refs.success.hidden = false;
      refs.success.focus();
    }

    function submit(event) {
      event.preventDefault();
      if (submitting) return;
      for (var i = 0; i < refs.steps.length - 1; i += 1) {
        if (!stepValid(i)) { show(i, false); return; }
      }
      submitting = true;
      refs.errorReceipt.hidden = true;
      refs.next.disabled = true;
      refs.back.disabled = true;
      refs.next.textContent = 'Sending…';
      var request;
      try {
        request = fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(form)).toString()
        });
      } catch (error) {
        fail();
        return;
      }
      if (!request || !isFunction(request.then)) { fail(); return; }
      request.then(function (response) {
        if (!response || !response.ok) throw new Error('Submission failed');
        succeed();
      }).catch(fail);
    }

    function next(event) {
      event.preventDefault();
      if (submitting) return;
      if (current === refs.steps.length - 1) { form.requestSubmit(); return; }
      if (stepValid(current)) show(current + 1, true);
    }

    function back(event) {
      event.preventDefault();
      if (!submitting) show(current - 1, true);
    }

    var authored = {
      hidden: refs.steps.map(function (step) { return step.hidden; }), nav: refs.nav.hidden,
      back: refs.back.hidden, label: refs.next.textContent, ready: form.getAttribute('data-stepper-ready')
    };
    try {
      if (!applyAllowedPrefill(form, window.location.search || '')) throw new Error('Unable to apply speaking context');
      listen(form, 'submit', submit);
      listen(refs.next, 'click', next);
      listen(refs.back, 'click', back);
      refs.nav.hidden = false;
      form.setAttribute('data-stepper-ready', 'true');
      if (!show(0, false)) throw new Error('Unable to initialize speaking form');
      return true;
    } catch (error) {
      for (var l = 0; l < listeners.length; l += 1) listeners[l][0].removeEventListener(listeners[l][1], listeners[l][2]);
      for (var s = 0; s < refs.steps.length; s += 1) refs.steps[s].hidden = authored.hidden[s];
      for (var v = 0; v < refs.controls.length; v += 1) refs.controls[v].value = prefillValues[v];
      refs.nav.hidden = authored.nav;
      refs.back.hidden = authored.back;
      refs.next.textContent = authored.label;
      if (authored.ready == null) form.removeAttribute('data-stepper-ready');
      else form.setAttribute('data-stepper-ready', authored.ready);
      return false;
    }
  }

  function init(form) {
    if (!form || !isFunction(form.getAttribute)) return;
    try {
      if (form.getAttribute('data-stepper-ready') === 'true') return;
      var modeKey = MODE_REGISTRY[form.getAttribute('name')];
      var config = CONFIG[modeKey];
      if (!config) return;
      var task5 = modeKey !== 'speaking-compat';
      var refs = collect(form, config, task5);
      if (!capabilityContract(form, refs, task5)) return;
      if (!structureContract(form, config, refs, task5)) return;
      if (task5) installTask5(form, config, refs);
      else installSpeaking(form, config, refs);
    } catch (error) {
      return;
    }
  }

  function boot() {
    var forms = document.querySelectorAll('form[data-stepper]');
    for (var i = 0; i < forms.length; i += 1) init(forms[i]);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
}());
