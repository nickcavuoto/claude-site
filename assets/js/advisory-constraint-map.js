(function () {
  'use strict';
  if (window.__ncAdvisoryConstraintMap) return;
  window.__ncAdvisoryConstraintMap = true;

  /* ADVISORY_CONSTRAINT_ENGINE_START */
  function isAdvisoryString(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function isAdvisoryId(value) {
    return typeof value === 'string' && /^[a-z]+$/.test(value);
  }

  function isAdvisoryPressureRecord(record) {
    return Boolean(record) &&
      isAdvisoryId(record.id) &&
      isAdvisoryString(record.number) &&
      isAdvisoryString(record.name) &&
      isAdvisoryString(record.description) &&
      Array.isArray(record.adjacent) &&
      record.adjacent.length > 0 &&
      record.adjacent.every(isAdvisoryId) &&
      record.adjacent.indexOf(record.id) === -1 &&
      new Set(record.adjacent).size === record.adjacent.length;
  }

  function selectAdvisoryPressure(records, id) {
    if (!Array.isArray(records) || !isAdvisoryId(id)) return null;
    var matches = records.filter(function (record) {
      return record && record.id === id;
    });
    if (matches.length !== 1 || !isAdvisoryPressureRecord(matches[0])) return null;
    return matches[0];
  }
  /* ADVISORY_CONSTRAINT_ENGINE_END */

  var ADVISORY_SCHEMA = [
    { id: 'revenue', number: '01', name: 'Revenue', adjacent: ['profit', 'marketing'] },
    { id: 'profit', number: '02', name: 'Profit', adjacent: ['revenue', 'operations'] },
    { id: 'marketing', number: '03', name: 'Marketing', adjacent: ['revenue', 'ai'] },
    { id: 'people', number: '04', name: 'People', adjacent: ['operations', 'ai'] },
    { id: 'operations', number: '05', name: 'Operations', adjacent: ['profit', 'people'] },
    { id: 'ai', number: '06', name: 'AI & leverage', adjacent: ['marketing', 'people'] }
  ];

  function readAdvisoryRecords(raw) {
    try {
      var records = JSON.parse(raw);
      return Array.isArray(records) ? records : [];
    } catch (error) {
      return [];
    }
  }

  function exactList(actual, expected) {
    return Array.isArray(actual) &&
      actual.length === expected.length &&
      actual.every(function (value, index) { return value === expected[index]; });
  }

  function recordMatchesSchema(record, schema) {
    return isAdvisoryPressureRecord(record) &&
      record.id === schema.id &&
      record.number === schema.number &&
      record.name === schema.name &&
      exactList(record.adjacent, schema.adjacent);
  }

  function uniqueByAttribute(items, attribute, value) {
    var matches = items.filter(function (item) {
      return item && item.getAttribute(attribute) === value;
    });
    return matches.length === 1 ? matches[0] : null;
  }

  var root = document.querySelector('[data-advisory-map]');
  var data = document.getElementById('advisory-constraint-data');
  if (!root || !data) return;

  var records = readAdvisoryRecords(data.textContent);
  var interactive = root.querySelector('[data-advisory-interactive]');
  var fallback = root.querySelector('[data-advisory-fallback]');
  var stage = root.querySelector('[data-advisory-detail]');
  var stageTitle = stage && stage.querySelector('[data-advisory-detail-title]');
  var stageDescription = stage && stage.querySelector('[data-advisory-detail-description]');
  var stageNeighbors = stage ? Array.prototype.slice.call(stage.querySelectorAll('[data-advisory-detail-neighbor]')) : [];
  var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-advisory-pressure]'));
  var fallbackRecords = Array.prototype.slice.call(root.querySelectorAll('[data-advisory-fallback-record]'));

  var complete = Boolean(
    interactive && interactive.hidden &&
    fallback && !fallback.hidden &&
    stage && stage.getAttribute('id') === 'advisory-detail' &&
    stage.getAttribute('role') === 'status' &&
    stage.getAttribute('aria-live') === 'polite' &&
    stage.getAttribute('aria-atomic') === 'true' &&
    stageTitle && stageTitle.textContent.trim() === 'No pressure selected' &&
    stageDescription && isAdvisoryString(stageDescription.textContent) &&
    stageNeighbors.length === 2
  ) &&
    records.length === ADVISORY_SCHEMA.length &&
    buttons.length === ADVISORY_SCHEMA.length &&
    fallbackRecords.length === ADVISORY_SCHEMA.length;

  if (complete) {
    complete = ADVISORY_SCHEMA.every(function (schema, index) {
      var record = records[index];
      var button = uniqueByAttribute(buttons, 'data-advisory-pressure', schema.id);
      var cue = button && button.querySelector('[data-advisory-cue]');
      var fallbackRecord = uniqueByAttribute(fallbackRecords, 'data-advisory-fallback-record', schema.id);
      var fallbackName = fallbackRecord && fallbackRecord.querySelector('[data-advisory-fallback-name]');
      var fallbackDescription = fallbackRecord && fallbackRecord.querySelector('[data-advisory-fallback-description]');
      var fallbackNeighbors = fallbackRecord ? Array.prototype.slice.call(fallbackRecord.querySelectorAll('[data-advisory-fallback-neighbor]')) : [];

      return recordMatchesSchema(record, schema) &&
        record === selectAdvisoryPressure(records, schema.id) &&
        record.adjacent.every(function (neighborId) {
          var neighbor = selectAdvisoryPressure(records, neighborId);
          return neighbor && neighbor.adjacent.indexOf(record.id) !== -1;
        }) &&
        button && button === buttons[index] &&
        button.getAttribute('id') === 'advisory-control-' + schema.id &&
        button.getAttribute('type') === 'button' &&
        button.getAttribute('aria-pressed') === 'false' &&
        button.getAttribute('aria-controls') === 'advisory-detail' &&
        cue && cue.hidden &&
        fallbackRecord && fallbackRecord === fallbackRecords[index] &&
        fallbackName && fallbackName.textContent.trim() === record.name &&
        fallbackDescription && fallbackDescription.textContent.trim() === record.description &&
        fallbackNeighbors.length === record.adjacent.length &&
        fallbackNeighbors.every(function (neighbor, neighborIndex) {
          var neighborRecord = selectAdvisoryPressure(records, record.adjacent[neighborIndex]);
          return neighborRecord &&
            neighbor.getAttribute('data-advisory-fallback-neighbor') === neighborRecord.id &&
            neighbor.textContent.trim() === neighborRecord.name;
        });
    });
  }

  if (!complete) {
    if (interactive) interactive.hidden = true;
    if (fallback) fallback.hidden = false;
    return;
  }

  function renderAdvisoryPressure(record, button) {
    if (!record || !button || root.getAttribute('data-advisory-selection') === record.id) return false;
    var neighbors = record.adjacent.map(function (neighborId) {
      return selectAdvisoryPressure(records, neighborId);
    });
    if (neighbors.some(function (neighbor) { return !neighbor; })) return false;

    buttons.forEach(function (candidate) {
      var candidateId = candidate.getAttribute('data-advisory-pressure');
      var selected = candidate === button;
      var related = record.adjacent.indexOf(candidateId) !== -1;
      var cue = candidate.querySelector('[data-advisory-cue]');
      candidate.setAttribute('aria-pressed', String(selected));
      candidate.classList.toggle('is-selected', selected);
      candidate.classList.toggle('is-related', related);
      cue.textContent = selected ? 'Selected' : related ? 'Related' : '';
      cue.hidden = !selected && !related;
    });

    stageTitle.textContent = record.name;
    stageDescription.textContent = record.description;
    stageNeighbors.forEach(function (neighbor, index) {
      neighbor.textContent = neighbors[index].name;
    });
    root.setAttribute('data-advisory-selection', record.id);
    return true;
  }

  root.addEventListener('click', function (event) {
    var target = event.target;
    var button = target && target.closest ? target.closest('[data-advisory-pressure]') : null;
    if (buttons.indexOf(button) === -1) return;
    var record = selectAdvisoryPressure(records, button.getAttribute('data-advisory-pressure'));
    if (!renderAdvisoryPressure(record, button)) return;
    window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: 'advisory_pressure_select',
      route: window.location.pathname,
      mode: 'advisory',
      state: 'selected',
      action: record.id
    } }));
  });

  root.classList.add('is-enhanced');
  interactive.hidden = false;
  fallback.hidden = true;
})();
