# Core Decision Journey Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn Home, Work With Nick, Owner's Bottleneck Score, and Contact into one connected recognition, orientation, diagnosis, and routing journey.

**Architecture:** Each route keeps complete static editorial content and receives one route-scoped interaction module. Modules expose small pure engines between QA markers, enhance data-attribute markup in place, and communicate only through approved custom events and non-sensitive route intent.

**Tech Stack:** Static HTML, shared section and instrument CSS, vanilla JavaScript, JSON data islands, Node.js `assert` and `vm` tests, existing route QA.

## Global Constraints

- This plan consumes the completed foundation and global-shell plan.
- Preserve all current copy and claims unless the approved design only changes hierarchy or labels already present.
- Preserve the homepage hero composition, approved four equal Work With Nick paths, and honest non-assessment framing.
- Do not calculate, imply, or display a numeric bottleneck score.
- Contact context may emphasize an option but may never hide, pre-submit, or automatically redirect.
- Every instrument retains a visible semantic list and normal links without JavaScript.

---

## File structure

**Create:**

- `assets/js/constraint-map.js`: Home symptom, relationship, leverage, and move selection.
- `assets/js/decision-field.js`: Work With Nick four-path selection and Lens synchronization.
- `assets/js/operating-map.js`: Owner's Bottleneck six-area relationship explorer.
- `assets/js/contact-router.js`: non-sensitive Contact route emphasis and general-form disclosure.
- `scripts/qa-core-journey.mjs`: pure-engine and static-markup contracts for all four routes.

**Modify:**

- `index.html`
- `work-with-nick/index.html`
- `owners-bottleneck-score/index.html`
- `contact/index.html`
- `assets/js/enhance.js`: emit one stable `nc:lens-result` event.
- `scripts/qa-strategic-lens.mjs`: assert result event payload.
- `scripts/qa-routes.sh`: invoke core-journey QA.

## Shared module contract

Every module:

- Starts with an idempotency guard.
- Wraps pure functions in named `*_ENGINE_START` and `*_ENGINE_END` comments for `vm` testing.
- Initializes only when its route root exists.
- Uses `aria-pressed` for independent selector buttons or tabs with `aria-selected` only when the component has true tab semantics.
- Emits `nc:experience` without personal data.
- Leaves fallback content visible if initialization fails.

---

### Task 1: Recompose Home around the interactive constraint map

**Files:**

- Create: `assets/js/constraint-map.js`
- Create: `scripts/qa-core-journey.mjs`
- Modify: `index.html`
- Modify: `scripts/qa-routes.sh`

**Interfaces:**

- Produces: `parseConstraintData(raw)` and `selectConstraint(records, id)` inside `HOME_CONSTRAINT_ENGINE` markers.
- DOM contract: `[data-constraint-map]`, `[data-constraint-option]`, `[data-constraint-stage]`, `[data-constraint-relationships]`, `[data-constraint-leverage]`, `[data-constraint-move]`, and `#home-constraint-data`.

- [ ] **Step 1: Write the failing pure-engine and fallback tests**

Create `scripts/qa-core-journey.mjs`:

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const homeHtml = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const homeSource = fs.readFileSync(new URL('../assets/js/constraint-map.js', import.meta.url), 'utf8');
const homeEngine = homeSource.match(/\/\* HOME_CONSTRAINT_ENGINE_START \*\/([\s\S]*?)\/\* HOME_CONSTRAINT_ENGINE_END \*\//)?.[1];
assert.ok(homeEngine, 'Home constraint engine missing');
const homeContext = vm.createContext({});
vm.runInContext(homeEngine, homeContext);

const records = homeContext.parseConstraintData(JSON.stringify([
  { id: 'demand', symptom: 'Demand', relationships: ['offer'], leverage: 'Positioning', move: 'Clarify the offer' },
  { id: 'dependence', symptom: 'Dependence', relationships: ['decisions'], leverage: 'Ownership', move: 'Transfer outcomes' }
]));
assert.equal(homeContext.selectConstraint(records, 'dependence').leverage, 'Ownership');
assert.equal(homeContext.selectConstraint(records, '<script>'), null);
assert.match(homeHtml, /data-constraint-map/);
assert.match(homeHtml, /data-constraint-relationships/);
assert.match(homeHtml, /data-constraint-leverage/);
assert.match(homeHtml, /data-constraint-move/);
assert.match(homeHtml, /class="[^"]*nc-instrument__fallback/);
assert.match(homeHtml, /<script type="application\/json" id="home-constraint-data">/);
assert.match(homeHtml, /src="\/assets\/js\/constraint-map\.js"/);
```

- [ ] **Step 2: Run the test and verify it fails**

```bash
node scripts/qa-core-journey.mjs
```

Expected: failure because the module and approved markup are absent.

- [ ] **Step 3: Recompose the Home sections with existing content**

In `index.html`:

- Preserve the hero.
- Refine the proof rail without changing logos or claims.
- Convert the differentiator section into `.nc-instrument[data-constraint-map]`.
- Render each existing symptom and its relationship, leverage point, and move as visible fallback HTML.
- Recompose `One gift, different rooms` around one shared center.
- Convert route, offer, and metric sections to `.nc-route-map`, `.nc-comparison`, and `.nc-ledger` patterns.
- Keep `Give something back` as `.nc-pause` with no controls.
- Give About, show, and speaking distinct media compositions.

Use a same-document data island whose records contain only approved text already present on Home or Work With Nick:

```html
<script type="application/json" id="home-constraint-data">
[
  {"id":"hiring","symptom":"The owner thinks the problem is hiring.","relationships":["The numbers","The people","The priorities","The message","The market","The decisions nobody has made"],"leverage":"Then he finds the leverage point.","move":"The move that changes what happens next."},
  {"id":"lead-generation","symptom":"Sales thinks it needs better leads.","relationships":["A lead-generation problem can actually be an offer problem."],"leverage":"Then he finds the leverage point.","move":"The move that changes what happens next."},
  {"id":"sales","symptom":"A sales problem.","relationships":["A sales problem can actually be a trust problem."],"leverage":"Then he finds the leverage point.","move":"The move that changes what happens next."},
  {"id":"team","symptom":"A team problem.","relationships":["A team problem can actually be an ownership problem."],"leverage":"Then he finds the leverage point.","move":"The move that changes what happens next."},
  {"id":"owner-dependence","symptom":"A pool company booked out for the season, and still stuck at $2.2M, with every week feeling heavier than the last.","relationships":["Sales, scheduling, and every real decision still routed through one person: the owner.","The constraint was not demand. It was dependence."],"leverage":"Move sales out of the owner's head and into a system the team could run without rescue.","move":"2025 closed roughly 60% above the prior year, the biggest year in company history."}
]
</script>
```

- [ ] **Step 4: Implement the minimal selector engine and DOM behavior**

Create `assets/js/constraint-map.js`:

```js
(function () {
  'use strict';
  if (window.__ncConstraintMap) return;
  window.__ncConstraintMap = true;

  /* HOME_CONSTRAINT_ENGINE_START */
  function parseConstraintData(raw) {
    try {
      var records = JSON.parse(raw);
      return Array.isArray(records) ? records.filter(function (item) {
        return item && typeof item.id === 'string' && Array.isArray(item.relationships) &&
          typeof item.leverage === 'string' && typeof item.move === 'string';
      }) : [];
    } catch (error) { return []; }
  }
  function selectConstraint(records, id) {
    return records.find(function (item) { return item.id === id; }) || null;
  }
  /* HOME_CONSTRAINT_ENGINE_END */

  var root = document.querySelector('[data-constraint-map]');
  var data = document.getElementById('home-constraint-data');
  if (!root || !data) return;
  var records = parseConstraintData(data.textContent);
  var stage = root.querySelector('[data-constraint-stage]');
  var relationshipField = stage && stage.querySelector('[data-constraint-relationships]');
  var leverageField = stage && stage.querySelector('[data-constraint-leverage]');
  var moveField = stage && stage.querySelector('[data-constraint-move]');
  if (!records.length || !stage || !relationshipField || !leverageField || !moveField) return;

  function render(record, button) {
    if (!record || !button) return;
    root.querySelectorAll('[data-constraint-option]').forEach(function (item) {
      item.setAttribute('aria-pressed', String(item === button));
    });
    relationshipField.textContent = record.relationships.join(' ');
    leverageField.textContent = record.leverage;
    moveField.textContent = record.move;
    window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: 'constraint_select', route: location.pathname, mode: 'home', state: 'selected', action: record.id
    }}));
  }

  root.addEventListener('click', function (event) {
    var button = event.target.closest('[data-constraint-option]');
    if (!button) return;
    var record = selectConstraint(records, button.getAttribute('data-constraint-option'));
    if (!record) return;
    render(record, button);
  });
  var initial = root.querySelector('[data-constraint-option][aria-pressed="true"]') || root.querySelector('[data-constraint-option]');
  if (initial) render(selectConstraint(records, initial.getAttribute('data-constraint-option')), initial);
})();
```

Render the approved relationship and move fields with safe DOM assignment, not `innerHTML` built from JSON.

- [ ] **Step 5: Run Home contracts and rendered checks**

```bash
node scripts/qa-core-journey.mjs
node --check assets/js/constraint-map.js
scripts/qa-routes.sh 8251
```

Render Home at 1440 by 1000 and 390 by 844. Verify each option, fallback visibility, keyboard activation, reduced motion, dock suppression near the instrument, and zero layout overflow.

- [ ] **Step 6: Commit Home**

```bash
git add index.html assets/js/constraint-map.js scripts/qa-core-journey.mjs scripts/qa-routes.sh
git commit -m "feat(home): add the interactive constraint map"
```

---

### Task 2: Coordinate Work With Nick's decision field and Strategic Lens

**Files:**

- Create: `assets/js/decision-field.js`
- Modify: `work-with-nick/index.html`
- Modify: `assets/js/enhance.js`
- Modify: `scripts/qa-core-journey.mjs`
- Modify: `scripts/qa-strategic-lens.mjs`

**Interfaces:**

- Produces: `selectWorkPath(paths, id)` inside `WORK_PATH_ENGINE` markers.
- Consumes: `nc:lens-result` with `detail.id` in `bottleneck`, `emergency`, `advisory`, `fractional`, `shoulder`, or `speaking`.
- DOM contract: `[data-work-field]`, `[data-work-path]`, `[data-work-dossier]`.

- [ ] **Step 1: Add failing work-path and Lens-event assertions**

Append to `scripts/qa-core-journey.mjs`:

```js
const workHtml = fs.readFileSync(new URL('../work-with-nick/index.html', import.meta.url), 'utf8');
const workSource = fs.readFileSync(new URL('../assets/js/decision-field.js', import.meta.url), 'utf8');
const workEngine = workSource.match(/\/\* WORK_PATH_ENGINE_START \*\/([\s\S]*?)\/\* WORK_PATH_ENGINE_END \*\//)?.[1];
assert.ok(workEngine, 'Work path engine missing');
const workContext = vm.createContext({});
vm.runInContext(workEngine, workContext);
const paths = [{ id: 'emergency' }, { id: 'fractional' }];
assert.equal(workContext.selectWorkPath(paths, 'fractional').id, 'fractional');
assert.equal(workContext.selectWorkPath(paths, 'unknown'), null);
assert.equal((workHtml.match(/data-work-path=/g) || []).length, 4);
assert.match(workHtml, /data-work-dossier/);
```

In `scripts/qa-strategic-lens.mjs`, assert `enhance.js` contains:

```js
new CustomEvent('nc:lens-result', { detail: { id: result.id } })
```

- [ ] **Step 2: Run tests and verify failure**

```bash
node scripts/qa-core-journey.mjs
node scripts/qa-strategic-lens.mjs
```

Expected: failure on the missing module and result event.

- [ ] **Step 3: Recompose the four equal paths and supporting sections**

Keep the four approved paths equal in the fallback. Use path buttons only to bring one existing dossier into emphasis. Each dossier aligns situation, ownership, horizon, outcome, and route. Recompose the shared principle as a quiet reset and secondary public routes as an editorial ledger.

Do not add a fifth offer, flagship label, ranking, or hidden score.

- [ ] **Step 4: Implement decision selection and Lens synchronization**

Create `assets/js/decision-field.js` with:

```js
/* WORK_PATH_ENGINE_START */
function selectWorkPath(paths, id) {
  return paths.find(function (path) { return path.id === id; }) || null;
}
/* WORK_PATH_ENGINE_END */
```

The DOM layer updates `aria-pressed`, the active dossier, URL-independent focus, and emits `work_path_select`. Add this to the existing Lens result render path after a valid result is chosen:

```js
window.dispatchEvent(new CustomEvent('nc:lens-result', { detail: { id: result.id } }));
```

Map `bottleneck` to no automatic offer selection. Map `emergency`, `advisory`, `fractional`, and `shoulder` to their matching paths. `speaking` leaves all four paths visible and emphasizes the secondary Speaking route.

- [ ] **Step 5: Verify static equality and interactive continuity**

```bash
node scripts/qa-core-journey.mjs
node scripts/qa-strategic-lens.mjs
node --check assets/js/decision-field.js
node --check assets/js/enhance.js
scripts/qa-routes.sh 8252
```

Render Work With Nick on desktop and mobile. Select every path, open Lens, produce each service result, close Lens, and confirm the correct dossier is emphasized without scrolling the visitor unexpectedly.

- [ ] **Step 6: Commit Work With Nick**

```bash
git add work-with-nick/index.html assets/js/decision-field.js assets/js/enhance.js scripts/qa-core-journey.mjs scripts/qa-strategic-lens.mjs
git commit -m "feat(work): connect the four-path decision field"
```

---

### Task 3: Build the six-area Owner's Bottleneck operating map

**Files:**

- Create: `assets/js/operating-map.js`
- Modify: `owners-bottleneck-score/index.html`
- Modify: `scripts/qa-core-journey.mjs`

**Interfaces:**

- Produces: `getOperatingArea(areas, id)` inside `OPERATING_MAP_ENGINE` markers.
- DOM contract: `[data-operating-map]`, six `[data-operating-area]` buttons, `[data-operating-detail]`, and visible six-area fallback.

- [ ] **Step 1: Add failing six-area tests**

```js
const scoreHtml = fs.readFileSync(new URL('../owners-bottleneck-score/index.html', import.meta.url), 'utf8');
const scoreSource = fs.readFileSync(new URL('../assets/js/operating-map.js', import.meta.url), 'utf8');
const scoreEngine = scoreSource.match(/\/\* OPERATING_MAP_ENGINE_START \*\/([\s\S]*?)\/\* OPERATING_MAP_ENGINE_END \*\//)?.[1];
assert.ok(scoreEngine, 'Operating map engine missing');
const scoreContext = vm.createContext({});
vm.runInContext(scoreEngine, scoreContext);
const areas = [{ id: 'direction', neighbors: ['decisions'] }, { id: 'decisions', neighbors: ['direction'] }];
assert.equal(scoreContext.getOperatingArea(areas, 'direction').neighbors[0], 'decisions');
assert.equal((scoreHtml.match(/data-operating-area=/g) || []).length, 6);
assert.doesNotMatch(scoreHtml, /62\/100|your score|calculate your score/i);
```

- [ ] **Step 2: Run QA and verify failure**

```bash
node scripts/qa-core-journey.mjs
```

- [ ] **Step 3: Recompose the route using approved framework language**

Preserve the hero. Turn the constraint explanation into a restrained symptom-to-constraint sequence. Render Direction, Demand, Decisions, Delivery, Dollars, and Dependence as six visible records, each with its existing core question and explicit neighboring relationships. Group fit statements by business state, owner load, and recurring symptom. Preserve the non-test reassurance and quote.

- [ ] **Step 4: Implement selection without score calculation**

```js
/* OPERATING_MAP_ENGINE_START */
function getOperatingArea(areas, id) {
  return areas.find(function (area) { return area.id === id; }) || null;
}
/* OPERATING_MAP_ENGINE_END */
```

The DOM layer only changes the selected area, neighbor emphasis, and explanatory detail. It must contain no arithmetic, completion count, score storage, or result state.

- [ ] **Step 5: Run QA and inspect the diagnostic experience**

```bash
node scripts/qa-core-journey.mjs
node --check assets/js/operating-map.js
scripts/qa-routes.sh 8253
```

Verify all six areas by keyboard and touch, no numeric result, complete fallback, correct dock Lens action, and legible 390px layout.

- [ ] **Step 6: Commit the operating map**

```bash
git add owners-bottleneck-score/index.html assets/js/operating-map.js scripts/qa-core-journey.mjs
git commit -m "feat(score): add the six-area operating map"
```

---

### Task 4: Build the route-aware Contact selector

**Files:**

- Create: `assets/js/contact-router.js`
- Modify: `contact/index.html`
- Modify: `scripts/qa-core-journey.mjs`

**Interfaces:**

- Consumes: `NCRouteContext.readIntent({ search, referrer, lensResult })`.
- Produces: `selectContactRoute(routes, id)` inside `CONTACT_ROUTER_ENGINE` markers.
- DOM contract: `[data-contact-router]`, `[data-contact-route]`, `[data-general-inquiry]`.

- [ ] **Step 1: Add failing route and disclosure tests**

```js
const contactHtml = fs.readFileSync(new URL('../contact/index.html', import.meta.url), 'utf8');
const contactSource = fs.readFileSync(new URL('../assets/js/contact-router.js', import.meta.url), 'utf8');
const contactEngine = contactSource.match(/\/\* CONTACT_ROUTER_ENGINE_START \*\/([\s\S]*?)\/\* CONTACT_ROUTER_ENGINE_END \*\//)?.[1];
assert.ok(contactEngine, 'Contact router engine missing');
const contactContext = vm.createContext({});
vm.runInContext(contactEngine, contactContext);
const routes = [{ id: 'business', href: '/work-with-nick/' }, { id: 'general', href: '#general-inquiry' }];
assert.equal(contactContext.selectContactRoute(routes, 'business').href, '/work-with-nick/');
assert.equal(contactContext.selectContactRoute(routes, 'bad'), null);
for (const id of ['business', 'executive', 'speaking', 'media', 'show', 'general']) {
  assert.ok(contactHtml.includes(`data-contact-route="${id}"`), `Contact missing ${id}`);
}
assert.match(contactHtml, /data-general-inquiry/);
```

- [ ] **Step 2: Run QA and verify failure**

```bash
node scripts/qa-core-journey.mjs
```

- [ ] **Step 3: Recompose Contact with direct destination paths**

Preserve the hero. Render six route choices:

- Business and advisory to Work With Nick.
- Fractional executive to the dedicated inquiry.
- Speaking to speaking inquiry.
- Media to media inquiry.
- Second to None guest or partnership to the existing contact path with visible show context.
- General inquiry to the existing form.

All six remain visible normal links or buttons. Only the General choice reveals the general form.

- [ ] **Step 4: Implement safe emphasis and progressive disclosure**

```js
/* CONTACT_ROUTER_ENGINE_START */
function selectContactRoute(routes, id) {
  return routes.find(function (route) { return route.id === id; }) || null;
}
/* CONTACT_ROUTER_ENGINE_END */
```

On initialization, call `NCRouteContext.readIntent`. If a valid intent maps to a route, add an `is-suggested` class and `aria-describedby` explanation. Do not activate it, focus it, redirect, or hide alternatives. Clicking General reveals the form, removes `hidden`, and moves focus to the form heading, not the first field.

- [ ] **Step 5: Verify direct, contextual, error, and success paths**

```bash
node scripts/qa-core-journey.mjs
node --check assets/js/contact-router.js
scripts/qa-routes.sh 8254
```

Render direct Contact, `?intent=speaking`, invalid intent, and same-origin Work With Nick referrer states. Submit an invalid general form, a simulated failed request, and a successful local response path. Confirm entered content remains after failure.

- [ ] **Step 6: Commit Contact**

```bash
git add contact/index.html assets/js/contact-router.js scripts/qa-core-journey.mjs
git commit -m "feat(contact): route inquiries by visitor intent"
```

---

### Task 5: Close the core-journey slice

**Files:**

- Modify: `scripts/qa-core-journey.mjs`
- Modify: `scripts/qa-routes.sh`
- Modify: `design-system/index.html`

**Interfaces:**

- Consumes: all four route modules and shared event schema.
- Produces: one executable core-journey gate invoked by route QA.

- [ ] **Step 1: Add full-route static and event assertions**

For each route, assert one module load, one instrument root, one visible fallback, unique IDs, valid internal destinations, 44px control CSS, `prefers-reduced-motion`, and `nc:experience` tokens. Assert Home and Work With Nick retain `data-sx-lens-open`, Contact remains dock-free, and the Score route contains no numeric assessment language.

- [ ] **Step 2: Add the core gate to `qa-routes.sh`**

```bash
node scripts/qa-core-journey.mjs || fail=1
```

- [ ] **Step 3: Run every applicable executable contract**

```bash
node scripts/qa-section-foundations.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-core-journey.mjs
node scripts/qa-strategic-lens.mjs
node scripts/qa-conversion-dock.mjs
scripts/qa-routes.sh 8255
git diff --check
```

Expected: all pass.

- [ ] **Step 4: Run the rendered journey in sequence**

At 1440 by 1000 and 390 by 844, move through Home constraint map, Work With Nick path selection, Strategic Lens, Bottleneck operating map, and Contact context. Verify focus, history behavior, dock coordination, no clipped content, no app-origin console errors, and readable static fallbacks with JavaScript disabled.

- [ ] **Step 5: Update the fixture and commit the slice gate**

Add compact examples of the four instruments to `design-system/index.html`, then commit:

```bash
git add scripts/qa-core-journey.mjs scripts/qa-routes.sh design-system/index.html
git commit -m "test(core): lock the decision journey contracts"
```
