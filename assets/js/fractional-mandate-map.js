(function () {
  'use strict';

  /* FRACTIONAL_MANDATE_ENGINE_START */
  function selectMandate(mandates, id) {
    var ids = ['revenue', 'marketing', 'ai', 'leadership', 'initiative'];
    var fields = ['id', 'initiative', 'authority', 'functions', 'cadence', 'measures', 'horizon', 'transfer'];
    if (!Array.isArray(mandates) || mandates.length !== ids.length || typeof id !== 'string') return null;

    for (var index = 0; index < mandates.length; index += 1) {
      var mandate = mandates[index];
      if (!mandate || typeof mandate !== 'object' || Array.isArray(mandate)) return null;
      var keys = Object.keys(mandate);
      if (keys.length !== fields.length || mandate.id !== ids[index]) return null;
      for (var fieldIndex = 0; fieldIndex < fields.length; fieldIndex += 1) {
        var field = fields[fieldIndex];
        if (!Object.prototype.hasOwnProperty.call(mandate, field) || typeof mandate[field] !== 'string' || !mandate[field].trim()) return null;
      }
    }

    for (var matchIndex = 0; matchIndex < mandates.length; matchIndex += 1) {
      if (mandates[matchIndex].id === id) return mandates[matchIndex];
    }
    return null;
  }
  /* FRACTIONAL_MANDATE_ENGINE_END */

  var root = document.querySelector('[data-mandate-map]');
  if (!root || root.getAttribute('data-mandate-initialized') === 'true') return;

  var ids = ['revenue', 'marketing', 'ai', 'leadership', 'initiative'];
  var fields = ['initiative', 'authority', 'functions', 'cadence', 'measures', 'horizon', 'transfer'];
  var labels = {
    initiative: 'Initiative',
    authority: 'Authority',
    functions: 'Functions',
    cadence: 'Cadence',
    measures: 'Measures',
    horizon: 'Horizon',
    transfer: 'Transfer'
  };
  var interactive = root.querySelector('[data-mandate-interactive]');
  var fallback = root.querySelector('[data-mandate-fallback]');
  var stage = root.querySelector('[data-mandate-stage]');
  var announcer = root.querySelector('[data-mandate-announcer]');
  var dataNode = document.getElementById('fractional-mandate-data');
  var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-mandate-option]'));
  var fallbackRecords = Array.prototype.slice.call(root.querySelectorAll('[data-mandate-fallback-record]'));
  var mandates = null;

  function failClosed() {
    if (interactive) interactive.hidden = true;
    if (fallback) fallback.hidden = false;
    root.classList.remove('is-enhanced');
    root.removeAttribute('data-mandate-selection');
  }

  try {
    mandates = dataNode ? JSON.parse(dataNode.textContent) : null;
  } catch (error) {
    mandates = null;
  }

  var valid = Boolean(
    interactive && interactive.hidden === true &&
    fallback && fallback.hidden === false &&
    stage && stage.getAttribute('id') === 'mandate-stage' &&
    stage.getAttribute('role') === 'region' &&
    stage.getAttribute('aria-labelledby') === 'mandate-stage-title' &&
    announcer && announcer.getAttribute('role') === 'status' &&
    announcer.getAttribute('aria-live') === 'polite' &&
    announcer.getAttribute('aria-atomic') === 'true' &&
    buttons.length === ids.length &&
    fallbackRecords.length === ids.length &&
    selectMandate(mandates, ids[0])
  );

  var stageTitle = valid ? stage.querySelector('[data-mandate-stage-title]') : null;
  if (!stageTitle || stageTitle.textContent.trim() !== 'No mandate selected') valid = false;

  for (var fieldIndex = 0; valid && fieldIndex < fields.length; fieldIndex += 1) {
    var field = fields[fieldIndex];
    var label = stage.querySelector('[data-mandate-label="' + field + '"]');
    var value = stage.querySelector('[data-mandate-' + field + ']');
    if (!label || label.textContent.trim() !== labels[field] || !value) valid = false;
  }

  for (var index = 0; valid && index < ids.length; index += 1) {
    var button = buttons[index];
    var record = fallbackRecords[index];
    var mandate = mandates[index];
    var cue = button.querySelector('[data-mandate-cue]');
    if (
      button.getAttribute('data-mandate-option') !== ids[index] ||
      button.getAttribute('id') !== 'mandate-option-' + ids[index] ||
      button.getAttribute('type') !== 'button' ||
      button.getAttribute('aria-controls') !== 'mandate-stage' ||
      button.getAttribute('aria-pressed') !== 'false' ||
      !cue || cue.hidden !== true ||
      record.getAttribute('data-mandate-fallback-record') !== ids[index]
    ) {
      valid = false;
      break;
    }
    for (var fallbackFieldIndex = 0; fallbackFieldIndex < fields.length; fallbackFieldIndex += 1) {
      var fallbackField = fields[fallbackFieldIndex];
      var fallbackValue = record.querySelector('[data-mandate-fallback-field="' + fallbackField + '"]');
      if (!fallbackValue || fallbackValue.textContent.trim() !== mandate[fallbackField]) {
        valid = false;
        break;
      }
    }
  }

  if (!valid) {
    failClosed();
    return;
  }

  interactive.hidden = false;
  fallback.hidden = true;
  root.classList.add('is-enhanced');
  root.setAttribute('data-mandate-initialized', 'true');

  root.addEventListener('click', function (event) {
    var button = event.target.closest('[data-mandate-option]');
    if (!button || buttons.indexOf(button) === -1) return;
    var mandate = selectMandate(mandates, button.getAttribute('data-mandate-option'));
    if (!mandate || root.getAttribute('data-mandate-selection') === mandate.id) return;

    for (var index = 0; index < buttons.length; index += 1) {
      var candidate = buttons[index];
      var selected = candidate === button;
      var cue = candidate.querySelector('[data-mandate-cue]');
      candidate.setAttribute('aria-pressed', String(selected));
      candidate.classList.toggle('is-selected', selected);
      cue.textContent = selected ? 'Selected' : '';
      cue.hidden = !selected;
    }

    root.setAttribute('data-mandate-selection', mandate.id);
    stageTitle.textContent = mandate.initiative + ' mandate';
    for (var fieldIndex = 0; fieldIndex < fields.length; fieldIndex += 1) {
      var field = fields[fieldIndex];
      stage.querySelector('[data-mandate-' + field + ']').textContent = mandate[field];
    }
    announcer.textContent = mandate.initiative + ' mandate details shown.';

    window.dispatchEvent(new CustomEvent('nc:experience', {
      detail: {
        event: 'fractional_mandate_select',
        route: window.location.pathname,
        mode: 'fractional',
        state: 'selected',
        action: mandate.id
      }
    }));
  });
}());
