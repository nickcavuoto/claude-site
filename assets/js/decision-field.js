(function () {
  'use strict';
  if (window.__ncDecisionField) return;
  window.__ncDecisionField = true;

  /* WORK_PATH_ENGINE_START */
  var WORK_PATH_IDS = ['emergency', 'advisory', 'fractional', 'shoulder'];
  var WORK_PATH_DESTINATIONS = {
    emergency: '/emergency-room/',
    advisory: '/private-advisory/',
    fractional: '/fractional-executive/',
    shoulder: '/shoulder-to-shoulder/'
  };

  function isWorkPathId(id) {
    return typeof id === 'string' && WORK_PATH_IDS.indexOf(id) !== -1;
  }

  function selectWorkPath(paths, id) {
    if (!Array.isArray(paths) || !isWorkPathId(id)) return null;
    return paths.find(function (path) { return path && path.id === id; }) || null;
  }
  /* WORK_PATH_ENGINE_END */

  var root = document.querySelector('[data-work-field]');
  if (!root) return;

  var controls = root.querySelector('[data-work-controls]');
  var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-work-path]'));
  var dossiers = Array.prototype.slice.call(root.querySelectorAll('[data-work-dossier]'));
  var speaking = document.querySelector('[data-work-secondary="speaking"]');
  var speakingNote = speaking && speaking.querySelector('[data-work-lens-note]');
  var requiredFields = ['situation', 'ownership', 'horizon', 'outcome', 'route'];
  var paths = [];
  var selectionOwner = null;

  var complete = Boolean(controls && controls.hidden && speaking && speakingNote && speakingNote.hidden) &&
    buttons.length === WORK_PATH_IDS.length &&
    dossiers.length === WORK_PATH_IDS.length;

  if (complete) {
    complete = WORK_PATH_IDS.every(function (id, index) {
      var button = buttons[index];
      var dossier = dossiers[index];
      var details = dossier && dossier.querySelector('[data-work-details]');
      var route = dossier && dossier.querySelector('a[href]');
      var valid = button && dossier && details && route &&
        button.getAttribute('data-work-path') === id &&
        button.getAttribute('type') === 'button' &&
        button.getAttribute('aria-pressed') === 'false' &&
        button.getAttribute('aria-controls') === 'work-dossier-' + id &&
        dossier.getAttribute('data-work-dossier') === id &&
        dossier.getAttribute('id') === 'work-dossier-' + id &&
        !details.hidden &&
        route.getAttribute('href') === WORK_PATH_DESTINATIONS[id] &&
        requiredFields.every(function (field) {
          return Boolean(dossier.querySelector('[data-work-field-name="' + field + '"]'));
        });
      if (valid) paths.push({ id: id, button: button, dossier: dossier, details: details });
      return Boolean(valid);
    });
  }

  if (!complete || paths.length !== WORK_PATH_IDS.length) return;

  function setSpeakingEmphasis(active) {
    speaking.classList.toggle('is-lens-emphasized', active);
    speakingNote.hidden = !active;
  }

  function clearPathSelection() {
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', 'false'); });
    paths.forEach(function (path) {
      path.dossier.classList.remove('is-active');
      path.dossier.classList.remove('is-condensed');
      path.details.hidden = false;
    });
    root.removeAttribute('data-work-selection');
    selectionOwner = null;
  }

  function setPathSelection(path, owner) {
    if (!path) return false;
    var changed = root.getAttribute('data-work-selection') !== path.id;
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button === path.button));
    });
    paths.forEach(function (candidate) {
      var active = candidate === path;
      candidate.dossier.classList.toggle('is-active', active);
      candidate.dossier.classList.toggle('is-condensed', !active);
    });
    root.setAttribute('data-work-selection', path.id);
    if (owner === 'visitor' || changed || !selectionOwner) selectionOwner = owner;
    return changed;
  }

  root.addEventListener('click', function (event) {
    var target = event.target;
    var button = target && target.closest ? target.closest('[data-work-path]') : null;
    if (buttons.indexOf(button) === -1) return;
    var path = selectWorkPath(paths, button.getAttribute('data-work-path'));
    if (!path) return;

    setSpeakingEmphasis(false);
    if (!setPathSelection(path, 'visitor')) return;
    window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: 'work_path_select',
      route: window.location.pathname,
      mode: 'work',
      state: 'selected',
      action: path.id
    } }));
  });

  window.addEventListener('nc:lens-result', function (event) {
    var id = event && event.detail && event.detail.id;
    if (id === 'bottleneck') {
      if (selectionOwner === 'lens') clearPathSelection();
      setSpeakingEmphasis(false);
      return;
    }
    if (id === 'speaking') {
      if (selectionOwner === 'lens') clearPathSelection();
      setSpeakingEmphasis(true);
      return;
    }
    var path = selectWorkPath(paths, id);
    if (!path) return;
    setSpeakingEmphasis(false);
    setPathSelection(path, 'lens');
  });

  controls.hidden = false;
  root.classList.add('is-enhanced');
})();
