# Task 1 report: Private 1:1 Advisory connected constraint system

Date: 2026-08-11

Plan: `docs/superpowers/plans/2026-08-10-offers-conversion-flows.md`

Parent authority: `docs/superpowers/specs/2026-08-10-sitewide-section-elevation-design.md`

Task authority: `.superpowers/sdd/2026-08-11-offers-conversion-flows/task-1-brief.md`

Implementation commit: `27b8a90`

Review Fix Round 1 commit: `e24bd5b`

Review Fix Round 2 commit: recorded by the final review-fix commit

## Outcome

Task 1 implementation, Review Fix Round 1, and Review Fix Round 2 are complete and ready for independent read-only re-review. Private 1:1 Advisory now reads as a page-specific editorial system rather than a repeated card page. The preserved cinematic hero leads into a four-lens owner-load ledger, a fair program-versus-partnership contrast sheet, an interactive six-pressure field, a four-chapter method movement, a measured 90-day timeline, a three-layer outcome ledger, a two-sided fit boundary, a source-aware Glass Therapy evidence receipt, the native FAQ, and the quiet application close.

The interactive field is an orientation surface only. It does not score, rank, diagnose, infer, personalize, persist, navigate, or define engagement scope. Every explicit choice shows one selected pressure and two non-exclusive `Inspect next` paths from the approved symmetric graph. JavaScript absence or any malformed initialization leaves the complete authored fallback visible and dead controls hidden.

## Section-by-section design and authority audit

The audit was completed before production edits. No conflict was found between the task brief, the parent spec, owner decisions, current Core behavior, or the current route.

- Hero: the whiteboard media, H1, lede, primary application action, personal-review line, type roles, and cinematic composition were already strong and were preserved.
- Owner load: the two approved situation paragraphs were visually undifferentiated. They are now reorganized, without loss or added claims, into Business performance, Team ownership, Profit, and Owner cost.
- Program versus partnership: the former section read as a generic prose block. It is now a fair five-dimension contrast across Curriculum, Proximity, Breadth, Decision loop, and Responsibility, concluded by the existing Nick quote.
- Connected system: the former six-card grid was the primary page-specific experience gap. It is now one interactive field with a stable detail stage and a complete authored fallback.
- Method: Diagnose, Decide, Move, and Transfer were preserved as a restrained four-chapter movement with no theatrical controls or progress fiction.
- Days 1 to 90: period, focus, likely output, and the existing uncertainty note are now visually distinct. The timeline remains a typical sequence, not a promise.
- Success: Commercial, Organizational, and Human outcomes are aligned as a three-layer ledger with the existing stronger-business conclusion and no invented KPIs.
- Fit and evidence: fit remains a two-sided boundary. Glass Therapy is now a source-aware receipt containing the exact metric, baseline, period, engagement context, contribution context, and normal Results route.
- FAQ and close: all four native disclosures, the application route, question-first Contact route, and personal-review copy remain intact. Map, fit/evidence, FAQ, and final conversion zones are dock-protected.

The implementation keeps PP Neue Montreal and Anton, current weight roles, palette, shell, footer, menu, route context, Strategic Lens, adaptive dock, canonical metadata, and owner-attested claims unchanged.

## Test-first RED

The new `scripts/qa-offers-forms.mjs` surface was written before the production implementation. The initial RED had 16 intentional failing categories while all pre-existing gates stayed green:

1. enhancement engine;
2. approved graph and JSON data island;
3. six controls and stable stage;
4. authored fallback;
5. script order;
6. owner-load ledger;
7. fair comparison;
8. method, timeline, and outcomes;
9. fit and evidence;
10. FAQ and close;
11. responsive geometry, focus, and motion;
12. module safety;
13. atomic initialization;
14. all six selections;
15. malformed-map fallback; and
16. exactly one offer-gate invocation.

The RED was test-only. `qa-section-foundations`, `qa-global-shell`, `qa-core-journey`, `qa-strategic-lens`, `qa-conversion-dock`, `git diff --check`, and the 29-route harness all remained green.

## GREEN and focused review fixes

The first production GREEN implemented the route composition, exact graph, module, fallback, event, responsive states, and one route-gate invocation. Two real defects were then found and fixed with retained regressions:

1. Fail-closed initialization: malformed authored markup could leave dead interactive controls exposed if their `hidden` state had already been disturbed. The module now actively re-hides controls and restores the fallback whenever complete validation fails.
2. Comparison layout collision: the page-specific three-column contrast sheet inherited the shared two-column `.nc-comparison` grid. A focused test reproduced the collision, and the conflicting shared class was removed. The contrast sheet now uses only its local three-column and responsive layouts.

The finished focused gate passes all 16 categories.

## Review Fix Round 1

The independent review identified two valid production findings and one invalid evidence artifact. The fix was developed with a strict test-only RED before production edits. All inherited gates remained green during RED.

1. Owner-load truth: the unapproved sentence pair `Success created a business. It did not automatically create a business that can carry its own weight.` was removed. The exact approved pair `Nothing is catastrophically broken. That is what makes the problem difficult to explain.` moved to the aside, and Owner cost now contains only its remaining approved pair. A normalized paragraph-sentence multiset contract now fails on any extra substantive owner-load prose while leaving structural labels outside the narrative comparison.
2. Route-local dock protection: `data-dock-protect` was added only to the owner-load content block, partnership sheet, partnership quote, method movement, timeline grid, timeline uncertainty note, outcome ledger, and outcome conclusion. The five owning sections and their section heads remain unprotected so honest transition restoration remains possible. No shared dock code changed.
3. Evidence correction: `1440x1000-owner-v2.jpg` is invalid and is excluded from all evidence and all broad screenshot claims. It is replaced by `1440x1000-owner-review-r1.jpg`, rendered after the prose and protection fix and inspected at original resolution.

The focused gate now passes 17 categories. Review Fix Round 1 changed only `private-advisory/index.html` and `scripts/qa-offers-forms.mjs` in production and test scope.

## Review Fix Round 2

The second independent review found a real production defect, not an evidence artifact. At 390x844 around scroll Y 6956.5, ordinary scrolling could render the expanded dock across the Outcomes eyebrow and H2. The dock engine correctly suppresses only the rectangles explicitly marked with `data-dock-protect`; Review Fix Round 1 protected the dense editorial bodies but left the visible section-heading nodes unprotected.

Round 2 used a strict test-only RED before production changed. Sixteen inherited focused categories passed, and only the dense advisory protection category failed because Owner load had zero protected heading nodes instead of two. GREEN added direct protection to exactly ten primary heading nodes: the eyebrow and H2 in Owner load, Program versus partnership, Method, Timeline, and Outcomes. The five section roots and five `.section-head` wrappers remain unprotected, so the dock can still restore in genuine whitespace. No shared dock code changed.

The bounded rendered sweep then found a second route-local boundary issue. At desktop width, an inline muted `.dim` glyph box could overhang its protected H2 box by roughly 0.7 to 2 CSS pixels. This produced one expanded Timeline boundary frame and two compact Owner boundary frames where the dock rendered over the child span even though the parent H2 itself no longer intersected the band. A second strict RED left the same sixteen inherited categories green and failed only the new overhang contract. GREEN added protection to the four muted spans nested in the protected Owner, Method, Timeline, and Outcomes H2s. This is a suppression-only markup change with no layout, typography, font, weight, or shared-module change.

The final focused contract proves:

- exactly two direct protected heading nodes in each of the five section heads, for ten primary nodes total;
- the exact approved eyebrow and H2 text in reading order;
- one nested muted-span protection only where a protected H2 contains that typography;
- no protection on any of the five section roots or `.section-head` wrappers; and
- all eight dense Review Fix Round 1 surfaces remain protected.

The focused gate passes all 17 categories after both RED to GREEN cycles.

## Connected pressure graph

Canonical DOM, visual, and tab order:

1. Revenue
2. Profit
3. Marketing
4. People
5. Operations
6. AI & leverage

Approved non-exclusive connections:

- Revenue: Profit, Marketing
- Profit: Revenue, Operations
- Marketing: Revenue, AI & leverage
- People: Operations, AI & leverage
- Operations: Profit, People
- AI & leverage: Marketing, People

`selectAdvisoryPressure(records, id)` is defensive, duplicate-safe, non-mutating, and returns no result for malformed or unsafe records. Full enhancement requires the exact six-record schema, symmetric authored edges, complete controls, complete fallback records, exact stage semantics, and unchanged neutral author state.

## Progressive enhancement and event contract

The author-visible state contains all six records, their exact descriptions, and both `Inspect next` names. Interactive controls are author-hidden. Only complete validation performs the atomic swap. Invalid JSON, empty or incomplete records, duplicate IDs, unsafe IDs, self-links, unknown links, asymmetric links, missing controls, missing cues, incomplete stage fields, changed fallback text, or incorrect author state all retain the fallback and expose no dead controls.

Initialization is neutral and silent. A changed explicit selection emits exactly one PII-free event:

```text
event: advisory_pressure_select
route: window.location.pathname
mode: advisory
state: selected
action: <pressure id>
```

Repeat selections and invalid targets are silent. The module does not use storage, networking, scoring arithmetic, history APIs, focus movement, scrolling, unsafe authored HTML construction, or route mutation.

## Review Fix Round 1 rendered five-viewport matrix

The required in-app Browser was attempted first. Its existing binding was stale, a fresh tab returned `Browser is not available`, and the documented recovery check exposed only the Chrome extension surface. With parent approval, Browser-controlled Chrome became the rendered fallback on the same normal localhost route. Exact viewport overrides were applied, reset at the end, and the browser tabs were finalized.

All coordinates below are `[left, top, right, bottom]` in CSS pixels. Each restoration capture sits in the honest whitespace immediately after the protected timeline note and before the Outcomes section label. The full visible-copy check covered visible `h1`, `h2`, `h3`, `p`, `li`, `blockquote`, `dt`, `dd`, `cite`, `summary`, `a`, `button`, `strong`, and `span` rectangles. Both expanded and compact states had zero copy intersections.

| Viewport | Scroll Y | Expanded dock | Compact dock | Last protected bottom | Result |
| --- | ---: | --- | --- | ---: | --- |
| 1440x1000 | 5143 | `[1110, 844, 1422, 982]` | `[1181, 927, 1422, 982]` | 840 | zero visible-copy intersections |
| 768x1024 | 5521 | `[438, 868, 750, 1006]` | `[509, 951, 750, 1006]` | 864 | zero visible-copy intersections |
| 390x844 | 6862 | `[14, 688, 376, 826]` | `[135, 771, 376, 826]` | 684 | zero visible-copy intersections |
| 320x568 | 7624 | `[14, 391, 306, 550]` | `[65, 495, 306, 550]` | 390 | zero visible-copy intersections |
| 844x390 | 6211 | `[514, 234, 826, 372]` | `[585, 317, 826, 372]` | 230 | zero visible-copy intersections |

At every viewport, the page was nonblank, document scroll width equaled client width, the page had exactly one H1, the URL remained the normal Private Advisory route, framework overlay count was zero, and app-origin warn/error console output was empty. Browser-extension warnings from the local Chrome profile were excluded by URL and are not claimed as application output.

### Dense editorial geometry

For each viewport, the dock was first revealed and timed into compact state in the safe transition. Each named copy rectangle was then positioned to intersect both the recorded expanded and compact dock bounds. The owning protected surface hid the dock for nine successive 30ms samples, with zero visible-overlap frames, unchanged URL, and preserved body focus. Returning to the transition restored the dock. The selected evidence rectangles were:

| Viewport | Owner cost | Responsibility | Method | Timeline | Outcome conclusion |
| --- | --- | --- | --- | --- | --- |
| 1440x1000 | `[758, 930, 1392, 988]` | `[876, 930, 1392, 979]` | `[725, 930, 1392, 971]` | `[667, 930, 1239, 979]` | `[590, 930, 1392, 1093]` |
| 768x1024 | `[236, 954, 736, 1008]` | `[228, 954, 736, 1021]` | `[181, 954, 736, 995]` | `[397, 954, 736, 1027]` | `[79, 954, 736, 1087]` |
| 390x844 | `[20, 774, 370, 852]` | `[20, 774, 370, 879]` | `[110, 774, 370, 839]` | `[20, 774, 370, 822]` | `[20, 774, 370, 948]` |
| 320x568 | `[20, 498, 300, 601]` | `[20, 498, 300, 602]` | `[110, 498, 300, 563]` | `[20, 498, 300, 571]` | `[20, 498, 300, 701]` |
| 844x390 | `[256, 320, 812, 375]` | `[249, 320, 812, 387]` | `[197, 320, 812, 361]` | `[404, 320, 812, 369]` | `[137, 320, 812, 457]` |

The exact requested 390x844 Responsibility reproduction used scroll Y 2332. Its paragraph was `[20, 774, 370, 879]`; predicted expanded and compact dock bounds were `[14, 688, 376, 826]` and `[135, 771, 376, 826]`. The paragraph intersected both predictions, the real dock stayed hidden for all nine samples, and no visible overlap frame occurred.

## Review Fix Round 2 rendered heading sweep

The in-app Browser was used first and captured the exact 390x844 production failure and post-fix result. After an interruption, that browser disconnected; the documented recovery check exposed only the already approved Chrome fallback. The connected Chrome evaluation sandbox did not expose `requestAnimationFrame`, so the final bounded frame sweep used the known local Playwright runtime with installed Chrome on the same normal localhost route. It did not use hand-picked safe coordinates or coordinate-convergence loops.

For each viewport and dock mode, the harness loaded fonts and images, derived the live Outcomes whitespace from the protected timeline-note bottom and protected Outcomes-eyebrow top, measured the actual dock bounds, and derived only the scroll Y interval where each primary heading node could enter that band. It stepped each reachable interval by no more than 8 CSS pixels, waited one animation frame after every `scrollTo`, and compared the dock with every visible `h1`, `h2`, `h3`, `p`, `li`, `blockquote`, `dt`, `dd`, `cite`, `summary`, `a`, `button`, `strong`, and `span` box. The final exact markup produced 1,713 measured frames and 1,409 direct heading-band intersections.

| Viewport | Honest scroll Y | Expanded dock | Compact dock | Frames expanded / compact | Heading hits expanded / compact | Final result |
| --- | ---: | --- | --- | ---: | ---: | --- |
| 1440x1000 | 5232 | `[1110, 844.22, 1422, 982]` | `[1180.77, 927, 1422, 982]` | 211 / 111 | 110 / 60 | zero leaks, copy collisions, or mode drift |
| 768x1024 | 5528 | `[438, 868.22, 750, 1006]` | `[508.77, 951, 750, 1006]` | 181 / 97 | 165 / 81 | zero leaks, copy collisions, or mode drift |
| 390x844 | 6869 | `[14, 688.22, 376, 826]` | `[134.77, 771, 376, 826]` | 235 / 130 | 215 / 110 | zero leaks, copy collisions, or mode drift |
| 320x568 | 7624 | `[14, 390.63, 306, 550]` | `[64.77, 495, 306, 550]` | 264 / 134 | 244 / 114 | zero leaks, copy collisions, or mode drift |
| 844x390 | 6218 | `[514, 234.22, 826, 372]` | `[584.77, 317, 826, 372]` | 225 / 125 | 205 / 105 | zero leaks, copy collisions, or mode drift |

Every reachable direct heading intersection suppressed the dock. At 768x1024, the Owner-load eyebrow and H2 sit above the bottom dock band even at scroll Y 0, so no physical intersection interval exists. At desktop width, several short left-column eyebrows do not overlap the right-aligned dock horizontally. Those geometrically impossible cases are recorded as empty intervals, not claimed as sampled suppression. The static contract still proves all ten primary nodes and four muted overhang spans are protected.

Every row restored both expanded and compact dock states only in the derived honest whitespace, with no visible-copy intersection. The 320x568 expanded restoration window is only 1.425 CSS pixels wide and still restored at scroll Y 7624 without contact. At all five viewports, maximum within-interval step was 8 pixels, the mode never drifted during a sweep, the normal route and body focus remained stable, horizontal overflow was zero, exactly one H1 remained, framework overlays were absent, and application warn/error output was empty.

### Exact prior cases

The retained pre-fix 390x844 capture at scroll Y 6956.5 shows the real expanded dock `[14, 688.21, 376, 826]` over the Outcomes eyebrow `[20, 750.59, 370, 763.79]` and H2 `[20, 787.79, 370, 881.91]`. In the matching post-fix capture at the same position and geometry, the dock is hidden and both headings are unobstructed. The final bounded rerun rounded the requested half pixel to browser scroll Y 6957, measured the eyebrow at `[20, 749.75, 370, 762.94]` and H2 at `[20, 786.94, 370, 881.06]`, and kept the dock hidden in expanded state for all nine 30ms samples.

The prior Responsibility case was rerun at exact scroll Y 2332. Its paragraph was `[20, 773.78, 370, 878.67]`, intersected both the predicted expanded and compact bands, and kept the compact dock hidden for all nine 30ms samples. URL and body focus remained stable in both exact cases.

### Rendered interaction and fallback smoke

All six pressure controls were exercised again. Each state rendered exactly one selected control, two related controls, the exact title and two approved neighbors, retained focus on the chosen native button, preserved the normal route, and kept the dock suppressed over the protected map.

The fixed-header menu lifecycle began with the expanded dock visible at scroll Y 5232, suppressed it while the menu was open, restored focus to the opener, and returned to scroll Y 5232 with the dock visible for nine settled samples. The first FAQ disclosure opened and closed natively while keeping focus on its 780px by 64px summary. The application and question-first actions remained 52px high with exact `/private-advisory-application/` and `/contact/` destinations.

A controlled 390x844 failed-init page aborted only `assets/js/advisory-constraint-map.js`. Controls stayed hidden, the root stayed unenhanced, all six canonical fallback records remained visible, horizontal overflow and framework overlays remained zero, and the only console error was the intended blocked script request.

## Six rendered interaction states

At 1440x1000, all six controls were exercised again with direct coordinate input while the complete map was visible. For every state:

- exactly one control had `aria-pressed="true"` and `.is-selected`;
- exactly two controls had `.is-related`;
- visible cues read `Selected` and `Related` with distinct text-and-shape treatment;
- title, exact description, and both neighbor names matched the approved record;
- focus remained on the chosen native button;
- scroll stayed at 2720px;
- URL stayed `http://127.0.0.1:8361/private-advisory/`;
- stage geometry stayed 592px by 430px at `[800, 390]`; and
- the adaptive dock remained hidden.

The six titles, exact descriptions, and non-exclusive neighbors were Revenue to Profit/Marketing, Profit to Revenue/Operations, Marketing to Revenue/AI & leverage, People to Operations/AI & leverage, Operations to Profit/People, and AI & leverage to Marketing/People. No selection moved the route or the stable stage.

## Fallback, shell, disclosure, and conversion QA

A controlled local server on port 8371 served the real page and deliberately withheld only `assets/js/advisory-constraint-map.js`. No production file was changed. The server log confirmed the intended script-only 404 and was stopped after capture. In that rendered failed-init state at 390x844:

- controls remained hidden;
- the interactive root was not enhanced;
- the fallback remained visible and styled;
- all six canonical records were present;
- every exact description and both exact neighbor names were readable;
- document width remained 390px with no overflow or framework overlay; and
- the dock remained suppressed over the fallback map.

The normal rendered route also passed:

- full menu open/close, dock suppression, focus restoration to the menu opener, and settled restoration to scroll Y 2720;
- native FAQ open and close with focus retained on the 780px by 64px desktop summary;
- application and Contact actions at 52px height with exact `/private-advisory-application/` and `/contact/` destinations;
- initial dock hidden on a fresh navigation;
- mobile expanded dock at 362px by 138px;
- timed compact dock at 241px by 55px;
- map, fit/evidence, FAQ, and final suppression;
- compact restoration in the verified timeline-to-Outcomes whitespace band; and
- no shell, footer, dock, menu, or framework overlay collision.

Nine successive settled restoration samples remained visible, compact, nonblank, and free of copy intersection. The dock also stayed hidden through nine successive samples in every selected dense editorial case, so no flicker or transient body-copy collision was observed.

## Original-resolution screenshot evidence

The only screenshot set cited for Review Fix Round 1 is under `/tmp/offers-task1-review-r1-qa/`. Every retained file was confirmed as a correctly dimensioned JPEG and reopened at original resolution.

Desktop:

- `1440x1000-owner-review-r1.jpg`
- `1440x1000-transition-expanded-review-r1.jpg`
- `1440x1000-transition-compact-review-r1.jpg`
- `1440x1000-map-ai-selected-review-r1.jpg`
- `1440x1000-menu-open-review-r1.jpg`
- `1440x1000-faq-open-review-r1.jpg`

Tablet:

- `768x1024-transition-expanded-review-r1.jpg`
- `768x1024-transition-compact-review-r1.jpg`
- `768x1024-responsibility-protected-review-r1.jpg`

Mobile and landscape:

- `390x844-transition-expanded-review-r1.jpg`
- `390x844-transition-compact-review-r1.jpg`
- `390x844-responsibility-protected-review-r1.jpg`
- `320x568-transition-expanded-review-r1.jpg`
- `320x568-transition-compact-review-r1.jpg`
- `320x568-responsibility-protected-review-r1.jpg`
- `844x390-transition-expanded-review-r1.jpg`
- `844x390-transition-compact-review-r1.jpg`
- `844x390-responsibility-protected-review-r1.jpg`

Controlled fallback:

- `390x844-fallback-top-review-r1.jpg`
- `390x844-fallback-bottom-review-r1.jpg`

Excluded evidence is explicit. `1440x1000-owner-v2.jpg` is invalid and is not cited. The first desktop transition attempt compacted before capture, one desktop candidate remained suppressed, one tablet candidate touched an eyebrow by one pixel, and initial tablet/390 transition placements overlapped an unprotected H2 when inspected at original resolution. Those candidates were discarded or overwritten. The final five expanded and five compact transition files above use the stricter full-copy geometry and have zero intersections.

### Review Fix Round 2 evidence

Round 2 evidence is under `/tmp/offers-task1-review-r2-qa/`. All retained screenshots were confirmed at their named pixel dimensions and reopened at original resolution. The five final expanded/compact pairs are:

- `1440x1000-transition-expanded-review-r2.png` and `1440x1000-transition-compact-review-r2.png`
- `768x1024-transition-expanded-review-r2.png` and `768x1024-transition-compact-review-r2.png`
- `390x844-transition-expanded-review-r2.png` and `390x844-transition-compact-review-r2.png`
- `320x568-transition-expanded-review-r2.png` and `320x568-transition-compact-review-r2.png`
- `844x390-transition-expanded-review-r2.png` and `844x390-transition-compact-review-r2.png`

The exact defect and protected-case captures are:

- `390x844-outcomes-overlap-before.jpg`
- `390x844-outcomes-suppressed-after.jpg`
- `390x844-responsibility-protected-review-r2.png`
- `390x844-fallback-review-r2.png`

Machine-readable frame evidence is retained beside the screenshots as one `*-sweep.json` file per viewport, plus `390x844-prior-cases-review-r2.json`, `interaction-smoke-review-r2.json`, and `menu-lifecycle-review-r2.json`.

## Evidence limitations and residual risk

- Round 2 began in the required in-app Browser and used it for the exact before/after Outcomes proof. That browser disconnected after an interruption and remained unavailable after the documented recovery check. The already approved Chrome fallback was connected, but its evaluation sandbox did not expose animation-frame callbacks. The final dense sweep therefore used the known local Playwright runtime and installed Chrome on the same localhost route. This is a disclosed tooling substitution, not inferred in-app Browser evidence.
- The frame harness intentionally measured only physically reachable heading-band intervals. It did not manufacture negative scroll positions or claim suppression for short desktop eyebrow text that never overlaps the right-aligned dock. Exact protection for those nodes remains executable-contract evidence.

- The required in-app Browser could not be recovered during Review Fix Round 1. Browser-controlled Chrome was used only after parent approval, with exact viewport overrides and the same normal localhost route. This is a tooling substitution, not inferred in-app Browser evidence.
- The Browser evaluation surface did not expose live `history.length` or a mutable event-observer surface. Live focus, scroll, URL, stage geometry, state, and copy were verified. No-history mutation and the exact changed-only event payload remain covered by the executable module gate.
- Locator-level and physical keyboard transports focused the native buttons but did not deliver native Enter/Space activation in this Browser runtime. Native `button` semantics, canonical tab order, visible focus, 44px-plus targets, and pointer behavior were rendered; the limitation is in the available automation evidence, not an observed custom-widget defect.
- Browser-controlled Chrome exposed only a browser-level viewport capability and a tab-level page-assets capability, not operating-system reduced-motion emulation. The rendered surface reported `prefers-reduced-motion: false`. Both local and shared reduced-motion branches are enforced by the focused CSS contract.
- The local Chrome profile emitted browser-extension warnings. URL-filtered application-origin warn/error output was empty; no claim is made that the unrelated extension console was silent.
- A screen-reader traversal was not directly available. The named native group, native buttons, pressed state, polite atomic status, heading relationships, native disclosures, and complete authored fallback were inspected through the accessibility snapshot and executable contracts.
- Screenshot artifacts in `/tmp` are intentionally ephemeral.

No known production defect remains from Task 1.

## Fresh completion gates

All commands were rerun after Review Fix Round 2 and the final rendered evidence corrections:

- `node scripts/qa-offers-forms.mjs` - pass, 17 categories.
- `node --check assets/js/advisory-constraint-map.js` - pass.
- `node scripts/qa-section-foundations.mjs` - pass.
- `node scripts/qa-global-shell.mjs` - pass.
- `node scripts/qa-core-journey.mjs` - pass, 55 contracts.
- `node scripts/qa-strategic-lens.mjs` - pass, 6 outcomes.
- `node scripts/qa-conversion-dock.mjs` - pass.
- `scripts/qa-routes.sh 8398` - `RESULT: PASS`, all 29 production routes.
- `git diff --check` - pass.

## Ownership and closeout

Task 1 production/test changes only:

- `assets/js/advisory-constraint-map.js`
- `scripts/qa-offers-forms.mjs`
- `private-advisory/index.html`
- `scripts/qa-routes.sh`, limited to one offer-family gate invocation

Task 1 SDD records only:

- `.superpowers/sdd/2026-08-11-offers-conversion-flows/task-1-report.md`
- `.superpowers/sdd/2026-08-11-offers-conversion-flows/progress.md`

No other route, shared stylesheet, shared module, offer form, design-system fixture, or unrelated working-tree file was changed.

Review Fix Round 1 production/test ownership was narrower: only `private-advisory/index.html` and `scripts/qa-offers-forms.mjs` changed at `e24bd5b`. `assets/js/advisory-constraint-map.js` and `scripts/qa-routes.sh` were verified but not modified.

Review Fix Round 2 ownership is equally narrow: only `private-advisory/index.html`, `scripts/qa-offers-forms.mjs`, this report, and `progress.md` changed. Shared dock code, the advisory module, the route harness, every other route, and all foundation files were verified but not modified.
