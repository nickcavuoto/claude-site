# Utility Routes and Final QA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn legal, Accessibility, and 404 routes into compact, highly usable utility experiences, complete the internal fixture, and close the redesign with evidence-backed whole-site verification.

**Architecture:** Legal routes share a CSS-only reading-desk structure with a native collapsible contents element. Accessibility adds a prominent normal-link reporting path. The 404 is a static intent route map. The internal fixture and executable QA become the final source of truth, with no utility-route JavaScript or decorative motion.

**Tech Stack:** Static HTML, shared section CSS, one utility stylesheet, native `<details>`, Node.js static contracts, shell route QA, browser-rendered verification.

## Global Constraints

- Execute this plan only after the other five child plans pass and their rendered slices are approved.
- Preserve every word of approved legal and accessibility body copy. Section IDs, wrappers, and duplicated contents labels may change.
- Privacy, Terms, Disclaimer, Accessibility, 404, and the design-system fixture receive no conversion dock.
- Legal and Accessibility routes use no cinematic hero, decorative reveal, marquee, chart, selector, or utility-route interaction module.
- Contents navigation uses normal anchors, remains complete without JavaScript, and never hides the legal document.
- The 404 route finder uses four normal links and performs no redirect, search simulation, or personalization.
- The internal fixture remains `noindex, nofollow` and absent from `sitemap.xml`.
- Do not push, merge, or deploy the release candidate without a separate explicit owner instruction.

---

## File structure

**Create:**

- `assets/css/utility.css`: compact mast, legal reading desk, native contents rail, accessibility action, and 404 route finder.
- `scripts/qa-utilities.mjs`: legal-copy, contents, utility-route, fixture, and no-dock contracts.
- `docs/qa/2026-08-10-sitewide-section-elevation.md`: final rendered verification record.

**Modify:**

- `privacy-policy/index.html`
- `terms/index.html`
- `disclaimer/index.html`
- `accessibility/index.html`
- `404.html`
- `design-system/index.html`
- `scripts/qa-routes.sh`

## Static utility contract

```html
<header class="nc-utility-mast">
  <p class="t-eyebrow">Legal</p>
  <h1>Document title</h1>
  <p>Existing purpose statement.</p>
  <p class="nc-utility-mast__updated">Last updated: <time datetime="2026-08">August 2026</time></p>
</header>
<div class="nc-reading-desk" data-legal-reading-desk>
  <details class="nc-reading-desk__toc" open>
    <summary>On this page</summary>
    <nav aria-label="Document contents"></nav>
  </details>
  <article class="leg nc-reading-desk__document" data-legal-document></article>
</div>
```

The document article contains the unchanged approved body. Related-policy and reporting actions sit outside `[data-legal-document]` so the legal-copy lock remains exact.

---

### Task 1: Create the shared compact legal reading desk

**Files:**

- Create: `assets/css/utility.css`
- Create: `scripts/qa-utilities.mjs`
- Modify: `privacy-policy/index.html`
- Modify: `terms/index.html`
- Modify: `disclaimer/index.html`
- Modify: `scripts/qa-routes.sh`

**Interfaces:**

- Produces: `.nc-utility-mast`, `[data-legal-reading-desk]`, native `.nc-reading-desk__toc`, and `[data-legal-document]`.
- Preserves: normalized legal-document text with the approved SHA-256 values below.

The hashes were calculated from each current `.leg` body after excluding the `Legal` eyebrow and `Last updated` line, because those two existing strings move into the compact mast.

- [ ] **Step 1: Write the failing legal-copy and reading-desk tests**

Create `scripts/qa-utilities.mjs`:

```js
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';

const read = path => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const legalFiles = {
  'privacy-policy/index.html': 'cc2f5188fde31ec51dd3cd2623b4271d49b2f42cff74e651745899c246633470',
  'terms/index.html': '49d7aaf935d7fcfed520a6b9a62815db5140eafe69789d3f0b8b6fd7b4f6b576',
  'disclaimer/index.html': 'a064355be465a17fbac876ae2649789b238822a67e4230127fc7590e7e3e9be1'
};

function documentText(html) {
  const match = html.match(/<article[^>]*data-legal-document[^>]*>([\s\S]*?)<\/article>/);
  assert.ok(match, 'legal document article missing');
  return match[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function ids(html) {
  return Array.from(html.matchAll(/\sid="([^"]+)"/g), match => match[1]);
}

for (const [file, expectedHash] of Object.entries(legalFiles)) {
  const html = read(file);
  assert.match(html, /class="[^"]*nc-utility-mast/);
  assert.match(html, /data-legal-reading-desk/);
  assert.match(html, /<details[^>]*class="[^"]*nc-reading-desk__toc[^"]*"[^>]*open/);
  assert.match(html, /<nav aria-label="Document contents">/);
  assert.doesNotMatch(html, /class="[^"]*cine-hero/);
  assert.doesNotMatch(html, /data-reveal/);
  assert.equal(new Set(ids(html)).size, ids(html).length, `${file} has duplicate IDs`);
  assert.equal(crypto.createHash('sha256').update(documentText(html)).digest('hex'), expectedHash, `${file} legal copy changed`);
  const headingIds = Array.from(html.matchAll(/<h2 id="([^"]+)"/g), match => match[1]);
  assert.ok(headingIds.length >= 4, `${file} needs anchored sections`);
  headingIds.forEach(id => assert.match(html, new RegExp(`href="#${id}"`)));
}
```

- [ ] **Step 2: Run QA and verify the new structure is absent**

```bash
node scripts/qa-utilities.mjs
```

Expected: failure because compact masts, anchored contents, and legal document articles do not exist.

- [ ] **Step 3: Implement the shared utility stylesheet**

Create `assets/css/utility.css`:

```css
.nc-utility-mast {
  padding: calc(var(--header-h) + var(--space-48)) var(--page-gutter) var(--space-48);
  border-bottom: 1px solid var(--border-subtle);
  background: var(--ink-950);
}
.nc-utility-mast > * { max-width: var(--container-content); margin-inline: auto; }
.nc-utility-mast h1 { max-width: 24ch; margin-block: var(--space-16) 0; }
.nc-utility-mast__updated { color: var(--text-muted); margin-block: var(--space-16) 0; }
.nc-reading-desk {
  max-width: var(--container-content);
  margin-inline: auto;
  padding: var(--space-64) var(--page-gutter) var(--space-128);
  display: grid;
  grid-template-columns: minmax(12rem, .32fr) minmax(0, 1fr);
  gap: clamp(var(--space-32), 6vw, var(--space-80));
}
.nc-reading-desk__toc { align-self: start; position: sticky; top: calc(var(--header-h) + var(--space-16)); }
.nc-reading-desk__toc summary { display: none; }
.nc-reading-desk__toc nav { display: grid; gap: var(--space-4); }
.nc-reading-desk__toc a { display: flex; align-items: center; min-height: 44px; color: var(--text-muted); }
.nc-reading-desk__document { min-width: 0; max-width: 68ch; }
.nc-reading-desk__document :is(h2, h3)[id] { scroll-margin-top: calc(var(--header-h) + var(--space-24)); }
.nc-related-policies { border-top: 1px solid var(--border-subtle); padding-top: var(--space-32); }

@media (max-width: 48rem) {
  .nc-reading-desk { grid-template-columns: 1fr; padding-top: var(--space-32); }
  .nc-reading-desk__toc { position: static; }
  .nc-reading-desk__toc summary { display: flex; align-items: center; min-height: 44px; cursor: pointer; }
  .nc-reading-desk__toc:not([open]) > nav { display: none; }
  .nc-reading-desk__toc[open] > nav { display: grid; }
}

@media (prefers-reduced-motion: reduce) {
  .nc-reading-desk { scroll-behavior: auto; }
}
```

Use existing type roles from `foundations.css`; do not define new font families or weights.

- [ ] **Step 4: Recompose Privacy, Terms, and Disclaimer**

For each route:

- Replace `.cine-hero` with the compact mast while preserving the current title, purpose statement, and last-updated value.
- Keep one `h1`.
- Retain `.leg` on the new `<article data-legal-document>` and preserve its normalized text byte-for-byte after tag removal.
- Add stable kebab-case IDs to every `h2`.
- Add one matching normal anchor in the contents nav for every `h2`.
- Add related links to the other policies and Accessibility after the locked document article.
- Load `utility.css`; retain shared menu and footer behavior; remove route-specific reveal behavior.

- [ ] **Step 5: Verify copy, keyboard anchors, and narrow layout**

```bash
node scripts/qa-utilities.mjs
scripts/qa-routes.sh 8291
```

At 1440 by 1000, confirm the contents rail remains beside the document. At 390 by 844 and 320 by 740, collapse and expand the native contents element, follow every anchor, and confirm focused headings are not obscured by the header. Disable CSS and confirm document order remains mast, contents, body, related policies.

- [ ] **Step 6: Commit the legal reading desk**

```bash
git add assets/css/utility.css privacy-policy/index.html terms/index.html disclaimer/index.html scripts/qa-utilities.mjs scripts/qa-routes.sh
git commit -m "feat(legal): add the compact reading desk"
```

---

### Task 2: Give Accessibility a prominent barrier-reporting path

**Files:**

- Modify: `accessibility/index.html`
- Modify: `assets/css/utility.css`
- Modify: `scripts/qa-utilities.mjs`

**Interfaces:**

- Produces: the shared legal reading desk plus `[data-barrier-report]` linking to `/contact/?intent=general`.
- Preserves: normalized accessibility document hash `09d700c340b99557237ed9a9edaea2803fb565936b73b8924fd2d46527e11fcd`.

- [ ] **Step 1: Add the failing Accessibility contract**

```js
const accessibility = read('accessibility/index.html');
assert.match(accessibility, /data-legal-reading-desk/);
assert.match(accessibility, /data-barrier-report/);
assert.match(accessibility, /href="\/contact\/\?intent=general"/);
assert.match(accessibility, />Report an accessibility barrier</);
assert.doesNotMatch(accessibility, /class="[^"]*cine-hero/);
assert.doesNotMatch(accessibility, /data-reveal/);
assert.equal(
  crypto.createHash('sha256').update(documentText(accessibility)).digest('hex'),
  '09d700c340b99557237ed9a9edaea2803fb565936b73b8924fd2d46527e11fcd'
);
```

- [ ] **Step 2: Run QA and verify failure**

```bash
node scripts/qa-utilities.mjs
```

- [ ] **Step 3: Apply the reading desk and reporting action**

Use the same compact mast, native contents, anchored sections, and related-policy close. Keep the four current body sections and their text unchanged inside `[data-legal-document]`. After the locked article, add a prominent action panel with:

```html
<aside class="nc-barrier-report" data-barrier-report aria-labelledby="barrier-report-title">
  <h2 id="barrier-report-title">Found a barrier?</h2>
  <p>Tell us the page and, if possible, the assistive technology you were using.</p>
  <a class="button button--primary" href="/contact/?intent=general">Report an accessibility barrier</a>
</aside>
```

The action is a normal link, not a modal, mailto link, or embedded form. It inherits the Contact route's general emphasis and remains usable if route-context enhancement fails.

- [ ] **Step 4: Verify the reporting route and assistive behavior**

```bash
node scripts/qa-utilities.mjs
node scripts/qa-core-journey.mjs
scripts/qa-routes.sh 8292
```

Review keyboard order, visible focus, anchor focus, native contents announcement, 200 percent zoom, reduced motion, high contrast, and the destination Contact state with and without JavaScript.

- [ ] **Step 5: Commit Accessibility**

```bash
git add accessibility/index.html assets/css/utility.css scripts/qa-utilities.mjs
git commit -m "feat(accessibility): clarify barrier reporting"
```

---

### Task 3: Replace scattered 404 recovery with a four-path route finder

**Files:**

- Modify: `404.html`
- Modify: `assets/css/utility.css`
- Modify: `scripts/qa-utilities.mjs`

**Interfaces:**

- Produces: `[data-route-finder="404"]` containing exactly four intent links.
- Consumes: shared `.nc-route-map` pattern and utility mast styling.

- [ ] **Step 1: Add the failing 404 route contract**

```js
const notFound = read('404.html');
assert.match(notFound, /data-route-finder="404"/);
assert.equal((notFound.match(/data-route-finder-link/g) || []).length, 4);
for (const href of ['/work-with-nick/', '/results/', '/about/', '/contact/']) {
  assert.match(notFound, new RegExp(`href="${href}"`));
}
assert.match(notFound, /I need a clearer next move\./);
assert.match(notFound, /I want to see evidence\./);
assert.match(notFound, /I want to understand Nick\./);
assert.match(notFound, /I need to reach the team\./);
assert.doesNotMatch(notFound, /data-search|location\.replace|location\.assign/);
assert.doesNotMatch(notFound, /class="[^"]*cine-hero/);
```

- [ ] **Step 2: Run QA and verify the route finder is absent**

```bash
node scripts/qa-utilities.mjs
```

- [ ] **Step 3: Build the static recovery composition**

Preserve the current `This page moved, or it never existed` voice and its supporting sentence in a compact utility mast. Replace the current button cluster and scattered links with:

```html
<nav class="nc-route-map nc-404-finder" data-route-finder="404" aria-label="Choose where to go next">
  <a data-route-finder-link href="/work-with-nick/"><span>01</span><strong>I need a clearer next move.</strong></a>
  <a data-route-finder-link href="/results/"><span>02</span><strong>I want to see evidence.</strong></a>
  <a data-route-finder-link href="/about/"><span>03</span><strong>I want to understand Nick.</strong></a>
  <a data-route-finder-link href="/contact/"><span>04</span><strong>I need to reach the team.</strong></a>
</nav>
```

Give each link a short existing destination label or description, but do not add a search field or guess where the visitor meant to go.

- [ ] **Step 4: Verify recovery and failure-closed dock behavior**

```bash
node scripts/qa-utilities.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-conversion-dock.mjs
scripts/qa-routes.sh 8293
```

Activate each link by keyboard and pointer. Confirm 320px reading order, 44px targets, no horizontal overflow, no dock at any scroll depth, and no page-origin console warning or error.

- [ ] **Step 5: Commit 404**

```bash
git add 404.html assets/css/utility.css scripts/qa-utilities.mjs
git commit -m "feat(404): add the intent route finder"
```

---

### Task 4: Complete the internal design-system fixture

**Files:**

- Modify: `design-system/index.html`
- Modify: `scripts/qa-utilities.mjs`

**Interfaces:**

- Produces: one fixture example for every reusable theme, shared state, evidence frame, form state, viewport note, and fallback mode.

- [ ] **Step 1: Add failing fixture coverage tests**

```js
const fixture = read('design-system/index.html');
assert.match(fixture, /<meta name="robots" content="noindex, nofollow">/);
for (const theme of ['chapter', 'ledger', 'comparison', 'instrument', 'pause', 'route-map', 'reading-desk', 'sequence']) {
  assert.match(fixture, new RegExp(`data-fixture-theme="${theme}"`));
}
for (const state of ['default', 'hover', 'focus', 'selected', 'disabled', 'loading', 'error', 'success']) {
  assert.match(fixture, new RegExp(`data-fixture-state="${state}"`));
}
for (const mode of ['wide', 'tablet', 'narrow', 'reduced-motion', 'no-javascript']) {
  assert.match(fixture, new RegExp(`data-fixture-mode="${mode}"`));
}
assert.match(fixture, /data-fixture-evidence/);
assert.match(fixture, /Unit/);
assert.match(fixture, /Baseline/);
assert.match(fixture, /Period/);
assert.match(fixture, /Source/);
assert.doesNotMatch(fixture, /src="\/assets\/js\/conversion-dock\.js"/);
```

- [ ] **Step 2: Run QA and verify missing fixture states**

```bash
node scripts/qa-utilities.mjs
```

- [ ] **Step 3: Consolidate the approved fixture examples**

Retain current color, type, spacing, surface, control, and field examples. Add or normalize one real-content example for:

1. Editorial chapter.
2. Evidence ledger.
3. Decision comparison.
4. Interactive instrument with visible fallback.
5. Quiet pause.
6. Route map.
7. Reading desk.
8. Process sequence.

Add explicit default, documented hover, focusable, selected, disabled, loading, error, and success states. Add an evidence frame with unit, baseline, period, source, and context. Add concise notes and CSS containment examples for wide, tablet, narrow, reduced-motion, and no-JavaScript modes. Use approved site phrases rather than specimen filler.

The fixture may load `section-patterns.css`, `instruments.css`, `forms.css`, and `utility.css`. It must not load the global menu, reveal, route-context, Strategic Lens, or conversion dock scripts.

- [ ] **Step 4: Verify fixture isolation and responsive states**

```bash
node scripts/qa-section-foundations.mjs
node scripts/qa-utilities.mjs
scripts/qa-routes.sh 8294
```

Review the fixture at 1440, 768, 390, and 320 CSS pixels, with reduced motion and JavaScript disabled. Confirm every example remains contained, no example changes the global document state, and the fixture remains absent from `sitemap.xml`.

- [ ] **Step 5: Commit the completed fixture**

```bash
git add design-system/index.html scripts/qa-utilities.mjs
git commit -m "docs(design): complete the experience fixture"
```

---

### Task 5: Run the whole-site release gate and record evidence

**Files:**

- Create: `docs/qa/2026-08-10-sitewide-section-elevation.md`
- Modify: `scripts/qa-utilities.mjs`
- Modify: `scripts/qa-routes.sh`

**Interfaces:**

- Produces: one final executable gate and a review record linked to the exact candidate commit.

- [ ] **Step 1: Complete the utility and cross-route static contract**

Extend `scripts/qa-utilities.mjs` to assert exact utility stylesheet counts, no dock configuration for utility routes, no cinematic utility classes, unchanged legal hashes, contents coverage, unique IDs, 404 link count and destinations, fixture isolation, and no utility-route module script.

- [ ] **Step 2: Invoke utility QA from the route harness**

Add before the final result in `scripts/qa-routes.sh`:

```bash
node scripts/qa-utilities.mjs || fail=1
```

- [ ] **Step 3: Run the complete executable suite**

```bash
node scripts/qa-section-foundations.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-core-journey.mjs
node scripts/qa-offers-forms.mjs
node scripts/qa-results-evidence.mjs
node scripts/qa-public-identity.mjs
node scripts/qa-utilities.mjs
node scripts/qa-strategic-lens.mjs
node scripts/qa-conversion-dock.mjs
node scripts/qa-case-studies.mjs
node scripts/qa-case-images.mjs
node --check assets/js/route-context.js
node --check assets/js/constraint-map.js
node --check assets/js/decision-field.js
node --check assets/js/operating-map.js
node --check assets/js/contact-router.js
node --check assets/js/advisory-constraint-map.js
node --check assets/js/fractional-mandate-map.js
node --check assets/js/emergency-triage.js
node --check assets/js/results-explorer.js
node --check assets/js/case-evidence.js
node --check assets/js/talk-selector.js
node --check assets/js/media-angle-builder.js
node --check assets/js/public-form.js
node --check assets/js/form-stepper.js
scripts/qa-routes.sh 8295
git diff --check
```

Expected: every command exits 0 and the route harness reports `RESULT: PASS` for all 29 production routes plus the isolated design-system fixture.

- [ ] **Step 4: Run the rendered route matrix**

Start a dedicated local origin:

```bash
python3 -m http.server 8296
```

Review every production route at one primary wide or mobile viewport. Review at least one representative from each family at all five sizes: 1440 by 1000, 768 by 1024, 390 by 844, near 320 CSS pixels, and a short-height desktop or landscape mobile viewport.

For every signature C system, test pointer, touch emulation, keyboard, reduced motion, 200 percent zoom, and JavaScript disabled. For every form, test validation, edit, failed request, retained values, busy state, double-submit prevention, successful receipt, and focus destination. For global overlays and dock, test exclusivity, suppression, restoration, dismissal, resize, and browser Back and Forward restoration.

- [ ] **Step 5: Record the exact evidence**

Create `docs/qa/2026-08-10-sitewide-section-elevation.md` with:

- Candidate commit hash and local origin.
- Every command and pass result.
- Route-family viewport matrix.
- Keyboard, screen-reader, reduced-motion, no-JavaScript, 200 percent zoom, and short-viewport observations.
- Form failure and success observations without personal field values.
- Responsive image candidate evidence.
- App-origin console error and warning count.
- Screenshot paths for representative wide and mobile states.
- Any accepted limitation, named precisely without upgrading it to a pass.

- [ ] **Step 6: Inspect the candidate diff and commit the release evidence**

```bash
git status --short
git diff --stat origin/main..HEAD
git log --oneline origin/main..HEAD
git diff --check
```

Confirm only approved section-elevation work is present, then run:

```bash
git add scripts/qa-utilities.mjs scripts/qa-routes.sh docs/qa/2026-08-10-sitewide-section-elevation.md
git commit -m "test(site): verify the section elevation release"
```

- [ ] **Step 7: Stop before publication**

Report the final candidate commit, verification results, evidence document, and any remaining limitation. Do not push, merge to `main`, or deploy until the owner explicitly approves that candidate.
