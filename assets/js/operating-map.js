(function () {
  'use strict';
  if (window.__ncOperatingMap) return;
  window.__ncOperatingMap = true;

  /* OPERATING_MAP_ENGINE_START */
  function isOperatingAreaId(id) {
    return typeof id === 'string' && /^[a-z]+$/.test(id);
  }

  function getOperatingArea(areas, id) {
    if (!Array.isArray(areas) || !isOperatingAreaId(id)) return null;
    return areas.find(function (area) { return area && area.id === id; }) || null;
  }
  /* OPERATING_MAP_ENGINE_END */

  var OPERATING_SCHEMA = [
    { id: 'direction', number: '01', name: 'Direction', neighbors: ['demand', 'decisions'] },
    { id: 'demand', number: '02', name: 'Demand', neighbors: ['direction', 'delivery'] },
    { id: 'decisions', number: '03', name: 'Decision-Making', neighbors: ['direction', 'dollars'] },
    { id: 'delivery', number: '04', name: 'Delivery', neighbors: ['demand', 'dependence'] },
    { id: 'dollars', number: '05', name: 'Dollars', neighbors: ['decisions', 'dependence'] },
    { id: 'dependence', number: '06', name: 'Dependence', neighbors: ['delivery', 'dollars'] }
  ];

  function isNonEmptyString(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function readOperatingAreas(raw) {
    try {
      var areas = JSON.parse(raw);
      return Array.isArray(areas) ? areas : [];
    } catch (error) {
      return [];
    }
  }

  function recordMatchesSchema(area, schema) {
    return Boolean(area && schema) &&
      area.id === schema.id &&
      area.number === schema.number &&
      area.name === schema.name &&
      isNonEmptyString(area.question) &&
      Array.isArray(area.neighbors) &&
      area.neighbors.length === schema.neighbors.length &&
      area.neighbors.every(function (neighbor, index) {
        return neighbor === schema.neighbors[index];
      });
  }

  function uniqueByAttribute(items, attribute, value) {
    var matches = items.filter(function (item) {
      return item && item.getAttribute(attribute) === value;
    });
    return matches.length === 1 ? matches[0] : null;
  }

  var root = document.querySelector('[data-operating-map]');
  var data = document.getElementById('operating-map-data');
  if (!root || !data) return;

  var areas = readOperatingAreas(data.textContent);
  var interactive = root.querySelector('[data-operating-interactive]');
  var fallback = root.querySelector('[data-operating-fallback]');
  var stage = root.querySelector('[data-operating-detail]');
  var stageTitle = stage && stage.querySelector('[data-operating-detail-title]');
  var stageQuestion = stage && stage.querySelector('[data-operating-detail-question]');
  var stageNeighbors = stage ? Array.prototype.slice.call(stage.querySelectorAll('[data-operating-detail-neighbor]')) : [];
  var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-operating-area]'));
  var fallbackRecords = Array.prototype.slice.call(root.querySelectorAll('[data-operating-fallback-record]'));

  var complete = Boolean(
    interactive && interactive.hidden &&
    fallback && !fallback.hidden &&
    stage && stage.getAttribute('id') === 'operating-detail' &&
    stageTitle && stageTitle.textContent.trim() === 'No area selected' &&
    stageQuestion && isNonEmptyString(stageQuestion.textContent) &&
    stageNeighbors.length === 2
  ) &&
    areas.length === OPERATING_SCHEMA.length &&
    buttons.length === OPERATING_SCHEMA.length &&
    fallbackRecords.length === OPERATING_SCHEMA.length;

  if (complete) {
    complete = OPERATING_SCHEMA.every(function (schema, index) {
      var area = areas[index];
      var button = uniqueByAttribute(buttons, 'data-operating-area', schema.id);
      var cue = button && button.querySelector('[data-operating-cue]');
      var fallbackRecord = uniqueByAttribute(fallbackRecords, 'data-operating-fallback-record', schema.id);
      var fallbackName = fallbackRecord && fallbackRecord.querySelector('[data-operating-fallback-name]');
      var fallbackQuestion = fallbackRecord && fallbackRecord.querySelector('[data-operating-fallback-question]');
      var fallbackNeighbors = fallbackRecord ? Array.prototype.slice.call(fallbackRecord.querySelectorAll('[data-operating-fallback-neighbor]')) : [];

      return recordMatchesSchema(area, schema) &&
        button &&
        button === buttons[index] &&
        button.getAttribute('id') === 'operating-control-' + schema.id &&
        button.getAttribute('type') === 'button' &&
        button.getAttribute('aria-pressed') === 'false' &&
        button.getAttribute('aria-controls') === 'operating-detail' &&
        cue && cue.hidden &&
        fallbackRecord === fallbackRecords[index] &&
        fallbackName && fallbackName.textContent.trim() === area.name &&
        fallbackQuestion && fallbackQuestion.textContent.trim() === area.question &&
        fallbackNeighbors.length === area.neighbors.length &&
        fallbackNeighbors.every(function (neighbor, neighborIndex) {
          var neighborArea = getOperatingArea(areas, area.neighbors[neighborIndex]);
          return neighborArea &&
            neighbor.getAttribute('data-operating-fallback-neighbor') === neighborArea.id &&
            neighbor.textContent.trim() === neighborArea.name;
        });
    });
  }

  if (!complete) return;

  function renderOperatingArea(area, button) {
    if (!area || !button || root.getAttribute('data-operating-selection') === area.id) return false;
    var neighborAreas = area.neighbors.map(function (neighborId) {
      return getOperatingArea(areas, neighborId);
    });
    if (neighborAreas.some(function (neighborArea) { return !neighborArea; })) return false;

    buttons.forEach(function (candidate) {
      var candidateId = candidate.getAttribute('data-operating-area');
      var selected = candidate === button;
      var related = area.neighbors.indexOf(candidateId) !== -1;
      var cue = candidate.querySelector('[data-operating-cue]');
      candidate.setAttribute('aria-pressed', String(selected));
      candidate.classList.toggle('is-selected', selected);
      candidate.classList.toggle('is-related', related);
      cue.textContent = selected ? 'Selected' : related ? 'Related' : '';
      cue.hidden = !selected && !related;
    });

    stageTitle.textContent = area.name;
    stageQuestion.textContent = area.question;
    stageNeighbors.forEach(function (neighbor, index) {
      neighbor.textContent = neighborAreas[index].name;
    });
    root.setAttribute('data-operating-selection', area.id);
    return true;
  }

  root.addEventListener('click', function (event) {
    var target = event.target;
    var button = target && target.closest ? target.closest('[data-operating-area]') : null;
    if (buttons.indexOf(button) === -1) return;
    var area = getOperatingArea(areas, button.getAttribute('data-operating-area'));
    if (!renderOperatingArea(area, button)) return;
    window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: 'operating_area_select',
      route: window.location.pathname,
      mode: 'bottleneck',
      state: 'selected',
      action: area.id
    } }));
  });

  root.classList.add('is-enhanced');
  interactive.hidden = false;
  fallback.hidden = true;
})();
