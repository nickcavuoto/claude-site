# Task 4 report: Shoulder to Shoulder founding-room experience

Date: 2026-08-11

Plan: `docs/superpowers/plans/2026-08-10-offers-conversion-flows.md`

Parent authority: `docs/superpowers/specs/2026-08-10-sitewide-section-elevation-design.md`

Task authority: `.superpowers/sdd/2026-08-11-offers-conversion-flows/task-4-brief.md`

Implementation commit: `2d39cb7`

## Status

The scoped implementation is complete and every required static, executable, syntax, shared, and route gate passes. The in-app Browser remained the primary visual surface and covers all five required viewports, the unchanged hero system, every redesigned section, desktop and mobile comparison layouts, explicit Confirmed/Open truth, form geometry, native menu state, FAQ and footer layout, route stability, one H1, and zero horizontal overflow.

The controller approved local Playwright 1.62 with installed Chrome for seven finite categories the in-app Browser could not safely or reliably support. Valid retained fallback evidence passes normal no-JavaScript native submission, deliberately blocked-module native submission, desktop and mobile accessibility trees, reduced motion, native FAQ focus, hero and dock fragment actions, and keyboard flow.

At implementation handoff, two approved rendered categories were explicitly unclaimed under the required bounded-stop rule:

1. The complete enhanced form transport matrix stopped after its one corrected rerun because the temporary harness classified Chrome's expected console message for an intentionally fulfilled local 500 response as an application error. No final matrix artifact was retained.
2. The ten-row at-most-8px dock sweep stopped after the first optimized row timed out while the temporary harness waited for an offscreen lazy image. No row or aggregate artifact was retained.

The executable offer gate proves both authored and post-Netlify transformed form contracts and the full enhanced state machine, but the implementation evidence did not substitute that executable result for the missing rendered categories. Independent read-only review subsequently exercised both categories, returned READY with no Critical or Important findings, and reported the ephemeral results recorded below. The reviewer created no retained JSON or screenshots for those checks.

## Authority and preservation audit

The page, task brief, parent specification, implementation plan, owner decisions, shared scripts, current tests, and prior task reports were audited before production edits. No unresolved authority conflict was found. Three narrow brief resolutions were applied exactly:

- canonical fragment migration from `#founding` to `#founding-interest` in the page, RouteContext, Global Shell fixture, and conversion-dock fixture;
- current-page state moved from Insights to the Shoulder to Shoulder submenu; and
- authored Netlify discovery markers remain source-only while runtime enhancement validates durable served-form identity.

The implementation preserves the complete cinematic hero, desktop and mobile image variants, masthead, H1, lede, duo motif, status, image alt text, metadata, schema, all owner-attested copy, menu structure, shell, footer, PP Neue Montreal and Anton, existing font weights, palette, shared foundations, Strategic Lens, adaptive-dock engine, other routes, and hidden-pricing policy.

No fake community activity, member count, member proof, dashboard, score, progress percentage, finalized cadence, finalized capacity, launch date, price, discount, or founding rate was added.

## Section design audit

Each section now has a distinct route-local composition without changing its source meaning:

- Owner isolation: one editorial chapter with the exact narrative split into What people need, What stays inside, and Why the room exists.
- Private room agenda: one six-entry decision ledger preserving every approved situation sentence once.
- Designed experience: one six-part Clarity, Perspective, Accountability, Connection, Momentum, and Truth spine, visibly qualified as `Prelaunch experience intent`.
- Fair comparison: one semantic table named `Community versus Private 1:1 Advisory`, with one header row and five source rows.
- Fit: one two-sided boundary without qualification scoring.
- Quote: one full-viewport, motion-free semantic pause.
- Founding truth: one explicit Confirmed/Open board followed by the interest form.
- FAQ: three native disclosures with the exact prelaunch answers.

The six private-room entries remain:

1. The decision before it becomes a crisis.
2. The employee situation you cannot discuss publicly.
3. The revenue problem you are tired of carrying alone.
4. The win you cannot fully celebrate elsewhere.
5. The personal pressure affecting how you are leading.
6. The question you are embarrassed you still cannot answer.

The comparison keeps these five dimensions in order: Environment, Access, Depth, Responsibility, and Best-fit situation. The connective conclusion uses only existing copy: Shoulder to Shoulder does not replace private advisory. It creates a place for owners who need a strong room around them.

The founding board separates current truth without relying on color:

- Confirmed: high-trust owner community and advisory room, defined community access to Nick, and first access to final details with no obligation.
- Open: format and call cadence, capacity and boundaries, launch timing, and founding pricing that has not been finalized.

## Strict RED to GREEN

The focused offer gate was extended before production implementation. The exact test-only RED kept all 46 inherited Advisory, Fractional, and Emergency categories green and failed 14 intended Shoulder categories:

1. hero, metadata, schema, menu state, and script-order preservation;
2. exact three-beat owner-isolation chapter;
3. exact six-entry room agenda;
4. visibly prelaunch-qualified six-part experience spine;
5. fair accessible comparison;
6. exact fit boundary and semantic quote pause;
7. explicit Confirmed/Open board without pricing theater;
8. authored Netlify discovery, durable identity, fields, receipts, consent, and fallback;
9. canonical fragment alignment;
10. meaningful-inner-only dock protection;
11. responsive, heading, focus, type, and reduced-motion CSS;
12. idempotent authored and transformed runtime initialization;
13. native-invalid, busy, label-only, and arrow integrity; and
14. exact POST, failure, retry, reset, focus, and PII-free event order.

GREEN brings the focused gate to 60 passing categories with exactly one offer-family invocation.

Three rendered defects were reproduced and fixed through focused RED/GREEN cycles while all unrelated categories stayed green:

1. The shared comparison grid constrained the semantic table to the left half. A route-local block wrapper restores the table to the full available width.
2. The quote's protected figure first covered only part of its section, then shrink-wrapped horizontally inside the centered shell. Route-local zero section padding, a full-viewport quote frame, and a full-width quote shell now create a 1344 by 1000 protected figure at 1440 by 1000. The real dock is hidden while that figure overlaps its bounds.
3. Native `#founding-interest` activation landed about 9px beneath the fixed header. A focused regression changed the route-local scroll margin from `--space-16` to `--space-32`. Both hero and dock actions now settle with target top 103.90625px and header bottom 97px.

No shared layout or dock-engine code changed for these fixes.

## Form source and enhancement contract

The authored form retains:

- `name="shoulder-to-shoulder"`;
- `method="POST"`;
- `data-netlify="true"`;
- `netlify-honeypot="bot-field"`;
- hidden `form-name=shoulder-to-shoulder`;
- required Name and Email controls;
- optional Business name;
- author-hidden error and success receipts;
- dedicated submit-label and arrow hooks; and
- complete consent and native fallback.

`assets/js/shoulder-interest.js` is native-first, idempotent, and fail-open. It does not require Netlify's source-discovery attributes at served runtime. The executable runtime matrix uses the real module against both the authored fixture and a transformed fixture with only those two discovery attributes removed.

For a valid enhanced submit, the module performs one exact same-origin request:

```text
POST /
Content-Type: application/x-www-form-urlencoded
body: new URLSearchParams(new FormData(form)).toString()
```

Invalid native submission is not intercepted. Busy duplicates issue no second request. Synchronous failure, rejected promise, missing or non-OK response restore the author label, preserve entries, expose and focus the error receipt, and allow retry. Success requires `response.ok`, resets once, preserves the hidden form-name value, hides the form, exposes and focuses the success receipt, and clears editable PII only after confirmation. The arrow node remains present while only the dedicated label changes to `Sending…`.

The only emitted event is PII-free and occurs after each corresponding UI commit:

```text
event: shoulder_interest_form
route: /shoulder-to-shoulder/
mode: shoulder
state: submitting | failed | succeeded
action: founding-interest
```

No storage, cookie, history mutation, beacon, XHR, unsafe HTML insertion, scoring, qualification, or personalization was added.

## Primary in-app Browser matrix

The in-app Browser was used first for every supported visual category. All retained captures are viewport-only, were reopened at original resolution, and are accurately labeled as JPEG.

| Viewport | Hero media behavior | H1 | Overflow | Key control result |
| --- | --- | ---: | ---: | --- |
| 1440x1000 | `shoulder-1440.avif`, desktop background visible, mobile card hidden | 1 | 0px | CTA 52px, menu 44px |
| 768x1024 | `shoulder-960.avif`, desktop background visible, mobile card hidden | 1 | 0px | unchanged mast, lede, CTA, status, and motif |
| 390x844 | desktop background hidden, `shoulder-card-480.avif` visible at 350 by 196.875px | 1 | 0px | CTA 52px, form width 350px |
| 320x568 | desktop background hidden, `shoulder-card-480.avif` visible | 1 | 0px | CTA 52px, menu 44px, form width 280px |
| 844x390 | `shoulder-960.avif`, desktop background visible, mobile card hidden | 1 | 0px | CTA 52px, menu 44px |

The exact five-script order is unchanged:

1. `/assets/js/menu.js`
2. `/assets/js/shoulder-interest.js`
3. `/assets/js/route-context.js`
4. `/assets/js/enhance.js`
5. `/assets/js/conversion-dock.js`

Desktop section captures cover the opening, owner chapter and beats, agenda, experience spine, comparison, fit, quote, founding board, form, and menu. Tablet captures cover hero and aligned table. Mobile captures cover hero media, stacked comparison rows, Confirmed/Open board, form, FAQ, and footer. Landscape captures cover hero, action/status, and comparison.

The table renders across the full desktop and tablet width and becomes readable row cards at 390px and 320px without changing its semantic table source. Confirmed/Open text remains explicit without color. All three visible form inputs are 49px high, and the submit remains 44px high.

The menu opens with `aria-current="page"` only on Shoulder to Shoulder. Insights is no longer current. The unchanged Strategic Lens utility remains a normal `/work-with-nick/` fallback. Menu open/close and keyboard focus return pass, but a live Lens flow was not activated during Task 4.

Route-native spot checks establish exact `#founding-interest` href, expanded dock visibility in honest transition space, quote/form/status/hero protection where measured, and footer suppression. The implementer did not claim the complete compact lifecycle or full-document collision result at handoff; the subsequent independent read-only sweep is recorded separately below.

Primary retained directory:

- `/tmp/offers-task4-iab-primary/`

It contains 29 current JPEGs. Fifteen mislabeled, superseded, or mid-entry candidates are quarantined at:

- `/tmp/offers-task4-iab-primary/quarantine/`

## Approved specialized fallback evidence

The controller approved local Playwright plus installed Chrome only for the seven finite categories recorded below. Every valid artifact is labeled as fallback evidence.

### Native no-JavaScript and blocked-module fallback

- `/tmp/offers-task4-playwright-qa/runtime/nojs-native-fallback.json`
- `/tmp/offers-task4-playwright-qa/runtime/blocked-module-native-fallback.json`

Each run used only `Test Owner`, `owner@example.invalid`, and `Example Company`. Each recorded and aborted exactly one local native POST to `/shoulder-to-shoulder/` with `application/x-www-form-urlencoded` and this exact body:

```text
form-name=shoulder-to-shoulder&bot-field=&name=Test+Owner&email=owner%40example.invalid&business=Example+Company
```

Neither run initialized or depended on the enhancement. Neither sent a real Netlify or external request. The blocked-module artifact contains only the expected blocked resource log and no unexpected application error.

### Accessibility tree

- `/tmp/offers-task4-playwright-qa/runtime/table-accessibility-tree.json`

Desktop 1440x1000 and mobile 390x844 each expose exactly one table named `Community versus Private 1:1 Advisory`, six rows, three column headers, five row headers, and ten cells.

### Reduced motion

- `/tmp/offers-task4-playwright-qa/runtime/reduced-motion.json`
- `/tmp/offers-task4-playwright-qa/runtime/reduced-motion-1440x1000.png`
- `/tmp/offers-task4-playwright-qa/runtime/reduced-motion-390x844.png`

Both viewports match the reduced-motion query, use automatic scroll behavior, expose zero running animations, expose zero transitions longer than 1ms, keep one visible H1, render meaningful hero content, retain zero overflow, and produce no application-origin warning or error.

### FAQ, anchors, and keyboard

- `/tmp/offers-task4-playwright-qa/runtime/faq-interaction.json`
- `/tmp/offers-task4-playwright-qa/runtime/anchors-interaction.json`
- `/tmp/offers-task4-playwright-qa/runtime/keyboard-interaction.json`

Native Enter opens the first FAQ, Space closes it, and focus remains on `SUMMARY`. The hero and real dock actions are normal same-tab `#founding-interest` links, set the exact hash, preserve `/shoulder-to-shoulder/`, align beneath the fixed header, and hide the dock over the founding content. Native fragment activation leaves focus according to browser behavior; focus retention on the link is observed but not required.

The keyboard trail covers the skip link, brand, menu, hero action, comparison link, all three form controls, submit, and FAQ summaries. Enter opens the menu, Escape closes it, focus returns to the menu toggle, and no simultaneous overlay or application-origin log occurs.

Specialized screenshots:

- `/tmp/offers-task4-playwright-qa/runtime/faq-open-focus-390x844.png`
- `/tmp/offers-task4-playwright-qa/runtime/hero-anchor-foundation-1440x1000.png`
- `/tmp/offers-task4-playwright-qa/runtime/dock-anchor-foundation-1440x1000.png`
- `/tmp/offers-task4-playwright-qa/runtime/keyboard-final-focus-390x844.png`

### Implementer enhanced rendered matrix limitation

The first bounded command stopped on a temporary order-sensitive event-object comparison after authored invalid submission had passed. The controller authorized one corrected rerun with exact field and key-set equality. That rerun passed authored invalid, synchronous failure, rejected failure, and all non-2xx UI, request, encoding, and event assertions, then stopped because the temporary harness treated Chrome's expected `Failed to load resource: 500` line from the intentionally fulfilled local failure as an application-origin error.

Per the controller's limit, the category stopped. No final JSON or partial result was retained, and the implementer made no rendered claim for the full authored/transformed enhanced matrix. No real or external submission occurred. The 60-category executable gate was the only complete evidence at implementation handoff for transformed initialization, exact enhanced POST, busy duplicate handling, failure, retained retry, success, reset, focus, arrow integrity, and UI-committed events.

### Implementer ten-row dock sweep limitation

The first approved 1440x1000 expanded attempt exceeded 59 seconds without producing an artifact. The exact orphaned process was terminated. The controller authorized one optimized attempt that would still use a fresh context/page and every real <=8px scroll position while precomputing static document-space rectangles. Its first 1440x1000 expanded row hit a 25-second hard stop before reaching the sweep because the temporary setup awaited an offscreen lazy image.

The full category then stopped as required. No row JSON, aggregate, or representative is retained. This is a harness setup limitation, not a dock pass or failure. Focused in-app Browser protection observations and the passing shared dock gates are reported separately and are not presented as a substitute for the missing ten-row result.

## Independent read-only review

The independent reviewer returned READY with no Critical or Important findings. Its authored and transformed form browser checks passed the full relevant lifecycle.

The reviewer also completed a ten-row, fresh-context, at-most-8px dock sweep across 10,972 positions:

- 1,633 honest restore positions;
- 8,179 protected positions; and
- 1,160 footer positions.

Visible-copy collision, protection-leak, unexpected-visibility, unexpected-hiding, mode-drift, flicker, wrong-href, overflow, and application-log counters were all zero.

These form and sweep results are ephemeral read-only reviewer evidence. The reviewer created no retained JSON or screenshots, and this report does not invent artifact paths for them. The two Minor review findings were documentation-only: the authored receipt visibility wording and the accounting for byte-identical anchor screenshots. Both are corrected in this round.

## Artifact encoding and exclusions

`/tmp/offers-task4-playwright-qa/encoding-dimensions-check.json` verifies all 35 current images:

- 29 in-app Browser JPEGs;
- 6 approved fallback PNGs;
- zero format or extension mismatches; and
- zero dimension mismatches.

Every retained image was reopened at original resolution. The quarantine contains the original JPEG-byte files that were first given `.png` names, superseded comparison and quote candidates, and three mid-entry scroll captures. Correctly labeled JPEG copies of the valid desktop captures are retained. No malformed, wrong-size, mislabeled, mid-entry, or superseded image remains in the current set.

The hero-anchor and dock-anchor screenshots are intentionally byte-identical because the two distinct actions converge on the same final fragment state. The retained set therefore contains 35 image files representing 34 unique bitmaps. `/tmp/offers-task4-playwright-qa/runtime/anchors-interaction.json` remains the distinct action-path proof for the separate hero and dock activations.

## Required final gates

All required gates passed fresh after the final production correction:

```text
PASS node scripts/qa-offers-forms.mjs
PASS node --check assets/js/advisory-constraint-map.js
PASS node --check assets/js/fractional-mandate-map.js
PASS node --check assets/js/emergency-triage.js
PASS node --check assets/js/shoulder-interest.js
PASS node --check assets/js/route-context.js
PASS node scripts/qa-section-foundations.mjs
PASS node scripts/qa-global-shell.mjs
PASS node scripts/qa-core-journey.mjs
PASS node scripts/qa-strategic-lens.mjs
PASS node scripts/qa-conversion-dock.mjs
PASS git diff --check
PASS scripts/qa-routes.sh 8593
```

The fresh route harness passed every production route, title/H1 check, forbidden string, Strategic Lens, Core journey, the 60-category offer gate, Global Shell, conversion dock, case-study, responsive-image, form-name, foundation, semantic-shell, menu, design-contract, fixture, and sitemap check. The offer-family gate remains invoked exactly once.

## Changed-file ownership

Implementation commit `2d39cb7` changes exactly the authorized implementation files:

- `assets/js/shoulder-interest.js`
- `shoulder-to-shoulder/index.html`
- `assets/js/route-context.js`, fragment only
- `scripts/qa-offers-forms.mjs`
- `scripts/qa-conversion-dock.mjs`, Shoulder fragment fixture only
- `scripts/qa-global-shell.mjs`, Shoulder fragment fixture only

The report and `progress.md` are the only documentation changes. `scripts/qa-routes.sh` did not require modification. No shared foundation, typography, weight, palette, menu engine, Lens engine, dock engine, footer, form-stepper, other production route, push, deployment, real form submission, or external message changed.

## Residual risk and review handoff

Production code and all required code gates are green. Retained rendered evidence establishes the complete visual redesign, responsive geometry, exact semantic table, explicit prelaunch truth, native fallback, reduced motion, FAQ focus, keyboard flow, canonical fragment behavior, and representative dock protection within the stated surfaces. Ephemeral independent read-only evidence additionally establishes the authored/transformed form lifecycle and the complete ten-row dock sweep described above.

The residual evidence boundary is that the independent form and sweep checks produced no retained JSON or screenshots. Live Strategic Lens coordination was not exercised. Five-viewport application console output is not claimed beyond the supported IAB observations and isolated fallback contexts. Independent review is READY with no Critical or Important findings; this documentation-only correction changes no production code, tests, or rendered artifacts.
