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
        ['spk-format', 'format', 'select-one', 0, 1], ['spk-topic', 'topic', 'text', 0, 1],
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

  function text(value) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
  }

  function stripAnnotation(value) {
    return text(value).replace(/\s*\((?:required|optional)\)\s*/gi, ' ').replace(/\s+/g, ' ').trim();
  }

  function capabilityContract(form, refs, task5) {
    if (!isFunction(form.requestSubmit) || !isFunction(form.addEventListener) || !isFunction(form.removeEventListener)) return false;
    if (task5 && !isFunction(form.reset)) return false;
    if (!form.elements || typeof form.elements.length !== 'number') return false;
    if (!isFunction(document.createElement) || !isFunction(window.scrollTo)) return false;
    if (typeof window.location.pathname !== 'string') return false;
    if (typeof fetch !== 'function' || typeof FormData !== 'function' || typeof URLSearchParams !== 'function') return false;
    if (task5 && (typeof CustomEvent !== 'function' || !isFunction(window.dispatchEvent))) return false;
    if (!refs.success || !isFunction(refs.success.focus)) return false;

    var nodes = refs.steps.concat(refs.controls, [refs.reviewList]);
    for (var i = 0; i < nodes.length; i += 1) {
      var node = nodes[i];
      if (!node || !isFunction(node.querySelector) || !isFunction(node.querySelectorAll)) return false;
    }
    for (var c = 0; c < refs.controls.length; c += 1) {
      var control = refs.controls[c];
      if (!isFunction(control.closest) || !isFunction(control.getAttribute) || !isFunction(control.setAttribute) || !isFunction(control.removeAttribute) || !isFunction(control.hasAttribute) || !isFunction(control.checkValidity)) return false;
      if (typeof control.value === 'undefined' || typeof control.name === 'undefined') return false;
      if ((control.type === 'radio' || control.type === 'checkbox') && typeof control.checked === 'undefined') return false;
    }
    for (var s = 0; s < refs.steps.length; s += 1) {
      if (typeof refs.steps[s].hidden === 'undefined' || !refs.headings[s] || !isFunction(refs.headings[s].focus) || !isFunction(refs.headings[s].getBoundingClientRect)) return false;
    }
    if (!isFunction(refs.reviewList.appendChild) || !isFunction(refs.reviewList.removeChild) || !isFunction(refs.reviewList.replaceChildren)) return false;
    if (typeof refs.next.type === 'undefined' || typeof refs.back.disabled === 'undefined') return false;
    if (task5) {
      if (!refs.nextLabel || typeof refs.nextLabel.textContent !== 'string') return false;
      if (!form.classList || !isFunction(form.classList.add) || !isFunction(form.classList.remove)) return false;
      if (!refs.errorSummary || !isFunction(refs.errorSummary.replaceChildren) || !isFunction(refs.errorSummary.focus)) return false;
    } else if (typeof refs.next.textContent !== 'string') return false;
    return true;
  }

  function collect(form, config, task5) {
    var refs = {};
    refs.steps = list(form, '[data-step]');
    refs.controls = list(form, 'input, select, textarea').filter(function (control) {
      return control.getAttribute('name') !== 'form-name' && control.getAttribute('name') !== 'bot-field';
    });
    refs.headings = refs.steps.map(function (step) { return step.querySelector('legend, h2, h3'); });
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
      var owner = control.closest('[data-step]');
      if (!owner || owner !== refs.steps[expected[4]]) return false;
      if (control.getAttribute('id') !== expected[0] || control.name !== expected[1] || control.type !== expected[2] || Boolean(control.required) !== Boolean(expected[3])) return false;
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
    var persistInSession = form.getAttribute('data-persist') === 'session';
    if (persistInSession) return false;

    function listen(target, eventName, handler) {
      target.addEventListener(eventName, handler);
      listeners.push([target, eventName, handler]);
    }

    function emit(state, action) {
      window.dispatchEvent(new CustomEvent('private_form_flow', {
        detail: { event: 'private_form_flow', route: config.route, mode: config.mode, state: state, action: action }
      }));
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
      var id = target.getAttribute('id');
      var output = id ? form.querySelector('output[for="' + id + '"]') : null;
      if (output) output.textContent = target.value;
    }

    function setNextLabel(value) {
      refs.nextLabel.textContent = value;
    }

    function updateProgress(index) {
      refs.currentName.textContent = config.steps[index][1];
      refs.counter.textContent = 'Step ' + (index + 1) + ' of ' + refs.steps.length;
      for (var i = 0; i < refs.progressItems.length; i += 1) {
        if (i < index) refs.progressItems[i].setAttribute('data-state', 'complete');
        else if (i === index) refs.progressItems[i].setAttribute('data-state', 'current');
        else refs.progressItems[i].removeAttribute('data-state');
      }
    }

    function show(index, focusHeading) {
      current = Math.max(0, Math.min(index, refs.steps.length - 1));
      for (var i = 0; i < refs.steps.length; i += 1) refs.steps[i].hidden = i !== current;
      refs.back.hidden = current === 0;
      setNextLabel(current === refs.steps.length - 1 ? config.submitLabel : 'Continue');
      updateProgress(current);
      if (refs.steps[current].hasAttribute('data-review')) buildReview();
      if (focusHeading) {
        var heading = headingFor(current);
        heading.setAttribute('tabindex', '-1');
        heading.focus();
        scrollToTarget(heading);
      }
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

    function labelFor(control) {
      if (typeof control.questionLabel === 'string') return stripAnnotation(control.questionLabel);
      if (control.type === 'radio' || control.type === 'checkbox') {
        var group = control.closest('fieldset');
        var legend = group ? group.querySelector('legend') : null;
        if (legend) return stripAnnotation(legend.textContent);
      }
      var id = control.getAttribute('id');
      var label = id ? form.querySelector('label[for="' + id + '"]') : null;
      return label ? stripAnnotation(label.textContent) : text(control.name);
    }

    function optionLabel(control) {
      if (typeof control.optionLabel === 'string') return text(control.optionLabel);
      var id = control.getAttribute('id');
      var label = id ? form.querySelector('label[for="' + id + '"]') : null;
      return label ? text(label.textContent) : text(control.value);
    }

    function errorMessage(control) {
      var label = labelFor(control);
      var validity = control.validity || {};
      if (validity.valueMissing) return label + ' is required.';
      if (validity.typeMismatch && control.type === 'email') return 'Enter a valid email address.';
      if (validity.typeMismatch && control.type === 'url') return 'Enter a complete web address beginning with https://.';
      if (validity.rangeUnderflow || validity.rangeOverflow) return label + ' is outside the available range.';
      return 'Check ' + label + ' and try again.';
    }

    function findError(control) {
      for (var i = 0; i < errors.length; i += 1) if (errors[i].control === control) return errors[i];
      return null;
    }

    function addFieldError(control) {
      var existing = findError(control);
      if (existing) return existing;
      var record = controllerRecord(control);
      var id = control.getAttribute('id');
      var node = document.createElement('p');
      node.classList.add('nc-form-field-error');
      node.setAttribute('id', id + '-stepper-error');
      node.setAttribute('data-stepper-error-for', id);
      node.textContent = errorMessage(control);
      control.parentNode.appendChild(node);
      control.setAttribute('aria-invalid', 'true');
      control.setAttribute('aria-describedby', text((record.describedBy || '') + ' ' + node.getAttribute('id')));
      existing = { control: control, node: node };
      errors.push(existing);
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
      var owner = control.closest('[data-step]');
      return refs.steps.indexOf(owner);
    }

    function revealAndFocus(control) {
      show(stepIndexFor(control), false);
      control.focus();
      scrollToTarget(control);
    }

    function rebuildSummary(focusSummary) {
      refs.errorSummary.replaceChildren();
      if (!errors.length) {
        refs.errorSummary.hidden = true;
        return;
      }
      var title = document.createElement('h2');
      title.setAttribute('id', config.name + '-error-title');
      title.textContent = 'Please review these answers';
      var intro = document.createElement('p');
      intro.textContent = errors.length === 1 ? 'One answer needs attention.' : errors.length + ' answers need attention.';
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
      refs.errorSummary.appendChild(title);
      refs.errorSummary.appendChild(intro);
      refs.errorSummary.appendChild(items);
      refs.errorSummary.hidden = false;
      if (focusSummary) {
        refs.errorSummary.focus();
        scrollToTarget(refs.errorSummary);
      }
    }

    function validateControls(controls, focusSummary) {
      for (var i = 0; i < controls.length; i += 1) {
        if (controls[i].checkValidity()) removeFieldError(controls[i]);
        else addFieldError(controls[i]);
      }
      rebuildSummary(focusSummary);
      return controls.every(function (control) { return control.checkValidity(); });
    }

    function controlsForStep(index) {
      return refs.controls.filter(function (control) { return stepIndexFor(control) === index; });
    }

    function selectedText(control) {
      if (control.type === 'select-one') {
        if (!String(control.value).trim()) return '';
        for (var i = 0; i < control.options.length; i += 1) {
          if (String(control.options[i].value) === String(control.value)) return text(control.options[i].textContent || control.options[i].text);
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
          var selected = list(form, '[name="' + control.name + '"]:checked');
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

    function buildReview() {
      refs.reviewList.replaceChildren();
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
          refs.reviewList.appendChild(group);
        }(i));
      }
    }

    function setReviewEditsDisabled(disabled) {
      var edits = list(refs.reviewList, '.rev-edit');
      for (var i = 0; i < edits.length; i += 1) edits[i].disabled = disabled;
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
      setBusy(false);
      refs.errorReceipt.hidden = false;
      refs.errorReceipt.focus();
      emit('failed', 'submit');
    }

    function clearAllErrors() {
      while (errors.length) removeFieldError(errors[0].control);
      refs.errorSummary.replaceChildren();
      refs.errorSummary.hidden = true;
    }

    function succeed() {
      form.reset();
      for (var i = 0; i < refs.controls.length; i += 1) updateRange(refs.controls[i]);
      clearAllErrors();
      refs.reviewList.replaceChildren();
      refs.errorReceipt.hidden = true;
      submitting = false;
      setBusy(false);
      form.hidden = true;
      refs.success.hidden = false;
      refs.success.focus();
      emit('succeeded', 'submit');
    }

    function submit(event) {
      event.preventDefault();
      if (submitting) return;
      if (!validateControls(refs.controls, false)) {
        var first = errors[0].control;
        show(stepIndexFor(first), false);
        rebuildSummary(true);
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
        form.requestSubmit();
        return;
      }
      var controls = controlsForStep(current);
      if (!validateControls(controls, true)) {
        emit('validation_failed', config.steps[current][0]);
        return;
      }
      var action = config.steps[current][0];
      show(current + 1, true);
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
      var control = event.target && event.target.closest ? event.target.closest('input, select, textarea') : null;
      if (!control || refs.controls.indexOf(control) < 0) return;
      updateRange(control);
      if (control.checkValidity()) {
        removeFieldError(control);
        rebuildSummary(false);
      }
      if (current === refs.steps.length - 1) buildReview();
    }

    var authored = {
      stepHidden: refs.steps.map(function (step) { return step.hidden; }),
      progressHidden: refs.progress.hidden,
      counterHidden: refs.counter.hidden,
      backHidden: refs.back.hidden,
      nextType: refs.next.type,
      nextLabel: refs.nextLabel.textContent,
      ready: form.getAttribute('data-stepper-ready')
    };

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
      show(0, false);
      for (var r = 0; r < refs.controls.length; r += 1) updateRange(refs.controls[r]);
      return true;
    } catch (error) {
      for (var l = 0; l < listeners.length; l += 1) listeners[l][0].removeEventListener(listeners[l][1], listeners[l][2]);
      for (var h = 0; h < refs.steps.length; h += 1) refs.steps[h].hidden = authored.stepHidden[h];
      refs.progress.hidden = authored.progressHidden;
      refs.counter.hidden = authored.counterHidden;
      refs.back.hidden = authored.backHidden;
      refs.next.type = authored.nextType;
      refs.nextLabel.textContent = authored.nextLabel;
      if (authored.ready == null) form.removeAttribute('data-stepper-ready');
      else form.setAttribute('data-stepper-ready', authored.ready);
      return false;
    }
  }

  function installSpeaking(form, config, refs) {
    var current = 0;
    var submitting = false;
    var listeners = [];
    var persistInSession = form.getAttribute('data-persist') === 'session';
    if (persistInSession) return false;

    function listen(target, eventName, handler) {
      target.addEventListener(eventName, handler);
      listeners.push([target, eventName, handler]);
    }

    function scrollToTarget(target) {
      var rect = target.getBoundingClientRect();
      window.scrollTo({ top: rect.top + window.scrollY - 120, behavior: 'auto' });
    }

    function labelFor(control) {
      if (typeof control.questionLabel === 'string') return stripAnnotation(control.questionLabel);
      var id = control.getAttribute('id');
      var label = id ? form.querySelector('label[for="' + id + '"]') : null;
      return label ? stripAnnotation(label.textContent) : text(control.name);
    }

    function optionLabel(control) {
      if (typeof control.optionLabel === 'string') return text(control.optionLabel);
      var id = control.getAttribute('id');
      var label = id ? form.querySelector('label[for="' + id + '"]') : null;
      return label ? text(label.textContent) : text(control.value);
    }

    function controlsForStep(index) {
      return refs.controls.filter(function (control) { return control.closest('[data-step]') === refs.steps[index]; });
    }

    function buildReview() {
      refs.reviewList.replaceChildren();
      for (var i = 0; i < refs.steps.length - 1; i += 1) {
        (function (index) {
          var rows = [];
          var controls = controlsForStep(index);
          for (var c = 0; c < controls.length; c += 1) {
            var control = controls[c];
            if ((control.type === 'checkbox' || control.type === 'radio') && control.checked) rows.push([labelFor(control), optionLabel(control)]);
            else if (control.type !== 'checkbox' && control.type !== 'radio' && String(control.value).trim()) rows.push([labelFor(control), String(control.value)]);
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
          refs.reviewList.appendChild(group);
        }(i));
      }
      if (!refs.reviewList.children.length) {
        var empty = document.createElement('p');
        empty.classList.add('rev-empty');
        empty.textContent = 'Nothing entered yet.';
        refs.reviewList.appendChild(empty);
      }
    }

    function show(index, focusHeading) {
      current = Math.max(0, Math.min(index, refs.steps.length - 1));
      for (var i = 0; i < refs.steps.length; i += 1) refs.steps[i].hidden = i !== current;
      refs.back.hidden = current === 0;
      refs.counter.textContent = 'Step ' + (current + 1) + ' of ' + refs.steps.length;
      refs.next.textContent = current === refs.steps.length - 1 ? config.submitLabel : 'Continue';
      if (refs.steps[current].hasAttribute('data-review')) buildReview();
      if (focusHeading) {
        refs.headings[current].setAttribute('tabindex', '-1');
        refs.headings[current].focus();
        scrollToTarget(refs.headings[current]);
      }
    }

    function stepValid(index) {
      var controls = controlsForStep(index);
      for (var i = 0; i < controls.length; i += 1) {
        if (!controls[i].checkValidity()) {
          if (isFunction(controls[i].reportValidity)) controls[i].reportValidity();
          return false;
        }
      }
      return true;
    }

    function fail() {
      submitting = false;
      refs.next.disabled = false;
      refs.back.disabled = false;
      refs.next.textContent = config.submitLabel;
      refs.errorReceipt.hidden = false;
      refs.errorReceipt.focus();
    }

    function succeed() {
      submitting = false;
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
      listen(form, 'submit', submit);
      listen(refs.next, 'click', next);
      listen(refs.back, 'click', back);
      refs.nav.hidden = false;
      form.setAttribute('data-stepper-ready', 'true');
      show(0, false);
      return true;
    } catch (error) {
      for (var l = 0; l < listeners.length; l += 1) listeners[l][0].removeEventListener(listeners[l][1], listeners[l][2]);
      for (var s = 0; s < refs.steps.length; s += 1) refs.steps[s].hidden = authored.hidden[s];
      refs.nav.hidden = authored.nav;
      refs.back.hidden = authored.back;
      refs.next.textContent = authored.label;
      if (authored.ready == null) form.removeAttribute('data-stepper-ready');
      else form.setAttribute('data-stepper-ready', authored.ready);
      return false;
    }
  }

  function init(form) {
    if (!form || form.getAttribute('data-stepper-ready') === 'true') return;
    var modeKey = MODE_REGISTRY[form.getAttribute('name')];
    var config = CONFIG[modeKey];
    if (!config) return;
    var task5 = modeKey !== 'speaking-compat';
    var refs;
    try {
      refs = collect(form, config, task5);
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
