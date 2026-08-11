# Task 3 report: Emergency Room bounded decision triage

Date: 2026-08-11

Plan: `docs/superpowers/plans/2026-08-10-offers-conversion-flows.md`

Parent authority: `docs/superpowers/specs/2026-08-10-sitewide-section-elevation-design.md`

Task authority: `.superpowers/sdd/2026-08-11-offers-conversion-flows/task-3-brief.md`

Implementation commit: `24d8cdc`

Review Fix Round 1: evidence-only correction; no production or test change

## Status

The scoped implementation and Review Fix Round 1 evidence correction are complete, and all required static, executable, syntax, and route gates pass. Primary in-app Browser acceptance covers the Emergency Room page at all five required viewports, every redesigned section, the neutral triage state, all three explicit selected states, native FAQ behavior, responsive geometry, and application-origin console output. Approved bounded local Chrome checks cover native keyboard activation, no-JavaScript and deliberately blocked-module fallback, reduced motion, artifact encoding, the ten-row adaptive-dock sweep, and four settled replacement hero captures after the in-app Browser recovery returned unavailable.

The final dock sweep is clean across 8,416 sampled positions. A bounded route-specific menu and Strategic Lens smoke established mutually exclusive overlays and menu focus return, but it did not establish a stable visible-dock precondition. Live menu/Lens dock suppression is therefore not claimed. The exact limitation and the remaining navigation boundary are recorded below.

## Section-by-section design and preservation audit

The page was audited before production changes. No authority conflict was found. The implementation preserves the complete cinematic hero, desktop and mobile media, masthead, H1, lede, pulse motif, hero booking action, metadata, schema, image alt text, menu, shell, footer, all approved copy, the 60-minute policy, hidden pricing, PP Neue Montreal and Anton, and the route's existing 300, 400, and 500 weight roles.

- Decision pressure: the two complete source paragraphs form one editorial loop with the four exact repeated questions as distinct thoughts. It does not score, diagnose, or assess the visitor.
- Decision brief: The Read, The Recommendation, The Reason, and The First Action form one aligned four-field brief with the complete owner-responsibility conclusion.
- Symptom ledger: all eight approved situations appear once across the structural-only People & authority, Commercial pressure, and Strategic move groups.
- Boundary triage: the visitor can explicitly choose one of three public routing boundaries. It begins neutral and does not infer need, qualification, severity, or fit.
- 60-minute movement: Context, Constraint, Read, and Move organize the four exact existing steps without invented minute allocations or progress claims.
- Authority and readiness: the authority-to-act and licensed-professional limits remain a clear two-sided boundary.
- FAQ: all four native disclosures and exact answers remain usable without JavaScript.
- Direct close: the exact heading, supporting sentence, Calendly action, Contact alternative, and booking-confirmation copy remain intact.

Each section has a distinct route-local composition. No fake medical monitor, treatment metaphor, countdown, availability inventory, score, dashboard, progress percentage, or in-body Strategic Lens entry was added. No shared foundation, font, weight, token, palette, section CSS, shell, footer, menu, route-context, Lens, conversion-dock, other-route, pricing, booking, or licensed-advice file changed.

## Strict RED to GREEN

The offer-family gate was extended before production implementation. The strict test-only RED kept all 33 inherited Advisory and Fractional categories green and failed 13 intended Emergency Room categories:

1. strict defensive triage lookup;
2. exact records, authored panels, and complete fallback;
3. author-hidden native controls, neutral stage, and accessible state;
4. hero, metadata, shell, footer, and script-order preservation;
5. exact decision loop, brief, and symptom ledger;
6. exact 60-minute movement and authority boundary;
7. native FAQ, policy, destinations, and direct close;
8. narrow route-local dock protection;
9. responsive order, stable geometry, focus, type, and reduced motion;
10. module safety;
11. atomic neutral initialization;
12. exact state, action, announcement, and changed-only event behavior; and
13. fail-closed malformed setup behavior.

GREEN added the route composition, exact JSON island, complete progressive fallback, strict engine, changed-only event, responsive state geometry, and one retained offer-gate invocation. The finished focused gate passes 46 categories: all 33 inherited categories plus 13 Emergency Room categories.

Two rendered accessibility defects were reproduced with focused test-only REDs while the other 45 categories stayed green:

1. The route used an undefined focus token, so the computed outline was `none`. The route-local focus declaration now uses the existing `--signal-hover` token and renders a 2px solid outline.
2. The shared instrument's generated selected checkmark changed the native button's accessible name. A route-local pseudo-element override removes that generated content while retaining the authored text-plus-diamond `Selected` cue and `aria-pressed` state.

No shared CSS was changed for either fix.

## Exact canonical triage records

Canonical data, DOM, visual, and native tab order is `decision`, `ownership`, `legal`. Each record has exactly seven fields.

| ID | Label | Result | Heading | Guidance | Action | Href |
| --- | --- | --- | --- | --- | --- | --- |
| `decision` | One defined business problem or decision | `session` | One focused session | It fits whenever there is a defined problem that can be meaningfully advanced in one focused session. | Book The Emergency Room | `https://calendly.com/nickcavuoto/the-emergency-room-60-minute-session` |
| `ownership` | A larger cross-functional challenge | `mandate` | Fractional Executive | Larger cross-functional challenges may be better suited to Fractional Executive work. | Explore Fractional Executive | `/fractional-executive/` |
| `legal` | Legal, tax, medical, or licensed financial advice | `licensed` | Use the appropriate licensed professional | The Emergency Room is not a substitute for legal, tax, medical, or licensed financial advice. Engage the appropriate licensed professional for those questions. | Read the disclaimer | `/disclaimer/` |

`triageDecision(records, id)` requires that exact three-record order and exact seven-field schema. It rejects missing, extra, partial, duplicated, reordered, unknown, unsafe, non-string, or non-canonical data, returns the matching validated record or `null`, and never mutates its input.

## Enhancement, fallback, and event contract

The author state exposes a complete ordered semantic fallback with all three labels, headings, guidance statements, actions, real destinations, and correct external-link attributes. Enhancement-only controls and the shared stage are author-hidden. Complete schema and DOM validation atomically reveals the neutral instrument and hides the duplicate fallback. Missing or malformed JSON, controls, stage, panels, links, IDs, order, attributes, or fallback re-hide dead controls and retain or restore the canonical fallback. Initialization is idempotent.

No option is selected at initialization and no event is emitted. One changed explicit selection:

- keeps focus on the native button;
- leaves scroll, URL, and history unchanged after target placement;
- preserves the stage footprint;
- sets exactly one `aria-pressed="true"` control;
- exposes one operable panel while the other two remain inert, hidden, non-interactive, and layout-stable;
- exposes the authored text-plus-shape cue;
- announces only `<label> boundary shown.` in a separate polite atomic status; and
- emits exactly one PII-free event.

```text
event: emergency_triage_select
route: /emergency-room/
mode: emergency
state: selected
action: decision | ownership | legal
```

Repeat selection and invalid targets are silent. The module uses safe text assignment and no forms, storage, cookies, network, scoring, aggregation, diagnosis, personalization, unsafe HTML construction, query state, history mutation, focus movement, or scrolling.

The licensed path exposes only the approved licensed-professional boundary and `/disclaimer/`. It never exposes the Calendly action. The larger-mandate path links only to `/fractional-executive/` and makes no qualification claim.

## Primary in-app Browser matrix

The in-app Browser remained the primary rendered surface. At every required viewport the page was meaningful and nonblank, had one H1, matched body width to viewport width, had no horizontal overflow or framework overlay, kept the normal `/emergency-room/` route, and produced zero application-origin warnings or errors.

Every matrix row verified all eight redesigned section roots at nonzero full-width geometry, four decision-loop questions, four brief fields, eight symptoms, four movement phases, two fit sides, four native FAQs, and the two direct-close actions with exact attributes. Native FAQ open/close behavior retained focus on `SUMMARY` and exposed the exact answer.

| Viewport | Neutral and selected stage height | Drift across three states | Body overflow | H1 | App warn/error |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440x1000 | 324.296875px | 0px | 0px | 1 | 0 |
| 768x1024 | 317.0703125px | 0px | 0px | 1 | 0 |
| 390x844 | 440.59375px | 0px | 0px | 1 | 0 |
| 320x568 | 440.59375px | 0px | 0px | 1 | 0 |
| 844x390 | 295.8125px | 0px | 0px | 1 | 0 |

The current pointer-state matrix covers neutral, `decision`, `ownership`, and `legal` at every viewport. Each state has the exact control, panel, guidance, action, announcement, active/inactive semantics, stable stage, stable route, and zero logs. Repeating the final state preserves the authored accessible name and does not change the selection or announcement.

Primary JSON:

- `/tmp/offers-task3-iab-qa/iab-matrix.json`

Final correctly encoded primary capture set:

- `/tmp/offers-task3-primary-final/`

The final set contains 29 actual JPEG files with exact filename-declared dimensions. Twenty-five are the settled primary in-app Browser captures. Four hero files were replaced during Review Fix Round 1 through the approved local Chrome fallback, as documented below. The set covers all five viewports, every redesigned section across the matrix, the neutral instrument, all three selected states, native FAQ, and the direct close.

## Review Fix Round 1 evidence correction

Independent review found that four retained primary hero JPEGs were visibly captured during the route's entry animation even though the report said transitional candidates were excluded:

- `1440x1000-hero.jpg`
- `390x844-hero.jpg`
- `320x568-hero.jpg`
- `844x390-hero.jpg`

Original-resolution inspection confirmed translucent or incomplete entry content in all four files. The settled expanded and compact sweep representatives already showed the production hero correctly, so no production defect reproduced and no production or test file changed.

The existing in-app Browser binding returned a disconnected error. The required fresh in-app Browser recovery then returned `Browser is not available: iab`. The already approved local Playwright 1.62 and installed Chrome fallback was therefore used only to replace these four evidence files. Each viewport ran in its own bounded command.

The first combined temporary capture command timed out without producing an artifact. Diagnosis showed that its evidence-only harness awaited `decode()` on the desktop-hidden, lazy mobile hero image. Because the hidden image had a zero rectangle, the initial viewport-adjacency filter included it even though it never loaded. A one-page diagnostic reproduced that exact condition. The temporary harness was corrected to await only images with a rendered client rectangle, and every separate viewport command then completed in about two seconds.

Every replacement waited for fonts, visible hero media, and all seven entry surfaces to settle at opacity 1 with no transform before capture. Each record confirms scroll Y 0, one H1, body width equal to viewport width, and zero application-origin warnings or errors:

- `/tmp/offers-task3-playwright-qa/review-r1-hero-1440x1000.json`
- `/tmp/offers-task3-playwright-qa/review-r1-hero-390x844.json`
- `/tmp/offers-task3-playwright-qa/review-r1-hero-320x568.json`
- `/tmp/offers-task3-playwright-qa/review-r1-hero-844x390.json`

All four replacement JPEGs were reopened from `/tmp/offers-task3-primary-final/` at original resolution. They show fully settled hero copy and the complete content appropriate to each viewport. The unchanged settled `768x1024-hero.jpg` remains the fifth hero representative.

The superseded mid-entry files were removed from the retained set and quarantined at:

- `/tmp/offers-task3-superseded-evidence/review-r1-mid-entry/`

No replacement or superseded file remains under the old `/tmp/offers-task3-iab-final/` path. The renamed primary directory makes the mixed evidence surface explicit and prevents the four approved fallback captures from being mislabeled as in-app Browser output.

## Approved specialized fallback surface

The in-app Browser could focus the native triage buttons but did not dispatch their native Enter or Space activation through its supported keyboard surface. The controller approved local Playwright 1.62 with installed Chrome for native keyboard, controlled fallback, reduced motion, encoding, and the dock sweep. Review Fix Round 1 separately authorized the same fallback for settled hero recapture if in-app Browser recovery failed. The original implementation categories ran as separate bounded commands and did not time out; the Review Fix harness timeout and correction are disclosed above.

### Native keyboard

`/tmp/offers-task3-playwright-qa/keyboard-check.json` records canonical native Tab order at 390x844 and Enter, Space, Enter activation across `decision`, `ownership`, and `legal`:

- exact stable accessible names;
- 76px, 76px, and 80px controls;
- visible 2px solid focus outline;
- exact selected and inactive semantics;
- exact action attributes and announcements;
- one exact changed-only event per state;
- no event or announcement change on repeat;
- 0px activation scroll, URL, history, or stage movement; and
- zero application-origin logs.

The target was explicitly placed and settled before each activation so native focus placement was not confused with module-initiated scrolling.

### No-JavaScript and blocked-module fallback

- `/tmp/offers-task3-playwright-qa/nojs-fallback-check.json`
- `/tmp/offers-task3-playwright-qa/blocked-module-fallback-check.json`

Both 390x844 runs expose the complete 707.265625px three-record fallback, three operable actions with exact destination attributes and at least 44px height, hidden dead controls, one H1, stable route, 0px overflow, and no framework overlay. The blocked-module run observed exactly one intentional `assets/js/emergency-triage.js` failure and zero unexpected logs.

### Reduced motion

`/tmp/offers-task3-playwright-qa/reduced-motion-check.json` records a matching reduced-motion query, `scroll-behavior: auto`, 0s transition and animation durations for the option, cue, neutral state, panel, and stage, zero running animations before and after selection, exact decision content, 0px stage and scroll movement, stable URL/history, and zero application-origin logs.

The six specialized screenshots are actual 390x844 PNGs:

- `390x844-keyboard-legal.png`
- `390x844-nojs-fallback-top.png`
- `390x844-nojs-fallback-bottom.png`
- `390x844-blocked-module-fallback-top.png`
- `390x844-blocked-module-fallback-bottom.png`
- `390x844-reduced-motion-decision.png`

All six were reopened and inspected at original resolution.

## Adaptive-dock sweep

The required at-most-8px sweep used a fresh browser context for every viewport and mode. Expanded mode was sampled after natural reveal; compact mode was sampled after the production timer settled. Visible-copy geometry used the required selector set, excluded overlay/dock descendants and closed-detail answer descendants, and kept section roots and layout wrappers eligible while protecting only meaningful route-local surfaces.

| Viewport and mode | Positions | Honest restore | Protected | Footer |
| --- | ---: | ---: | ---: | ---: |
| 1440x1000 expanded | 723 | 127 | 508 | 88 |
| 1440x1000 compact | 723 | 225 | 410 | 88 |
| 768x1024 expanded | 726 | 23 | 563 | 140 |
| 768x1024 compact | 726 | 97 | 489 | 140 |
| 390x844 expanded | 958 | 22 | 800 | 136 |
| 390x844 compact | 958 | 102 | 720 | 136 |
| 320x568 expanded | 1,049 | 4 | 908 | 137 |
| 320x568 compact | 1,049 | 104 | 808 | 137 |
| 844x390 expanded | 752 | 26 | 644 | 82 |
| 844x390 compact | 752 | 115 | 555 | 82 |

Across 8,416 positions, the aggregate records 845 honest restorations, 6,405 protected positions, 1,166 footer positions, 845 visible states, and 7,571 hidden states. Visible-copy collisions, protection leaks, unexpected hiding, unexpected visibility, mode drift, flicker, and application-origin logs are all zero. Aggregate arithmetic is valid. Every row retains the exact Calendly href, `_blank`, and `noopener` attributes. Footer suppression and honest restoration are established in every row.

Row JSON, aggregate JSON, and 30 representative PNGs are retained under:

- `/tmp/offers-task3-playwright-qa/dock-sweep/`

The 30 images cover restore, protected, and footer representatives for all ten rows. All are actual PNGs at exact declared dimensions and all were reopened at original resolution.

## Navigation, menu, and Strategic Lens boundary

The rendered state matrix and fallback checks establish exact destination and attribute mapping:

- Calendly: external native anchor with `_blank` and `rel="noopener"`;
- Fractional Executive: normal same-tab `/fractional-executive/` anchor with no `target` or `rel`;
- licensed boundary: normal same-tab `/disclaimer/` anchor with no `target` or `rel`;
- FAQ Owner's Bottleneck: `/owners-bottleneck-score/`;
- Contact alternatives: `/contact/`.

The direct Calendly destination was not activated during QA, so no live external navigation claim is made. Internal destinations were validated as native same-tab anchors and resolved by the fresh route harness, but the result actions themselves were not activated in a browser. The dock action was likewise not activated; its live href and external attributes were checked in every sweep row.

One bounded primary-browser smoke established that menu and Lens overlays were mutually exclusive and that closing the menu returned focus to the menu toggle. The run could not establish a stable visible dock before opening the overlays, so route-specific live menu/Lens dock suppression and restoration remain unclaimed. Shared executable menu, Lens, and conversion-dock contracts pass, but they are not substituted for the missing route-specific visible-dock precondition.

## Artifact encoding and exclusions

`/tmp/offers-task3-playwright-qa/encoding-dimensions-check.json` was rerun after the four replacements and verifies:

- 29 final primary JPEGs: 25 in-app Browser captures and 4 approved local Chrome replacements;
- 6 specialized PNGs;
- 30 dock-sweep PNGs;
- 65 total current images;
- zero encoding mismatches;
- zero dimension mismatches;
- all six required JSON files present; and
- zero audit failures.

All 65 current images were inspected at original resolution. The four identified mid-entry hero files are quarantined outside the retained primary directory. Misleading `.png`-named primary candidates whose bytes were JPEG, calibration files, other mid-transition candidates, invalid menu/Lens precondition screenshots, and superseded selected-state captures are excluded from the current evidence set.

No external message, form submission, deployment, push, or other external side effect occurred.

## Required final gates

All required gates passed fresh after Review Fix Round 1:

```text
PASS node scripts/qa-offers-forms.mjs
PASS node --check assets/js/advisory-constraint-map.js
PASS node --check assets/js/fractional-mandate-map.js
PASS node --check assets/js/emergency-triage.js
PASS node scripts/qa-section-foundations.mjs
PASS node scripts/qa-global-shell.mjs
PASS node scripts/qa-core-journey.mjs
PASS node scripts/qa-strategic-lens.mjs
PASS node scripts/qa-conversion-dock.mjs
PASS git diff --check
PASS scripts/qa-routes.sh 8557
```

The fresh-port route harness passed all production routes, title/H1 checks, forbidden strings, Strategic Lens, Core journey, the 46-category offer gate, global shell, conversion dock, case studies, forms, foundations, semantic shell, menu state machine, design contract, design-system fixture, and sitemap checks. The offer-family gate remains invoked exactly once.

## Changed-file ownership

Implementation commit `24d8cdc` changes only:

- `emergency-room/index.html`
- `assets/js/emergency-triage.js`
- `scripts/qa-offers-forms.mjs`

Review Fix Round 1 changes only this report and `progress.md`. The four corrected hero images and their verification JSON remain temporary review evidence outside the repository. `scripts/qa-routes.sh` did not require modification. Shared foundations, typography, weights, tokens, palettes, route context, shell, footer, menu, Lens, adaptive dock, other routes, pricing policy, booking policy, tests, and form systems remain untouched.

## Residual risk and review handoff

The production implementation and every required code gate are green. Current rendered evidence establishes settled hero identity at all five viewports, final section composition, responsive geometry, neutral plus three selected states, active/inactive semantics, stable stage geometry, pointer behavior, native keyboard behavior, complete progressive fallback, reduced motion, native FAQ behavior, exact destinations and attributes, footer suppression/restoration, zero body overflow, zero application-origin logs, and the full clean ten-row dock sweep within the stated surfaces.

The residual live verification gap is limited to route-specific menu/Lens dock suppression and restoration, activation of the direct external Calendly action, activation of the two internal result actions, and activation of the dock action. Native link semantics, exact attributes, route existence, and shared executable contracts pass, but no live navigation or menu/Lens dock claim is inferred from them. Independent review should use this exact boundary.
