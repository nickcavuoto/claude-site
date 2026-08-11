# Section Foundations and Global Shell Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Establish the shared section vocabulary, route context, navigation utilities, granular dock behavior, and orientation footer that every later page slice consumes.

**Architecture:** Two small shared stylesheets define semantic editorial patterns and interactive instrument states. A pure route-context module owns route intent, dock destinations, and progress eligibility; existing global scripts consume that module without absorbing page-specific systems. Static HTML remains complete and receives the same shared shell markup on every applicable route.

**Tech Stack:** Static HTML, CSS custom properties, vanilla JavaScript IIFEs, Node.js `assert` contract tests, existing shell QA.

## Global Constraints

- Preserve PP Neue Montreal, Anton, existing weights, approved colors, spacing tokens, claims, and hero compositions.
- No React, dependencies, build step, content injection, new font, italics, em dash, pricing, or fabricated content.
- Shared additions must remain progressive enhancements with complete HTML fallbacks.
- New public class and data attributes use `nc-` names to avoid collisions with existing page-local styles.
- Every control is keyboard-operable, visibly focused, at least 44px, and reduced-motion safe.
- Do not change dock lifecycle timing or suppression semantics except where this plan explicitly changes route configuration.

---

## File structure

**Create:**

- `assets/css/section-patterns.css`: reusable editorial section compositions only.
- `assets/css/instruments.css`: reusable selected, chart, fallback, and instrument shell states only.
- `assets/js/route-context.js`: pure route configuration and non-sensitive intent parsing.
- `scripts/qa-section-foundations.mjs`: static contracts for shared styles and fixture coverage.
- `scripts/qa-global-shell.mjs`: route-context, menu utility, footer, progress, and overlay-coordination contracts.

**Modify:**

- `assets/css/enhance.css`: quick-navigation trigger, footer orientation, and global overlay refinements.
- `assets/js/enhance.js`: consume route progress, expose quick navigation from a visible trigger, and coordinate overlays.
- `assets/js/conversion-dock.js`: consume granular route context while preserving the existing state machine.
- `scripts/qa-conversion-dock.mjs`: assert every approved route destination and existing lifecycle behavior.
- `scripts/qa-routes.sh`: invoke the two new shared contracts.
- `design-system/index.html`: render all shared patterns and states.
- All 29 production HTML files: load `route-context.js`, add the visible quick-navigation menu entry where the full menu exists, load shared CSS, and use the orientation footer.

## Interfaces

### `window.NCRouteContext`

```js
{
  resolve(pathname: string): RouteContext | null,
  readIntent(input: {
    search?: string,
    referrer?: string,
    lensResult?: string
  }): Intent | null
}
```

```js
// RouteContext
{
  route: string,
  family: 'discovery' | 'offer' | 'case' | 'public' | 'task' | 'utility',
  progress: boolean,
  dock: null | {
    mode: string,
    eyebrow: string,
    message: string,
    label: string,
    href: string,
    action: 'link' | 'lens' | 'anchor'
  }
}

// Intent
{
  kind: 'service' | 'contact',
  value: string,
  source: 'query' | 'referrer' | 'lens'
}
```

### Instrument markup

```html
<section class="nc-instrument" data-nc-instrument="instrument-id">
  <div class="nc-instrument__controls" role="group" aria-label="Visible label"></div>
  <div class="nc-instrument__stage" aria-live="polite"></div>
  <div class="nc-instrument__fallback"></div>
</section>
```

The fallback is real, visible HTML. Enhancement may add state but must not delete it.

### Experience event

```js
new CustomEvent('nc:experience', {
  detail: {
    event: 'component_event',
    route: window.location.pathname,
    mode: 'component-mode',
    state: 'selected',
    action: 'stable-action-id'
  }
});
```

Additional fields such as `caseId` are allowed. Form values and personal information are prohibited.

---

### Task 1: Add shared editorial and instrument contracts

**Files:**

- Create: `assets/css/section-patterns.css`
- Create: `assets/css/instruments.css`
- Create: `scripts/qa-section-foundations.mjs`
- Modify: `design-system/index.html`
- Modify: `scripts/qa-routes.sh`

**Interfaces:**

- Produces: `.nc-chapter`, `.nc-ledger`, `.nc-comparison`, `.nc-pause`, `.nc-route-map`, `.nc-reading-desk`, `.nc-sequence`, and `.nc-instrument*` contracts.
- Consumes: token names from `assets/css/foundations.css` only.

- [ ] **Step 1: Write the failing shared-pattern contract**

Create `scripts/qa-section-foundations.mjs`:

```js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const sectionCss = readFileSync(new URL('../assets/css/section-patterns.css', import.meta.url), 'utf8');
const instrumentCss = readFileSync(new URL('../assets/css/instruments.css', import.meta.url), 'utf8');
const fixture = readFileSync(new URL('../design-system/index.html', import.meta.url), 'utf8');

for (const selector of [
  '.nc-chapter', '.nc-ledger', '.nc-comparison', '.nc-pause',
  '.nc-route-map', '.nc-reading-desk', '.nc-sequence'
]) {
  assert.ok(sectionCss.includes(selector), `missing ${selector}`);
  assert.ok(fixture.includes(selector.slice(1)), `fixture missing ${selector}`);
}

for (const selector of [
  '.nc-instrument', '.nc-instrument__controls', '.nc-instrument__option',
  '.nc-instrument__stage', '.nc-instrument__fallback'
]) assert.ok(instrumentCss.includes(selector), `missing ${selector}`);

for (const token of [
  'prefers-reduced-motion: reduce', ':focus-visible', 'min-height: 44px',
  'var(--font-sans)', 'var(--border-subtle)', 'var(--signal-on-dark)'
]) assert.ok(`${sectionCss}\n${instrumentCss}`.includes(token), `missing ${token}`);

assert.doesNotMatch(`${sectionCss}\n${instrumentCss}`, /font-family:\s*(?!var\(--font)/);
console.log('Shared section foundation QA passed.');
```

- [ ] **Step 2: Run the contract and verify it fails**

Run:

```bash
node scripts/qa-section-foundations.mjs
```

Expected: failure because the two stylesheets do not exist.

- [ ] **Step 3: Implement the minimal shared CSS contracts**

Create `assets/css/section-patterns.css` with these structural rules, then expand responsive details using existing tokens:

```css
.nc-chapter,
.nc-ledger,
.nc-comparison,
.nc-route-map,
.nc-reading-desk,
.nc-sequence { border-top: 1px solid var(--border-subtle); }

.nc-ledger { display: grid; }
.nc-ledger > * { border-bottom: 1px solid var(--border-subtle); }
.nc-comparison { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.nc-pause { min-height: min(70vh, 48rem); display: grid; align-items: center; }
.nc-route-map { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.nc-reading-desk { display: grid; grid-template-columns: minmax(12rem, .32fr) minmax(0, 1fr); }
.nc-sequence { counter-reset: nc-step; }

@media (max-width: 48rem) {
  .nc-comparison,
  .nc-route-map,
  .nc-reading-desk { grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .nc-chapter,
  .nc-sequence { scroll-behavior: auto; }
}
```

Create `assets/css/instruments.css`:

```css
.nc-instrument { border-block: 1px solid var(--border-subtle); }
.nc-instrument__controls { display: flex; flex-wrap: wrap; gap: var(--space-8); }
.nc-instrument__option { min-height: 44px; font-family: var(--font-sans); }
.nc-instrument__option[aria-pressed="true"],
.nc-instrument__option[aria-selected="true"] { border-color: var(--signal-on-dark); color: var(--text-primary); }
.nc-instrument__option:focus-visible { outline: 2px solid var(--signal-hover); outline-offset: 2px; }
.nc-instrument__stage { min-width: 0; }
.nc-instrument__fallback { color: var(--text-secondary); }

@media (prefers-reduced-motion: reduce) {
  .nc-instrument *, .nc-instrument *::before, .nc-instrument *::after {
    animation: none !important;
    transition-duration: 0ms !important;
  }
}
```

- [ ] **Step 4: Add every shared state to the internal fixture**

In `design-system/index.html`, add one semantic example for each section class and instrument states for default, hover documentation, focusable, selected, disabled, error, loading, success, fallback, and reduced-motion notes. Use real approved site phrases, never specimen filler.

- [ ] **Step 5: Wire the contract into route QA and run it**

Add this line before the final result in `scripts/qa-routes.sh`:

```bash
node scripts/qa-section-foundations.mjs || fail=1
```

Run:

```bash
node scripts/qa-section-foundations.mjs
scripts/qa-routes.sh 8241
```

Expected: both pass.

- [ ] **Step 6: Commit the shared contracts**

```bash
git add assets/css/section-patterns.css assets/css/instruments.css design-system/index.html scripts/qa-section-foundations.mjs scripts/qa-routes.sh
git commit -m "feat(design): add shared section and instrument contracts"
```

---

### Task 2: Add the pure route-context module

**Files:**

- Create: `assets/js/route-context.js`
- Create: `scripts/qa-global-shell.mjs`
- Modify: all 29 public HTML files to load `route-context.js` immediately before `enhance.js`
- Modify: `scripts/qa-routes.sh`

**Interfaces:**

- Produces: `window.NCRouteContext.resolve()` and `window.NCRouteContext.readIntent()` exactly as documented above.
- Consumes: no DOM state and no external service.

- [ ] **Step 1: Write the failing route-context tests**

Start `scripts/qa-global-shell.mjs` with an engine extraction matching existing QA style:

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../assets/js/route-context.js', import.meta.url), 'utf8');
const engine = source.match(/\/\* ROUTE_CONTEXT_ENGINE_START \*\/([\s\S]*?)\/\* ROUTE_CONTEXT_ENGINE_END \*\//)?.[1];
assert.ok(engine, 'route context engine markers missing');
const context = vm.createContext({ URLSearchParams });
vm.runInContext(engine, context);

assert.equal(Object.keys(context.ROUTES).length, 30);
assert.equal(context.resolveRouteContext('/about/').dock.action, 'lens');
assert.equal(context.resolveRouteContext('/private-advisory/').dock.href, '/private-advisory-application/');
assert.equal(context.resolveRouteContext('/results/west-bay-pools/').dock.href, '/fractional-executive/');
assert.equal(context.resolveRouteContext('/results/glass-therapy/').dock.href, '/private-advisory/');
assert.equal(context.resolveRouteContext('/speaking/').dock.href, '/speaking-inquiry/');
assert.equal(context.resolveRouteContext('/media-inquiries/').dock.href, '#media-form');
assert.equal(context.resolveRouteContext('/contact/').dock, null);
assert.equal(context.resolveRouteContext('/unknown/'), null);
assert.deepEqual(
  context.readRouteIntent({ search: '?intent=speaking', referrer: '', lensResult: '' }),
  { kind: 'contact', value: 'speaking', source: 'query' }
);
assert.deepEqual(
  context.readRouteIntent({ search: '', referrer: 'https://nickcavuoto.com/media-inquiries/', lensResult: '' }),
  { kind: 'contact', value: 'media', source: 'referrer' }
);
assert.equal(context.readRouteIntent({ search: '?intent=<script>', referrer: '', lensResult: '' }), null);
```

- [ ] **Step 2: Run the test and verify it fails**

```bash
node scripts/qa-global-shell.mjs
```

Expected: failure because `route-context.js` does not exist.

- [ ] **Step 3: Implement the pure route configuration**

Create `assets/js/route-context.js` using this structure and include every route mapping from the approved specification:

```js
(function () {
  'use strict';
  if (window.NCRouteContext) return;

  /* ROUTE_CONTEXT_ENGINE_START */
  var ALLOWED_INTENTS = {
    advisory: ['service', 'advisory'], fractional: ['service', 'fractional'],
    emergency: ['service', 'emergency'], shoulder: ['service', 'shoulder'],
    speaking: ['contact', 'speaking'], media: ['contact', 'media'],
    show: ['contact', 'show'], general: ['contact', 'general']
  };

  function dock(mode, eyebrow, message, label, href, action) {
    return { mode: mode, eyebrow: eyebrow, message: message, label: label, href: href, action: action };
  }

  var ROUTES = {
    '/': { family: 'discovery', progress: true, dock: dock('discovery', 'A clearer next step', 'See which kind of help fits', 'Find your next move', '/work-with-nick/', 'lens') },
    '/about/': { family: 'discovery', progress: true, dock: dock('discovery', 'A clearer next step', 'See which kind of help fits', 'Find your next move', '/work-with-nick/', 'lens') },
    '/work-with-nick/': { family: 'discovery', progress: true, dock: dock('discovery', 'Choose the useful path', 'Four ways to move the right thing', 'Use the Strategic Lens', '/work-with-nick/', 'lens') },
    '/owners-bottleneck-score/': { family: 'discovery', progress: true, dock: dock('owner-dependence', 'Owner dependence', 'See which path fits the constraint', 'Use the Strategic Lens', '/work-with-nick/', 'lens') },
    '/emergency-room/': { family: 'offer', progress: true, dock: dock('emergency', 'The Emergency Room', 'Bring the live problem into the room', 'Book the session', 'https://calendly.com/nickcavuoto/the-emergency-room-60-minute-session', 'link') },
    '/private-advisory/': { family: 'offer', progress: true, dock: dock('advisory', 'Private advisory', 'See whether this partnership fits', 'Start the application', '/private-advisory-application/', 'link') },
    '/fractional-executive/': { family: 'offer', progress: true, dock: dock('fractional', 'Fractional executive', 'Put one executive behind the outcome', 'Start the inquiry', '/fractional-executive-inquiry/', 'link') },
    '/shoulder-to-shoulder/': { family: 'offer', progress: true, dock: dock('shoulder', 'Shoulder to Shoulder', 'Follow the founding path', 'Register your interest', '#founding', 'anchor') },
    '/results/': { family: 'case', progress: true, dock: dock('results', 'Move from evidence to fit', 'Find the relevant way to work together', 'Explore the paths', '/work-with-nick/', 'link') },
    '/results/west-bay-pools/': { family: 'case', progress: true, dock: dock('fractional', 'Relevant service path', 'Explore direct executive ownership', 'Explore Fractional Executive', '/fractional-executive/', 'link') },
    '/results/bmi-imaging/': { family: 'case', progress: true, dock: dock('fractional', 'Relevant service path', 'Explore direct executive ownership', 'Explore Fractional Executive', '/fractional-executive/', 'link') },
    '/results/abundant-mines/': { family: 'case', progress: true, dock: dock('fractional', 'Relevant service path', 'Explore direct executive ownership', 'Explore Fractional Executive', '/fractional-executive/', 'link') },
    '/results/paychex/': { family: 'case', progress: true, dock: dock('fractional', 'Relevant service path', 'Explore direct executive ownership', 'Explore Fractional Executive', '/fractional-executive/', 'link') },
    '/results/glass-therapy/': { family: 'case', progress: true, dock: dock('advisory', 'Relevant service path', 'Explore the private advisory relationship', 'Explore Private Advisory', '/private-advisory/', 'link') },
    '/results/honey-rock/': { family: 'case', progress: true, dock: dock('advisory', 'Relevant service path', 'Explore the private advisory relationship', 'Explore Private Advisory', '/private-advisory/', 'link') },
    '/results/lord-studio/': { family: 'case', progress: true, dock: dock('advisory', 'Relevant service path', 'Explore the private advisory relationship', 'Explore Private Advisory', '/private-advisory/', 'link') },
    '/speaking/': { family: 'public', progress: true, dock: dock('speaking', 'Bring the idea into the room', 'Planning an event?', 'Start a speaking inquiry', '/speaking-inquiry/', 'link') },
    '/second-to-none/': { family: 'public', progress: true, dock: dock('show', 'Second to None', 'Follow the conversations from the beginning', 'Get launch updates', '#follow', 'anchor') },
    '/insights/': { family: 'public', progress: true, dock: dock('insights', 'Ideas worth carrying', 'Get the next essay directly', 'Join the editorial list', '#subscribe', 'anchor') },
    '/media-inquiries/': { family: 'public', progress: true, dock: dock('media', 'Press and media', 'Build an approved angle for the request', 'Submit a Media Inquiry', '#media-form', 'anchor') },
    '/contact/': { family: 'task', progress: false, dock: null },
    '/private-advisory-application/': { family: 'task', progress: false, dock: null },
    '/fractional-executive-inquiry/': { family: 'task', progress: false, dock: null },
    '/speaking-inquiry/': { family: 'task', progress: false, dock: null },
    '/privacy-policy/': { family: 'utility', progress: false, dock: null },
    '/terms/': { family: 'utility', progress: false, dock: null },
    '/disclaimer/': { family: 'utility', progress: false, dock: null },
    '/accessibility/': { family: 'utility', progress: false, dock: null },
    '/404.html': { family: 'utility', progress: false, dock: null },
    '/design-system/': { family: 'utility', progress: false, dock: null }
  };

  function resolveRouteContext(pathname) {
    var config = ROUTES[pathname];
    return config ? Object.assign({ route: pathname }, config) : null;
  }

  function readRouteIntent(input) {
    input = input || {};
    var query = new URLSearchParams(input.search || '').get('intent');
    var referrerPath = String(input.referrer || '').replace(/^https?:\/\/[^/]+/, '').split(/[?#]/)[0];
    var referrerIntent = {
      '/private-advisory/': 'advisory', '/fractional-executive/': 'fractional',
      '/emergency-room/': 'emergency', '/shoulder-to-shoulder/': 'shoulder',
      '/speaking/': 'speaking', '/media-inquiries/': 'media', '/second-to-none/': 'show'
    }[referrerPath] || '';
    var raw = query || input.lensResult || referrerIntent;
    var allowed = ALLOWED_INTENTS[raw];
    if (!allowed) return null;
    return { kind: allowed[0], value: allowed[1], source: query ? 'query' : input.lensResult ? 'lens' : 'referrer' };
  }
  /* ROUTE_CONTEXT_ENGINE_END */

  window.NCRouteContext = Object.freeze({ resolve: resolveRouteContext, readIntent: readRouteIntent });
})();
```

The object above is the complete route registry. Unknown paths return `null`.

- [ ] **Step 4: Load route context before global consumers on all public documents**

Add this exact script before `enhance.js` in all 29 production documents:

```html
<script src="/assets/js/route-context.js" defer></script>
```

Extend `qa-global-shell.mjs` to enumerate the same 29 files as `qa-conversion-dock.mjs` and assert exactly one route-context script appears before `enhance.js`.

- [ ] **Step 5: Wire the new QA file into the route gate and run all shared checks**

```bash
node scripts/qa-global-shell.mjs || fail=1
```

Run:

```bash
node scripts/qa-global-shell.mjs
node scripts/qa-conversion-dock.mjs
scripts/qa-routes.sh 8242
```

Expected: route context and existing behavior pass.

- [ ] **Step 6: Commit route context**

```bash
git add assets/js/route-context.js scripts/qa-global-shell.mjs scripts/qa-routes.sh index.html 404.html */index.html results/*/index.html
git commit -m "feat(shell): add shared route context"
```

---

### Task 3: Make quick navigation visible and coordinate overlays

**Files:**

- Modify: `assets/js/enhance.js`
- Modify: `assets/css/enhance.css`
- Modify: every full-menu production HTML file
- Modify: `scripts/qa-global-shell.mjs`
- Test: `scripts/qa-strategic-lens.mjs`

**Interfaces:**

- Consumes: `[data-nc-quicknav-open]`, existing quick-navigation dialog, `nc:menu-open`, `nc:lens-open`.
- Produces: `nc:quicknav-open` and `nc:quicknav-close` window events.

- [ ] **Step 1: Add failing overlay-coordination assertions**

Append to `scripts/qa-global-shell.mjs`:

```js
const enhance = fs.readFileSync(new URL('../assets/js/enhance.js', import.meta.url), 'utf8');
for (const token of [
  "closest('[data-nc-quicknav-open]')",
  "new CustomEvent('nc:quicknav-open')",
  "new CustomEvent('nc:quicknav-close')",
  "addEventListener('nc:menu-open', closeK)",
  "addEventListener('nc:lens-open', closeK)"
]) assert.ok(enhance.includes(token), `missing ${token}`);
```

Also assert each full menu contains one `data-nc-quicknav-open` control and each minimal-header task route contains none.

- [ ] **Step 2: Run the contracts and verify failure**

```bash
node scripts/qa-global-shell.mjs
node scripts/qa-strategic-lens.mjs
```

Expected: global-shell QA fails on the missing visible trigger and events; Strategic Lens remains green.

- [ ] **Step 3: Add the visible menu utility control**

Add this control below the primary route list and before social links on each full-menu route:

```html
<a href="/work-with-nick/" class="nc-menu-utility" data-sx-lens-open>
  <span>See which kind of help fits</span><span>Strategic Lens</span>
</a>
<button type="button" class="nc-menu-utility" data-nc-quicknav-open hidden>
  <span>Jump to a page</span><span aria-hidden="true">⌘K</span>
</button>
```

Hide the `⌘K` hint on non-Mac and coarse-pointer layouts with CSS; the accessible label remains `Jump to a page`.

- [ ] **Step 4: Bind visible activation and lifecycle events**

Refactor the existing private `openK()` and `closeK()` functions without changing route search behavior:

```js
function openK(fromEl) {
  if (!kbar) buildKbar();
  quickNavReturnFocus = fromEl || document.activeElement;
  kbar.classList.add('open');
  window.dispatchEvent(new CustomEvent('nc:quicknav-open'));
  kinput.value = '';
  kidx = 0;
  renderK();
  kinput.focus();
}

function closeK() {
  if (!kbar || !kbar.classList.contains('open')) return;
  kbar.classList.remove('open');
  window.dispatchEvent(new CustomEvent('nc:quicknav-close'));
  if (quickNavReturnFocus && document.contains(quickNavReturnFocus)) quickNavReturnFocus.focus();
}

document.addEventListener('click', function (event) {
  var trigger = event.target.closest && event.target.closest('[data-nc-quicknav-open]');
  if (!trigger) return;
  event.preventDefault();
  openK(trigger);
});

window.addEventListener('nc:menu-open', closeK);
window.addEventListener('nc:lens-open', closeK);
```

Menu activation must first close the menu, then open quick navigation after focus-safe menu closure. Do not leave two inertness managers active.

- [ ] **Step 5: Verify keyboard, menu, and Lens coordination**

Run:

```bash
node scripts/qa-global-shell.mjs
node scripts/qa-strategic-lens.mjs
node --check assets/js/enhance.js
scripts/qa-routes.sh 8243
```

Then render Home at 1440 by 1000 and 390 by 844. Open the menu, activate `Jump to a page`, close with Escape, and confirm focus returns. Open Strategic Lens and confirm quick navigation and the menu are closed.

- [ ] **Step 6: Commit quick navigation**

```bash
git add assets/js/enhance.js assets/css/enhance.css scripts/qa-global-shell.mjs index.html 404.html */index.html results/*/index.html
git commit -m "feat(nav): expose and coordinate quick navigation"
```

---

### Task 4: Replace broad dock modes with granular route actions

**Files:**

- Modify: `assets/js/conversion-dock.js`
- Modify: `scripts/qa-conversion-dock.mjs`
- Modify: `assets/css/enhance.css`

**Interfaces:**

- Consumes: `window.NCRouteContext.resolve(pathname).dock`.
- Preserves: `createDockLifecycleState`, visible-time timer, suppression, input-intent, BFCache, safe-area, focus, and dismissal interfaces.

- [ ] **Step 1: Replace the old route-mode test matrix with exact native actions**

In `scripts/qa-conversion-dock.mjs`, assert the complete registry:

```js
const expected = [
  ['/', 'lens', '/work-with-nick/'],
  ['/about/', 'lens', '/work-with-nick/'],
  ['/work-with-nick/', 'lens', '/work-with-nick/'],
  ['/owners-bottleneck-score/', 'lens', '/work-with-nick/'],
  ['/emergency-room/', 'link', 'https://calendly.com/nickcavuoto/the-emergency-room-60-minute-session'],
  ['/private-advisory/', 'link', '/private-advisory-application/'],
  ['/fractional-executive/', 'link', '/fractional-executive-inquiry/'],
  ['/shoulder-to-shoulder/', 'anchor', '#founding'],
  ['/results/', 'link', '/work-with-nick/'],
  ['/results/west-bay-pools/', 'link', '/fractional-executive/'],
  ['/results/bmi-imaging/', 'link', '/fractional-executive/'],
  ['/results/abundant-mines/', 'link', '/fractional-executive/'],
  ['/results/paychex/', 'link', '/fractional-executive/'],
  ['/results/glass-therapy/', 'link', '/private-advisory/'],
  ['/results/honey-rock/', 'link', '/private-advisory/'],
  ['/results/lord-studio/', 'link', '/private-advisory/'],
  ['/speaking/', 'link', '/speaking-inquiry/'],
  ['/second-to-none/', 'anchor', '#follow'],
  ['/insights/', 'anchor', '#subscribe'],
  ['/media-inquiries/', 'anchor', '#media-form'],
  ['/contact/', null, null],
  ['/private-advisory-application/', null, null],
  ['/fractional-executive-inquiry/', null, null],
  ['/speaking-inquiry/', null, null],
  ['/privacy-policy/', null, null],
  ['/terms/', null, null],
  ['/disclaimer/', null, null],
  ['/accessibility/', null, null],
  ['/404.html', null, null],
  ['/design-system/', null, null]
];
```

For each route, compare action and href from the extracted route-context engine. Keep every existing lifecycle assertion unchanged.

- [ ] **Step 2: Run the dock contract and verify it fails on old modes**

```bash
node scripts/qa-conversion-dock.mjs
```

Expected: route mapping assertions fail while lifecycle assertions still pass.

- [ ] **Step 3: Consume route context without duplicating configuration**

Replace the internal path arrays and `DOCK_CONFIGS` lookup with:

```js
function resolveDockConfig(pathname) {
  var context = window.NCRouteContext && window.NCRouteContext.resolve(pathname);
  return context ? context.dock : null;
}
```

For `action === 'lens'`, keep the valid `href` fallback and request Strategic Lens on activation. For `anchor` and `link`, follow the normal anchor. External links retain `target="_blank"` and `rel="noopener"`; internal links do not open a new tab.

- [ ] **Step 4: Preserve presentation and expand content suppression**

Keep the existing expanded and compact geometry. Add form-focus suppression through a single capture listener:

```js
document.addEventListener('focusin', function (event) {
  applyDockLifecycle('suppress', {
    reason: 'content',
    value: Boolean(event.target.closest('form, [data-dock-protect]'))
  });
});
```

Pair it with `focusout` reconciliation after the next animation frame, and keep IntersectionObserver-based protected-content suppression authoritative.

- [ ] **Step 5: Run lifecycle, route, and rendered verification**

```bash
node scripts/qa-conversion-dock.mjs
node --check assets/js/conversion-dock.js
scripts/qa-routes.sh 8244
```

Render one route from each action family and one suppressed route. Confirm the expanded prompt, compact pill, dismissal, footer suppression, and route destination.

- [ ] **Step 6: Commit dock grammar**

```bash
git add assets/js/conversion-dock.js assets/css/enhance.css scripts/qa-conversion-dock.mjs
git commit -m "feat(dock): use route-native conversion actions"
```

---

### Task 5: Replace the sales footer with the orientation footer

**Files:**

- Modify: all 29 production HTML files
- Modify: `assets/css/enhance.css`
- Modify: `scripts/qa-global-shell.mjs`

**Interfaces:**

- Produces: `.site-footer` with `Start here`, `Public work`, `Connect`, legal links, and CAVUOTO masthead.
- Consumes: existing verified social URLs and route names.

- [ ] **Step 1: Add failing footer assertions for every route**

Append to `scripts/qa-global-shell.mjs`:

```js
for (const file of productionDocuments) {
  const html = fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] || '';
  for (const label of ['Start here', 'Public work', 'Connect', 'CAVUOTO']) {
    assert.ok(footer.includes(label), `${file} footer missing ${label}`);
  }
  assert.ok(footer.includes('/privacy-policy/'), `${file} footer missing Privacy`);
  assert.ok(footer.includes('/accessibility/'), `${file} footer missing Accessibility`);
  assert.doesNotMatch(footer, /Book a call/i, `${file} footer retains generic booking`);
}
```

- [ ] **Step 2: Run the shell contract and verify it fails**

```bash
node scripts/qa-global-shell.mjs
```

Expected: existing footers fail group-label and booking assertions.

- [ ] **Step 3: Replace each footer with the approved static structure**

Use this semantic skeleton on all production routes:

```html
<footer class="site-footer" id="contact">
  <div class="shell">
    <div class="foot-grid">
      <div class="foot-identity">
        <div class="foot-k">Nick Cavuoto</div>
        <p>4x Founder &amp; CEO. Strategic Business Advisor. Fractional Executive. TEDx Speaker. Host of Second to None.</p>
      </div>
      <nav class="foot-col" aria-label="Start here">
        <div class="foot-k">Start here</div>
        <a href="/work-with-nick/" class="foot-link">Work With Nick</a>
        <a href="/results/" class="foot-link">Results</a>
        <a href="/about/" class="foot-link">About</a>
      </nav>
      <nav class="foot-col" aria-label="Public work">
        <div class="foot-k">Public work</div>
        <a href="/speaking/" class="foot-link">Speaking</a>
        <a href="/second-to-none/" class="foot-link">Second to None</a>
        <a href="/insights/" class="foot-link">Insights</a>
      </nav>
      <nav class="foot-col" aria-label="Connect">
        <div class="foot-k">Connect</div>
        <a href="/contact/" class="foot-link">Contact</a>
        <a href="/media-inquiries/" class="foot-link">Media Inquiries</a>
        <a href="https://www.linkedin.com/in/nickcavuoto" class="foot-link">LinkedIn</a>
        <a href="https://x.com/nickcavuoto" class="foot-link">X</a>
      </nav>
    </div>
    <div class="foot-legal">
      <span>&copy; 2026 CavuotoX, Inc. All rights reserved.</span>
      <nav aria-label="Legal"><a href="/privacy-policy/">Privacy</a><a href="/terms/">Terms</a><a href="/disclaimer/">Disclaimer</a><a href="/accessibility/">Accessibility</a></nav>
      <span>See what others miss. Move what matters.</span>
    </div>
  </div>
  <div class="foot-mast" aria-hidden="true">CAVUOTO</div>
</footer>
```

- [ ] **Step 4: Refine responsive footer CSS without changing type foundations**

Use grid areas so the identity spans appropriately on tablet and every navigation group becomes a clear stacked region on mobile. Ensure no footer link target is below 44px on coarse pointers.

- [ ] **Step 5: Run footer and route QA**

```bash
node scripts/qa-global-shell.mjs
scripts/qa-routes.sh 8245
git diff --check
```

Render Home and one minimal-header form route at desktop and mobile. Confirm the dock suppresses before the footer and the footer remains complete.

- [ ] **Step 6: Commit the orientation footer**

```bash
git add assets/css/enhance.css scripts/qa-global-shell.mjs index.html 404.html */index.html results/*/index.html
git commit -m "feat(footer): replace booking CTA with site orientation"
```

---

### Task 6: Make reading progress route-selective and finish the fixture

**Files:**

- Modify: `assets/js/enhance.js`
- Modify: `assets/css/enhance.css`
- Modify: `design-system/index.html`
- Modify: `scripts/qa-global-shell.mjs`

**Interfaces:**

- Consumes: `NCRouteContext.resolve(pathname).progress`.
- Produces: progress hairline only on approved long-reading routes.

- [ ] **Step 1: Add the failing progress contract**

Add assertions that `enhance.js` resolves the route context before creating `.sx-progress`, and that Contact, task forms, legal, 404, and design-system contexts have `progress: false` while long narrative and case routes have `progress: true`.

Use this static assertion:

```js
assert.match(enhance, /routeContext[\s\S]*?progress[\s\S]*?createElement\('div'\)/);
```

- [ ] **Step 2: Run QA and verify the old unconditional creation fails**

```bash
node scripts/qa-global-shell.mjs
```

Expected: failure because the current script creates progress on every route.

- [ ] **Step 3: Gate progress creation and scroll painting**

Implement:

```js
var routeContext = window.NCRouteContext && window.NCRouteContext.resolve(window.location.pathname);
var bar = null;
if (routeContext && routeContext.progress) {
  bar = document.createElement('div');
  bar.className = 'sx-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
}

function paintScroll() {
  ticking = false;
  var h = document.documentElement;
  if (bar) {
    var max = h.scrollHeight - h.clientHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, h.scrollTop / max) : 0) + ')';
  }
  var header = document.querySelector('.site-header');
  if (header) header.classList.toggle('sx-scrolled', h.scrollTop > 8);
  if (nav) {
    syncCaseNavMetrics();
    spy();
  }
}
```

- [ ] **Step 4: Complete fixture documentation**

Add a global-shell section to `design-system/index.html` showing menu utility, expanded dock, compact dock, orientation footer groups, progress eligibility, and overlay-coordination notes. The fixture remains noindex and does not run the dock.

- [ ] **Step 5: Run the complete foundation and shell gate**

```bash
node scripts/qa-section-foundations.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-strategic-lens.mjs
node scripts/qa-conversion-dock.mjs
node --check assets/js/enhance.js
node --check assets/js/route-context.js
scripts/qa-routes.sh 8246
git diff --check
```

Expected: all pass.

- [ ] **Step 6: Render the global shell acceptance set**

Inspect Home, Contact, Private Advisory application, one case, Media, Privacy, and 404 at 1440 by 1000 and 390 by 844. Verify menu, quick navigation, Lens coordination, footer, dock route action, progress eligibility, focus, reduced motion, and zero horizontal overflow.

- [ ] **Step 7: Commit the completed global foundation slice**

```bash
git add assets/js/enhance.js assets/css/enhance.css design-system/index.html scripts/qa-global-shell.mjs
git commit -m "feat(shell): make global experience route-selective"
```
