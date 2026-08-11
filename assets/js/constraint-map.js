(function () {
  'use strict';
  if (window.__ncConstraintMap) return;
  window.__ncConstraintMap = true;

  /* HOME_CONSTRAINT_ENGINE_START */
  function isNonEmptyString(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function isSafeConstraintId(value) {
    return typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
  }

  function parseConstraintData(raw) {
    try {
      var records = JSON.parse(raw);
      if (!Array.isArray(records)) return [];
      return records.filter(function (item) {
        return item &&
          isSafeConstraintId(item.id) &&
          isNonEmptyString(item.symptom) &&
          Array.isArray(item.relationships) &&
          item.relationships.length > 0 &&
          item.relationships.every(isNonEmptyString) &&
          isNonEmptyString(item.leverage) &&
          isNonEmptyString(item.move);
      });
    } catch (error) {
      return [];
    }
  }

  function selectConstraint(records, id) {
    if (!Array.isArray(records) || !isSafeConstraintId(id)) return null;
    return records.find(function (record) { return record.id === id; }) || null;
  }

  function formatConstraintRelationships(relationships) {
    if (!Array.isArray(relationships)) return '';
    return relationships.map(function (relationship) {
      var sentence = typeof relationship === 'string' ? relationship.trim() : '';
      if (!sentence || /[.!?](?:["')\]]+)?$/.test(sentence)) return sentence;
      return sentence + '.';
    }).filter(Boolean).join(' ');
  }
  /* HOME_CONSTRAINT_ENGINE_END */

  /* HOME_CONSTRAINT_DOM_START */
  function writeConstraintStage(stage, record) {
    if (!stage || !record) return false;
    var relationships = stage.querySelector('[data-constraint-relationships]');
    var leverage = stage.querySelector('[data-constraint-leverage]');
    var move = stage.querySelector('[data-constraint-move]');
    var source = stage.querySelector('[data-constraint-source]');
    if (!relationships || !leverage || !move) return false;

    relationships.textContent = formatConstraintRelationships(record.relationships);
    leverage.textContent = record.leverage;
    move.textContent = record.move;
    if (source) source.hidden = record.id !== 'owner-dependence';
    return true;
  }

  function renderConstraintSelection(root, record, button) {
    if (!root || !record || !button || button.getAttribute('aria-pressed') === 'true') return false;

    var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-constraint-option]'));
    var stage = root.querySelector('[data-constraint-stage]');
    if (buttons.indexOf(button) === -1 || !writeConstraintStage(stage, record)) return false;

    buttons.forEach(function (option) {
      option.setAttribute('aria-pressed', String(option === button));
    });
    return true;
  }
  /* HOME_CONSTRAINT_DOM_END */

  var root = document.querySelector('[data-constraint-map]');
  var data = document.getElementById('home-constraint-data');
  if (!root || !data) return;

  var records = parseConstraintData(data.textContent);
  var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-constraint-option]'));
  var interactive = root.querySelector('[data-constraint-interactive]');
  var fallback = root.querySelector('[data-constraint-fallback]');
  var stage = root.querySelector('[data-constraint-stage]');
  var initial = buttons.find(function (button) {
    return button.getAttribute('aria-pressed') === 'true';
  });
  var complete = records.length > 0 &&
    records.length === buttons.length &&
    buttons.every(function (button) {
      return Boolean(selectConstraint(records, button.getAttribute('data-constraint-option')));
    });

  var initialRecord = initial && selectConstraint(records, initial.getAttribute('data-constraint-option'));
  if (!complete || !interactive || !fallback || !stage || !initial || !initialRecord) return;
  if (!stage.querySelector('[data-constraint-relationships]') ||
      !stage.querySelector('[data-constraint-leverage]') ||
      !stage.querySelector('[data-constraint-move]')) return;
  if (!writeConstraintStage(stage, initialRecord)) return;

  interactive.hidden = false;
  fallback.hidden = true;
  root.classList.add('is-enhanced');
  root.addEventListener('click', function (event) {
    var button = event.target.closest('[data-constraint-option]');
    if (!button) return;
    var record = selectConstraint(records, button.getAttribute('data-constraint-option'));
    if (!record || !renderConstraintSelection(root, record, button)) return;
    window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: 'constraint_select',
      route: window.location.pathname,
      mode: 'home',
      state: 'selected',
      action: record.id
    } }));
  });
})();
