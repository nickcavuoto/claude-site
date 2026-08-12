// Shared case evidence reader. Each case owns its complete data and static fallback.
(function () {
  'use strict';

  if (window.__ncCaseEvidence) return;
  window.__ncCaseEvidence = true;

  /* CASE_EVIDENCE_ENGINE_START */
  function evidenceText(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function evidenceId(value) {
    return evidenceText(value) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
  }

  function validEvidencePoint(point) {
    if (!point || typeof point !== 'object' || Array.isArray(point)) return false;
    if (!evidenceText(point.label) || !evidenceText(point.display)) return false;
    if (typeof point.value === 'number') return Number.isFinite(point.value);
    return evidenceText(point.value);
  }

  function validEvidenceView(view) {
    if (!view || typeof view !== 'object' || Array.isArray(view) || !evidenceId(view.id)) return false;
    var fields = ['label', 'unit', 'period', 'baseline', 'source', 'context'];
    if (!fields.every(function (field) { return evidenceText(view[field]); })) return false;
    return Array.isArray(view.points) && view.points.length > 0 && view.points.every(validEvidencePoint);
  }

  function validEvidenceConfig(config) {
    if (!config || typeof config !== 'object' || Array.isArray(config) || !evidenceId(config.caseId)) return false;
    if (!Array.isArray(config.views) || !config.views.length || !config.views.every(validEvidenceView)) return false;
    var ids = config.views.map(function (view) { return view.id; });
    return new Set(ids).size === ids.length;
  }

  function parseEvidenceConfig(raw) {
    try {
      var config = JSON.parse(raw);
      return validEvidenceConfig(config) ? config : null;
    } catch (error) {
      return null;
    }
  }

  function selectEvidenceView(config, id) {
    if (!validEvidenceConfig(config) || !evidenceId(id)) return null;
    return config.views.find(function (view) { return view.id === id; }) || null;
  }
  /* CASE_EVIDENCE_ENGINE_END */

  function initialize(root) {
    if (!root || root.getAttribute('data-case-evidence-ready') === 'true') return;

    var page = root.closest('.case-page');
    var source = root.querySelector('script.case-evidence-data[data-case-evidence-config][type="application/json"]');
    var config = source ? parseEvidenceConfig(source.textContent) : null;
    var controls = root.querySelector('[data-case-evidence-controls]');
    var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-evidence-view]'));
    var stage = root.querySelector('[data-case-evidence-stage]');
    var label = root.querySelector('[data-evidence-label]');
    var points = root.querySelector('[data-evidence-points]');
    var unit = root.querySelector('[data-evidence-unit]');
    var period = root.querySelector('[data-evidence-period]');
    var baseline = root.querySelector('[data-evidence-baseline]');
    var sourceOutput = root.querySelector('[data-evidence-source]');
    var contextOutput = root.querySelector('[data-evidence-context]');
    var fallback = root.querySelector('[data-case-evidence-fallback]');
    var fallbackViews = Array.prototype.slice.call(root.querySelectorAll('[data-evidence-fallback-view]'));
    var status = root.querySelector('[data-case-evidence-status]');
    var expectedButtonCount = config && config.views.length > 1 ? config.views.length : 0;

    if (!config || !page || page.getAttribute('data-case') !== config.caseId ||
        !controls || !stage || !label || !points || !unit || !period || !baseline ||
        !sourceOutput || !contextOutput || !fallback || !status ||
        controls.hidden !== true || stage.hidden !== true || fallback.hidden === true ||
        buttons.length !== expectedButtonCount || fallbackViews.length !== config.views.length ||
        controls.getAttribute('role') !== 'group' || !controls.getAttribute('aria-label') ||
        stage.getAttribute('role') !== 'region' || !stage.getAttribute('id') ||
        status.getAttribute('role') !== 'status' || status.getAttribute('aria-live') !== 'polite' ||
        status.getAttribute('aria-atomic') !== 'true') return;

    var validFallback = fallbackViews.every(function (view, index) {
      return view.getAttribute('data-evidence-fallback-view') === config.views[index].id;
    });
    var validButtons = buttons.every(function (button, index) {
      return button.tagName === 'BUTTON' && button.getAttribute('type') === 'button' &&
        button.getAttribute('data-evidence-view') === config.views[index].id &&
        button.getAttribute('aria-controls') === stage.getAttribute('id') &&
        button.getAttribute('aria-pressed') === (index === 0 ? 'true' : 'false') &&
        root.contains(button);
    });
    if (!validFallback || !validButtons) return;

    var currentId = null;
    function render(id, announce) {
      var view = selectEvidenceView(config, id);
      if (!view || currentId === view.id) return false;
      label.textContent = view.label;
      points.textContent = view.points.map(function (point) {
        return point.label + ': ' + point.display;
      }).join(' · ');
      unit.textContent = view.unit;
      period.textContent = view.period;
      baseline.textContent = view.baseline;
      sourceOutput.textContent = view.source;
      contextOutput.textContent = view.context;
      buttons.forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.getAttribute('data-evidence-view') === view.id));
      });
      currentId = view.id;
      if (announce) {
        status.textContent = view.label + ' selected.';
        try {
          window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
            event: 'case_evidence_view',
            route: window.location.pathname,
            mode: 'case',
            caseId: config.caseId,
            state: 'selected',
            action: view.id
          } }));
        } catch (error) {}
      }
      return true;
    }

    function onClick(event) {
      var button = event.target.closest('[data-evidence-view]');
      if (!button || !root.contains(button) || buttons.indexOf(button) === -1) return;
      render(button.getAttribute('data-evidence-view'), true);
    }

    try {
      if (!render(config.views[0].id, false)) return;
      root.addEventListener('click', onClick);
      fallback.hidden = true;
      stage.hidden = false;
      controls.hidden = config.views.length <= 1;
      root.setAttribute('data-case-evidence-ready', 'true');
    } catch (error) {
      root.removeEventListener('click', onClick);
      controls.hidden = true;
      stage.hidden = true;
      fallback.hidden = false;
      status.textContent = '';
      root.removeAttribute('data-case-evidence-ready');
    }
  }

  Array.prototype.slice.call(document.querySelectorAll('[data-case-evidence]')).forEach(initialize);
})();
