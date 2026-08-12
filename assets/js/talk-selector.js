(function () {
  'use strict';

  /* TALK_SELECTOR_ENGINE_START */
  function matchTalks(records, filters) {
    var keys = ['audience', 'shift', 'format'];
    var values = keys.map(function (key) { return String((filters && filters[key]) || ''); });
    if (!Array.isArray(records) || values.some(function (value) { return value && !/^[a-z0-9-]+$/.test(value); })) return [];
    return records.map(function (record, order) {
      var matched = [];
      if (values[0] && Array.isArray(record.audiences) && record.audiences.indexOf(values[0]) !== -1) matched.push('audience');
      if (values[1] && Array.isArray(record.shifts) && record.shifts.indexOf(values[1]) !== -1) matched.push('shift');
      if (values[2] && Array.isArray(record.formats) && record.formats.indexOf(values[2]) !== -1) matched.push('format');
      return { record: record, score: matched.length, matched: matched, reason: record.reason, order: order };
    }).filter(function (result) {
      return values.every(function (value, index) { return !value || result.matched.indexOf(keys[index]) !== -1; });
    }).sort(function (a, b) { return b.score - a.score || a.order - b.order; });
  }
  /* TALK_SELECTOR_ENGINE_END */

  function safeRecord(record) {
    return record && /^[a-z0-9-]+$/.test(String(record.id || '')) &&
      typeof record.title === 'string' && typeof record.reason === 'string' &&
      /^\/speaking-inquiry\/\?talk=[a-z0-9-]+$/.test(String(record.href || '')) &&
      ['audiences', 'shifts', 'formats'].every(function (key) {
        return Array.isArray(record[key]) && record[key].length && record[key].every(function (value) { return /^[a-z0-9-]+$/.test(String(value)); });
      });
  }

  function boot() {
    var root = document.querySelector('[data-talk-selector]');
    var source = document.getElementById('speaking-talk-data');
    if (!root || !source || root.getAttribute('data-talk-ready') === 'true') return;
    var records;
    try { records = JSON.parse(source.textContent); } catch (error) { return; }
    var controls = Array.prototype.slice.call(root.querySelectorAll('[data-talk-filter]'));
    var stage = root.querySelector('[data-talk-result]');
    var status = root.querySelector('[data-talk-status]');
    var clear = root.querySelector('[data-talk-clear]');
    var title = root.querySelector('[data-talk-result-title]');
    var reason = root.querySelector('[data-talk-result-reason]');
    var link = root.querySelector('[data-talk-result-link]');
    var controlWrap = root.querySelector('[data-talk-controls]');
    if (!Array.isArray(records) || records.length !== 4 || !records.every(safeRecord) || controls.length !== 3 || !stage || !status || !clear || !title || !reason || !link || !controlWrap) return;
    var keys = controls.map(function (control) { return control.getAttribute('data-talk-filter'); });
    if (keys.join('|') !== 'audience|shift|format') return;
    var lastAction = '';

    function update(emit) {
      var filters = {};
      controls.forEach(function (control) { filters[control.getAttribute('data-talk-filter')] = control.value; });
      var active = controls.some(function (control) { return Boolean(control.value); });
      var selected = active ? matchTalks(records, filters)[0] || null : null;
      stage.hidden = !selected;
      clear.hidden = !active;
      if (!active) status.textContent = 'Choose an audience, desired shift, or format to find the closest approved talk.';
      else if (!selected) status.textContent = 'No approved talk matches every choice. Clear a filter to see the closest options.';
      else {
        title.textContent = selected.record.title;
        reason.textContent = selected.reason;
        link.href = selected.record.href + '&format=' + encodeURIComponent(filters.format || 'keynote');
        status.textContent = 'Closest approved talk: ' + selected.record.title + '. Matched by ' + selected.matched.join(', ') + '.';
        var action = selected.record.id + ':' + selected.matched.join('|');
        if (emit && action !== lastAction) {
          lastAction = action;
          window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
            event: 'talk_match', route: location.pathname, mode: 'speaking', state: 'matched', action: action
          }}));
        }
      }
    }

    root.addEventListener('change', function (event) {
      if (event.target && event.target.hasAttribute('data-talk-filter')) update(true);
    });
    clear.addEventListener('click', function () {
      controls.forEach(function (control) { control.value = ''; });
      lastAction = '';
      update(false);
      controls[0].focus();
    });
    controlWrap.hidden = false;
    root.setAttribute('data-talk-ready', 'true');
    update(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
}());
