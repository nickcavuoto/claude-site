# Strategic Lens 2.0 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build, verify, and deploy an accessible three-question Strategic Lens that routes visitors to six primary outcomes and relevant supporting pages.

**Architecture:** Extend the existing progressive-enhancement layer instead of adding a framework or build step. `enhance.js` owns a testable weighted scoring engine, generated dialog markup, state, and accessibility behavior; `enhance.css` owns all Lens presentation. Home and Work With Nick provide code-native fallback links that the shared script upgrades into Lens launchers.

**Tech Stack:** Static HTML, CSS custom properties, ES5-compatible browser JavaScript, Node built-ins for contract tests, Bash route QA, local HTTP server, browser inspection.

## Global Constraints

- The site remains fully static with no build step or external dependency.
- Use only PP Neue Montreal and Anton.
- Use current site signal green `#2AAE70` through `var(--signal-on-dark)`.
- No italics and no em dashes.
- Preserve all existing owner-attested claims and case-study compositions.
- Do not collect visitor data, set cookies, or add analytics.
- Legal, Contact, application, and inquiry routes remain free of the floating launcher.
- All three answers materially influence a deterministic result.
- Reduced-motion users receive complete static states.
- Production deployment occurs only after every verification task passes.

---

## File structure

- Modify `assets/js/enhance.js`: model configuration, weighted scoring, generated dialog, state transitions, overlay coordination, focus behavior, and launch binding.
- Modify `assets/css/enhance.css`: launcher, dialog, progress, answer rows, result layout, responsive behavior, and motion fallbacks.
- Modify `index.html`: add one progressive-enhancement Lens entry link near the homepage work router.
- Modify `work-with-nick/index.html`: make the existing uncertainty bridge open the Lens while retaining a useful fallback destination.
- Create `scripts/qa-strategic-lens.mjs`: extract and exercise the pure engine block from `enhance.js`, assert six result paths, weights, tie behavior, and route validity.
- Modify `scripts/qa-routes.sh`: invoke the Lens contract test and verify required shared wiring.
- Update `.tasks/IN_PROGRESS.md`, `.tasks/DONE.md`, and `.tasks/WORK_LOG.md`: record completion.

### Task 1: Recommendation engine contract

**Files:**
- Create: `scripts/qa-strategic-lens.mjs`
- Modify: `assets/js/enhance.js`

**Interfaces:**
- Produces: `scoreLens(answers)` returning `{ id, scores, ranked }`.
- Produces: `getLensResult(answers)` returning the configured outcome object with `id`, `title`, `copy`, `primary`, and `fallback` fields.
- Produces: source markers `STRATEGIC_LENS_ENGINE_START` and `STRATEGIC_LENS_ENGINE_END` for dependency-free Node verification.

- [ ] **Step 1: Write the failing engine contract test**

Create a Node script that reads `assets/js/enhance.js`, evaluates only the marked engine block with `node:vm`, and asserts this matrix:

```js
const cases = [
  [['owner', 'now', 'diagnostic'], 'bottleneck'],
  [['urgent', 'now', 'session'], 'emergency'],
  [['advisor', 'ongoing', 'advisory'], 'advisory'],
  [['execution', 'long', 'embedded'], 'fractional'],
  [['peers', 'ongoing', 'peer'], 'shoulder'],
  [['room', 'event', 'speaking'], 'speaking']
];
for (const [answers, expected] of cases) {
  assert.equal(context.getLensResult(answers).id, expected);
}
```

Also assert that incomplete answers return `null`, every configured internal route exists beneath the repository root, and all six outcomes have unique primary routes.

- [ ] **Step 2: Run the contract test and verify failure**

Run: `node scripts/qa-strategic-lens.mjs`

Expected: FAIL because the source markers and engine functions do not exist.

- [ ] **Step 3: Add the pure engine block**

Inside the Strategic Lens IIFE in `enhance.js`, define:

```js
var LENS_ORDER = ['bottleneck', 'emergency', 'advisory', 'fractional', 'shoulder', 'speaking'];

function scoreLens(answers) {
  if (!answers || answers.length !== 3 || !answers[0] || !answers[1] || !answers[2]) return null;
  var scores = { bottleneck: 0, emergency: 0, advisory: 0, fractional: 0, shoulder: 0, speaking: 0 };
  answers.forEach(function (answer, index) {
    var weights = LENS_WEIGHTS[index][answer];
    if (!weights) return;
    Object.keys(weights).forEach(function (id) { scores[id] += weights[id]; });
  });
  var ranked = LENS_ORDER.slice().sort(function (a, b) {
    return scores[b] - scores[a] || LENS_ORDER.indexOf(a) - LENS_ORDER.indexOf(b);
  });
  return { id: ranked[0], scores: scores, ranked: ranked };
}

function getLensResult(answers) {
  var scored = scoreLens(answers);
  return scored ? LENS_RESULTS[scored.id] : null;
}
```

Use support weights of 8, pressure weights of 4, and horizon weights of 3, with secondary cross-weights of 1 or 2 where two services plausibly fit. Configure canonical routes for the six outcomes and supporting routes.

- [ ] **Step 4: Run the engine contract test**

Run: `node scripts/qa-strategic-lens.mjs`

Expected: PASS with `Strategic Lens contract: 6 outcomes verified`.

- [ ] **Step 5: Commit the engine contract**

```bash
git add assets/js/enhance.js scripts/qa-strategic-lens.mjs
git commit -m "feat(lens): add adaptive recommendation engine"
```

### Task 2: Accessible full-screen Lens experience

**Files:**
- Modify: `assets/js/enhance.js`
- Modify: `assets/css/enhance.css`

**Interfaces:**
- Consumes: `getLensResult(answers)` and `LENS_RESULTS` from Task 1.
- Produces: `[data-sx-lens-open]` launcher binding.
- Produces: `openLens()`, `closeLens()`, `renderLensQuestion()`, and `renderLensResult()` inside the shared IIFE.
- Produces: custom events `nc:lens-open`, `nc:lens-close`, and `nc:strategic-lens-result`.

- [ ] **Step 1: Add a failing static contract check**

Extend `scripts/qa-strategic-lens.mjs` to require these source strings:

```js
for (const token of ['role="dialog"', 'aria-modal', 'data-sx-lens-option', 'data-sx-lens-next', 'prefers-reduced-motion']) {
  assert.ok(source.includes(token), `missing ${token}`);
}
```

Run: `node scripts/qa-strategic-lens.mjs`

Expected: FAIL on missing dialog behavior.

- [ ] **Step 2: Build dialog generation and state transitions**

Generate one dialog at boot. Maintain:

```js
var lensState = { step: 0, answers: [null, null, null], lastFocus: null, bodyOverflow: '' };
```

Disable Continue until the active answer is selected. Preserve answers when moving backward. Restart resets all three answers to `null`. Reopening always begins at step one.

- [ ] **Step 3: Implement background isolation and focus behavior**

On open, close competing overlays, store focus and scroll state, mark body siblings inert except the Lens, lock scrolling, render step one, and focus the heading. On close, reverse only attributes the Lens set and restore the original focused element. Trap Tab and Shift+Tab and close on Escape.

- [ ] **Step 4: Add the approved visual system**

Append namespaced `.sx-lens-*` rules to `enhance.css` using existing tokens. Implement full-screen navy canvas, concentric rings, hairline answer rows, desktop 60/40 results, mobile stacking, safe-area placement, short-viewport scrolling, and reduced-motion static states.

- [ ] **Step 5: Run the contract and route gates**

Run: `node scripts/qa-strategic-lens.mjs`

Run: `scripts/qa-routes.sh 8199`

Expected: both PASS.

- [ ] **Step 6: Commit the interaction**

```bash
git add assets/js/enhance.js assets/css/enhance.css scripts/qa-strategic-lens.mjs
git commit -m "feat(lens): build accessible decision experience"
```

### Task 3: Contextual entry points and QA wiring

**Files:**
- Modify: `index.html`
- Modify: `work-with-nick/index.html`
- Modify: `scripts/qa-routes.sh`

**Interfaces:**
- Consumes: delegated `[data-sx-lens-open]` handling from Task 2.
- Produces: fallback-safe links that navigate normally when JavaScript is unavailable.

- [ ] **Step 1: Add failing entry-point assertions**

Add shell checks requiring one inline `[data-sx-lens-open]` occurrence in both pages and prohibiting it from legal and application routes.

Run: `scripts/qa-routes.sh 8199`

Expected: FAIL because inline Lens entry points do not exist.

- [ ] **Step 2: Add the homepage entry point**

Near the four-path work router, add an anchor with `data-sx-lens-open`, an `href` fallback of `/work-with-nick/`, and concise copy `Find your next move`.

- [ ] **Step 3: Upgrade the Work With Nick bridge**

Make the primary action in `Not sure where to start?` an anchor with `data-sx-lens-open` and an `href` fallback of `/owners-bottleneck-score/`. Keep the Bottleneck framework as a secondary path.

- [ ] **Step 4: Wire Lens QA into the route gate**

Invoke `node scripts/qa-strategic-lens.mjs` from `qa-routes.sh` and fail the overall script if its exit code is nonzero.

- [ ] **Step 5: Run all static gates**

Run: `node scripts/qa-strategic-lens.mjs`

Run: `scripts/qa-routes.sh 8199`

Run: `git diff --check`

Expected: all PASS with no whitespace errors.

- [ ] **Step 6: Commit entry points and QA**

```bash
git add index.html work-with-nick/index.html scripts/qa-routes.sh
git commit -m "feat(lens): add contextual entry points"
```

### Task 4: Browser verification and production deployment

**Files:**
- Modify: `.tasks/IN_PROGRESS.md`
- Modify: `.tasks/DONE.md`
- Modify: `.tasks/WORK_LOG.md`

**Interfaces:**
- Consumes: the complete Lens experience from Tasks 1 through 3.
- Produces: verified branch commit, integrated `main`, pushed production branch, and live-site evidence.

- [ ] **Step 1: Run the site locally and verify visuals**

Run: `python3 -m http.server 8198`

Inspect Home and Work With Nick at 1440 by 1000, 768 by 1024, 390 by 844, and a short mobile viewport. Capture question and result states. Confirm no horizontal overflow, clipped controls, launcher collisions, or illegible contrast.

- [ ] **Step 2: Verify interaction and accessibility paths**

Complete the Lens using keyboard only. Verify intentional-selection gating, Back answer persistence, all six results, Escape dismissal, focus restoration, restart, command-palette coordination, menu coordination, and reduced-motion behavior.

- [ ] **Step 3: Run the complete local gate again**

Run: `node scripts/qa-strategic-lens.mjs && scripts/qa-routes.sh 8199 && git diff --check`

Expected: all PASS.

- [ ] **Step 4: Record TaskPlanner completion**

Move the full `TASK-001` section from `.tasks/IN_PROGRESS.md` to `.tasks/DONE.md`, replace its working plan with a concise `### Done summary`, and add a one-line entry at the top of `.tasks/WORK_LOG.md`.

- [ ] **Step 5: Commit verified completion**

```bash
git add .tasks assets/css/enhance.css assets/js/enhance.js index.html work-with-nick/index.html scripts/qa-routes.sh scripts/qa-strategic-lens.mjs docs/superpowers/plans/2026-08-09-strategic-lens-2.md AGENTS.md CLAUDE.md .cursorrules
git commit -m "feat: complete Strategic Lens 2.0"
```

- [ ] **Step 6: Integrate and push main**

Verify `origin/main`, switch to `main`, integrate the verified feature commit without discarding user changes, and push `main`. Never force-push.

- [ ] **Step 7: Verify production**

Open `https://nickcavuoto.com/` and `https://nickcavuoto.com/work-with-nick/`. Confirm the production asset versions contain the Lens, complete one result path, and verify all destination links resolve.
