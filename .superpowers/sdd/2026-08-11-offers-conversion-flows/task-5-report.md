# Task 5 report: Unified private application and inquiry form system

Date: 2026-08-11

Plan: `docs/superpowers/plans/2026-08-10-offers-conversion-flows.md`

Parent authority: `docs/superpowers/specs/2026-08-10-sitewide-section-elevation-design.md`

Task authority: `.superpowers/sdd/2026-08-11-offers-conversion-flows/task-5-brief.md`

Implementation/test commit: `c9d4e71`

Review Fix Round 1 implementation/test commit: `96d7350`

Review Fix Round 2 implementation/test commit: `d658096`

Review Fix Round 3 implementation/test commit: `12e90b6`

Independent review: READY

## Status

Task 5 is complete and independently approved. The final read-only review evaluated HEAD `274068b`, returned exact disposition `READY`, and reported no Critical, Important, or Minor findings.

The scoped production and executable-test implementation plus Review Fix Rounds 1 through 3 are committed. The focused gate passes 92 categories: all 60 inherited offer categories, the 21 initial Task 5 categories, seven Round 1 categories, three Round 2 categories, and one Round 3 category. Every mandatory syntax, shared, route, and diff gate passes, and `scripts/qa-routes.sh` invokes the focused offer gate exactly once.

Independent Review Round 1 reproduced seven Important findings. The strict review-fix RED kept all 81 existing categories green and failed exactly seven new regressions. GREEN corrects the vendor-neutral event envelope, exact validation copy, active-step semantics, exhaustive pre-mutation capability validation and atomic rollback, Speaking receipt focusability, target-route success-link size, and complete hidden-state reset before the success event. Independent review remains pending after these fixes.

Independent Review Round 2 reproduced three remaining Important findings. Strict RED kept all 88 existing categories green and failed exactly three new regressions. GREEN now validates and pre-resolves every reached concrete metadata node plus detached generated-node API, removes unused Speaking control and generated-node requirements, validates the complete hidden target form before `requestSubmit`, contains every late observability failure, and transactionally restores entered data and the prior review state when reset or success-receipt commit work fails. Independent review remains pending after these fixes.

Independent Review Round 3 reproduced one remaining Important finding. Strict RED kept all 91 existing categories green and failed exactly one new regression. GREEN adds the missing generated field-error `getAttribute` and readable `parentNode` preflight, enumerates every used generated-node member, and makes field-error insertion transactional so repeated late failures cannot leak live or untracked nodes. Independent review remains pending after this fix.

The in-app Browser is the primary rendered tool. It passes the complete 1440x1000 authored flows for Private and Fractional, authored and transformed enhanced behavior, no-JavaScript and blocked-module native submissions, malformed fail-open behavior, controlled local failure/retry/success, reset and PII clearing, accessibility roles and names where captured, zero-storage instrumentation, route stability, no dock, no horizontal overflow, and the 1440x1000 Speaking compatibility flow. A forced-media fixture passes reduced-motion behavior for both target forms without changing production.

Four current-production rendered evidence boundaries remain explicitly unverified before independent review:

1. The exact five-viewport responsive matrix. The in-app Browser viewport override did not apply reliably. The controller approved a bounded local Playwright fallback and one corrected rerun. Both runs stopped on temporary harness false positives before the matrix completed.
2. Keyboard-only rendered completion. The in-app Browser did not activate a focused button through its locator or native keypress surfaces. The approved one-run local Playwright fallback stopped when its header-clearance assertion incorrectly treated the intentional top-of-page skip link as clipped.
3. The Round 2 affected runtime rerun. The in-app Browser was unavailable, and the single approved Chrome fallback stopped on its first evidence read because the temporary recorder object was absent.
4. The Round 3 affected repeated-error rerun. The in-app Browser tab/navigation/snapshot call timed out before returning page state, and the existing fallback approval did not cover this new category.

No partial result from the two incomplete matrices or either affected rerun is used as a pass. No final responsive or keyboard artifact was retained. These are evidence gaps, not reproduced production failures. The separately approved Round 1 fallback is scoped below. The Round 2 affected rerun stopped on its first recorder read, and the Round 3 affected rerun timed out before page state; both are explicitly unverified. This preliminary report makes no READY, final reviewer disposition, or Task 5 completion claim.

## Authority, preservation, and file audit

The task brief, plan, parent specification, owner decisions, current source, shared scripts, route context, existing reports, and focused/shared gates were audited before production edits. The implementation preserves both focused task shells, heroes, desktop and mobile media, metadata, H1s, ledes, hero actions and `#form` destinations, mini headers, route-specific back links, footers, privacy destination, complete copy, form identity, PP Neue Montreal and Anton, current 300/400/500 weight roles, palette, shared foundations, and exact external-script relationships.

The implementation/test commit contains only:

- `assets/css/forms.css`
- `assets/js/form-stepper.js`
- `private-advisory-application/index.html`
- `fractional-executive-inquiry/index.html`
- `scripts/qa-offers-forms.mjs`

The Review Fix Round 1 production/test commit contains only:

- `assets/css/forms.css`
- `assets/js/form-stepper.js`
- `scripts/qa-offers-forms.mjs`

The Review Fix Round 2 production/test commit contains only:

- `assets/js/form-stepper.js`
- `scripts/qa-offers-forms.mjs`

The Review Fix Round 3 production/test commit contains only:

- `assets/js/form-stepper.js`
- `scripts/qa-offers-forms.mjs`

`speaking-inquiry/index.html` is byte-for-byte unchanged at SHA-256 `a4560aee4aaa30f72cb26ddf61d4c34479d27808217cf32f49a86371e2ec2216`. No Task 6 file, design-system specimen, shared dock file, route harness, other route, or external system changed.

## Strict RED to GREEN

The strict test-only RED kept all 60 inherited Task 1 through 4 categories green and failed exactly the 21 intended Task 5 categories:

1. Private source shell and five-step native-first contract.
2. Fractional source shell and four-step native-first contract.
3. Exact 38-control Private and 29-control Fractional manifests.
4. Exact privacy, failure, success, back-link, and submit copy.
5. Approved subgroups and three `Why this question` disclosures per route.
6. Shared tokenized responsive form CSS.
7. Atomic idempotent author state and native fail-open initialization.
8. Complete Private/Fractional missing-capability matrices.
9. Zero persistence and dormant explicit session gate.
10. Private authored/transformed navigation, focus, range, and value retention.
11. Fractional authored/transformed navigation, focus, and value retention.
12. Complete and per-step linked validation.
13. Ownership-safe incremental error cleanup.
14. Safe ordered review and Edit focus.
15. One exact same-origin URL-encoded enhanced POST.
16. Busy and duplicate-submit behavior.
17. Failure, post-failure edit, and current-value retry.
18. 2xx-only success, reset, PII clearing, and receipt focus.
19. Exact post-commit PII-free experience events.
20. Byte-identical Speaking authored/transformed compatibility.
21. No-dock global-shell and source-only Netlify boundaries.

GREEN initially reported all 81 categories passing. A rendered target-size finding then followed its own focused RED/GREEN cycle: the IAB measured generated error-summary links at 17px high and the range input had no 44px interaction height. The CSS category alone failed while the other 80 categories stayed green. The minimal fix gives the range input, generated error links, and inline privacy link an explicit 44px minimum target. IAB remeasurement reports the error link at 44px and the range at `min-height: 44px` with zero page overflow.

### Review Fix Round 1 RED to GREEN

The independently reproduced review findings received seven focused real-module regressions. Before production changes, all 81 existing categories remained green and only these seven categories failed:

1. `nc:experience` event type with exact `detail`.
2. Exact error-summary heading, introduction, required, email, URL, and generic messages.
3. Exactly one `aria-current="step"` item in every enhanced state.
4. Exhaustive per-node capability validation plus atomic commit rollback.
5. Programmatic focus on the unchanged Speaking success receipt.
6. A rendered 44px minimum target for Task 5 success-return links.
7. Full Step 1 reset before the synchronous succeeded-event snapshot.

The validation regression also reproduces and protects the realistic transition from an existing required error to a malformed email or URL, so the controller-owned message and linked summary do not remain stale. GREEN is 88/88 categories with all seven findings resolved.

### Review Fix Round 2 RED to GREEN

The three remaining independently reproduced findings received three focused real-module categories. Before production changes, all 88 existing categories remained green and only these categories failed:

1. Exhaustive concrete/generated capability validation, recoverable detached construction, and a narrowly exact Speaking profile.
2. Complete DOM-order validation of hidden earlier controls before the final enhanced `requestSubmit` boundary.
3. Non-leaking `CustomEvent` constructibility, best-effort event delivery, and transactional rollback for late reset/receipt/focus failures.

GREEN is 91/91. The capability category covers nested groups, legends, every label, outputs, steps/headings/progress/receipts/nav/review/error surfaces, all indexed controls and select options, and every generated review/error tag API. It also proves late generated summary and review construction cannot expose partial live DOM. Speaking continues to initialize and submit when unused control `setAttribute`, `focus`, or geometry APIs, unused review text, unused select-option selection state, or unused generated-button disabled state are absent.

The final-activation regression makes an earlier hidden email invalid only after review is reached. Both target modes reveal the owning step, commit the exact linked field/summary UI, focus the summary, emit the post-state `validation_failed` / `full-form` event, issue zero requests, and keep `requestSubmit` at zero. Direct/native submit still retains its full-form validation guard.

Late-constructor and throwing-dispatch fixtures cover navigation, submitting, failure, retry, and success without an uncaught exception or stuck busy state. Throwing reset, receipt reveal, and success focus fixtures restore every value, checked state, selected option, range output, error/review node, current step, progress/nav state, and usable controls before exposing and focusing one failure receipt and emitting only the coherent failed outcome.

### Review Fix Round 3 RED to GREEN

The remaining independently reproduced finding received one focused real-module category. Before production changes, all 91 existing categories remained green and only the new category failed. Both target modes initialized despite missing generated field-error `p.getAttribute`, missing `p.parentNode`, or a throwing `p.parentNode` read. A late generated `p.getAttribute` failure then occurred after insertion but before registration, leaving one live untracked field-error node after the first activation and two after the repeated activation.

GREEN is 92/92. The generated-node matrix now removes every method, property, and class-list member used across `p`, `h2`, `ul`, `li`, `a`, `section`, `h3`, `button`, `div`, `dl`, `dt`, and `dd` nodes rather than testing one representative member per tag. Task 5 field-error `p` detection explicitly requires callable `setAttribute` and `getAttribute`, readable `textContent` and `parentNode`, and callable `classList.add` before mutation.

`addFieldError` now registers the controller-owned record before append. If append or any later ARIA/error-ID operation throws, it removes that record and asks the already validated control parent to remove the node before the outer validation snapshot restores control ARIA, summary, and focus state. Two repeated late failures on each target route leave zero live or untracked field-error nodes, no summary or ARIA drift, unchanged focus/current step, usable navigation, and zero `requestSubmit` or network calls.

## Source and progressive-enhancement contract

Private keeps exactly 38 editable controls across five durable steps. Fractional keeps exactly 29 editable controls across four durable steps. Both forms author:

- their exact form name, `method="POST"`, `data-netlify="true"`, and `netlify-honeypot="bot-field"`;
- hidden exact `form-name` and honeypot controls;
- `data-persist="none"` and `aria-busy="false"`;
- one visible real `type="submit"` native fallback;
- author-hidden enhanced progress, current-step, counter, and Back state; and
- exact failure, privacy, submit, and success copy.

The controller validates the complete mode-specific contract before any listener-owned mutation. Private and Fractional initialize through named `task5-private` and `task5-fractional` paths. Speaking initializes through the narrower named `speaking-compat` path. Unknown forms remain untouched.

After complete validation, Private and Fractional expose one current step, named progress, `aria-current="step"`, visible completion text, linked value-free error summaries, ownership-safe field errors, safe text-only review DOM, exact Edit navigation, explicit busy/failure/retry/success states, and post-state PII-free events. The module uses no `innerHTML`, `outerHTML`, `insertAdjacentHTML`, alternate transport, console logging, history mutation, scoring, qualification, or personalization.

## Capability matrices and fail-open proof

The real-production-module matrix removes each required member from authored fixtures. Round 2 supersedes representative traversal with pre-resolved metadata and exhaustive concrete-node checks: every indexed step, heading, nested group, legend, label, output, progress item/list/current name, visible control, select option, control parent, receipt, nav control, review/error node, identity control, and honeypot is validated before listener-owned mutation. Round 3 completes the detached-node matrix by removing every individual method, property, and class-list member used across generated `p`, `h2`, `ul`, `li`, `a`, `section`, `h3`, `button`, `div`, `dl`, `dt`, and `dd` nodes. The Task 5 field-error `p` probe includes `getAttribute` and readable `parentNode` before the live form changes.

Private and Fractional validate only the APIs their enhanced path reaches, including reset, control error/focus/geometry, progress, linked summaries, review Edit state, complete submission, and the event surface. `CustomEvent` is constructed once during detection without dispatching or leaking an experience event. Form labels, group legends, output references, owner-step indexes, option labels, and select display text are resolved once before enhancement, so validation and review do not perform unvalidated dynamic queries.

Speaking uses a separate narrow profile. It requires its actual traversal, step-heading focus/geometry, native `checkValidity` and `reportValidity`, review construction, request, failure, and success APIs, but does not require Task 5 reset/event/progress/error-summary APIs or unused control focus, control geometry, control `setAttribute`, review text, select-option selected state, or generated Edit disabled state.

For every failed row, the pre-initialization native snapshot remains exact: all questions visible, enhanced progress/counter/completion hidden, native nav/submit visible with exact type and label, no ready marker, no listener-owned state, and zero request, event, storage, focus, scroll, or reset side effect.

Speaking now requires `reportValidity` on every one of its 19 reachable controls before any mutation, in addition to its narrower compatibility profile. Its pre-initialization authored DOM stays unchanged for every missing required compatibility capability. Separate executable rows prove Speaking still initializes when Task 5-only `form.reset`, `CustomEvent`, or `window.dispatchEvent` is absent. The unchanged success receipt receives `tabindex="-1"` immediately before confirmed-success focus.

Commit-failure fixtures make a Task 5 form capability disappear between validation and commit and make a later progress mutation throw. Listener ownership, step visibility, progress/current/completion attributes, nav state, counter, labels, and ready state all roll back to the exact authored snapshot with no request, event, focus, scroll, storage, or reset side effect. Later generated-node failures roll back only the attempted action and leave the already enhanced form coherent and usable. Field-error insertion records ownership before append and removes through the validated parent on failure, so an exception after append cannot leave a duplicate or untracked live error node.

Malformed name, method, persistence value, hidden identity, durable step metadata, duplicate/missing hooks, and unknown-form fixtures also retain their mode-appropriate authored baseline. Speaking is never made to satisfy the new Task 5 markup contract.

## Authored and transformed runtime evidence

The executable gate builds each transformed fixture by removing only `data-netlify` and `netlify-honeypot` from the authored form and runs the real production module.

Private authored and transformed fixtures pass exact five-step navigation, Back, current progress/counter, range output, live value retention, per-step and complete validation, linked summary navigation, incremental correction, safe four-group review, every Edit destination, exact POST, busy duplicate prevention, all failure classes, post-failure edits, current-value retry, 2xx-only success, one reset, complete editable-PII clearing, default range/output restoration, hidden identity preservation, success focus, URL/hash stability, zero storage, and exact post-commit event order.

Fractional authored and transformed fixtures pass the equivalent four-step contract with the exact three review groups and its complete control manifest.

Speaking authored and transformed fixtures pass the current four-step normal-JavaScript contract, per-step native validation, Back/Continue, review, every Edit destination, exact failure/retry request pair, 2xx-only success, retained entries with no reset, exact receipt, zero storage, and zero Task 5 events.

## Controlled local transport

All rendered submissions used the isolated server at `http://127.0.0.1:8631`. It recorded requests in memory, returned a controlled 503 for the first enhanced request and 204 for the retry, never forwarded a request, and was stopped and removed after verification. Synthetic `.invalid` addresses and synthetic names/companies were used. Encoded bodies, profiles, logs, screenshots, traces, and storage dumps were not retained.

Observed enhanced requests were exact same-origin `POST /` with `Content-Type: application/x-www-form-urlencoded`:

| Mode | Requests | Response sequence | Encoded key count | Identity first | External request |
| --- | ---: | --- | ---: | --- | --- |
| Private authored | 2 | 503, 204 | 32 | yes | none |
| Fractional authored | 2 | 503, 204 | 26 | yes | none |
| Speaking authored | 2 | 503, 204 | 21 | yes | none |

Private retry included the post-failure edit and excluded the superseded value. Fractional retry did the same. Forced duplicate activation during busy state produced no additional request.

No-JavaScript native evidence recorded one local POST to `/private-advisory-application/?fixture=nojs` with 28 keys and one to `/fractional-executive-inquiry/?fixture=nojs` with 25 keys. Deliberately blocked-module fixtures also submitted only to their current local route. The server deliberately stopped each native submission locally. No real Netlify, Calendly, analytics, or other external endpoint received form data.

Review Fix Round 1 used a separate in-memory local-only recorder at `http://127.0.0.1:53863`. One confirmed 204 submission per Private, Fractional, and Speaking recorded exact URL-encoded `POST /` requests with 28, 25, and 21 keys respectively. No external request occurred. The temporary recorder, harness, and all synthetic state were removed; no encoded body or artifact was retained.

## In-app Browser rendered evidence

### Private 1440x1000

The authored instrumented route passes one visible step, five-item progress, paired short-field grids, exact current/count labels, zero overflow, no `.sx-progress`, no `[data-sx-dock]`, no fixed/sticky form component, and zero storage calls. Empty Continue creates one focused named alert with the exact four required errors. Every generated link resolves to its owning control and reveals/focuses the correct step. An invalid optional URL creates the one expected optional error and correction clears it.

All native control types were exercised: select, radio, range with live output, checkbox, multiline textarea, and native help disclosures. Long unbroken values wrap in the four-group review with zero overflow. Every Edit action returns to and focuses its exact step heading.

The controlled failure run commits `Sending…`, disables relevant actions, exposes and focuses the exact failure receipt after 503, retains every value, allows an edit, and retries current data. The 204 retry hides the form, exposes and focuses the exact success receipt, clears editable PII, clears review/errors, restores the range and output to 7, preserves identity/honeypot, keeps the route/hash unchanged, and leaves storage at zero. Event order and allowlists match the executable contract.

### Fractional 1440x1000

The equivalent authored run passes four-step progress, paired grids, required Name/Company/Email errors, one optional URL error, revenue/help disclosure, checkbox, select, date, multiline and long values, three review groups, every Edit action, local 503 failure, edit-after-failure, current-value 204 retry, exact receipt focus, PII clearing, identity preservation, stable URL, zero storage, no dock, and zero overflow.

### No-JavaScript, blocked module, malformed setup, and transformed forms

Both no-JavaScript pages expose all questions, hide enhanced progress/counter/Back, retain the visible nav shell and exact native submit, and complete one local native POST. Both deliberately blocked-module pages retain the same Task 5 native baseline and local-only submission. Both malformed durable-step fixtures remain completely native with no ready marker, no focus/scroll mutation, and no partial hiding.

Both post-Netlify transformed target routes initialize and complete controlled 503 failure plus 204 retry/success with exact storage and event state. The transformed runtime does not reconstruct the stripped discovery attributes.

### Accessibility trees and semantics

The Private IAB accessibility snapshots expose one named progress navigation with current/count/list state; real fieldsets and legends; persistent labels; a named alert and linked errors; review headings and uniquely named Edit buttons; and the success status receipt. Speaking snapshots expose its real four-step groups, native labels, named review region, review headings and Edit buttons, counter/nav, and exact receipt. Fractional was exercised through accessible label and role locators across its complete IAB flow, but a separate full Fractional tree snapshot was not captured; that rendered tree remains an explicit evidence gap even though static and executable semantic gates pass.

### Speaking 1440x1000 compatibility

The unchanged Speaking page initializes to one visible step and `Step 1 of 4`. Empty Continue focuses `spk-name`. The run covers all four steps, Back/Continue, select/date/multiline controls, long review values, every Edit button with exact heading focus, one local 503 failure, one 204 retry/success, stable route, zero overflow, zero storage calls, and zero Task 5 events. Its current success behavior intentionally retains entries and performs no Task 5 reset.

Speaking's existing no-JavaScript `noscript` baseline and blocked-module limitation are not migrated or claimed fixed. In particular, Task 5 does not add a visible native submit when Speaking's shared controller is blocked.

### Review Fix Round 1 affected 390x844 checks

The in-app Browser became unavailable before it could open a Review Fix page. The exact limitation was `Browser is not available` for both the existing binding and one documented fresh selection attempt. The controller approved one bounded local Chromium/Playwright fallback for only the affected findings. This is fallback evidence, not IAB evidence and not a substitute for the incomplete full responsive or keyboard matrices.

At an exact inner viewport of 390x844, Private and Fractional pass the exact linked alert heading/introduction, required error, required-to-malformed email/URL message transition, one current progress item through navigation and review, and one Step 1 current item after hidden success reset. Their `nc:experience` events use the exact vendor-neutral type/detail, and the synchronous succeeded listener sees Step 1 state, cleared review/errors, restored nav/label/current state, hidden form, visible receipt, and receipt focus before the event returns. Both success-return links compute and render at least 44px high.

At 390x844, the unchanged Speaking page begins without a receipt `tabindex`, completes one local 2xx flow, then exposes `tabindex="-1"` and real receipt focus while emitting zero Task 5 events. This affected check does not claim the complete mobile Speaking compatibility matrix.

### Review Fix Round 2 affected rendered check

The in-app Browser runtime connected, but its first local tab action returned `Browser is not available`. The controller approved one bounded local Chrome/Playwright fallback for only the Round 2 affected behaviors. The target route loaded from the temporary local server, but the first evidence read found the injected in-memory recorder object absent and raised a clear harness failure. Per the one-run stop rule, the category stopped immediately before any assertion or submission.

Round 2 rendered evidence is therefore unverified. No Round 1 browser result is presented as proof for the changed Round 2 controller. The local server log recorded only GET requests and zero POST requests; no request reached Netlify or another external endpoint. The 390x844 override was reset, the browser session was finalized, the stdin-served local recorder was stopped, and no screenshot, JSON, body, log artifact, trace, profile, or temporary file was retained.

### Review Fix Round 3 affected rendered check

The in-app Browser remained the primary surface. A read-only local preview server started on `127.0.0.1:53912`, but the single tab/navigation/snapshot call timed out before returning a tab, DOM snapshot, or other page state. The server was stopped immediately after that bounded failure. The existing Chrome fallback approvals covered prior responsive, keyboard, and Round 2 categories only, not this new repeated field-error insertion category, so no unsupported fallback was attempted.

Round 3 affected rendered evidence is therefore unverified. No form activation or submission occurred, the preview server received no POST, no request reached Netlify or another external endpoint, and no screenshot, JSON, body, log artifact, trace, profile, or temporary file was retained. The executable real-module regression remains the evidence for missing/throwing preflight members and repeated late insertion rollback.

## Reduced-motion forced-media fixture

The IAB could not emulate the operating-system media setting directly. The controller approved one temporary served fixture that changed only:

```text
@media (prefers-reduced-motion: reduce)
```

to:

```text
@media all
```

An exact diff proved that was the sole CSS difference. This is forced-media fixture evidence, not native OS emulation. At 1440x1000 on both target routes, the fixture produced one visible current step, immediate hidden/progress state, body focus and scroll Y 0 at initialization, zero meaningful transition durations, zero meaningful animation durations, automatic form scroll behavior, immediate focused error summary, immediate linked-control focus, stable validation state, and zero storage calls. The fixture and server were removed afterward.

## Browser diagnostic classification

Application-authored output: IAB warn/error log queries returned no application-authored console output during ordinary authored flows, transformed flows, controlled failure/retry/success, Speaking compatibility, or the final target-size recheck. Source and runtime gates also prohibit `console.*` in `form-stepper.js`.

Browser-generated failed-resource diagnostics: the blocked-module condition requested `/assets/js/form-stepper.blocked.js`, which the controlled server returned as 404. The IAB developer-log surface returned no entry for that controlled resource failure, so this report records the exact expected network condition without claiming the browser emitted no diagnostic.

Intentional local failure transport: the enhanced failure path received an intentional local 503 from `POST /`. The IAB developer-log surface returned no warning/error entry, while the UI committed the exact failure state. This report classifies the 503 as controlled transport evidence and does not describe the entire browser console as universally clean.

Review Fix fallback diagnostics: Chromium reported each confirmed local 204 `POST /` as `requestfailed` with `net::ERR_ABORTED`. The recorder independently confirmed all three 204 requests and their exact local method/path/content type. No application console message or page exception occurred, and no external request was attempted. These three entries are classified as browser transport diagnostics tied to the controlled local 204 responses, not application-authored output.

No unexpected application exception, page-script warning, unrelated failed resource, or external request was observed on any claimed IAB path.

## Zero-storage and privacy evidence

Instrumentation wrapped `sessionStorage.getItem`, `setItem`, and `removeItem` before the production controller loaded. Private, Fractional, and Speaking remained `{ get: 0, set: 0, remove: 0 }` across initialization, validation, navigation, review, Edit, failure, retry, success, and the applicable reset behavior. The executable gate repeats the lifecycle for authored and transformed modes.

The only production persistence gate is exact and dormant: `form.getAttribute('data-persist') === 'session'`. Private and Fractional author `none`; Speaking's missing attribute is also not `session`. Production contains no localStorage, cookie, IndexedDB, Cache API, service-worker, URL/history, window-name, clipboard, analytics, or alternate persistence path. Events contain only allowlisted route/mode/state/action values and are emitted after matching UI state; Speaking emits none.

## Required viewport matrix and exact evidence boundary

| Route | Viewport | Primary/fallback tool | States validly claimed | Result |
| --- | --- | --- | --- | --- |
| Private | 1440x1000 | IAB primary | default, required error, optional URL error, correction, all five steps, help/native controls, long review, every Edit, busy, 503 failure, edit-after-failure, 204 retry, success/reset | pass |
| Fractional | 1440x1000 | IAB primary | default, required error, optional URL error, correction, all four steps, help/native controls/date, long review, every Edit, busy, 503 failure, edit-after-failure, 204 retry, success/reset | pass |
| Speaking | 1440x1000 | IAB primary | required validation, four steps, Back/Continue, long review, every Edit, 503 failure, 204 retry/success | pass |
| Private/Fractional | 768x1024 | IAB attempt plus approved fallback | no completed responsive matrix claim | unverified |
| Private/Fractional | 390x844 | Round 1 approved fallback; Round 2 affected rerun stopped on recorder failure | Round 1 findings passed on `96d7350`; current Round 2 affected rendered behavior is unverified | historical bounded pass; current unverified |
| Private/Fractional | 320x568 | IAB attempt plus approved fallback | no completed responsive matrix claim | unverified |
| Private/Fractional | 844x390 | IAB attempt plus approved fallback | no completed responsive matrix claim | unverified |
| Speaking | 390x844 | Round 1 approved fallback; Round 2 affected rerun stopped on recorder failure | Round 1 receipt focus passed on `96d7350`; current Round 2 affected rendered behavior is unverified | historical bounded pass; current unverified |

The IAB viewport capability was asked for 768x1024, but the existing tab remained 1440x1000. Reapplying the override and opening a fresh tab produced the backend default 1280x720 with the tablet media query false. The category stopped in IAB after that clear capability failure.

The first approved responsive fallback run launched local Chromium but counted the intentional offscreen `aria-hidden` Netlify honeypot as clipped content and stopped at Private 1440x1000 default. The controller approved one corrected rerun excluding only that honeypot subtree. The corrected run passed that boundary and advanced to Private Step 2 at 1440x1000, then stopped because the temporary harness incorrectly required every step to contain `.nc-form-grid`; Step 2 intentionally contains no grid. Per the bounded-stop rule, no further run occurred. No partial row or viewport is claimed.

## Keyboard evidence boundary

The IAB focused the real valid Continue button, but locator `press("Enter")`, locator `press("Space")`, and native CUA `ENTER` produced no activation or step change. Pointer activation remained correct. The controller approved one keyboard-only fallback for the two target forms and Speaking, limited to Tab order, Enter/Space activation, linked-error focus, review Edit focus, and visible focus.

The local Chromium run correctly placed the first Tab on the visible skip link, but the temporary harness applied fixed-header clearance to that intentional top-of-page link and stopped before reaching the form. No rerun was authorized. Rendered keyboard-only completion, reverse navigation, error-link activation, Edit activation, and visible form focus are therefore unverified. Executable focus/order contracts and IAB pointer-triggered focus states pass, but they are not substituted for the missing native rendered keyboard category.

## Ephemeral evidence and cleanup

No Task 5 screenshot, JSON result, encoded body, trace, video, browser profile, or storage dump was added to the repository or retained in an artifact directory. The temporary local files were:

- `/tmp/task5-iab-server.cjs` - IAB local recorder and served fixtures;
- `/tmp/task5-responsive.py` - approved responsive fallback harness;
- `/tmp/task5-keyboard.py` - approved keyboard-only fallback harness;
- `/tmp/task5-review-server.mjs` - approved Review Fix local-only recorder; and
- `/tmp/task5-review-fallback.mjs` - approved bounded Review Fix rendered harness.

All five were removed. The servers on ports 8631 and 53863 were stopped, the listeners were confirmed absent, IAB synthetic state was cleared through page replacement/closure, the earlier temporary viewport override was reset, and all owned QA tabs were closed. The Round 1 Review Fix IAB attempt opened no page or tab because the browser binding was unavailable. Round 2 used no temporary file: its recorder was served from stdin on port 41755, then stopped after the bounded harness failure; the viewport override was reset and the Chrome session was finalized. Round 3 used a read-only standard local server on port 53912; the IAB call timed out before returning page state, and the server was stopped immediately without a fallback or retained artifact. Screenshots viewed inside the IAB tool were ephemeral and were not written to disk. No evidence file is promised to remain available.

## Mandatory gates

Fresh results after Review Fix Round 3:

- `node scripts/qa-offers-forms.mjs`: PASS, 92/92 categories.
- `node --check assets/js/form-stepper.js`: PASS.
- `node --check assets/js/advisory-constraint-map.js`: PASS.
- `node --check assets/js/fractional-mandate-map.js`: PASS.
- `node --check assets/js/emergency-triage.js`: PASS.
- `node --check assets/js/shoulder-interest.js`: PASS.
- `node --check assets/js/route-context.js`: PASS.
- `node --check assets/js/conversion-dock.js`: PASS.
- `node scripts/qa-section-foundations.mjs`: PASS.
- `node scripts/qa-global-shell.mjs`: PASS.
- `node scripts/qa-core-journey.mjs`: PASS.
- `node scripts/qa-strategic-lens.mjs`: PASS.
- `node scripts/qa-conversion-dock.mjs`: PASS.
- `git diff --check`: PASS.
- `scripts/qa-routes.sh 53913`: PASS.
- Focused offer-family invocation count inside `scripts/qa-routes.sh`: exactly 1.
- Speaking SHA-256: `a4560aee4aaa30f72cb26ddf61d4c34479d27808217cf32f49a86371e2ec2216`.

## Residual items for independent review

- Complete responsive geometry and interaction at 768x1024, 390x844, 320x568, and 844x390 for both target routes.
- Speaking normal-JavaScript compatibility at 390x844.
- Native keyboard-only rendered flow for Private, Fractional, and Speaking.
- A separate full rendered Fractional accessibility-tree capture.
- Native OS reduced-motion emulation, if the reviewer has a reliable media-emulation surface. The implementer evidence is explicitly the approved forced-media fixture.
- Current-production rendered verification of the Round 2 hidden-invalid, success-transaction, Speaking receipt-focus, and 390x844 success-link behaviors; the single approved fallback stopped on its recorder harness before assertions.
- Current-production rendered verification of the Round 3 repeated field-error activation and cleanup behavior; the primary IAB call timed out before returning page state and no fallback was authorized for this category.
- Speaking's blocked-module native-submit migration remains intentionally outside Task 5 and must remain unclaimed.

## Final independent review closeout

The independent reviewer returned `READY` at reviewed HEAD `274068b`. Review Fix Round 3 implementation `12e90b6` resolves the final generated field-error capability and transactional-cleanup finding. No Critical, Important, or Minor findings remain.

The final independent 390x844 Chrome check verified two current-code paths that the implementer-side Round 3 browser attempt left explicitly unverified. With generated field-error `p.getAttribute` absent, both target routes retained the exact native fail-open form state. With a late field-error fault injected after preflight, two repeated activations on each route produced coherent rollback with zero live, duplicate, or untracked field-error nodes, exact summary/ARIA/focus/navigation state, zero requests, and zero application errors. This reviewer evidence closes the Round 3 affected rendered gap without rewriting or generalizing the historical responsive, keyboard, accessibility-tree, or native reduced-motion limitations above.

Final review traceability:

- initial implementation/test: `c9d4e71`; preliminary evidence: `4961f04`;
- Review Fix Round 1 implementation/test: `96d7350`; pending-review evidence: `51dd9bc`;
- Review Fix Round 2 implementation/test: `d658096`; pending-review evidence: `02e6e08`; and
- Review Fix Round 3 implementation/test: `12e90b6`; pending-review evidence and reviewed HEAD: `274068b`.

At final review, the focused gate passed 92/92, every mandatory syntax/shared/route/diff gate passed, the focused gate remained invoked exactly once, and `speaking-inquiry/index.html` remained byte-identical at SHA-256 `a4560aee4aaa30f72cb26ddf61d4c34479d27808217cf32f49a86371e2ec2216`. The reviewed tree was clean. All temporary Task 5 evidence, local servers, fixtures, profiles, logs, and browser state remained removed or finalized; no sensitive or rendered artifact was retained or committed.

The residual unclaimed items above remain exactly that: unclaimed evidence boundaries, not inferred passes. Speaking's blocked-module native-submit migration remains outside Task 5.

Independent review: READY

Task 5 status: Complete and independently approved
