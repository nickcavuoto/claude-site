# Route-Aware Conversion and Case-Study Experience Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the permanent header booking link and always-visible Lens launcher with a route-aware adaptive dock, then reformat all seven detailed case studies into an editorial evidence spine with responsive imagery and preserved bespoke interactions.

**Architecture:** Keep the site fully static and dependency-free. Put dock routing and lifecycle behavior in a focused `conversion-dock.js`, keep Strategic Lens in `enhance.js`, expose coordination through named DOM events, and put shared case presentation in `case-study.css` while preserving case-specific HTML evidence. Add Node contract tests for deterministic behavior and use the existing shell QA plus browser verification for rendered behavior.

**Tech Stack:** Static HTML, CSS custom properties, vanilla JavaScript, Node built-ins for contract tests, Bash route QA, `cwebp`, `ffmpeg`, and browser-based responsive verification.

## Global Constraints

- The site remains fully static with no build step and no new runtime dependency.
- Use only PP Neue Montreal and Anton.
- Do not add italics.
- Do not add em dashes, `&mdash;`, or `&#8212;` to production HTML.
- Preserve all owner-attested claims and existing source notes.
- Preserve case-specific charts, accordions, quote carousels, and the West Bay agent selector.
- Do not force Lord Studio or another text-led case into a generic metric dashboard.
- Unknown routes fail closed and render no adaptive dock.
- Contact, legal, accessibility, and inquiry routes render no adaptive dock.
- Without JavaScript, inline links, footer links, case content, and first evidence states remain usable.
- Reduced-motion users receive no travel, pulse, count-up, or auto-settle animation that obscures state.
- Make changes with `apply_patch`; do not mechanically overwrite whole HTML files.

---

## File Structure

### New files

- `assets/js/conversion-dock.js`: route configuration, pure reveal policy, dock DOM, lifecycle, dismissal, overlay/footer coordination, and measurement events.
- `assets/css/case-study.css`: shared editorial evidence spine, case navigation, outcome band, context, evidence surface, quote, and next-case styles.
- `scripts/qa-conversion-dock.mjs`: route engine and static integration contract.
- `scripts/qa-case-studies.mjs`: seven-page semantic, navigation, interaction, and picture-source contract.
- `scripts/qa-case-images.mjs`: optimized case-image inventory and byte-size comparison.
- `assets/img/cases/*-{480,960}.{avif,webp}`: responsive case portraits and identity images.

### Existing files changed

- `assets/css/enhance.css`: replace old Lens launcher rules with adaptive dock rules and shared overlay suppression states.
- `assets/js/enhance.js`: remove creation of the old fixed launcher, accept an explicit Lens-open event, and improve active case-nav visibility.
- `assets/js/menu.js`: emit stable menu open and close events for dock coordination.
- `assets/js/case-widgets.js`: add accessible state attributes, stable quote height handling, and vendor-neutral evidence events.
- `scripts/qa-routes.sh`: run the new contract tests and enforce removal of header booking links.
- The 29 production HTML documents that load `enhance.js`: load `conversion-dock.js`.
- The 22 standard-header documents currently containing `.header-cta`: remove only the header booking anchor.
- The seven `results/*/index.html` case documents: load `case-study.css`, add semantic spine classes and metadata, add picture sources, and add previous/next case links.

---

### Task 1: Dock Route Engine and Contract Tests

**Files:**
- Create: `scripts/qa-conversion-dock.mjs`
- Create: `assets/js/conversion-dock.js`

**Interfaces:**
- Produces: `resolveDockConfig(pathname) -> { mode, eyebrow, message, label, href, threshold } | null`
- Produces: `shouldRevealDock(config, { progress, markerReached }) -> boolean`
- Produces: global source markers `CONVERSION_DOCK_ENGINE_START` and `CONVERSION_DOCK_ENGINE_END` for VM tests.

- [ ] **Step 1: Write the failing route and reveal-policy test**

Create `scripts/qa-conversion-dock.mjs` with Node built-ins. Extract the marked engine from `assets/js/conversion-dock.js`, evaluate it in a VM context, and assert these exact outcomes:

```js
const routeCases = [
  ['/', 'discovery'],
  ['/about/', 'discovery'],
  ['/results/', 'discovery'],
  ['/results/west-bay-pools/', 'case'],
  ['/results/paychex/', 'case'],
  ['/fractional-executive/', 'offer'],
  ['/owners-bottleneck-score/', 'offer'],
  ['/contact/', null],
  ['/accessibility/', null],
  ['/privacy-policy/', null],
  ['/terms/', null],
  ['/disclaimer/', null],
  ['/media-inquiries/', null],
  ['/speaking-inquiry/', null],
  ['/fractional-executive-inquiry/', null],
  ['/private-advisory-application/', null],
  ['/unknown-route/', null]
];

for (const [route, mode] of routeCases) {
  assert.equal(context.resolveDockConfig(route)?.mode ?? null, mode, route);
}

assert.equal(context.shouldRevealDock(
  context.resolveDockConfig('/results/west-bay-pools/'),
  { progress: 0.1, markerReached: false }
), false);
assert.equal(context.shouldRevealDock(
  context.resolveDockConfig('/results/west-bay-pools/'),
  { progress: 0.1, markerReached: true }
), true);
assert.equal(context.shouldRevealDock(
  context.resolveDockConfig('/fractional-executive/'),
  { progress: 0.24, markerReached: false }
), true);
```

- [ ] **Step 2: Run the test and verify the missing-file failure**

Run: `node scripts/qa-conversion-dock.mjs`  
Expected: FAIL because `assets/js/conversion-dock.js` does not exist.

- [ ] **Step 3: Implement the minimal pure route engine**

Create `assets/js/conversion-dock.js` with a guarded IIFE and this engine shape:

```js
(function () {
  'use strict';
  if (window.__ncConversionDock) return;
  window.__ncConversionDock = true;

  /* CONVERSION_DOCK_ENGINE_START */
  var DOCK_CONFIGS = {
    discovery: {
      mode: 'discovery', threshold: 0.30,
      eyebrow: 'A clearer next step', message: 'Not sure where to start?',
      label: 'Find your next move', href: '/work-with-nick/'
    },
    case: {
      mode: 'case', threshold: 0.28,
      eyebrow: 'After this case', message: 'See what this could unlock for you',
      label: 'Talk with Nick', href: 'https://calendly.com/nickcavuoto/15min'
    },
    offer: {
      mode: 'offer', threshold: 0.24,
      eyebrow: 'A direct conversation', message: 'Talk through whether this fits',
      label: 'Book 15 minutes', href: 'https://calendly.com/nickcavuoto/15min'
    }
  };

  var DISCOVERY_ROUTES = ['/', '/about/', '/results/', '/insights/', '/speaking/', '/second-to-none/'];
  var OFFER_ROUTES = ['/work-with-nick/', '/owners-bottleneck-score/', '/emergency-room/', '/private-advisory/', '/fractional-executive/', '/shoulder-to-shoulder/'];
  var CASE_ROUTES = ['/results/west-bay-pools/', '/results/bmi-imaging/', '/results/abundant-mines/', '/results/glass-therapy/', '/results/honey-rock/', '/results/lord-studio/', '/results/paychex/'];

  function resolveDockConfig(pathname) {
    if (CASE_ROUTES.indexOf(pathname) !== -1) return DOCK_CONFIGS.case;
    if (OFFER_ROUTES.indexOf(pathname) !== -1) return DOCK_CONFIGS.offer;
    if (DISCOVERY_ROUTES.indexOf(pathname) !== -1) return DOCK_CONFIGS.discovery;
    return null;
  }

  function shouldRevealDock(config, state) {
    return Boolean(config && (state.markerReached || state.progress >= config.threshold));
  }
  /* CONVERSION_DOCK_ENGINE_END */
})();
```

- [ ] **Step 4: Run the route test**

Run: `node scripts/qa-conversion-dock.mjs`  
Expected: PASS with all three modes, suppressed routes, unknown route, and threshold behavior verified.

- [ ] **Step 5: Commit the route engine**

```bash
git add assets/js/conversion-dock.js scripts/qa-conversion-dock.mjs
git commit -m "test(dock): define route-aware conversion policy"
```

---

### Task 2: Adaptive Dock Lifecycle and Overlay Coordination

**Files:**
- Modify: `assets/js/conversion-dock.js`
- Modify: `assets/css/enhance.css:54-100`
- Modify: `assets/js/enhance.js:430-550`
- Modify: `assets/js/menu.js:45-115`
- Modify: `scripts/qa-conversion-dock.mjs`

**Interfaces:**
- Consumes: `resolveDockConfig()` and `shouldRevealDock()` from Task 1.
- Consumes: `[data-dock-trigger]` when present and scroll progress as fallback.
- Consumes: `nc:menu-open`, `nc:menu-close`, `nc:lens-open`, and `nc:lens-close` window events.
- Produces: `nc:lens-request-open` for the Strategic Lens controller.
- Produces: `nc:experience` events whose detail is `{ event, route, mode, action }`.

- [ ] **Step 1: Extend the failing source contract**

Add assertions to `scripts/qa-conversion-dock.mjs` for:

```js
for (const token of [
  'data-sx-dock', 'data-sx-dock-dismiss', 'data-sx-dock-action',
  "sessionStorage.setItem('ncDockDismissed', '1')",
  "new CustomEvent('nc:lens-request-open'",
  "new CustomEvent('nc:experience'",
  "addEventListener('nc:menu-open'",
  "addEventListener('nc:lens-open'",
  "querySelector('.site-footer')",
  'prefers-reduced-motion'
]) assert.ok(source.includes(token), `missing ${token}`);
```

- [ ] **Step 2: Run the contract and verify it fails**

Run: `node scripts/qa-conversion-dock.mjs`  
Expected: FAIL on the first missing lifecycle token.

- [ ] **Step 3: Build the dock DOM and state machine**

Extend `conversion-dock.js` with one component and these named states:

```js
var dockState = { visible: false, compact: false, suppressed: false, dismissed: false, markerReached: false };

function setDockState(name, value) {
  dockState[name] = value;
  dock.hidden = !dockState.visible || dockState.suppressed || dockState.dismissed;
  dock.classList.toggle('is-expanded', dockState.visible && !dockState.compact);
  dock.classList.toggle('is-compact', dockState.visible && dockState.compact);
}

function emitDockEvent(event, action) {
  window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
    event: event, route: window.location.pathname, mode: config.mode, action: action || ''
  }}));
}
```

Build one `<aside class="sx-dock" data-sx-dock aria-label="Next step">` containing:

- A contextual eyebrow and message.
- A discovery `<button data-sx-dock-action>` that requests Strategic Lens.
- A case or offer `<a data-sx-dock-action target="_blank" rel="noopener">` for Calendly.
- A `<button data-sx-dock-dismiss aria-label="Dismiss this prompt">`.

Use an `IntersectionObserver` on `[data-dock-trigger]` and `.site-footer`. Fall back to `scrollTop / (scrollHeight - clientHeight)` when no marker exists. Set expanded state once, compact after six seconds or the next meaningful scroll, and store dismissal under `ncDockDismissed` in `sessionStorage` inside `try/catch`.

- [ ] **Step 4: Replace old launcher styling with dock styling**

Remove `.sx-lens-launch*` rules from `enhance.css` and add `.sx-dock`, `.sx-dock.is-expanded`, `.sx-dock.is-compact`, `.sx-dock-copy`, `.sx-dock-action`, and `.sx-dock-dismiss`.

Required CSS behavior:

```css
.sx-dock {
  position: fixed;
  right: max(18px, env(safe-area-inset-right));
  bottom: max(18px, env(safe-area-inset-bottom));
  z-index: 980;
  max-width: min(430px, calc(100vw - 36px));
  transform: translateY(18px);
  opacity: 0;
  pointer-events: none;
}
.sx-dock.is-expanded,
.sx-dock.is-compact { transform: none; opacity: 1; pointer-events: auto; }
@media (max-width: 620px) {
  .sx-dock { left: max(14px, env(safe-area-inset-left)); right: max(14px, env(safe-area-inset-right)); }
}
@media (prefers-reduced-motion: reduce) {
  .sx-dock { transition-duration: 1ms; transform: none; }
}
```

Use the existing ink, signal, border, radius, and motion variables. Do not introduce a second glass-card visual language.

- [ ] **Step 5: Expose stable Lens and menu events**

In `enhance.js`:

- Stop creating and appending `.sx-lens-launch` in `buildLens()`.
- Keep the dialog creation intact.
- Add a window listener for `nc:lens-request-open` that calls `openLens()` and uses `event.detail.returnFocus` as the focus-return element when provided.
- Dispatch `nc:lens-open` and `nc:lens-close` on `window` while keeping any existing internal document event needed by the command palette.

In `menu.js`, dispatch after state changes:

```js
window.dispatchEvent(new CustomEvent('nc:menu-open'));
window.dispatchEvent(new CustomEvent('nc:menu-close'));
```

- [ ] **Step 6: Run focused contracts**

Run: `node scripts/qa-conversion-dock.mjs && node scripts/qa-strategic-lens.mjs`  
Expected: PASS for dock lifecycle source contracts and all six Lens outcomes.

- [ ] **Step 7: Commit the component**

```bash
git add assets/js/conversion-dock.js assets/css/enhance.css assets/js/enhance.js assets/js/menu.js scripts/qa-conversion-dock.mjs
git commit -m "feat(dock): add adaptive conversion lifecycle"
```

---

### Task 3: Sitewide Header Cleanup and Dock Wiring

**Files:**
- Modify: the 29 HTML documents currently loading `/assets/js/enhance.js`
- Modify: the 22 standard-header documents currently containing `.header-cta`
- Modify: `scripts/qa-conversion-dock.mjs`
- Modify: `scripts/qa-routes.sh`

**Interfaces:**
- Consumes: `/assets/js/conversion-dock.js` from Task 2.
- Produces: a consistent global header containing brand and menu only.

- [ ] **Step 1: Add failing HTML integration assertions**

In `scripts/qa-conversion-dock.mjs`, recursively collect production HTML that contains `/assets/js/enhance.js` and assert:

```js
assert.ok(html.includes('/assets/js/conversion-dock.js'), `${file} missing dock script`);
assert.ok(!html.includes('header-cta'), `${file} retains header CTA markup or orphaned CSS`);
```

Also assert there is exactly one `.site-header` on each standard route and that suppressed routes contain no static dock markup.

- [ ] **Step 2: Run the test and verify the integration failure**

Run: `node scripts/qa-conversion-dock.mjs`  
Expected: FAIL because the new script is not wired and header CTAs remain.

- [ ] **Step 3: Remove only the permanent header CTA**

On each of the 22 standard-header files, replace:

```html
<div style="display:flex; align-items:center; gap:clamp(14px,2vw,24px);">
  <a href="https://calendly.com/nickcavuoto/15min" target="_blank" rel="noopener" class="header-cta">Book a call</a>
  <button data-menu-toggle aria-expanded="false" aria-controls="nc-menu" aria-label="Menu" class="burger">
```

with:

```html
<div style="display:flex; align-items:center;">
  <button data-menu-toggle aria-expanded="false" aria-controls="nc-menu" aria-label="Menu" class="burger">
```

Do not remove booking links in body content or footers.

Remove the now-unused `.header-cta`, `.header-cta:hover`, and related transition declarations from each affected page's inline stylesheet. Do not alter `.button--primary` or footer booking styles.

- [ ] **Step 4: Wire the dock script on all enhanced routes**

Add this deferred script immediately after `enhance.js` on every production HTML document that loads the enhancement layer:

```html
<script src="/assets/js/conversion-dock.js" defer></script>
```

- [ ] **Step 5: Gate the global route QA**

Add to `scripts/qa-routes.sh`:

```bash
note "== route-aware conversion dock =="
node scripts/qa-conversion-dock.mjs || fail=1
```

- [ ] **Step 6: Run focused and route QA**

Run: `node scripts/qa-conversion-dock.mjs && scripts/qa-routes.sh 8201`  
Expected: PASS, with no permanent header booking CTA and all 29 enhanced documents wired.

- [ ] **Step 7: Commit the global integration**

```bash
git add -- '*.html' assets/js/conversion-dock.js scripts/qa-conversion-dock.mjs scripts/qa-routes.sh
git commit -m "feat(nav): replace header booking with route-aware dock"
```

---

### Task 4: Responsive Case Image Assets

**Files:**
- Create: `assets/img/cases/*-{480,960}.webp`
- Create: `assets/img/cases/*-{480,960}.avif`
- Create: `scripts/qa-case-images.mjs`

**Interfaces:**
- Consumes: the seven original images in `assets/`.
- Produces: four optimized variants per case, addressed by slug and width.

- [ ] **Step 1: Write the failing image inventory test**

Create `scripts/qa-case-images.mjs` with this source map:

```js
const images = {
  'west-bay-pools': 'assets/jonathon-dunford.png',
  'bmi-imaging': 'assets/bmi-imaging.png',
  'abundant-mines': 'assets/abundant-mines.png',
  'glass-therapy': 'assets/dave-scribani.jpg',
  'honey-rock': 'assets/trey-honeyrock.png',
  'lord-studio': 'assets/austin-lord.png',
  'paychex': 'assets/paychex.png'
};
```

For each slug assert that 480 and 960 WebP and AVIF files exist, are non-empty, and are smaller than the original source. Assert the 960 WebP for Lord Studio is below 500 KB.

- [ ] **Step 2: Run the image test and verify it fails**

Run: `node scripts/qa-case-images.mjs`  
Expected: FAIL on the first missing optimized image.

- [ ] **Step 3: Generate WebP variants**

For every source in the map, generate both widths. Example commands for Lord Studio:

```bash
mkdir -p assets/img/cases
cwebp -quiet -q 82 -resize 480 0 assets/austin-lord.png -o assets/img/cases/lord-studio-480.webp
cwebp -quiet -q 82 -resize 960 0 assets/austin-lord.png -o assets/img/cases/lord-studio-960.webp
```

Repeat with the mapped source and slug for all seven cases.

- [ ] **Step 4: Generate AVIF variants**

Use `ffmpeg` with SVT-AV1. Example commands for Lord Studio:

```bash
ffmpeg -y -i assets/austin-lord.png -vf 'scale=480:-2' -frames:v 1 -c:v libsvtav1 -crf 34 -preset 8 -pix_fmt yuv420p assets/img/cases/lord-studio-480.avif
ffmpeg -y -i assets/austin-lord.png -vf 'scale=960:-2' -frames:v 1 -c:v libsvtav1 -crf 34 -preset 8 -pix_fmt yuv420p assets/img/cases/lord-studio-960.avif
```

Repeat with the mapped source and slug for all seven cases.

- [ ] **Step 5: Run image QA and inspect the largest outputs**

Run: `node scripts/qa-case-images.mjs && du -h assets/img/cases/* | sort -h | tail -12`  
Expected: PASS; every optimized source is smaller than its original and the largest variants remain proportionate to a 960-pixel rendering.

- [ ] **Step 6: Commit the optimized assets**

```bash
git add assets/img/cases scripts/qa-case-images.mjs
git commit -m "perf(cases): add responsive case imagery"
```

---

### Task 5: Shared Case System and West Bay Reference Page

**Files:**
- Create: `assets/css/case-study.css`
- Create: `scripts/qa-case-studies.mjs`
- Modify: `results/west-bay-pools/index.html:18-296`
- Modify: `scripts/qa-routes.sh`

**Interfaces:**
- Produces: shared classes `.case-page`, `.case-intro`, `.case-deck`, `.case-meta`, `.case-stage`, `.case-outcomes`, `.case-context`, `.case-chapter`, `.case-evidence`, `.case-quote`, and `.case-next`.
- Produces: `data-case="west-bay-pools"` on the reference page and the equivalent slug on every later case.
- Produces: `[data-dock-trigger]` after the outcome band.
- Produces: a reference structure the remaining six pages follow.

- [ ] **Step 1: Write the failing West Bay semantic contract**

Create `scripts/qa-case-studies.mjs` and initially validate West Bay. Assert:

```js
for (const token of [
  '/assets/css/case-study.css', 'class="case-page"', 'class="case-intro"',
  'class="case-deck"', 'class="case-outcomes"', 'data-dock-trigger',
  'class="case-context"', 'class="case-evidence"', 'class="case-quote"',
  'class="case-next"', 'data-case="west-bay-pools"', '<picture class="case-picture">'
]) assert.ok(html.includes(token), `West Bay missing ${token}`);
```

Parse every `.sx-casenav a[href^="#"]` target and assert a matching `id` exists. Assert one `h1`, no `.header-cta` in the header, and both AVIF and WebP source sets.

- [ ] **Step 2: Run the case contract and verify it fails**

Run: `node scripts/qa-case-studies.mjs`  
Expected: FAIL on the missing shared stylesheet.

- [ ] **Step 3: Create the shared case stylesheet**

Implement the component classes with these anchor values:

```css
.case-page { background: var(--ink-950); }
.case-intro { padding: calc(var(--header-h) + clamp(24px, 4vw, 56px)) 0 clamp(28px, 4vw, 52px); border-bottom: 1px solid var(--border-subtle); }
.case-intro-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(190px, .5fr); gap: clamp(28px, 6vw, 88px); align-items: end; }
.case-intro h1 { margin: 12px 0 0; font: 400 clamp(3.25rem, 8vw, 7.5rem)/.9 var(--font-display); letter-spacing: .005em; text-transform: uppercase; }
.case-deck { margin: clamp(18px, 2.8vw, 34px) 0 0; max-width: 38ch; font: 300 clamp(1.45rem, 3vw, 2.75rem)/1.12 var(--font-sans); color: var(--text-muted); }
.case-outcomes { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(16px, 2.4vw, 30px); }
.case-context { display: grid; grid-template-columns: minmax(240px, .65fr) minmax(0, 1.35fr); gap: clamp(28px, 5vw, 72px); }
.case-stage,
.case-chapter { padding: clamp(52px, 7vw, 108px) var(--page-gutter); scroll-margin-top: 116px; }
.case-evidence { background: var(--ink-900); }
@media (max-width: 760px) {
  .case-intro-grid, .case-context { grid-template-columns: 1fr; }
  .case-outcomes { grid-template-columns: 1fr 1fr; }
  .case-intro h1 { font-size: clamp(2.75rem, 15vw, 5rem); }
}
@media (max-width: 460px) {
  .case-outcomes { grid-template-columns: 1fr; }
}
```

Add mobile edge-fade treatment to `.sx-casenav` without disabling horizontal scrolling.

- [ ] **Step 4: Rebuild the West Bay opening hierarchy**

Add the case stylesheet after `enhance.css`. Replace the current small case hero with:

```html
<main id="main-content" class="case-page" data-case="west-bay-pools" tabindex="-1">
  <header class="case-intro">
    <div class="shell case-intro-grid">
      <div>
        <p class="eyebrow accent"><a href="/results/">Results</a> / Case study</p>
        <h1>West Bay Pools</h1>
        <p class="case-deck">A pool builder with real demand, and deals quietly dying in the CRM. <strong>$2.2M became $3.5M in 90 days, the biggest year in company history, and 2026 is tracking toward $5M.</strong></p>
      </div>
      <dl class="case-meta">
        <div><dt>Engagement</dt><dd>Fractional Executive</dd></div>
        <div><dt>Period</dt><dd>May 2025 to present</dd></div>
        <div><dt>Location</dt><dd>Hilton Head, South Carolina</dd></div>
      </dl>
    </div>
  </header>
```

Move `id="overview"` to the intro or first chapter, retain all approved deck copy, and remove the duplicate featured-case kicker.

- [ ] **Step 5: Apply the spine classes without replacing evidence content**

Apply exact roles:

- Current number band: `class="case-outcomes" id="record" data-dock-trigger`.
- Current portrait and ledger wrapper: `class="case-context"`.
- Current system inventory and agent selector wrapper: `class="case-chapter" id="build"`.
- Current chart grid: `class="case-evidence" id="evidence"`.
- Current closing testimony wrapper: `class="case-quote" id="words"`.
- Closing source area: add `class="case-close"` and a `.case-next` link to `/results/bmi-imaging/`.

Retain the existing quote JSON, agent JSON, chart values, accordion content, and source note verbatim.

- [ ] **Step 6: Replace the West Bay image with a picture element**

```html
<picture class="case-picture">
  <source type="image/avif" srcset="/assets/img/cases/west-bay-pools-480.avif 480w, /assets/img/cases/west-bay-pools-960.avif 960w" sizes="(max-width: 760px) 100vw, 34vw">
  <source type="image/webp" srcset="/assets/img/cases/west-bay-pools-480.webp 480w, /assets/img/cases/west-bay-pools-960.webp 960w" sizes="(max-width: 760px) 100vw, 34vw">
  <img src="/assets/jonathon-dunford.png" alt="Jonathon Dunford, owner of West Bay Pools, seated portrait" loading="lazy" decoding="async" width="1170" height="1755">
</picture>
```

- [ ] **Step 7: Gate the case contract and run QA**

Add `node scripts/qa-case-studies.mjs || fail=1` and `node scripts/qa-case-images.mjs || fail=1` to `scripts/qa-routes.sh`.

Run: `node scripts/qa-case-studies.mjs && scripts/qa-routes.sh 8202`  
Expected: PASS for the West Bay reference and all existing route rules.

- [ ] **Step 8: Commit the reference page**

```bash
git add assets/css/case-study.css results/west-bay-pools/index.html scripts/qa-case-studies.mjs scripts/qa-routes.sh
git commit -m "feat(cases): establish editorial evidence spine"
```

---

### Task 6: Roll Out the Spine to BMI, Abundant Mines, and Honey Rock

**Files:**
- Modify: `results/bmi-imaging/index.html`
- Modify: `results/abundant-mines/index.html`
- Modify: `results/honey-rock/index.html`
- Modify: `scripts/qa-case-studies.mjs`

**Interfaces:**
- Consumes: the shared case classes and picture contract from Task 5.
- Produces: three quantitative cases with retained funnels, charts, inventories, and quote data.

- [ ] **Step 1: Expand the failing case list**

Add these paths to the case contract:

```js
const cases = [
  'results/west-bay-pools/index.html',
  'results/bmi-imaging/index.html',
  'results/abundant-mines/index.html',
  'results/honey-rock/index.html'
];
```

Apply the same stylesheet, hierarchy, anchor, dock trigger, picture source, source-note, and next-case assertions to all four files.

- [ ] **Step 2: Run the case contract and verify three failures**

Run: `node scripts/qa-case-studies.mjs`  
Expected: FAIL for BMI, Abundant Mines, and Honey Rock.

- [ ] **Step 3: Reformat BMI Imaging Systems**

Use:

- Engagement: `Fractional CRO/CMO`.
- Period: `2026, month 8 of 12`.
- Existing company location from the current story ledger when present.
- The current 150%, +$555K, $6.15M, and 80 outcome band.
- `data-case="bmi-imaging"` on the main element.
- The current build inventory as `#build`.
- The current quota and rep-performance visuals as `#evidence`.
- Picture sources `/assets/img/cases/bmi-imaging-{480,960}.{avif,webp}` with fallback dimensions `1537` by `1023`.
- Previous case: West Bay Pools. Next case: Abundant Mines.

- [ ] **Step 4: Reformat Abundant Mines**

Use:

- Engagement: `Fractional CMO`.
- Period: `2025, four months`.
- The current 4.6x, 21x, 2.1x, and $370K outcomes.
- `data-case="abundant-mines"` on the main element.
- The existing portrait-led company context.
- The current growth trajectory and record-month evidence.
- Picture sources `/assets/img/cases/abundant-mines-{480,960}.{avif,webp}` with fallback dimensions `1537` by `1023`.
- Previous case: BMI Imaging Systems. Next case: Glass Therapy and Sublimity Advertising.

- [ ] **Step 5: Reformat Honey Rock Media**

Use:

- Engagement: `Private 1:1 Advisory`.
- Period: `2026`.
- The current 3.5x, $28,224, $45,000, and first-vacation outcomes.
- `data-case="honey-rock"` on the main element.
- The owner-capacity story before the cumulative revenue chart.
- The current team and operating-model evidence.
- Picture sources `/assets/img/cases/honey-rock-{480,960}.{avif,webp}` with fallback dimensions `1254` by `1254`.
- Previous case: Glass Therapy and Sublimity Advertising. Next case: Lord Studio.

Do not change any numeric value, quote, source attribution, or chart point.

- [ ] **Step 6: Run case and route QA**

Run: `node scripts/qa-case-studies.mjs && scripts/qa-routes.sh 8203`  
Expected: PASS for the four migrated cases and all routes.

- [ ] **Step 7: Commit the quantitative cases**

```bash
git add results/bmi-imaging/index.html results/abundant-mines/index.html results/honey-rock/index.html scripts/qa-case-studies.mjs
git commit -m "feat(cases): refine quantitative evidence stories"
```

---

### Task 7: Roll Out the Spine to Glass Therapy, Lord Studio, and Paychex

**Files:**
- Modify: `results/glass-therapy/index.html`
- Modify: `results/lord-studio/index.html`
- Modify: `results/paychex/index.html`
- Modify: `scripts/qa-case-studies.mjs`

**Interfaces:**
- Consumes: the shared case classes and picture contract from Task 5.
- Produces: the complete seven-case spine without fabricating missing dashboard evidence.

- [ ] **Step 1: Expand the failing contract to all seven pages**

Add Glass Therapy, Lord Studio, and Paychex to the `cases` array. Add a case-specific assertion that Lord Studio may omit `.case-evidence` but must retain its credibility band and `.case-context`.

- [ ] **Step 2: Run the case contract and verify three failures**

Run: `node scripts/qa-case-studies.mjs`  
Expected: FAIL for the three unmigrated pages.

- [ ] **Step 3: Reformat Glass Therapy and Sublimity Advertising**

Use:

- Engagement: `Private 1:1 Advisory`.
- Period: `2025 to 2026`.
- Clarksville, Tennessee from the current ledger.
- The approved transformation deck and comparative growth evidence.
- `data-case="glass-therapy"` on the main element.
- The current cumulative sales SVG and testimony carousel.
- Picture sources `/assets/img/cases/glass-therapy-{480,960}.{avif,webp}` with fallback dimensions `1080` by `1080`.
- Previous case: Abundant Mines. Next case: Honey Rock Media.

Do not invent a four-stat band. Use the approved transformation markers already present when the case has fewer defensible headline numbers.

- [ ] **Step 4: Reformat Lord Studio as an editorial case**

Use:

- Engagement: `Private 1:1 Advisory`.
- Period: `2026`.
- Nashville, Tennessee from the current story copy.
- The existing Leibovitz, Donald Miller, Daily Wire, and 12+ years credibility band.
- `data-case="lord-studio"` on the main element.
- The positioning narrative as the main evidence chapter.
- No generic revenue chart or fabricated dashboard module.
- Picture sources `/assets/img/cases/lord-studio-{480,960}.{avif,webp}` with fallback dimensions `2500` by `3749`.
- Previous case: Honey Rock Media. Next case: Paychex.

- [ ] **Step 5: Reformat Paychex**

Use:

- Engagement: `Fortune 500 / Product Marketing`.
- No invented period or location when the current record does not state one.
- The current 45 years, +215%, +39.6%, and $25M outcomes.
- `data-case="paychex"` on the main element.
- The acquisition-brand and portfolio context before the evidence panels.
- Existing historical lead-generation evidence and quote provenance.
- Picture sources `/assets/img/cases/paychex-{480,960}.{avif,webp}` with fallback dimensions `1920` by `1080`.
- Previous case: Lord Studio. Next case: West Bay Pools, labeled `Return to the first case`.

- [ ] **Step 6: Run all case and route QA**

Run: `node scripts/qa-case-studies.mjs && scripts/qa-routes.sh 8204`  
Expected: PASS across all seven case pages and 29 routes.

- [ ] **Step 7: Commit the remaining cases**

```bash
git add results/glass-therapy/index.html results/lord-studio/index.html results/paychex/index.html scripts/qa-case-studies.mjs
git commit -m "feat(cases): complete the editorial case system"
```

---

### Task 8: Case Interaction Accessibility and Measurement

**Files:**
- Modify: `assets/js/enhance.js:76-91`
- Modify: `assets/js/case-widgets.js`
- Modify: `assets/css/case-study.css`
- Modify: `scripts/qa-case-studies.mjs`

**Interfaces:**
- Consumes: `.sx-casenav`, quote, accordion, and agent selectors from the seven migrated cases.
- Produces: `nc:experience` details `{ event: 'case_chapter' | 'case_evidence', route, caseId, action }`.

- [ ] **Step 1: Add failing interaction contracts**

Assert source contains:

```js
for (const token of [
  "event: 'case_chapter'", "event: 'case_evidence'",
  "setAttribute('aria-current', 'location')",
  "scrollIntoView({ block: 'nearest', inline: 'center'",
  "setAttribute('aria-selected'",
  "setAttribute('aria-controls'"
]) assert.ok(combinedSource.includes(token), `missing ${token}`);
```

Also assert every quote control has an accessible name, every agent tab has `role="tab"`, and every accordion panel receives an ID referenced by its button.

- [ ] **Step 2: Run the contract and verify it fails**

Run: `node scripts/qa-case-studies.mjs`  
Expected: FAIL on missing active-state and event contracts.

- [ ] **Step 3: Improve chapter navigation behavior**

In `enhance.js`, update `spy()` so the active link:

- Receives `.on` and `aria-current="location"`.
- Removes `aria-current` from inactive links.
- Scrolls to the horizontal center only when the active item is outside the visible nav row.
- Emits `case_chapter` only when the active target changes, not on every scroll frame.

- [ ] **Step 4: Improve case widgets**

In `case-widgets.js`:

- Give quote output a polite live region without announcing decorative controls.
- Retain a stable minimum height based on the tallest quote measured at boot and resize.
- Assign accordion button `aria-controls` and panel IDs, while retaining one-open-at-a-time behavior.
- Give agent tabs `role="tab"`, `aria-selected`, `tabindex`, ArrowLeft, ArrowRight, Home, and End keyboard behavior.
- Emit `case_evidence` with actions `quote_previous`, `quote_next`, `accordion_open`, and `agent_select`.

Dispatch measurement without a provider:

```js
window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
  event: 'case_evidence',
  route: window.location.pathname,
  caseId: document.querySelector('.case-page')?.getAttribute('data-case') || '',
  action: action
}}));
```

- [ ] **Step 5: Add focus, touch-target, and stable-region CSS**

Use `:focus-visible`, minimum 44-pixel controls, and `.case-quote-output` sizing in `case-study.css`. Do not add autoplay or transition content horizontally under reduced motion.

- [ ] **Step 6: Run focused QA**

Run: `node scripts/qa-case-studies.mjs && node scripts/qa-strategic-lens.mjs`  
Expected: PASS for all active states, keyboard source contracts, and Lens behavior.

- [ ] **Step 7: Commit interaction polish**

```bash
git add assets/js/enhance.js assets/js/case-widgets.js assets/css/case-study.css scripts/qa-case-studies.mjs
git commit -m "feat(cases): polish evidence interactions and accessibility"
```

---

### Task 9: Full Regression and Visual Verification

**Files:**
- Modify: `scripts/qa-routes.sh` only if a missing regression is discovered.
- Modify: implementation files only for defects reproduced during this task.

**Interfaces:**
- Consumes: all prior task outputs.
- Produces: a verified implementation ready for production review.

- [ ] **Step 1: Run static contracts**

Run:

```bash
node scripts/qa-conversion-dock.mjs
node scripts/qa-case-images.mjs
node scripts/qa-case-studies.mjs
node scripts/qa-strategic-lens.mjs
```

Expected: all scripts exit 0.

- [ ] **Step 2: Run complete route QA**

Run: `scripts/qa-routes.sh 8205`  
Expected: `RESULT: PASS` across all 29 routes.

- [ ] **Step 3: Start a local server and verify the dock route matrix**

Run: `python3 -m http.server 8206`.

In a controlled browser, verify:

- `/` has no header booking link, shows no dock on the opening viewport, then expands a discovery dock after its trigger.
- Discovery action opens Strategic Lens, Escape closes it, and focus returns to the dock action.
- `/results/west-bay-pools/` expands the case message and uses the Calendly destination without navigating during the test.
- `/fractional-executive/` expands the offer message.
- `/contact/` and `/privacy-policy/` never create a dock.
- Dismissal persists when navigating to another eligible route in the same session.
- The dock suppresses while the menu, Lens, and footer are active.

- [ ] **Step 4: Verify responsive case presentation**

At 1440 by 1000, 1024 by 768, 390 by 844, and a 1440 by 650 short-height viewport, inspect all seven case pages for:

- Client identity, transformation, and outcomes without the former empty opening interval.
- No horizontal page overflow.
- Discoverable horizontal chapter navigation on mobile.
- Active chapter remains visible.
- No dock overlap with charts, quote controls, agent tabs, or final lines of text.
- Correct responsive image source selection.
- Existing evidence visualizations retain their values and proportions.

- [ ] **Step 5: Verify keyboard and reduced-motion behavior**

Use keyboard only to operate menu, dock dismissal, Strategic Lens, chapter navigation, quote controls, accordions, and West Bay agent tabs. Emulate reduced motion and verify no dock travel, count-up animation, marquee travel, or evidence transition that obscures state.

- [ ] **Step 6: Inspect console and network behavior**

Confirm zero new console errors. Verify no analytics request is sent when `nc:experience` events fire. Confirm mobile case requests choose an optimized 480 or 960 source instead of the multi-megabyte original when the browser supports AVIF or WebP.

- [ ] **Step 7: Fix only reproduced defects and rerun the smallest failing gate**

Use `apply_patch` for each defect. Rerun the focused contract first, then `scripts/qa-routes.sh 8207` after all focused checks pass.

- [ ] **Step 8: Commit verification fixes**

```bash
git add assets/css/enhance.css assets/css/case-study.css assets/js/conversion-dock.js assets/js/enhance.js assets/js/menu.js assets/js/case-widgets.js scripts/qa-routes.sh scripts/qa-conversion-dock.mjs scripts/qa-case-images.mjs scripts/qa-case-studies.mjs results/west-bay-pools/index.html results/bmi-imaging/index.html results/abundant-mines/index.html results/glass-therapy/index.html results/honey-rock/index.html results/lord-studio/index.html results/paychex/index.html
git commit -m "fix(qa): complete dock and case-study verification"
```

If verification produces no code changes, do not create an empty commit.

---

## Completion Checklist

- [ ] No permanent header `Book a call` remains on any standard route.
- [ ] Exactly one adaptive dock appears on eligible routes after meaningful engagement.
- [ ] Discovery, case, offer, suppressed, and unknown route behavior matches the approved matrix.
- [ ] The dock coordinates with menu, Lens, footer, dismissal, safe areas, and reduced motion.
- [ ] All seven case pages use the editorial evidence spine.
- [ ] All owner-attested outcomes, evidence, quotes, and source notes remain unchanged.
- [ ] Lord Studio remains editorial and receives no invented dashboard evidence.
- [ ] All case images offer responsive AVIF and WebP sources.
- [ ] Case interactions work with pointer and keyboard input.
- [ ] Vendor-neutral events fire without transmitting visitor data.
- [ ] All static, route, browser, accessibility, and responsive checks pass.
