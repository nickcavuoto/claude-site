# Public Identity Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give About, Speaking, Speaking Inquiry, Second to None, Insights, and Media six distinct editorial identities while adding only the two useful selection systems approved for Speaking and Media.

**Architecture:** Static editorial compositions remain authoritative. Speaking and Media receive route-scoped engines over complete approved HTML records. Speaking Inquiry accepts allowlisted, visible, editable context. Three simple Netlify forms share one resilient progressive-enhancement module, while the stepped inquiry continues to use the shared form system established by the offer plan.

**Tech Stack:** Static HTML, shared section and instrument CSS, shared form CSS, vanilla JavaScript, JSON data islands, Netlify Forms, Node.js `assert` and `vm` contracts, existing route QA.

## Global Constraints

- Complete the foundations, global shell, and offer-form plans first.
- Preserve all existing type families, weights, claims, biographies, talk titles, topic angles, hero identities, and approved route copy.
- About receives no C interaction. Second to None and Insights must not imply published or booked material that does not exist.
- Talk recommendations use only the four approved talk records and explain the deterministic match.
- The media builder recombines only approved topics, angles, formats, and audience labels. It never generates a quote, credential, fact, or appearance.
- All prefilled context is visible, editable, allowlisted, and absent from local storage, cookies, and experience-event payloads.
- Every form remains a normal Netlify form without JavaScript and retains entered values after a failed enhanced submission.
- Every new control has a visible label, 44px minimum target, keyboard parity, reduced-motion behavior, and a complete static fallback.

---

## File structure

**Create:**

- `assets/js/talk-selector.js`: approved talk matching and Speaking-page enhancement.
- `assets/js/media-angle-builder.js`: approved angle assembly, copy feedback, and explicit form handoff.
- `assets/js/public-form.js`: non-stepped Netlify form busy, failure, and success behavior.
- `scripts/qa-public-identity.mjs`: pure-engine, static-content, form, and route contracts.

**Modify:**

- `about/index.html`
- `speaking/index.html`
- `speaking-inquiry/index.html`
- `second-to-none/index.html`
- `insights/index.html`
- `media-inquiries/index.html`
- `assets/css/forms.css`
- `assets/css/instruments.css`
- `assets/js/form-stepper.js`
- `scripts/qa-routes.sh`
- `design-system/index.html`

## Shared records and interfaces

### Talk record

```js
{
  id: 'clarity-is-contagious',
  title: 'Clarity Is Contagious',
  audiences: ['leadership', 'executive-teams'],
  shifts: ['clarity', 'alignment'],
  formats: ['keynote', 'workshop', 'executive-session'],
  reason: 'A company eventually reflects the clarity of the people leading it.',
  href: '/speaking-inquiry/?talk=clarity-is-contagious'
}
```

Pure interface:

```js
matchTalks(records, filters) -> Array<{ record, score, matched, reason }>
```

### Media angle record

```js
{
  id: 'owner-dependence',
  topic: 'business-ownership',
  angle: 'Owner dependence and decision bottlenecks'
}
```

Pure interface:

```js
buildMediaBrief(records, selection) -> {
  id: string,
  topic: string,
  angle: string,
  format: string,
  audience: string,
  text: string
} | null
```

### Public form contract

```html
<form data-public-form data-success-target="public-success-id">
  <div data-error hidden tabindex="-1" role="alert"></div>
  <button type="submit" data-submit data-idle-label="Join the list" data-busy-label="Sending">Join the list</button>
</form>
<div id="public-success-id" data-success hidden tabindex="-1"></div>
```

`public-form.js` intercepts only forms with `data-public-form`. A form without the module submits normally.

---

### Task 1: Recompose About as a personal monograph

**Files:**

- Create: `scripts/qa-public-identity.mjs`
- Modify: `about/index.html`
- Modify: `scripts/qa-routes.sh`

**Interfaces:**

- Produces: `[data-public-room="about"]` and the approved monograph section sequence.
- Consumes: shared `.nc-chapter`, `.nc-ledger`, `.nc-comparison`, and `.nc-pause` patterns only.

- [ ] **Step 1: Write the failing About structure and restraint contract**

Create `scripts/qa-public-identity.mjs`:

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = path => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const about = read('about/index.html');

assert.match(about, /data-public-room="about"/);
assert.match(about, /data-about-seasons/);
assert.match(about, /data-about-beliefs/);
assert.match(about, /data-about-decision-anatomy/);
assert.match(about, /data-about-fit/);
assert.match(about, /data-about-practice-map/);
assert.doesNotMatch(about, /data-nc-instrument="about/);
assert.doesNotMatch(about, /<script[^>]+about[^>]+\.js/);
assert.match(about, /There are moments that divide life into before and after\./);
```

- [ ] **Step 2: Run the contract and verify it fails**

```bash
node scripts/qa-public-identity.mjs
```

Expected: failure because the approved About room and section hooks are absent.

- [ ] **Step 3: Apply the approved monograph composition**

In `about/index.html`:

- Preserve the hero and identity rail, changing only the handoff into the page.
- Convert the candid opening and path content to an editorial life ledger rather than a resume timeline.
- Connect the three seasons as one continuous B-level chapter sequence, preserving all current copy and images.
- Preserve the typographic pause, family scale, Covenant composition, and final reflection.
- Keep Covenant motion-free and place no route CTA, form, or instrument in the adjacent sections.
- Recompose Owner's genius as a two-part comparison: `Remove the owner` and `Remove the dependence. Preserve the genius.`
- Give the nine beliefs varied editorial scale without hiding any belief in an accordion or carousel.
- Connect The Read, The Recommendation, The Reason, and The First Action as one decision anatomy.
- Render the fit section as a balanced two-column truth test.
- Render current work as distinct expressions orbiting one central gift, with normal links for every destination.

Remove any `<em>`, italic class, or italic style encountered in the route while preserving the words.

- [ ] **Step 4: Verify chronology, quiet sections, and responsive reading order**

```bash
node scripts/qa-public-identity.mjs
scripts/qa-routes.sh 8281
```

Review About at 1440 by 1000, 768 by 1024, 390 by 844, and 320 by 740. Confirm the three seasons read in the same order visually and in the DOM, Covenant is still at 200 percent browser zoom, and the dock is suppressed through Covenant and the footer.

- [ ] **Step 5: Commit About**

```bash
git add about/index.html scripts/qa-public-identity.mjs scripts/qa-routes.sh
git commit -m "feat(about): shape the personal monograph"
```

---

### Task 2: Add the approved Speaking talk selector

**Files:**

- Create: `assets/js/talk-selector.js`
- Modify: `speaking/index.html`
- Modify: `assets/css/instruments.css`
- Modify: `scripts/qa-public-identity.mjs`

**Interfaces:**

- Produces: `matchTalks(records, filters)` inside `TALK_SELECTOR_ENGINE` markers.
- DOM contract: `[data-talk-selector]`, `[data-talk-filter]`, `[data-talk-result]`, `[data-talk-status]`, `[data-talk-clear]`, `#speaking-talk-data`, and the existing four `<details class="talk">` records.

- [ ] **Step 1: Add failing pure-engine and fallback tests**

Append to `scripts/qa-public-identity.mjs`:

```js
import vm from 'node:vm';

const speaking = read('speaking/index.html');
const talkSource = read('assets/js/talk-selector.js');
const talkEngine = talkSource.match(/\/\* TALK_SELECTOR_ENGINE_START \*\/([\s\S]*?)\/\* TALK_SELECTOR_ENGINE_END \*\//)?.[1];
assert.ok(talkEngine, 'talk selector engine missing');
const talkContext = vm.createContext({});
vm.runInContext(talkEngine, talkContext);

const talks = [
  { id: 'clarity', title: 'Clarity Is Contagious', audiences: ['leadership'], shifts: ['clarity'], formats: ['keynote'], reason: 'Clear leadership spreads.', href: '/speaking-inquiry/?talk=clarity' },
  { id: 'ai', title: 'Human Judgment in the Age of AI', audiences: ['technology'], shifts: ['judgment'], formats: ['keynote', 'workshop'], reason: 'Judgment remains the advantage.', href: '/speaking-inquiry/?talk=ai' }
];
const ranked = talkContext.matchTalks(talks, { audience: 'technology', shift: 'judgment', format: 'workshop' });
assert.equal(ranked[0].record.id, 'ai');
assert.equal(ranked[0].score, 3);
assert.deepEqual(Array.from(ranked[0].matched), ['audience', 'shift', 'format']);
assert.equal(talkContext.matchTalks(talks, { audience: '<script>' }).length, 0);
assert.equal((speaking.match(/<details class="talk"/g) || []).length, 4);
assert.match(speaking, /class="[^"]*nc-instrument__fallback/);
assert.match(speaking, /src="\/assets\/js\/talk-selector\.js"/);
```

- [ ] **Step 2: Run QA and verify the engine is missing**

```bash
node scripts/qa-public-identity.mjs
```

- [ ] **Step 3: Add the exact approved talk data and visible fallback**

Keep all four existing keynote accordions visible. Add one selector before them and a JSON data island containing these exact IDs and titles:

```json
[
  {"id":"clarity-is-contagious","title":"Clarity Is Contagious","audiences":["leadership","executive-teams"],"shifts":["clarity","alignment"],"formats":["keynote","workshop","executive-session"],"reason":"A company eventually reflects the clarity of the people leading it.","href":"/speaking-inquiry/?talk=clarity-is-contagious"},
  {"id":"when-everything-runs-through-you","title":"When Everything Runs Through You","audiences":["business-owners","franchise-organizations","family-businesses"],"shifts":["owner-dependence","transferred-capability"],"formats":["keynote","workshop","executive-session"],"reason":"The strongest person in the business often becomes the most overloaded.","href":"/speaking-inquiry/?talk=when-everything-runs-through-you"},
  {"id":"human-judgment-in-the-age-of-ai","title":"Human Judgment in the Age of AI","audiences":["corporate","executive-teams","technology"],"shifts":["ai-leverage","human-judgment"],"formats":["keynote","workshop","executive-session"],"reason":"AI is making information cheaper and execution faster.","href":"/speaking-inquiry/?talk=human-judgment-in-the-age-of-ai"},
  {"id":"the-business-should-give-something-back","title":"The Business Should Give Something Back","audiences":["entrepreneurial","leadership-retreats","executive-wellness"],"shifts":["capacity","sustainable-success"],"formats":["keynote","workshop","executive-session"],"reason":"A company can grow while the owner's life becomes smaller.","href":"/speaking-inquiry/?talk=the-business-should-give-something-back"}
]
```

Use visible labeled `<select>` controls for audience, desired shift, and format. The initial result instructs the visitor to choose any one filter and the complete accordions remain the no-JavaScript path.

- [ ] **Step 4: Implement deterministic matching**

Create `assets/js/talk-selector.js`:

```js
(function () {
  'use strict';
  if (window.__ncTalkSelector) return;
  window.__ncTalkSelector = true;

  /* TALK_SELECTOR_ENGINE_START */
  function matchTalks(records, filters) {
    var keys = ['audience', 'shift', 'format'];
    var values = keys.map(function (key) { return String((filters && filters[key]) || ''); });
    if (values.some(function (value) { return /[^a-z0-9-]/.test(value); })) return [];
    return records.map(function (record, order) {
      var matched = [];
      if (values[0] && record.audiences.indexOf(values[0]) !== -1) matched.push('audience');
      if (values[1] && record.shifts.indexOf(values[1]) !== -1) matched.push('shift');
      if (values[2] && record.formats.indexOf(values[2]) !== -1) matched.push('format');
      return { record: record, score: matched.length, matched: matched, reason: record.reason, order: order };
    }).filter(function (result) {
      return values.every(function (value, index) { return !value || result.matched.indexOf(keys[index]) !== -1; });
    }).sort(function (a, b) { return b.score - a.score || a.order - b.order; });
  }
  /* TALK_SELECTOR_ENGINE_END */

  var root = document.querySelector('[data-talk-selector]');
  var source = document.getElementById('speaking-talk-data');
  if (!root || !source) return;
  var records;
  try { records = JSON.parse(source.textContent); } catch (error) { return; }
  if (!Array.isArray(records) || records.length !== 4) return;
  var stage = root.querySelector('[data-talk-result]');
  var status = root.querySelector('[data-talk-status]');
  var clear = root.querySelector('[data-talk-clear]');
  if (!stage || !status || !clear) return;

  function update() {
    var filters = {};
    root.querySelectorAll('[data-talk-filter]').forEach(function (control) {
      filters[control.getAttribute('data-talk-filter')] = control.value;
    });
    var active = Object.keys(filters).some(function (key) { return Boolean(filters[key]); });
    var results = matchTalks(records, filters);
    var selected = results[0] || null;
    stage.hidden = !active || !selected;
    clear.hidden = !active;
    if (!active) {
      status.textContent = 'Choose an audience, desired shift, or format to find the closest approved talk.';
      return;
    }
    if (!selected) {
      status.textContent = 'No approved talk matches all three choices. Clear a filter to see the closest options.';
      return;
    }
    stage.querySelector('[data-talk-result-title]').textContent = selected.record.title;
    stage.querySelector('[data-talk-result-reason]').textContent = selected.reason;
    stage.querySelector('[data-talk-result-link]').href = selected.record.href + '&format=' + encodeURIComponent(filters.format || 'keynote');
    status.textContent = 'Closest approved talk: ' + selected.record.title + '. Matched by ' + selected.matched.join(', ') + '.';
    window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: 'talk_match', route: location.pathname, mode: 'speaking',
      state: 'matched', action: selected.record.id + ':' + selected.matched.join('|')
    }}));
  }
  root.addEventListener('change', update);
  clear.addEventListener('click', function () {
    root.querySelectorAll('[data-talk-filter]').forEach(function (control) { control.value = ''; });
    update();
  });
  update();
})();
```

Give `[data-talk-status]` `aria-live="polite"`. Keep the result stage outside the live region so its full text is not announced twice.

- [ ] **Step 5: Verify selection, no-result state, and normal links**

```bash
node scripts/qa-public-identity.mjs
node --check assets/js/talk-selector.js
scripts/qa-routes.sh 8282
```

Test every filter with mouse, touch emulation, and keyboard. Confirm an impossible combination offers `Clear filters`, does not hide the four accordions, and does not claim a match. With JavaScript disabled, confirm all four talks and inquiry links remain complete.

- [ ] **Step 6: Commit Speaking**

```bash
git add speaking/index.html assets/js/talk-selector.js assets/css/instruments.css scripts/qa-public-identity.mjs
git commit -m "feat(speaking): add the approved talk selector"
```

---

### Task 3: Rebuild Speaking Inquiry around editable context and review

**Files:**

- Modify: `speaking-inquiry/index.html`
- Modify: `assets/js/form-stepper.js`
- Modify: `assets/css/forms.css`
- Modify: `scripts/qa-public-identity.mjs`

**Interfaces:**

- Consumes: `talk` and `format` query parameters emitted by `talk-selector.js`.
- Produces: exact four-step flow, visible talk and format controls, allowlisted prefill, review edit links, and no default sensitive persistence.

- [ ] **Step 1: Add failing step, allowlist, and privacy tests**

```js
const inquiry = read('speaking-inquiry/index.html');
const stepper = read('assets/js/form-stepper.js');
assert.equal((inquiry.match(/data-step(?:\s|>)/g) || []).length, 4);
assert.match(inquiry, /name="talk"[^>]*data-prefill-param="talk"/);
assert.match(inquiry, /name="format"[^>]*data-prefill-param="format"/);
assert.match(inquiry, /data-prefill-values="clarity-is-contagious when-everything-runs-through-you human-judgment-in-the-age-of-ai the-business-should-give-something-back"/);
assert.match(stepper, /data-prefill-param/);
assert.match(stepper, /data-prefill-values/);
assert.doesNotMatch(inquiry, /data-persist="session"/);
```

- [ ] **Step 2: Run QA and verify the prefill contract fails**

```bash
node scripts/qa-public-identity.mjs
```

- [ ] **Step 3: Apply the exact four-step structure**

Group existing fields without renaming their `name` or `id` values:

1. Organizer and event.
2. Audience and desired shift.
3. Format, production, budget, and travel.
4. Review and receipt.

Add a visible `talk` select with `No specific talk selected` plus the four approved titles before the existing topic field. Preserve `name="topic"` as its current visible optional free-text field. Keep `format` editable and all existing format options intact.

- [ ] **Step 4: Add generic allowlisted prefill to the stepper**

After the form is found and before the first review render, add:

```js
function applyAllowedPrefill(form, search) {
  var params = new URLSearchParams(search || '');
  form.querySelectorAll('[data-prefill-param]').forEach(function (control) {
    var key = control.getAttribute('data-prefill-param');
    var values = params.getAll(key);
    if (values.length !== 1) return;
    var value = values[0];
    var allowed = (control.getAttribute('data-prefill-values') || '').split(/\s+/).filter(Boolean);
    if (allowed.indexOf(value) !== -1) {
      control.value = value;
      control.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
}
applyAllowedPrefill(form, window.location.search);
```

Use slug values for the talk select and human-readable labels in review. Add this helper beside `labelFor` and use it instead of `el.value.trim()` when building non-checkable review rows:

```js
function valueForReview(element) {
  if (element.tagName === 'SELECT' && element.selectedIndex >= 0) {
    return element.options[element.selectedIndex].textContent.trim();
  }
  return element.value.trim();
}
```

The format allowlist is `keynote workshop executive-session fireside-conversation panel event-host-emcee live-podcast-recording other`, with option values updated to the same stable slugs and display labels unchanged. Invalid or repeated values are ignored.

- [ ] **Step 5: Verify direct entry, prefill, editing, failure, and success**

```bash
node scripts/qa-public-identity.mjs
node --check assets/js/form-stepper.js
scripts/qa-routes.sh 8283
```

Test direct entry with no query, each valid talk, one valid format, invalid markup-like input, browser Back and Forward within the form, every review edit link, multiple validation errors, simulated failed submission, and successful receipt. Confirm no answer is written to localStorage, cookies, or sessionStorage.

- [ ] **Step 6: Commit Speaking Inquiry**

```bash
git add speaking-inquiry/index.html assets/js/form-stepper.js assets/css/forms.css scripts/qa-public-identity.mjs
git commit -m "feat(speaking): refine the inquiry path"
```

---

### Task 4: Create the honest Second to None studio

**Files:**

- Create: `assets/js/public-form.js`
- Modify: `second-to-none/index.html`
- Modify: `assets/css/forms.css`
- Modify: `scripts/qa-public-identity.mjs`

**Interfaces:**

- Produces: `[data-public-room="second-to-none"]`, honest studio sections, and the `data-public-form` enhancement.
- Prohibits: episode, guest, transcript, member, audience, and release records that are not already published.

- [ ] **Step 1: Add failing truth and form contracts**

```js
const show = read('second-to-none/index.html');
const publicFormSource = read('assets/js/public-form.js');
assert.match(show, /data-public-room="second-to-none"/);
assert.match(show, /data-show-question-field/);
assert.match(show, /data-show-production-state/);
assert.match(show, /name="second-to-none-subscribe"[^>]*data-public-form/);
assert.match(show, /src="\/assets\/js\/public-form\.js"/);
assert.doesNotMatch(show, /data-episode-card|data-guest-card|data-transcript/);
assert.match(publicFormSource, /data-public-form/);
assert.match(publicFormSource, /data-idle-label/);
assert.match(publicFormSource, /data-busy-label/);
```

- [ ] **Step 2: Run QA and verify the room and module are absent**

```bash
node scripts/qa-public-identity.mjs
```

- [ ] **Step 3: Recompose the studio without inventing activity**

Preserve the dark studio hero. Build the B-level beneath-the-resume sequence from the current public result, private cost, contradiction, and useful-truth copy. Keep the four current recurring questions as a connected question field, not guest or episode cards. Preserve `In production` as an explicit status panel. Recompose Why Nick hosts as a quiet listening room around the existing portrait. Separate guest editorial fit from commercial partnership. Keep only one release-notification form and make its success and failure states complete.

- [ ] **Step 4: Implement one resilient module for simple Netlify forms**

Create `assets/js/public-form.js`:

```js
(function () {
  'use strict';
  if (window.__ncPublicForm) return;
  window.__ncPublicForm = true;

  function emit(form, state) {
    window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: 'public_form', route: location.pathname, mode: 'form',
      state: state, action: form.getAttribute('name') || 'unnamed'
    }}));
  }

  document.querySelectorAll('form[data-public-form]').forEach(function (form) {
    var submit = form.querySelector('[data-submit]');
    var error = form.querySelector('[data-error]');
    var success = document.getElementById(form.getAttribute('data-success-target'));
    var busy = false;
    if (!submit || !error || !success || !window.fetch) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (busy || !form.reportValidity()) return;
      busy = true;
      error.hidden = true;
      submit.disabled = true;
      submit.textContent = submit.getAttribute('data-busy-label');
      form.setAttribute('aria-busy', 'true');
      fetch(form.getAttribute('action') || '/', {
        method: form.getAttribute('method') || 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      }).then(function (response) {
        if (!response.ok) throw new Error(String(response.status));
        form.setAttribute('aria-busy', 'false');
        form.hidden = true;
        success.hidden = false;
        success.focus();
        emit(form, 'success');
      }).catch(function () {
        busy = false;
        submit.disabled = false;
        submit.textContent = submit.getAttribute('data-idle-label');
        form.setAttribute('aria-busy', 'false');
        error.hidden = false;
        error.focus();
        emit(form, 'failure');
      });
    });
  });
})();
```

Remove the route's inline submit handler after the module is loaded. Do not clear the form on failure.

- [ ] **Step 5: Verify studio truth and subscription recovery**

```bash
node scripts/qa-public-identity.mjs
node --check assets/js/public-form.js
scripts/qa-routes.sh 8284
```

Test normal no-JavaScript form submission behavior, invalid email, double submit, failed request with the email retained, successful receipt focus, keyboard order, reduced motion, 320px layout, and absence of simulated episode or guest activity.

- [ ] **Step 6: Commit Second to None**

```bash
git add second-to-none/index.html assets/js/public-form.js assets/css/forms.css scripts/qa-public-identity.mjs
git commit -m "feat(show): create the honest studio experience"
```

---

### Task 5: Shape Insights as an honest editorial desk

**Files:**

- Modify: `insights/index.html`
- Modify: `scripts/qa-public-identity.mjs`

**Interfaces:**

- Produces: `[data-public-room="insights"]`, five-conviction editorial spine, curated reading desk, and shared subscription behavior.
- Prohibits: invented article records, bylines, dates, read times, categories, and archive filters.

- [ ] **Step 1: Add failing editorial-honesty tests**

```js
const insights = read('insights/index.html');
assert.match(insights, /data-public-room="insights"/);
assert.equal((insights.match(/data-editorial-conviction/g) || []).length, 5);
assert.match(insights, /data-reading-desk/);
assert.match(insights, /name="insights-subscribe"[^>]*data-public-form/);
assert.match(insights, /src="\/assets\/js\/public-form\.js"/);
assert.doesNotMatch(insights, /data-article-card|data-read-time|data-topic-filter/);
```

- [ ] **Step 2: Run QA and verify the new desk contract fails**

```bash
node scripts/qa-public-identity.mjs
```

- [ ] **Step 3: Apply the editorial desk composition**

Preserve the hero. Connect the five current convictions as one editorial spine with a clear reading sequence. Keep Essays in progress confident and explicit. Recompose Worth your time today as a curated reading desk linking Results, Second to None, and About, with a sentence explaining the reason for each link. Preserve the pull-quote pause. Clarify subscription expectations using only the current publishing promise, including no daily noise, and use the shared public-form states.

Remove the duplicated inline form handler once `public-form.js` is loaded. Do not add an archive interface before real essays exist.

- [ ] **Step 4: Verify truth, route links, and form states**

```bash
node scripts/qa-public-identity.mjs
scripts/qa-routes.sh 8285
```

Review wide, tablet, mobile, reduced-motion, and no-JavaScript states. Confirm all five convictions and all three curated destinations are present, no article metadata is fabricated, and subscription failure preserves the email.

- [ ] **Step 5: Commit Insights**

```bash
git add insights/index.html scripts/qa-public-identity.mjs
git commit -m "feat(insights): shape the honest editorial desk"
```

---

### Task 6: Build the approved Media angle builder and press room

**Files:**

- Create: `assets/js/media-angle-builder.js`
- Modify: `media-inquiries/index.html`
- Modify: `assets/css/instruments.css`
- Modify: `scripts/qa-public-identity.mjs`

**Interfaces:**

- Produces: `buildMediaBrief(records, selection)` inside `MEDIA_ANGLE_ENGINE` markers.
- DOM contract: `#angle-builder[data-media-angle-builder]`, `[data-media-topic]`, `[data-media-angle-select]`, `[data-media-angle]`, `[data-media-format]`, `[data-media-audience]`, `[data-media-brief]`, `[data-media-status]`, `[data-media-copy]`, and `[data-media-use]`.

- [ ] **Step 1: Add failing engine, source, and form-handoff tests**

```js
const media = read('media-inquiries/index.html');
const mediaSource = read('assets/js/media-angle-builder.js');
const mediaEngine = mediaSource.match(/\/\* MEDIA_ANGLE_ENGINE_START \*\/([\s\S]*?)\/\* MEDIA_ANGLE_ENGINE_END \*\//)?.[1];
assert.ok(mediaEngine, 'media angle engine missing');
const mediaContext = vm.createContext({});
vm.runInContext(mediaEngine, mediaContext);
const angleRecords = [
  { id: 'owner-dependence', topic: 'business-ownership', angle: 'Owner dependence and decision bottlenecks' }
];
const brief = mediaContext.buildMediaBrief(angleRecords, {
  topic: 'business-ownership', angle: 'owner-dependence', format: 'podcast', audience: 'business-owners'
});
assert.equal(brief.text, 'Podcast for business owners and entrepreneurs: Owner dependence and decision bottlenecks');
assert.equal(mediaContext.buildMediaBrief(angleRecords, { topic: '<script>', angle: 'owner-dependence', format: 'podcast', audience: 'business-owners' }), null);
assert.equal((media.match(/data-media-topic-record/g) || []).length, 6);
assert.match(media, /id="angle-builder"[^>]*data-media-angle-builder/);
assert.match(media, /name="request"[^>]*data-media-request/);
assert.match(media, /name="media-inquiry"[^>]*data-public-form/);
```

- [ ] **Step 2: Run QA and verify the builder is missing**

```bash
node scripts/qa-public-identity.mjs
```

- [ ] **Step 3: Render the approved topic ledger as complete fallback data**

Keep these six topic records and all eleven current angles visible in semantic HTML:

1. Business Ownership.
2. Leadership and Culture.
3. Revenue, Marketing and Growth.
4. AI and the Future of Work.
5. Entrepreneurship and Personal Brand.
6. Human Performance and Meaning.

Use the current page wording for every angle. Add builder formats only from the current hero: Interview, Podcast, Television, Editorial feature, Live conversation, and Expert commentary. Add audience choices using already approved site labels: Business owners and entrepreneurs, CEOs and executive teams, Sales and marketing leaders, Service-business and franchise groups, and General business audience.

- [ ] **Step 4: Implement safe deterministic brief assembly**

Create `assets/js/media-angle-builder.js`:

```js
(function () {
  'use strict';
  if (window.__ncMediaAngleBuilder) return;
  window.__ncMediaAngleBuilder = true;

  /* MEDIA_ANGLE_ENGINE_START */
  var MEDIA_LABELS = {
    formats: { interview: 'Interview', podcast: 'Podcast', television: 'Television', editorial: 'Editorial feature', live: 'Live conversation', commentary: 'Expert commentary' },
    audiences: { 'business-owners': 'business owners and entrepreneurs', executives: 'CEOs and executive teams', 'sales-marketing': 'sales and marketing leaders', 'service-franchise': 'service-business and franchise groups', general: 'a general business audience' }
  };
  function buildMediaBrief(records, selection) {
    selection = selection || {};
    var safe = /^[a-z0-9-]+$/;
    if (![selection.topic, selection.angle, selection.format, selection.audience].every(function (value) { return safe.test(String(value || '')); })) return null;
    var record = records.find(function (item) { return item.id === selection.angle && item.topic === selection.topic; });
    var format = MEDIA_LABELS.formats[selection.format];
    var audience = MEDIA_LABELS.audiences[selection.audience];
    if (!record || !format || !audience) return null;
    return { id: record.id, topic: record.topic, angle: record.angle, format: format, audience: audience, text: format + ' for ' + audience + ': ' + record.angle };
  }
  /* MEDIA_ANGLE_ENGINE_END */

  var root = document.querySelector('[data-media-angle-builder]');
  if (!root) return;
  var topicControl = root.querySelector('[data-media-topic]');
  var angleControl = root.querySelector('[data-media-angle-select]');
  var formatControl = root.querySelector('[data-media-format]');
  var audienceControl = root.querySelector('[data-media-audience]');
  var brief = root.querySelector('[data-media-brief]');
  var status = root.querySelector('[data-media-status]');
  var copy = root.querySelector('[data-media-copy]');
  var use = root.querySelector('[data-media-use]');
  if (!topicControl || !angleControl || !formatControl || !audienceControl || !brief || !status || !copy || !use) return;
  var angleOptions = Array.prototype.slice.call(root.querySelectorAll('[data-media-angle]'));
  var records = angleOptions.map(function (option) {
    return { id: option.value, topic: option.getAttribute('data-topic'), angle: option.textContent.trim() };
  });
  var current = null;

  function syncAngles() {
    var first = '';
    angleOptions.forEach(function (option) {
      var available = option.getAttribute('data-topic') === topicControl.value;
      option.hidden = !available;
      option.disabled = !available;
      if (available && !first) first = option.value;
    });
    var selected = angleOptions.find(function (option) { return option.value === angleControl.value && !option.disabled; });
    if (!selected) angleControl.value = first;
  }

  function update() {
    current = buildMediaBrief(records, {
      topic: topicControl.value,
      angle: angleControl.value,
      format: formatControl.value,
      audience: audienceControl.value
    });
    brief.textContent = current ? current.text : 'Choose a topic, angle, format, and audience.';
    copy.disabled = !current;
    use.disabled = !current;
    status.textContent = current ? 'Approved brief ready.' : 'Complete all four choices to build the brief.';
    if (current) window.dispatchEvent(new CustomEvent('nc:experience', { detail: {
      event: 'media_angle', route: location.pathname, mode: 'media',
      state: 'ready', action: current.id
    }}));
  }

  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(value);
    return new Promise(function (resolve, reject) {
      var field = document.createElement('textarea');
      field.value = value;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      var copied = document.execCommand('copy');
      field.remove();
      if (copied) resolve();
      else reject(new Error('copy failed'));
    });
  }

  root.addEventListener('change', function (event) {
    if (event.target === topicControl) syncAngles();
    update();
  });
  copy.addEventListener('click', function () {
    if (!current) return;
    copyText(current.text).then(function () { status.textContent = 'Brief copied.'; })
      .catch(function () { status.textContent = 'Copy failed. Select the brief text and copy it manually.'; });
  });
  use.addEventListener('click', function () {
    if (!current) return;
    var request = document.querySelector('[data-media-request]');
    if (!request) return;
    if (request.value.trim()) {
      status.textContent = 'Your inquiry already has text. Clear it before using the brief.';
      request.focus();
      return;
    }
    request.value = current.text;
    request.dispatchEvent(new Event('input', { bubbles: true }));
    status.textContent = 'Brief added to the inquiry. You can edit it before sending.';
    request.focus();
  });
  syncAngles();
  update();
})();
```

Give `[data-media-status]` `aria-live="polite"`. `Use in inquiry` is an explicit action and never overwrites non-empty request text. Experience events contain the approved angle ID only, never the assembled brief or form content.

- [ ] **Step 5: Recompose the remaining press room**

Keep the press rail quiet, wrapped, and readable under reduced motion. Present approved bios as a dossier with short and medium versions, copy status, and current text downloads. Keep media assets as an honest request manifest. Apply `data-public-form` to the media form, preserve the deadline, make the generated request editable, and retain the two-business-day success receipt. Remove the inline copy and form code after both shared modules load.

- [ ] **Step 6: Verify builder integrity, press assets, and form recovery**

```bash
node scripts/qa-public-identity.mjs
node --check assets/js/media-angle-builder.js
node --check assets/js/public-form.js
scripts/qa-routes.sh 8286
```

Test all six topics, dependent angle choices, every format and audience, copy success and fallback, non-empty request protection, editable handoff, failed submission, successful receipt, keyboard-only use, touch selection, reduced motion, and no-JavaScript access to all eleven angles.

- [ ] **Step 7: Commit Media**

```bash
git add media-inquiries/index.html assets/js/media-angle-builder.js assets/css/instruments.css scripts/qa-public-identity.mjs
git commit -m "feat(media): add the approved angle builder"
```

---

### Task 7: Close the public identity slice

**Files:**

- Modify: `scripts/qa-public-identity.mjs`
- Modify: `scripts/qa-routes.sh`
- Modify: `design-system/index.html`

**Interfaces:**

- Produces: one executable public-identity gate and representative fixture states.

- [ ] **Step 1: Complete the static contract**

Assert exact module counts, four approved talk titles, six approved media topics, eleven approved media angles, visible fallbacks, route links, form names, Netlify hidden fields, no default persistence, no fabricated episode or essay structures, no inline public-form duplication, selected-state CSS, focus CSS, reduced-motion CSS, and unique IDs.

- [ ] **Step 2: Add representative fixture states**

Add a talk-selector default and selected result, media-builder incomplete and complete brief, subscription failure and success, form prefill, monograph chapter, studio status, and editorial reading-desk example to `design-system/index.html`. Use approved page text and keep the fixture `noindex, nofollow`.

- [ ] **Step 3: Invoke public identity QA from the route gate**

Add before the final result in `scripts/qa-routes.sh`:

```bash
node scripts/qa-public-identity.mjs || fail=1
```

- [ ] **Step 4: Run all applicable executable gates**

```bash
node scripts/qa-section-foundations.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-offers-forms.mjs
node scripts/qa-public-identity.mjs
node scripts/qa-conversion-dock.mjs
node --check assets/js/talk-selector.js
node --check assets/js/media-angle-builder.js
node --check assets/js/public-form.js
node --check assets/js/form-stepper.js
scripts/qa-routes.sh 8287
git diff --check
```

- [ ] **Step 5: Run rendered public-identity review**

Review all six routes at 1440 by 1000, 768 by 1024, 390 by 844, 320 by 740, and a short landscape viewport. Include keyboard-only, touch, reduced-motion, 200 percent zoom, no-JavaScript, failed form, successful form, dock overlap, and app-origin console checks.

- [ ] **Step 6: Commit the public identity contract**

```bash
git add scripts/qa-public-identity.mjs scripts/qa-routes.sh design-system/index.html
git commit -m "test(public): lock identity-page experience contracts"
```
