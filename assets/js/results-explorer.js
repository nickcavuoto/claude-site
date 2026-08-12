(function () {
  'use strict';

  /* RESULTS_EXPLORER_ENGINE_START */
  const RESULTS_CASES = [
    { id: 'west-bay-pools', engagement: 'fractional', stage: 'established', outcomes: ['commercial', 'organizational', 'human'], href: '/results/west-bay-pools/' },
    { id: 'bmi-imaging', engagement: 'fractional', stage: 'established', outcomes: ['commercial', 'organizational', 'human'], href: '/results/bmi-imaging/' },
    { id: 'abundant-mines', engagement: 'fractional', stage: 'startup', outcomes: ['commercial', 'organizational', 'human'], href: '/results/abundant-mines/' },
    { id: 'glass-therapy', engagement: 'advisory', stage: 'established', outcomes: ['commercial', 'organizational', 'human'], href: '/results/glass-therapy/' },
    { id: 'honey-rock', engagement: 'advisory', stage: 'established', outcomes: ['commercial', 'organizational', 'human'], href: '/results/honey-rock/' },
    { id: 'lord-studio', engagement: 'advisory', stage: 'established', outcomes: ['commercial', 'organizational', 'human'], href: '/results/lord-studio/' },
    { id: 'paychex', engagement: 'historical', stage: 'enterprise', outcomes: ['commercial', 'organizational'], href: '/results/paychex/' }
  ];

  const RESULT_FILTER_VALUES = {
    engagement: ['fractional', 'advisory', 'historical'],
    stage: ['startup', 'established', 'enterprise'],
    outcome: ['commercial', 'organizational', 'human']
  };

  function hasExactKeys(value, expected) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const actual = Object.keys(value).sort();
    const wanted = [...expected].sort();
    return actual.length === wanted.length && actual.every((key, index) => key === wanted[index]);
  }

  function validateCaseRecords(records) {
    if (!Array.isArray(records) || records.length !== RESULTS_CASES.length) return false;
    const seenIds = new Set();
    const seenHrefs = new Set();

    return records.every((record, index) => {
      const expected = RESULTS_CASES[index];
      if (!hasExactKeys(record, ['id', 'engagement', 'stage', 'outcomes', 'href'])) return false;
      if (typeof record.id !== 'string' || seenIds.has(record.id)) return false;
      if (typeof record.href !== 'string' || seenHrefs.has(record.href)) return false;
      if (!Array.isArray(record.outcomes)) return false;
      if (record.id !== expected.id || record.engagement !== expected.engagement || record.stage !== expected.stage || record.href !== expected.href) return false;
      if (record.outcomes.length !== expected.outcomes.length || record.outcomes.some((value, outcomeIndex) => value !== expected.outcomes[outcomeIndex])) return false;
      seenIds.add(record.id);
      seenHrefs.add(record.href);
      return true;
    });
  }

  function validFilters(filters) {
    if (!hasExactKeys(filters, ['engagement', 'stage', 'outcome'])) return false;
    return Object.entries(RESULT_FILTER_VALUES).every(([group, values]) => filters[group] === null || values.includes(filters[group]));
  }

  function filterCases(records, filters) {
    if (!validateCaseRecords(records) || !validFilters(filters)) return [];
    return records.filter((record) => (
      (filters.engagement === null || record.engagement === filters.engagement) &&
      (filters.stage === null || record.stage === filters.stage) &&
      (filters.outcome === null || record.outcomes.includes(filters.outcome))
    ));
  }

  function serializeResultFilters(filters) {
    if (!validFilters(filters)) return 'all';
    const parts = [];
    if (filters.engagement !== null) parts.push(`engagement=${filters.engagement}`);
    if (filters.outcome !== null) parts.push(`outcome=${filters.outcome}`);
    if (filters.stage !== null) parts.push(`stage=${filters.stage}`);
    return parts.length ? parts.join('&') : 'all';
  }
  /* RESULTS_EXPLORER_ENGINE_END */

  function one(root, selector) {
    const matches = root.querySelectorAll(selector);
    return matches.length === 1 ? matches[0] : null;
  }

  function parseRecord(anchor) {
    return {
      id: anchor.getAttribute('data-case-record'),
      engagement: anchor.getAttribute('data-engagement'),
      stage: anchor.getAttribute('data-stage'),
      outcomes: String(anchor.getAttribute('data-outcomes') || '').split(' ').filter(Boolean),
      href: anchor.getAttribute('href')
    };
  }

  function safeWrite(write) {
    try { write(); } catch { /* Preserve the authored fallback. */ }
  }

  const roots = document.querySelectorAll('[data-results-explorer]');
  if (roots.length !== 1) return;

  const root = roots[0];
  if (root.getAttribute('data-results-enhanced') === 'true') return;
  if (root.hasAttribute('data-results-enhanced')) return;

  const title = one(document, '#results-explorer-title');
  const help = one(document, '#results-explorer-help');
  const controls = one(root, '[data-results-controls]');
  const count = one(root, '[data-results-count]');
  const list = one(root, '[data-results-list]');
  const empty = one(root, '[data-results-empty]');
  const status = one(root, '[data-results-status]');
  const groups = [...root.querySelectorAll('[data-results-group]')];
  const legends = groups.map((group) => one(group, ':scope > legend'));
  const buttons = [...root.querySelectorAll('[data-results-filter]')];
  const clears = [...root.querySelectorAll('[data-results-clear]')];
  const anchors = list ? [...list.querySelectorAll('[data-case-record]')] : [];
  const dockNodes = [...document.querySelectorAll('[data-dock-protect]')];

  const expectedFilters = [
    ['engagement', 'fractional', 'Fractional executive work'], ['engagement', 'advisory', 'Private advisory'], ['engagement', 'historical', 'Historical work'],
    ['stage', 'startup', 'Startup'], ['stage', 'established', 'Established company'], ['stage', 'enterprise', 'Enterprise'],
    ['outcome', 'commercial', 'Commercial'], ['outcome', 'organizational', 'Organizational'], ['outcome', 'human', 'Human']
  ];

  function controlText(node) {
    return node.textContent.replace(/✓/g, ' ').replace(/\s+/g, ' ').trim();
  }

  let eventProbe;
  try { eventProbe = new CustomEvent('nc:experience', { detail: {} }); } catch { return; }

  const records = anchors.map(parseRecord);
  const valid = (
    root.tagName === 'DIV' &&
    root.getAttribute('aria-labelledby') === 'results-explorer-title' &&
    root.getAttribute('aria-describedby') === 'results-explorer-help' &&
    title && title.tagName === 'H2' && title.getAttribute('id') === 'results-explorer-title' && title.textContent.trim() === 'Every case record.' &&
    help && help.tagName === 'P' && help.getAttribute('id') === 'results-explorer-help' && help.textContent.trim() !== '' &&
    controls && controls.tagName === 'DIV' && count && count.tagName === 'P' && list && list.tagName === 'DIV' &&
    empty && empty.tagName === 'DIV' && status && status.tagName === 'DIV' &&
    groups.length === 3 && buttons.length === 9 && clears.length === 2 &&
    groups.every((group, index) => (
      group.tagName === 'FIELDSET' &&
      group.getAttribute('data-results-group') === ['engagement', 'stage', 'outcome'][index] &&
      legends[index] && legends[index].tagName === 'LEGEND' &&
      legends[index].textContent.trim() === ['Engagement', 'Company stage', 'Outcome'][index]
    )) &&
    buttons.every((button, index) => (
      button.tagName === 'BUTTON' &&
      button.getAttribute('type') === 'button' &&
      button.getAttribute('data-filter-group') === expectedFilters[index][0] &&
      button.getAttribute('data-filter-value') === expectedFilters[index][1] &&
      controlText(button) === expectedFilters[index][2] &&
      button.getAttribute('aria-pressed') === 'false' &&
      button.getAttribute('aria-controls') === 'results-case-list' &&
      typeof button.closest === 'function'
    )) &&
    clears.every((button, index) => (
      button.tagName === 'BUTTON' && button.getAttribute('type') === 'button' &&
      controlText(button) === ['Clear all filters', 'Show all case records'][index] &&
      typeof button.closest === 'function'
    )) &&
    controls.hidden === true && empty.hidden === true &&
    count.textContent.trim() === '7 case records' && status.textContent.trim() === '' &&
    status.getAttribute('role') === 'status' && status.getAttribute('aria-live') === 'polite' && status.getAttribute('aria-atomic') === 'true' &&
    list.getAttribute('id') === 'results-case-list' &&
    validateCaseRecords(records) &&
    anchors.every((anchor, index) => anchor.tagName === 'A' && anchor.getAttribute('data-case-record') === RESULTS_CASES[index].id && anchor.hidden === false) &&
    dockNodes.length === 3 && dockNodes[0] === controls && dockNodes[1] === list &&
    dockNodes[2].tagName === 'DIV' && dockNodes[2].getAttribute('data-results-ledger') !== null &&
    typeof root.addEventListener === 'function' && typeof root.removeEventListener === 'function' &&
    typeof root.contains === 'function' && typeof window.dispatchEvent === 'function' && eventProbe.type === 'nc:experience' &&
    'hidden' in controls && 'hidden' in empty
  );

  if (!valid) return;

  let state = { engagement: null, stage: null, outcome: null };

  function restoreFallback(listener) {
    safeWrite(() => root.removeEventListener('click', listener));
    safeWrite(() => root.removeAttribute('data-results-enhanced'));
    safeWrite(() => { controls.hidden = true; });
    safeWrite(() => { empty.hidden = true; });
    safeWrite(() => { count.textContent = '7 case records'; });
    safeWrite(() => { status.textContent = ''; });
    for (const button of buttons) safeWrite(() => button.setAttribute('aria-pressed', 'false'));
    for (const anchor of anchors) safeWrite(() => { anchor.hidden = false; });
  }

  function announce(visibleCount, serialized) {
    if (serialized === 'all') return 'All 7 case records are shown.';
    if (visibleCount === 0) return 'No case records match the selected filters.';
    if (visibleCount === 1) return '1 case record matches the selected filters.';
    return `${visibleCount} case records match the selected filters.`;
  }

  function render(nextState) {
    const visible = filterCases(RESULTS_CASES, nextState);
    const visibleIds = new Set(visible.map((record) => record.id));
    const serialized = serializeResultFilters(nextState);

    for (const button of buttons) {
      const group = button.getAttribute('data-filter-group');
      const value = button.getAttribute('data-filter-value');
      button.setAttribute('aria-pressed', nextState[group] === value ? 'true' : 'false');
    }
    for (const anchor of anchors) anchor.hidden = !visibleIds.has(anchor.getAttribute('data-case-record'));
    count.textContent = `${visible.length} ${visible.length === 1 ? 'case record' : 'case records'}`;
    empty.hidden = visible.length !== 0;
    status.textContent = announce(visible.length, serialized);
    state = nextState;

    try {
      window.dispatchEvent(new CustomEvent('nc:experience', {
        detail: {
          event: 'results_filter',
          route: '/results/',
          mode: 'results',
          state: visible.length === 0 ? 'empty' : 'matched',
          action: serialized
        }
      }));
    } catch { /* Filtering remains usable when optional telemetry is unavailable. */ }
  }

  function handleClick(event) {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const action = target.closest('[data-results-filter], [data-results-clear]');
    if (!action || !root.contains(action)) return;

    let nextState;
    if (action.hasAttribute('data-results-clear')) {
      nextState = { engagement: null, stage: null, outcome: null };
    } else {
      const group = action.getAttribute('data-filter-group');
      const value = action.getAttribute('data-filter-value');
      if (!Object.prototype.hasOwnProperty.call(RESULT_FILTER_VALUES, group) || !RESULT_FILTER_VALUES[group].includes(value)) return;
      nextState = { ...state, [group]: state[group] === value ? null : value };
    }

    if (serializeResultFilters(nextState) === serializeResultFilters(state)) return;
    render(nextState);
  }

  try {
    root.addEventListener('click', handleClick);
    controls.hidden = false;
    root.setAttribute('data-results-enhanced', 'true');
  } catch {
    restoreFallback(handleClick);
  }
}());
