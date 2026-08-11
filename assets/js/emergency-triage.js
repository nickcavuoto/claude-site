(function () {
  'use strict';

  /* EMERGENCY_TRIAGE_ENGINE_START */
  function triageDecision(records, id) {
    var fields = ['id', 'label', 'result', 'heading', 'guidance', 'action', 'href'];
    var schema = [
      {
        id: 'decision',
        label: 'One defined business problem or decision',
        result: 'session',
        heading: 'One focused session',
        guidance: 'It fits whenever there is a defined problem that can be meaningfully advanced in one focused session.',
        action: 'Book The Emergency Room',
        href: 'https://calendly.com/nickcavuoto/the-emergency-room-60-minute-session'
      },
      {
        id: 'ownership',
        label: 'A larger cross-functional challenge',
        result: 'mandate',
        heading: 'Fractional Executive',
        guidance: 'Larger cross-functional challenges may be better suited to Fractional Executive work.',
        action: 'Explore Fractional Executive',
        href: '/fractional-executive/'
      },
      {
        id: 'legal',
        label: 'Legal, tax, medical, or licensed financial advice',
        result: 'licensed',
        heading: 'Use the appropriate licensed professional',
        guidance: 'The Emergency Room is not a substitute for legal, tax, medical, or licensed financial advice. Engage the appropriate licensed professional for those questions.',
        action: 'Read the disclaimer',
        href: '/disclaimer/'
      }
    ];
    if (!Array.isArray(records) || records.length !== schema.length || typeof id !== 'string') return null;

    for (var recordIndex = 0; recordIndex < schema.length; recordIndex += 1) {
      var record = records[recordIndex];
      var expected = schema[recordIndex];
      if (!record || typeof record !== 'object' || Array.isArray(record)) return null;
      if (Object.keys(record).length !== fields.length) return null;
      for (var fieldIndex = 0; fieldIndex < fields.length; fieldIndex += 1) {
        var field = fields[fieldIndex];
        if (!Object.prototype.hasOwnProperty.call(record, field) || typeof record[field] !== 'string' || !record[field].trim()) return null;
        if (record[field] !== expected[field]) return null;
      }
    }

    for (var matchIndex = 0; matchIndex < records.length; matchIndex += 1) {
      if (records[matchIndex].id === id) return records[matchIndex];
    }
    return null;
  }
  /* EMERGENCY_TRIAGE_ENGINE_END */

  var root = document.querySelector('[data-emergency-triage]');
  if (!root || root.getAttribute('data-triage-initialized') === 'true') return;

  var ids = ['decision', 'ownership', 'legal'];
  var interactive = root.querySelector('[data-triage-interactive]');
  var fallback = root.querySelector('[data-triage-fallback]');
  var stage = root.querySelector('[data-triage-stage]');
  var neutral = root.querySelector('[data-triage-neutral]');
  var announcer = root.querySelector('[data-triage-announcer]');
  var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-triage-option]'));
  var panels = Array.prototype.slice.call(root.querySelectorAll('[data-triage-result]'));
  var fallbackRecords = Array.prototype.slice.call(root.querySelectorAll('[data-triage-fallback-record]'));
  var dataNode = document.getElementById('emergency-triage-data');
  var records = null;

  function failClosed() {
    if (interactive) interactive.hidden = true;
    if (fallback) fallback.hidden = false;
    root.classList.remove('is-enhanced');
    root.removeAttribute('data-triage-selection');
  }

  function actionMatches(action, record) {
    if (!action || action.textContent.trim() !== record.action || action.getAttribute('href') !== record.href) return false;
    if (record.id === 'decision') {
      return action.getAttribute('target') === '_blank' && action.getAttribute('rel') === 'noopener';
    }
    return action.getAttribute('target') === null && action.getAttribute('rel') === null;
  }

  try {
    records = dataNode ? JSON.parse(dataNode.textContent) : null;
  } catch (error) {
    records = null;
  }

  var valid = Boolean(
    interactive && interactive.hidden === true &&
    fallback && fallback.hidden === false &&
    stage && stage.getAttribute('id') === 'emergency-triage-stage' &&
    stage.getAttribute('role') === 'region' &&
    stage.getAttribute('aria-labelledby') === 'emergency-triage-stage-title' &&
    neutral && neutral.getAttribute('aria-hidden') === 'false' &&
    announcer && announcer.getAttribute('role') === 'status' &&
    announcer.getAttribute('aria-live') === 'polite' &&
    announcer.getAttribute('aria-atomic') === 'true' &&
    announcer.textContent.trim() === '' &&
    buttons.length === ids.length &&
    panels.length === ids.length &&
    fallbackRecords.length === ids.length &&
    triageDecision(records, ids[0])
  );

  var stageTitle = valid ? stage.querySelector('#emergency-triage-stage-title') : null;
  if (!stageTitle || stageTitle.textContent.trim() !== 'Choose the boundary that matches your own question.') valid = false;

  for (var index = 0; valid && index < ids.length; index += 1) {
    var record = records[index];
    var button = buttons[index];
    var panel = panels[index];
    var fallbackRecord = fallbackRecords[index];
    var cue = button.querySelector('[data-triage-cue]');
    var panelLabel = panel.querySelector('[data-triage-panel-label]');
    var panelHeading = panel.querySelector('[data-triage-panel-heading]');
    var panelGuidance = panel.querySelector('[data-triage-panel-guidance]');
    var panelAction = panel.querySelector('[data-triage-panel-action]');
    var fallbackLabel = fallbackRecord.querySelector('[data-triage-fallback-label]');
    var fallbackResult = fallbackRecord.querySelector('[data-triage-fallback-result]');
    var fallbackGuidance = fallbackRecord.querySelector('[data-triage-fallback-guidance]');
    var fallbackAction = fallbackRecord.querySelector('[data-triage-fallback-action]');

    if (
      button.getAttribute('data-triage-option') !== record.id ||
      button.getAttribute('id') !== 'triage-option-' + record.id ||
      button.getAttribute('type') !== 'button' ||
      button.getAttribute('aria-controls') !== 'emergency-triage-stage' ||
      button.getAttribute('aria-pressed') !== 'false' ||
      !cue || cue.hidden !== true ||
      panel.getAttribute('data-triage-result') !== record.id ||
      panel.getAttribute('data-triage-result-kind') !== record.result ||
      panel.getAttribute('aria-hidden') !== 'true' ||
      panel.getAttribute('inert') === null ||
      !panelLabel || panelLabel.textContent.trim() !== record.label ||
      !panelHeading || panelHeading.textContent.trim() !== record.heading ||
      !panelGuidance || panelGuidance.textContent.trim() !== record.guidance ||
      !actionMatches(panelAction, record) ||
      fallbackRecord.getAttribute('data-triage-fallback-record') !== record.id ||
      !fallbackLabel || fallbackLabel.textContent.trim() !== record.label ||
      !fallbackResult || fallbackResult.textContent.trim() !== record.heading ||
      !fallbackGuidance || fallbackGuidance.textContent.trim() !== record.guidance ||
      !actionMatches(fallbackAction, record)
    ) {
      valid = false;
    }
  }

  if (!valid) {
    failClosed();
    return;
  }

  interactive.hidden = false;
  fallback.hidden = true;
  root.classList.add('is-enhanced');
  root.setAttribute('data-triage-initialized', 'true');

  root.addEventListener('click', function (event) {
    var button = event.target && event.target.closest ? event.target.closest('[data-triage-option]') : null;
    if (!button || buttons.indexOf(button) === -1) return;
    var record = triageDecision(records, button.getAttribute('data-triage-option'));
    if (!record || root.getAttribute('data-triage-selection') === record.id) return;

    for (var index = 0; index < buttons.length; index += 1) {
      var candidateButton = buttons[index];
      var candidatePanel = panels[index];
      var selected = candidateButton === button;
      var cue = candidateButton.querySelector('[data-triage-cue]');
      candidateButton.setAttribute('aria-pressed', String(selected));
      candidateButton.classList.toggle('is-selected', selected);
      cue.textContent = selected ? 'Selected' : '';
      cue.hidden = !selected;
      candidatePanel.setAttribute('aria-hidden', String(!selected));
      candidatePanel.classList.toggle('is-active', selected);
      if (selected) candidatePanel.removeAttribute('inert');
      else candidatePanel.setAttribute('inert', '');
    }

    neutral.setAttribute('aria-hidden', 'true');
    neutral.classList.add('is-inactive');
    root.setAttribute('data-triage-selection', record.id);
    announcer.textContent = record.label + ' boundary shown.';

    window.dispatchEvent(new CustomEvent('nc:experience', {
      detail: {
        event: 'emergency_triage_select',
        route: window.location.pathname,
        mode: 'emergency',
        state: 'selected',
        action: record.id
      }
    }));
  });
}());
