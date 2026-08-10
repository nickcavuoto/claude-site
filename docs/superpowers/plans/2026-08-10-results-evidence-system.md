# Results and Case Evidence System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn Results into a source-aware evidence library and elevate each case with its own honest, responsive evidence instrument while preserving its narrative identity.

**Architecture:** The Results hub uses one filter engine over a complete semantic case list. Seven case routes share a small evidence-state engine, source and fallback contract, and existing case widgets, while each route owns its data, chart form, and narrative composition. No universal dashboard or chart type is imposed.

**Tech Stack:** Static HTML, CSS, SVG, vanilla JavaScript, JSON data islands, existing case widgets, Node.js contract tests, responsive AVIF and WebP images.

## Global Constraints

- Preserve every owner-attested claim, case quote, case identity, and source note.
- Keep case-specific heroes and compositions; do not apply the cinematic site hero to case routes.
- Every quantitative view shows unit, baseline, period, source, and contribution context.
- No deceptive axis, fake live data, false precision, invented point, unsupported causation, or forced chart for text-led evidence.
- Hover, focus, and touch expose equivalent details. A complete table, list, or text fallback remains visible.
- Existing quote carousels do not autoplay. Existing accordions and agent selector remain keyboard and reduced-motion safe.
- Maintain responsive 480 and 960 AVIF and WebP case images and explicit dimensions.

---

## File structure

**Create:**

- `assets/js/results-explorer.js`: pure case filtering and hub selection.
- `assets/js/case-evidence.js`: shared case view selection, point formatting, and safe enhancement.
- `scripts/qa-results-evidence.mjs`: Results hub and per-case evidence contracts.

**Modify:**

- `results/index.html`
- All seven `results/*/index.html` case documents.
- `assets/css/case-study.css`
- `assets/css/instruments.css`
- `assets/js/case-widgets.js`
- `scripts/qa-case-studies.mjs`
- `scripts/qa-case-images.mjs` only if new responsive assets are added.
- `scripts/qa-routes.sh`
- `design-system/index.html`

## Interfaces

### Results explorer record

```js
{
  id: string,
  engagement: 'advisory' | 'fractional' | 'historical',
  stage: 'startup' | 'established' | 'enterprise',
  outcomes: Array<'commercial' | 'organizational' | 'human'>,
  href: string
}
```

### Case evidence config

```js
{
  caseId: string,
  views: Array<{
    id: string,
    label: string,
    unit: string,
    period: string,
    baseline: string,
    source: string,
    context: string,
    points: Array<{ label: string, value: number | string, display: string }>
  }>
}
```

Pure functions:

```js
filterCases(records, filters) -> CaseRecord[]
selectEvidenceView(config, id) -> EvidenceView | null
```

---

### Task 1: Build the Results outcome explorer and evidence ledger

**Files:**

- Create: `assets/js/results-explorer.js`
- Create: `scripts/qa-results-evidence.mjs`
- Modify: `results/index.html`
- Modify: `scripts/qa-routes.sh`

**Interfaces:**

- Produces: `filterCases(records, filters)` inside `RESULTS_EXPLORER_ENGINE` markers.
- DOM contract: `[data-results-explorer]`, `[data-result-filter][data-filter-key][data-filter-value]`, `[data-results-clear]`, seven `[data-case-record]` links, `[data-results-count]`, `[data-results-empty]`, and a visible complete case list.

- [ ] **Step 1: Write the failing Results explorer contract**

Create `scripts/qa-results-evidence.mjs`:

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const resultsHtml = fs.readFileSync(new URL('../results/index.html', import.meta.url), 'utf8');
const explorerSource = fs.readFileSync(new URL('../assets/js/results-explorer.js', import.meta.url), 'utf8');
const explorerEngine = explorerSource.match(/\/\* RESULTS_EXPLORER_ENGINE_START \*\/([\s\S]*?)\/\* RESULTS_EXPLORER_ENGINE_END \*\//)?.[1];
assert.ok(explorerEngine, 'Results explorer engine missing');
const context = vm.createContext({});
vm.runInContext(explorerEngine, context);

const records = [
  { id: 'west-bay-pools', engagement: 'fractional', stage: 'established', outcomes: ['commercial', 'organizational'], href: '/results/west-bay-pools/' },
  { id: 'honey-rock', engagement: 'advisory', stage: 'established', outcomes: ['commercial', 'human'], href: '/results/honey-rock/' }
];
assert.deepEqual(context.filterCases(records, { engagement: 'advisory' }).map(item => item.id), ['honey-rock']);
assert.deepEqual(context.filterCases(records, { outcome: 'organizational' }).map(item => item.id), ['west-bay-pools']);
assert.equal(context.filterCases(records, { stage: 'unknown' }).length, 0);
assert.equal((resultsHtml.match(/data-case-record=/g) || []).length, 7);
assert.match(resultsHtml, /class="[^"]*nc-instrument__fallback/);
```

- [ ] **Step 2: Run the test and verify failure**

```bash
node scripts/qa-results-evidence.mjs
```

- [ ] **Step 3: Recompose the Results hub**

Preserve the hero. Build the connected three-layer outcome model, three featured editorial case chapters, complete seven-case list, selected-results evidence ledger, outcome taxonomy, evidence mosaic, and calm close.

Each case record contains engagement, company stage, and commercial, organizational, or human outcomes already supported by the page. Filters are supplemental controls above the complete list.

- [ ] **Step 4: Implement deterministic filtering**

Create `assets/js/results-explorer.js`:

```js
(function () {
  'use strict';
  if (window.__ncResultsExplorer) return;
  window.__ncResultsExplorer = true;

  /* RESULTS_EXPLORER_ENGINE_START */
  function filterCases(records, filters) {
    filters = filters || {};
    return records.filter(function (record) {
      if (filters.engagement && record.engagement !== filters.engagement) return false;
      if (filters.stage && record.stage !== filters.stage) return false;
      if (filters.outcome && record.outcomes.indexOf(filters.outcome) === -1) return false;
      return true;
    });
  }
  /* RESULTS_EXPLORER_ENGINE_END */

  var root = document.querySelector('[data-results-explorer]');
  if (!root) return;
  var cards = Array.prototype.slice.call(root.querySelectorAll('[data-case-record]'));
  var records = cards.map(function (card) {
    return {
      id: card.getAttribute('data-case-record'),
      engagement: card.getAttribute('data-engagement'),
      stage: card.getAttribute('data-stage'),
      outcomes: (card.getAttribute('data-outcomes') || '').split(/\s+/).filter(Boolean),
      href: card.getAttribute('href')
    };
  });
  var count = root.querySelector('[data-results-count]');
  var empty = root.querySelector('[data-results-empty]');

  function activeFilters() {
    var filters = {};
    root.querySelectorAll('[data-result-filter][aria-pressed="true"]').forEach(function (button) {
      filters[button.getAttribute('data-filter-key')] = button.getAttribute('data-filter-value');
    });
    return filters;
  }

  function render() {
    var filters = activeFilters();
    var visible = filterCases(records, filters);
    var allowed = visible.map(function (record) { return record.id; });
    cards.forEach(function (card) {
      card.hidden = allowed.indexOf(card.getAttribute('data-case-record')) === -1;
    });
    count.textContent = visible.length + (visible.length === 1 ? ' case' : ' cases');
    empty.hidden = visible.length !== 0;
    window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: 'results_filter', route: location.pathname, mode: 'results',
      state: visible.length ? 'matched' : 'empty', action: Object.keys(filters).sort().map(function (key) { return key + ':' + filters[key]; }).join('|') || 'all'
    }}));
  }

  root.addEventListener('click', function (event) {
    var clear = event.target.closest('[data-results-clear]');
    if (clear) {
      root.querySelectorAll('[data-result-filter]').forEach(function (button) { button.setAttribute('aria-pressed', 'false'); });
      render();
      return;
    }
    var button = event.target.closest('[data-result-filter]');
    if (!button) return;
    var key = button.getAttribute('data-filter-key');
    var next = button.getAttribute('aria-pressed') !== 'true';
    root.querySelectorAll('[data-result-filter][data-filter-key="' + key + '"]').forEach(function (peer) {
      peer.setAttribute('aria-pressed', String(next && peer === button));
    });
    render();
  });
  render();
})();
```

Use buttons with `aria-pressed`. When zero records match, show a plain message and a `Clear filters` button. Never remove records from the DOM.

- [ ] **Step 5: Verify filtering, fallback, and evidence hierarchy**

```bash
node scripts/qa-results-evidence.mjs
node --check assets/js/results-explorer.js
scripts/qa-routes.sh 8271
```

Test every filter singly and in combination on desktop and mobile, zero state, clear state, keyboard order, no-JavaScript complete list, and route-aware close.

- [ ] **Step 6: Commit Results hub**

```bash
git add results/index.html assets/js/results-explorer.js scripts/qa-results-evidence.mjs scripts/qa-routes.sh
git commit -m "feat(results): add the outcome evidence explorer"
```

---

### Task 2: Add the shared case evidence contract

**Files:**

- Create: `assets/js/case-evidence.js`
- Modify: `assets/css/case-study.css`
- Modify: `assets/css/instruments.css`
- Modify: all seven case documents
- Modify: `scripts/qa-results-evidence.mjs`
- Modify: `scripts/qa-case-studies.mjs`

**Interfaces:**

- Produces: `parseEvidenceConfig(raw)` and `selectEvidenceView(config, id)` inside `CASE_EVIDENCE_ENGINE` markers.
- DOM contract: `.case-evidence-stage[data-case-evidence]`, `script.case-evidence-data[type="application/json"]`, `.case-evidence-fallback`.
- Consumes: existing `.case-page[data-case]`, scrollspy, quote, accordion, and agent contracts.

- [ ] **Step 1: Add failing shared config tests**

Append to `scripts/qa-results-evidence.mjs`:

```js
const evidenceSource = fs.readFileSync(new URL('../assets/js/case-evidence.js', import.meta.url), 'utf8');
const evidenceEngine = evidenceSource.match(/\/\* CASE_EVIDENCE_ENGINE_START \*\/([\s\S]*?)\/\* CASE_EVIDENCE_ENGINE_END \*\//)?.[1];
assert.ok(evidenceEngine, 'Case evidence engine missing');
const evidenceContext = vm.createContext({});
vm.runInContext(evidenceEngine, evidenceContext);
const config = evidenceContext.parseEvidenceConfig(JSON.stringify({
  caseId: 'sample',
  views: [{ id: 'revenue', label: 'Revenue', unit: 'USD', period: '2025', baseline: '2024', source: 'CRM', context: 'Team and market contributed', points: [] }]
}));
assert.equal(evidenceContext.selectEvidenceView(config, 'revenue').source, 'CRM');
assert.equal(evidenceContext.selectEvidenceView(config, 'bad'), null);
assert.equal(evidenceContext.parseEvidenceConfig('{bad json'), null);
```

For each case HTML file, assert one config script, matching `caseId`, one fallback, and the labels `Unit`, `Period`, `Baseline`, `Source`, and `Context`.

- [ ] **Step 2: Run case QA and verify failure**

```bash
node scripts/qa-results-evidence.mjs
node scripts/qa-case-studies.mjs
```

- [ ] **Step 3: Implement the shared parser and selector**

```js
(function () {
  'use strict';
  if (window.__ncCaseEvidence) return;
  window.__ncCaseEvidence = true;

  /* CASE_EVIDENCE_ENGINE_START */
  function parseEvidenceConfig(raw) {
    try {
      var config = JSON.parse(raw);
      if (!config || typeof config.caseId !== 'string' || !Array.isArray(config.views)) return null;
      return config;
    } catch (error) { return null; }
  }
  function selectEvidenceView(config, id) {
    if (!config) return null;
    return config.views.find(function (view) { return view.id === id; }) || null;
  }
  /* CASE_EVIDENCE_ENGINE_END */

  var root = document.querySelector('[data-case-evidence]');
  var source = document.querySelector('script[data-case-evidence-config]');
  if (!root || !source) return;
  var config = parseEvidenceConfig(source.textContent);
  if (!config || !config.views.length) return;
  var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-evidence-view]'));
  var panels = Array.prototype.slice.call(root.querySelectorAll('[data-evidence-panel]'));

  function render(id) {
    var view = selectEvidenceView(config, id);
    if (!view) return;
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-evidence-view') === view.id));
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-evidence-panel') !== view.id;
    });
    ['unit', 'period', 'baseline', 'source', 'context'].forEach(function (key) {
      var field = root.querySelector('[data-evidence-' + key + ']');
      if (field) field.textContent = view[key];
    });
    window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: 'case_evidence_view', route: location.pathname, mode: 'case',
      caseId: config.caseId, state: 'selected', action: view.id
    }}));
  }

  root.addEventListener('click', function (event) {
    var button = event.target.closest('[data-evidence-view]');
    if (button) render(button.getAttribute('data-evidence-view'));
  });
  render((buttons.find(function (button) { return button.getAttribute('aria-pressed') === 'true'; }) || buttons[0]).getAttribute('data-evidence-view'));
})();
```

- [ ] **Step 4: Add the shared five-part case sequence**

On every case route, retain and label:

1. Opening record.
2. Outcome band.
3. Human narrative.
4. Case instrument.
5. Receipts and close.

Use the same spacing, label, source, control, table-fallback, and focus contracts. Do not normalize the inner composition.

- [ ] **Step 5: Verify the shared case contract before route-specific work**

```bash
node scripts/qa-results-evidence.mjs
node scripts/qa-case-studies.mjs
node --check assets/js/case-evidence.js
scripts/qa-routes.sh 8272
```

Expected: all existing case behavior remains green and each case exposes its source contract.

- [ ] **Step 6: Commit the shared evidence frame**

```bash
git add assets/js/case-evidence.js assets/css/case-study.css assets/css/instruments.css results/*/index.html scripts/qa-results-evidence.mjs scripts/qa-case-studies.mjs
git commit -m "feat(cases): add the shared evidence contract"
```

---

### Task 3: Elevate West Bay Pools

**Files:**

- Modify: `results/west-bay-pools/index.html`
- Modify: `assets/js/case-evidence.js`
- Modify: `assets/js/case-widgets.js`
- Modify: `assets/css/case-study.css`
- Modify: `scripts/qa-results-evidence.mjs`
- Test: `scripts/qa-case-studies.mjs`

**Interfaces:**

- Preserves: existing revenue evidence, system inventory accordion, quote carousel, and AI-agent selector.
- Produces: West Bay views `revenue`, `trajectory`, `system`, and `agent-day`.

- [ ] **Step 1: Add failing West Bay assertions**

```js
const westBay = fs.readFileSync(new URL('../results/west-bay-pools/index.html', import.meta.url), 'utf8');
for (const id of ['revenue', 'trajectory', 'system', 'agent-day']) assert.ok(westBay.includes(`"id":"${id}"`));
for (const token of ['data-accordion', 'data-agents', 'case-evidence-fallback', 'Revenue operating system']) assert.ok(westBay.includes(token));
```

- [ ] **Step 2: Run QA and verify missing views fail**

```bash
node scripts/qa-results-evidence.mjs
```

- [ ] **Step 3: Implement the coordinated West Bay evidence stage**

Preserve the owner story and all approved metrics. Improve the annual revenue and 2026 trajectory charts with explicit units, periods, sources, and context. Connect the existing `Everything Built` inventory and AI-agent day selector through one visible `Revenue operating system` index without merging their native controls.

- [ ] **Step 4: Verify existing and new behavior**

```bash
node scripts/qa-results-evidence.mjs
node scripts/qa-case-studies.mjs
node scripts/qa-case-images.mjs
scripts/qa-routes.sh 8273
```

Render desktop and mobile, test all accordion rows and agent tabs, resize an open row, verify static chart tables, and confirm no source label is separated from its claim.

- [ ] **Step 5: Commit West Bay**

```bash
git add results/west-bay-pools/index.html assets/js/case-evidence.js assets/js/case-widgets.js assets/css/case-study.css scripts/qa-results-evidence.mjs scripts/qa-case-studies.mjs
git commit -m "feat(case): elevate West Bay operating evidence"
```

---

### Task 4: Elevate BMI Imaging Systems

**Files:**

- Modify: `results/bmi-imaging/index.html`
- Modify: `assets/js/case-evidence.js`
- Modify: `assets/css/case-study.css`
- Modify: `scripts/qa-results-evidence.mjs`

**Interfaces:**

- Produces: BMI views `plan-actual`, `quota`, `build-index`, and `receipts`.

- [ ] **Step 1: Add failing BMI assertions**

```js
const bmi = fs.readFileSync(new URL('../results/bmi-imaging/index.html', import.meta.url), 'utf8');
for (const id of ['plan-actual', 'quota', 'build-index', 'receipts']) assert.ok(bmi.includes(`"id":"${id}"`));
for (const token of ['Plan', 'Actual', 'Quota', 'Month 8 of 12']) assert.ok(bmi.includes(token));
```

- [ ] **Step 2: Run QA and verify failure**

```bash
node scripts/qa-results-evidence.mjs
```

- [ ] **Step 3: Implement plan-versus-actual and build inventory**

Keep the 68-year-company context, diagnosis, mandate, board quote, and eight-month horizon. Make quota lines explicit and separately labeled. Turn the built-system inventory into an index where each category reveals what changed, the observable receipt, and what remains after the engagement.

- [ ] **Step 4: Verify chart and inventory parity**

```bash
node scripts/qa-results-evidence.mjs
node scripts/qa-case-studies.mjs
scripts/qa-routes.sh 8274
```

Inspect unlike metrics for separate units, keyboard inventory navigation, table fallback, and mobile label legibility.

- [ ] **Step 5: Commit BMI**

```bash
git add results/bmi-imaging/index.html assets/js/case-evidence.js assets/css/case-study.css scripts/qa-results-evidence.mjs
git commit -m "feat(case): clarify BMI plan and operating evidence"
```

---

### Task 5: Elevate Abundant Mines

**Files:**

- Modify: `results/abundant-mines/index.html`
- Modify: `assets/js/case-evidence.js`
- Modify: `assets/css/case-study.css`
- Modify: `scripts/qa-results-evidence.mjs`

**Interfaces:**

- Produces: Abundant Mines views `monthly-revenue`, `funnel`, `spend`, and `order-size`.

- [ ] **Step 1: Add failing trajectory assertions**

```js
const abundant = fs.readFileSync(new URL('../results/abundant-mines/index.html', import.meta.url), 'utf8');
for (const id of ['monthly-revenue', 'funnel', 'spend', 'order-size']) assert.ok(abundant.includes(`"id":"${id}"`));
assert.ok(abundant.includes('Four months'));
assert.ok(abundant.includes('Team and market context'));
```

- [ ] **Step 2: Run QA and verify failure**

```bash
node scripts/qa-results-evidence.mjs
```

- [ ] **Step 3: Implement the four-month trajectory**

Use the existing approved monthly values. Coordinate revenue, declining ad spend, rising order size, funnel movement, and record cadence on one chronological reading axis while keeping each measure separately scaled and labeled. Preserve the leadership testimony and contribution context.

- [ ] **Step 4: Verify chronology without causation overreach**

```bash
node scripts/qa-results-evidence.mjs
node scripts/qa-case-studies.mjs
scripts/qa-routes.sh 8275
```

Confirm that the text says the movements coexisted or contributed, never that one caused another unless the current approved copy does.

- [ ] **Step 5: Commit Abundant Mines**

```bash
git add results/abundant-mines/index.html assets/js/case-evidence.js assets/css/case-study.css scripts/qa-results-evidence.mjs
git commit -m "feat(case): connect the Abundant Mines trajectory"
```

---

### Task 6: Elevate Glass Therapy and Sublimity

**Files:**

- Modify: `results/glass-therapy/index.html`
- Modify: `assets/js/case-evidence.js`
- Modify: `assets/css/case-study.css`
- Modify: `scripts/qa-results-evidence.mjs`

**Interfaces:**

- Produces: Glass Therapy views `yoy`, `cumulative`, `record-month`, and `owner-independence`.

- [ ] **Step 1: Add failing coordinated-evidence assertions**

```js
const glass = fs.readFileSync(new URL('../results/glass-therapy/index.html', import.meta.url), 'utf8');
for (const id of ['yoy', 'cumulative', 'record-month', 'owner-independence']) assert.ok(glass.includes(`"id":"${id}"`));
for (const token of ['truck', '5.1x', 'Sabbath']) assert.ok(glass.toLowerCase().includes(token.toLowerCase()));
```

- [ ] **Step 2: Run QA and verify failure**

```bash
node scripts/qa-results-evidence.mjs
```

- [ ] **Step 3: Make the truck accident the narrative hinge**

Preserve Dave's story, two-business context, advisory work, family evidence, and all approved numbers. Place the team-handled crisis between the capacity narrative and coordinated year-over-year and cumulative-sales charts. Treat capability and commercial movement as coexisting evidence.

- [ ] **Step 4: Verify narrative, charts, and sources**

```bash
node scripts/qa-results-evidence.mjs
node scripts/qa-case-studies.mjs
scripts/qa-routes.sh 8276
```

- [ ] **Step 5: Commit Glass Therapy**

```bash
git add results/glass-therapy/index.html assets/js/case-evidence.js assets/css/case-study.css scripts/qa-results-evidence.mjs
git commit -m "feat(case): connect Glass Therapy capability and growth"
```

---

### Task 7: Elevate Honey Rock Media

**Files:**

- Modify: `results/honey-rock/index.html`
- Modify: `assets/js/case-evidence.js`
- Modify: `assets/css/case-study.css`
- Modify: `scripts/qa-results-evidence.mjs`

**Interfaces:**

- Produces: Honey Rock views `cumulative-sales`, `operating-income`, `savings`, and `vacation`.

- [ ] **Step 1: Add failing human-proof assertions**

```js
const honey = fs.readFileSync(new URL('../results/honey-rock/index.html', import.meta.url), 'utf8');
for (const id of ['cumulative-sales', 'operating-income', 'savings', 'vacation']) assert.ok(honey.includes(`"id":"${id}"`));
for (const token of ['85', 'vacation', 'team']) assert.ok(honey.toLowerCase().includes(token));
```

- [ ] **Step 2: Run QA and verify failure**

```bash
node scripts/qa-results-evidence.mjs
```

- [ ] **Step 3: End the growth curve with the first vacation**

Preserve the craft, exhaustion, delegation, 85-task operating system, repositioning, and founder testimony. Coordinate cumulative sales, prior-year crossing, monthly operating income, and savings. End the evidence sequence with the team running shoots while the founder takes the first vacation.

- [ ] **Step 4: Verify commercial and human evidence parity**

```bash
node scripts/qa-results-evidence.mjs
node scripts/qa-case-studies.mjs
scripts/qa-routes.sh 8277
```

- [ ] **Step 5: Commit Honey Rock**

```bash
git add results/honey-rock/index.html assets/js/case-evidence.js assets/css/case-study.css scripts/qa-results-evidence.mjs
git commit -m "feat(case): connect Honey Rock growth and capacity"
```

---

### Task 8: Elevate Lord Studio with restraint

**Files:**

- Modify: `results/lord-studio/index.html`
- Modify: `assets/css/case-study.css`
- Modify: `scripts/qa-results-evidence.mjs`

**Interfaces:**

- Produces: a static two-point evidence composition. No new interactive case view.

- [ ] **Step 1: Add failing restraint assertions**

```js
const lord = fs.readFileSync(new URL('../results/lord-studio/index.html', import.meta.url), 'utf8');
for (const token of ['$15K', '$25K', 'Commercial', 'Organizational', 'Human', '12+ years']) assert.ok(lord.includes(token));
assert.doesNotMatch(lord, /data-lord-chart-toggle|data-live-dashboard/);
```

- [ ] **Step 2: Run QA and verify missing three-layer receipt fails**

```bash
node scripts/qa-results-evidence.mjs
```

- [ ] **Step 3: Implement the restrained positioning shift**

Preserve the national credibility band, artist-to-operator positioning story, and testimony. Present camera-for-hire to marketing-systems-firm as the positioning shift, then the approved five-week `$15K` to `$25K` delta with period and annualized-value qualification. Use a static two-point composition and three-layer receipt.

- [ ] **Step 4: Verify no unnecessary interaction**

```bash
node scripts/qa-results-evidence.mjs
node scripts/qa-case-studies.mjs
scripts/qa-routes.sh 8278
```

- [ ] **Step 5: Commit Lord Studio**

```bash
git add results/lord-studio/index.html assets/css/case-study.css scripts/qa-results-evidence.mjs
git commit -m "feat(case): sharpen Lord Studio editorial proof"
```

---

### Task 9: Elevate Paychex with a two-brand comparison

**Files:**

- Modify: `results/paychex/index.html`
- Modify: `assets/js/case-evidence.js`
- Modify: `assets/css/case-study.css`
- Modify: `scripts/qa-results-evidence.mjs`

**Interfaces:**

- Produces: Paychex views `brand-a`, `brand-b`, and `compare` with separately labeled metrics.

- [ ] **Step 1: Add failing two-brand assertions**

```js
const paychex = fs.readFileSync(new URL('../results/paychex/index.html', import.meta.url), 'utf8');
for (const id of ['brand-a', 'brand-b', 'compare']) assert.ok(paychex.includes(`"id":"${id}"`));
for (const token of ['$25M', '45-year', 'Brand A', 'Brand B']) assert.ok(paychex.includes(token));
```

- [ ] **Step 2: Run QA and verify failure**

```bash
node scripts/qa-results-evidence.mjs
```

- [ ] **Step 3: Implement switchable and combined brand records**

Preserve Fortune 500 mandate, acquisition context, portfolio integration, demand-system narrative, and testimony. Let visitors view Brand A, Brand B, or both across prior state, turnaround horizon, lead record, revenue movement, and historical significance. Do not put unlike metrics on a shared unlabeled axis.

- [ ] **Step 4: Verify comparison semantics and keyboard behavior**

```bash
node scripts/qa-results-evidence.mjs
node scripts/qa-case-studies.mjs
scripts/qa-routes.sh 8279
```

- [ ] **Step 5: Commit Paychex**

```bash
git add results/paychex/index.html assets/js/case-evidence.js assets/css/case-study.css scripts/qa-results-evidence.mjs
git commit -m "feat(case): add the Paychex two-brand comparison"
```

---

### Task 10: Close the Results and evidence slice

**Files:**

- Modify: `scripts/qa-results-evidence.mjs`
- Modify: `scripts/qa-case-studies.mjs`
- Modify: `scripts/qa-routes.sh`
- Modify: `design-system/index.html`

**Interfaces:**

- Produces: full hub, case, evidence, source, responsive-image, and fallback gate.

- [ ] **Step 1: Complete evidence validation for all seven configs**

Parse every JSON data island and assert unique view IDs, non-empty unit, period, baseline, source, and context, finite numeric points where numeric, exact case ID, visible fallback, and no HTML injection characters in IDs.

- [ ] **Step 2: Add Results QA to the route gate**

```bash
node scripts/qa-results-evidence.mjs || fail=1
```

- [ ] **Step 3: Run the full evidence contract**

```bash
node scripts/qa-results-evidence.mjs
node scripts/qa-case-studies.mjs
node scripts/qa-case-images.mjs
node scripts/qa-conversion-dock.mjs
node --check assets/js/results-explorer.js
node --check assets/js/case-evidence.js
node --check assets/js/case-widgets.js
scripts/qa-routes.sh 8280
git diff --check
```

- [ ] **Step 4: Run rendered evidence review**

Review Results and all seven cases at 1440 by 1000, 768 by 1024, and 390 by 844. Include keyboard, touch emulation, reduced motion, no JavaScript, short viewport, responsive image selection, sticky navigation, quote controls, accordions, and source proximity. Record zero app-origin console errors.

- [ ] **Step 5: Update fixture and commit the evidence gate**

Add representative line, bar, two-point, comparison, table-fallback, selected, and source-note states to the internal fixture.

```bash
git add scripts/qa-results-evidence.mjs scripts/qa-case-studies.mjs scripts/qa-routes.sh design-system/index.html
git commit -m "test(results): lock the evidence system contracts"
```
