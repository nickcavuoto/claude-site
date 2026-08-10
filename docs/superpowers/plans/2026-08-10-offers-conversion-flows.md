# Offers and Conversion Flows Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give each offer a distinct experience that mirrors its responsibility and make the attached application and inquiry flows calm, private, recoverable, and proportionate.

**Architecture:** Three offer-specific C systems use route-scoped modules and visible HTML fallbacks. Shoulder to Shoulder remains an editorial and cinematic composition without a simulated community tool. A shared form stylesheet and a tightened form-stepper contract serve the two high-commitment flows without storing sensitive answers by default.

**Tech Stack:** Static HTML, shared section and instrument CSS, route-scoped vanilla JavaScript, Netlify Forms, Node.js contract tests, existing route QA.

## Global Constraints

- Preserve approved offer names, hidden pricing, 60-minute Emergency Room, 12 to 18 month Fractional horizon, and all owner-attested evidence.
- Private Advisory is beside the owner; Fractional Executive owns a delegated mandate; Emergency Room resolves one urgent decision; Shoulder to Shoulder is an honest prelaunch room.
- No fake sample diagnosis, calculated fit score, community activity, member count, or guaranteed result.
- Existing form field names and Netlify form names remain stable unless a test proves an intentional migration.
- Sensitive answers are not persisted by default. DOM state survives step navigation and failed requests; no localStorage or cookie is introduced.
- Every comparison is fair and every chart includes baseline, period, unit, source, and contribution context.

---

## File structure

**Create:**

- `assets/js/advisory-constraint-map.js`: connected Private Advisory pressure system.
- `assets/js/fractional-mandate-map.js`: initiative, authority, cadence, measure, horizon, and transfer system.
- `assets/js/emergency-triage.js`: deterministic self-selection among one session, larger mandate, and licensed-advice boundary.
- `assets/css/forms.css`: shared stepped-form, review, error, busy, and success presentation.
- `scripts/qa-offers-forms.mjs`: offer engines, markup, forms, privacy, and evidence contracts.

**Modify:**

- `private-advisory/index.html`
- `fractional-executive/index.html`
- `emergency-room/index.html`
- `shoulder-to-shoulder/index.html`
- `private-advisory-application/index.html`
- `fractional-executive-inquiry/index.html`
- `assets/js/form-stepper.js`
- `scripts/qa-routes.sh`
- `design-system/index.html`

---

### Task 1: Build Private Advisory's connected constraint system

**Files:**

- Create: `assets/js/advisory-constraint-map.js`
- Create: `scripts/qa-offers-forms.mjs`
- Modify: `private-advisory/index.html`
- Modify: `scripts/qa-routes.sh`

**Interfaces:**

- Produces: `selectAdvisoryPressure(records, id)` inside `ADVISORY_CONSTRAINT_ENGINE` markers.
- DOM contract: `[data-advisory-map]`, six `[data-advisory-pressure]` controls, `[data-advisory-detail]`, and a visible fallback ledger.

- [ ] **Step 1: Write the failing advisory contract**

Create `scripts/qa-offers-forms.mjs`:

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const advisoryHtml = fs.readFileSync(new URL('../private-advisory/index.html', import.meta.url), 'utf8');
const advisorySource = fs.readFileSync(new URL('../assets/js/advisory-constraint-map.js', import.meta.url), 'utf8');
const engine = advisorySource.match(/\/\* ADVISORY_CONSTRAINT_ENGINE_START \*\/([\s\S]*?)\/\* ADVISORY_CONSTRAINT_ENGINE_END \*\//)?.[1];
assert.ok(engine, 'Advisory constraint engine missing');
const context = vm.createContext({});
vm.runInContext(engine, context);
const records = [{ id: 'revenue', adjacent: ['profit', 'marketing'] }, { id: 'people', adjacent: ['operations'] }];
assert.deepEqual(context.selectAdvisoryPressure(records, 'revenue').adjacent, ['profit', 'marketing']);
assert.equal(context.selectAdvisoryPressure(records, 'unknown'), null);
for (const id of ['revenue', 'profit', 'marketing', 'people', 'operations', 'ai']) {
  assert.ok(advisoryHtml.includes(`data-advisory-pressure="${id}"`), `missing ${id}`);
}
assert.match(advisoryHtml, /class="[^"]*nc-instrument__fallback/);
```

- [ ] **Step 2: Run the test and verify failure**

```bash
node scripts/qa-offers-forms.mjs
```

- [ ] **Step 3: Recompose editorial sections around the partnership model**

Preserve the hero. Build:

- Owner-load ledger across performance, team ownership, profit, and personal cost.
- Direct coaching-program versus private-partnership comparison using existing copy.
- Six-area visible constraint fallback.
- Diagnose, Decide, Move, Transfer cinematic sequence.
- Days 1 to 90 measured timeline.
- Commercial, organizational, and human outcome ledger.
- Fit split with the existing Glass Therapy evidence and source note.
- Quiet FAQ and application close.

- [ ] **Step 4: Implement selection without implying a fixed engagement scope**

```js
/* ADVISORY_CONSTRAINT_ENGINE_START */
function selectAdvisoryPressure(records, id) {
  return records.find(function (record) { return record.id === id; }) || null;
}
/* ADVISORY_CONSTRAINT_ENGINE_END */
```

Use approved existing phrases for each pressure and adjacency. The stage explains why adjacent functions may be involved; it must not promise that every engagement covers every area.

- [ ] **Step 5: Verify the route**

```bash
node scripts/qa-offers-forms.mjs
node --check assets/js/advisory-constraint-map.js
scripts/qa-routes.sh 8261
```

Inspect all six pressure states at desktop and mobile, static fallback, reduced motion, evidence labeling, application destination, and dock action.

- [ ] **Step 6: Commit Private Advisory**

```bash
git add private-advisory/index.html assets/js/advisory-constraint-map.js scripts/qa-offers-forms.mjs scripts/qa-routes.sh
git commit -m "feat(advisory): show the connected constraint system"
```

---

### Task 2: Build Fractional Executive's mandate map and evidence hierarchy

**Files:**

- Create: `assets/js/fractional-mandate-map.js`
- Modify: `fractional-executive/index.html`
- Modify: `scripts/qa-offers-forms.mjs`

**Interfaces:**

- Produces: `selectMandate(mandates, id)` inside `FRACTIONAL_MANDATE_ENGINE` markers.
- Mandate shape: `{ id, initiative, authority, functions, cadence, measures, horizon, transfer }`.
- DOM contract: `[data-mandate-map]`, `[data-mandate-option]`, `[data-mandate-stage]`, fallback mandate records.

- [ ] **Step 1: Add failing mandate and evidence tests**

```js
const fractionalHtml = fs.readFileSync(new URL('../fractional-executive/index.html', import.meta.url), 'utf8');
const fractionalSource = fs.readFileSync(new URL('../assets/js/fractional-mandate-map.js', import.meta.url), 'utf8');
const fractionalEngine = fractionalSource.match(/\/\* FRACTIONAL_MANDATE_ENGINE_START \*\/([\s\S]*?)\/\* FRACTIONAL_MANDATE_ENGINE_END \*\//)?.[1];
assert.ok(fractionalEngine, 'Fractional mandate engine missing');
const fractionalContext = vm.createContext({});
vm.runInContext(fractionalEngine, fractionalContext);
const mandates = [{ id: 'revenue', authority: 'Delegated', measures: ['Pipeline'] }];
assert.equal(fractionalContext.selectMandate(mandates, 'revenue').authority, 'Delegated');
assert.equal(fractionalContext.selectMandate(mandates, 'bad'), null);
for (const field of ['initiative', 'authority', 'functions', 'cadence', 'measures', 'horizon', 'transfer']) {
  assert.ok(fractionalHtml.includes(`data-mandate-${field}`), `mandate missing ${field}`);
}
for (const label of ['Baseline', 'Period', 'Source']) assert.ok(fractionalHtml.includes(label), `proof missing ${label}`);
```

- [ ] **Step 2: Run QA and verify failure**

```bash
node scripts/qa-offers-forms.mjs
```

- [ ] **Step 3: Recompose the route around delegated ownership**

Preserve the hero. Build the approved contextual delta chart, role-boundary comparison, compact definition, mandate map, capability dossier, trigger ledger, mandate receipts, Diagnose-Define-Build-Lead sequence, fair model comparison, sponsor-readiness split, role portfolio, and evidence close.

The chart must keep `$282K/mo` and `$1.29M/mo` exactly as currently approved, with the existing four-month context and nearby source note.

- [ ] **Step 4: Implement the mandate selector**

```js
/* FRACTIONAL_MANDATE_ENGINE_START */
function selectMandate(mandates, id) {
  return mandates.find(function (mandate) { return mandate.id === id; }) || null;
}
/* FRACTIONAL_MANDATE_ENGINE_END */
```

Render fields with text nodes and lists. Selection changes the full readout and `aria-pressed`; no single mandate is labeled universal or guaranteed.

- [ ] **Step 5: Verify authority, chart, and mobile behavior**

```bash
node scripts/qa-offers-forms.mjs
node --check assets/js/fractional-mandate-map.js
scripts/qa-routes.sh 8262
```

Inspect each mandate, role comparisons, horizontal-overflow safety, chart static table, inquiry link, and dock destination.

- [ ] **Step 6: Commit Fractional Executive**

```bash
git add fractional-executive/index.html assets/js/fractional-mandate-map.js scripts/qa-offers-forms.mjs
git commit -m "feat(fractional): add the delegated mandate map"
```

---

### Task 3: Build the Emergency Room triage and 60-minute sequence

**Files:**

- Create: `assets/js/emergency-triage.js`
- Modify: `emergency-room/index.html`
- Modify: `scripts/qa-offers-forms.mjs`

**Interfaces:**

- Produces: `triageDecision(records, id)` inside `EMERGENCY_TRIAGE_ENGINE` markers.
- Result values: `session`, `mandate`, or `licensed`.
- DOM contract: `[data-emergency-triage]`, `[data-triage-option]`, `[data-triage-result]`, fallback fit table.

- [ ] **Step 1: Add failing deterministic triage tests**

```js
const emergencyHtml = fs.readFileSync(new URL('../emergency-room/index.html', import.meta.url), 'utf8');
const emergencySource = fs.readFileSync(new URL('../assets/js/emergency-triage.js', import.meta.url), 'utf8');
const emergencyEngine = emergencySource.match(/\/\* EMERGENCY_TRIAGE_ENGINE_START \*\/([\s\S]*?)\/\* EMERGENCY_TRIAGE_ENGINE_END \*\//)?.[1];
assert.ok(emergencyEngine, 'Emergency triage engine missing');
const emergencyContext = vm.createContext({});
vm.runInContext(emergencyEngine, emergencyContext);
const records = [
  { id: 'decision', result: 'session' },
  { id: 'ownership', result: 'mandate' },
  { id: 'legal', result: 'licensed' }
];
assert.equal(emergencyContext.triageDecision(records, 'decision').result, 'session');
assert.equal(emergencyContext.triageDecision(records, 'bad'), null);
for (const value of ['session', 'mandate', 'licensed']) assert.ok(emergencyHtml.includes(`data-triage-result-kind="${value}"`));
assert.ok(emergencyHtml.includes('60 minutes'));
assert.doesNotMatch(emergencyHtml, /90 minutes|guaranteed result/i);
```

- [ ] **Step 2: Run QA and verify failure**

```bash
node scripts/qa-offers-forms.mjs
```

- [ ] **Step 3: Recompose the route around one bounded decision**

Preserve the hero and direct booking. Build the decision-pressure opening, four-part decision brief, visible triage fallback, 60-minute Context-Constraint-Read-Move sequence, authority and readiness fit split, compact FAQ, and direct booking close.

Use existing situation categories. Every licensed result links to the existing disclaimer or states that the visitor should engage the appropriate licensed professional.

- [ ] **Step 4: Implement triage as a lookup, not a diagnosis**

```js
/* EMERGENCY_TRIAGE_ENGINE_START */
function triageDecision(records, id) {
  return records.find(function (record) { return record.id === id; }) || null;
}
/* EMERGENCY_TRIAGE_ENGINE_END */
```

The selected record displays one of three approved routing statements. Do not combine answers, score fit, or collect data.

- [ ] **Step 5: Verify triage boundaries and direct booking**

```bash
node scripts/qa-offers-forms.mjs
node --check assets/js/emergency-triage.js
scripts/qa-routes.sh 8263
```

Inspect every triage option, licensed boundary, 60-minute visual sequence, reduced motion, direct Calendly destination, and question-first Contact alternative.

- [ ] **Step 6: Commit Emergency Room**

```bash
git add emergency-room/index.html assets/js/emergency-triage.js scripts/qa-offers-forms.mjs
git commit -m "feat(emergency): add focused decision triage"
```

---

### Task 4: Recompose Shoulder to Shoulder without a fake community UI

**Files:**

- Modify: `shoulder-to-shoulder/index.html`
- Modify: `scripts/qa-offers-forms.mjs`

**Interfaces:**

- Produces: static `nc-chapter`, `nc-ledger`, `nc-comparison`, `nc-pause`, and founding-status semantics.
- DOM contract: `#founding-interest`, `[data-status="confirmed"]`, `[data-status="open"]`.

- [ ] **Step 1: Add failing truth and composition assertions**

```js
const shoulderHtml = fs.readFileSync(new URL('../shoulder-to-shoulder/index.html', import.meta.url), 'utf8');
for (const token of [
  'id="founding-interest"', 'data-status="confirmed"', 'data-status="open"',
  'nc-comparison', 'nc-pause', 'data-netlify="true"'
]) assert.ok(shoulderHtml.includes(token), `Shoulder missing ${token}`);
assert.doesNotMatch(shoulderHtml, /member dashboard|active members|live discussion|recent activity/i);
```

- [ ] **Step 2: Run QA and verify failure**

```bash
node scripts/qa-offers-forms.mjs
```

- [ ] **Step 3: Implement the approved editorial sequence**

Preserve the hero and prelaunch state. Build the owner-isolation cinematic chapter, private-room agenda, varied experience ledger, fair community versus advisory comparison, high-trust fit split, quiet quote pause, founding status board, interest form, and living FAQ.

Confirmed and open details must use visible text labels in addition to color. Keep all unanswered matters explicitly open.

- [ ] **Step 4: Verify truth, form, responsive layout, and dock anchor**

```bash
node scripts/qa-offers-forms.mjs
scripts/qa-routes.sh 8264
```

Inspect desktop and mobile. Confirm no fabricated member state, founding form success and failure, dock anchor to `#founding-interest`, and no motion beside the quote pause.

- [ ] **Step 5: Commit Shoulder to Shoulder**

```bash
git add shoulder-to-shoulder/index.html scripts/qa-offers-forms.mjs
git commit -m "feat(shoulder): create the honest founding-room experience"
```

---

### Task 5: Unify stepped forms and remove sensitive default persistence

**Files:**

- Create: `assets/css/forms.css`
- Modify: `assets/js/form-stepper.js`
- Modify: `private-advisory-application/index.html`
- Modify: `fractional-executive-inquiry/index.html`
- Modify: `scripts/qa-offers-forms.mjs`

**Interfaces:**

- Consumes: existing `form[data-stepper]`, `[data-step]`, navigation, review, error, and success hooks.
- Produces: `data-persist="none"` default, accessible error summary, review edit links, exact four or five step architecture.

- [ ] **Step 1: Add failing privacy, form-name, and step tests**

```js
const stepper = fs.readFileSync(new URL('../assets/js/form-stepper.js', import.meta.url), 'utf8');
const privateForm = fs.readFileSync(new URL('../private-advisory-application/index.html', import.meta.url), 'utf8');
const fractionalForm = fs.readFileSync(new URL('../fractional-executive-inquiry/index.html', import.meta.url), 'utf8');

assert.match(stepper, /getAttribute\('data-persist'\) === 'session'/);
assert.match(stepper, /data-error-summary/);
assert.doesNotMatch(privateForm, /data-persist="session"/);
assert.doesNotMatch(fractionalForm, /data-persist="session"/);
assert.equal((privateForm.match(/data-step(?:\s|>)/g) || []).length, 5);
assert.equal((fractionalForm.match(/data-step(?:\s|>)/g) || []).length, 4);
assert.ok(privateForm.includes('name="private-advisory-application"'));
assert.ok(fractionalForm.includes('name="fractional-executive-inquiry"'));
```

- [ ] **Step 2: Run QA and verify failure on persistence and summary**

```bash
node scripts/qa-offers-forms.mjs
```

- [ ] **Step 3: Create the shared form visual contract**

`assets/css/forms.css` must include `.nc-form`, `.nc-form-progress`, `.nc-form-step`, `.nc-form-help`, `.nc-form-error-summary`, `.rev-group`, `.rev-edit`, `.nc-form-busy`, and `.nc-form-success`. Use the existing tokens and ensure every input, option row, edit link, and navigation control has a 44px target.

- [ ] **Step 4: Make browser storage opt-in and add an error summary**

Change the stepper persistence gate:

```js
var persistInSession = form.getAttribute('data-persist') === 'session';
function save() {
  if (!persistInSession) return;
  try {
    var data = {};
    Array.prototype.forEach.call(form.elements, function (element) {
      if (!element.name || element.type === 'hidden' || element.name === 'bot-field') return;
      if (element.type === 'checkbox' || element.type === 'radio') {
        if (element.checked) data[element.name + '::' + element.value] = true;
      } else {
        data[element.name] = element.value;
      }
    });
    sessionStorage.setItem(storeKey, JSON.stringify(data));
  } catch (error) {}
}
function restore() {
  if (!persistInSession) return;
  try {
    var raw = sessionStorage.getItem(storeKey);
    if (!raw) return;
    var data = JSON.parse(raw);
    Array.prototype.forEach.call(form.elements, function (element) {
      if (!element.name || element.type === 'hidden' || element.name === 'bot-field') return;
      if (element.type === 'checkbox' || element.type === 'radio') {
        element.checked = Boolean(data[element.name + '::' + element.value]);
      } else if (data[element.name] != null) {
        element.value = data[element.name];
      }
    });
  } catch (error) {}
}
```

Build the error summary from invalid controls:

```js
function invalidControls() {
  return Array.prototype.filter.call(form.querySelectorAll('input, select, textarea'), function (control) {
    return !control.checkValidity();
  });
}
```

Render one linked message per invalid field, focus the summary, and let each link focus its control. Do not include field values in the summary or experience events.

- [ ] **Step 5: Apply exact step groupings without renaming fields**

Private Advisory:

1. You and the business.
2. Current state.
3. The primary constraint.
4. Readiness.
5. Review and submit.

Fractional Executive:

1. Company and executive sponsor.
2. The outcome and the obstacle.
3. Scope, authority, and timing.
4. Review and submit.

Keep every current `name`, `id`, required state, option value, Netlify hidden field, and honeypot. Add `Why this question` text only beside revenue, authority, budget, information-sharing, and personal-meaning fields.

- [ ] **Step 6: Test review, editing, validation, failure, success, and privacy**

```bash
node scripts/qa-offers-forms.mjs
node --check assets/js/form-stepper.js
scripts/qa-routes.sh 8265
```

In rendered testing, complete every step, use every Edit link, trigger multiple invalid fields, simulate a failed request, confirm inputs remain, then simulate success and confirm the form clears. Inspect sessionStorage and confirm neither form writes a stepper key.

- [ ] **Step 7: Commit the shared form system**

```bash
git add assets/css/forms.css assets/js/form-stepper.js private-advisory-application/index.html fractional-executive-inquiry/index.html scripts/qa-offers-forms.mjs
git commit -m "feat(forms): unify private application flows"
```

---

### Task 6: Close the offer and form slice

**Files:**

- Modify: `scripts/qa-offers-forms.mjs`
- Modify: `scripts/qa-routes.sh`
- Modify: `design-system/index.html`

**Interfaces:**

- Produces: one complete offer and form gate.

- [ ] **Step 1: Complete static and engine coverage**

Assert exact module loads, unique roots, visible fallbacks, evidence labels, valid destinations, no forbidden content, form field-name preservation, no default sensitive persistence, event tokens, focus CSS, and reduced-motion CSS.

- [ ] **Step 2: Invoke offer QA from the route gate**

```bash
node scripts/qa-offers-forms.mjs || fail=1
```

- [ ] **Step 3: Run all applicable executable contracts**

```bash
node scripts/qa-section-foundations.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-offers-forms.mjs
node scripts/qa-conversion-dock.mjs
node --check assets/js/advisory-constraint-map.js
node --check assets/js/fractional-mandate-map.js
node --check assets/js/emergency-triage.js
node --check assets/js/form-stepper.js
scripts/qa-routes.sh 8266
git diff --check
```

- [ ] **Step 4: Run rendered offer-family review**

Review all six routes at 1440 by 1000 and 390 by 844. Include keyboard-only, reduced-motion, no-JavaScript, form failure, short viewport, and dock-overlap checks. Confirm each offer has a distinct visual model without a dashboard skin.

- [ ] **Step 5: Add representative states to the fixture and commit**

```bash
git add scripts/qa-offers-forms.mjs scripts/qa-routes.sh design-system/index.html
git commit -m "test(offers): lock offer and form experience contracts"
```
