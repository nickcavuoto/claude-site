# Task 1 report: Private 1:1 Advisory connected constraint system

Date: 2026-08-11

Plan: `docs/superpowers/plans/2026-08-10-offers-conversion-flows.md`

Parent authority: `docs/superpowers/specs/2026-08-10-sitewide-section-elevation-design.md`

Task authority: `.superpowers/sdd/2026-08-11-offers-conversion-flows/task-1-brief.md`

Implementation commit: `27b8a90`

Review Fix Round 1 commit: `e24bd5b`

## Outcome

Task 1 implementation and Review Fix Round 1 are complete and ready for independent read-only re-review. Private 1:1 Advisory now reads as a page-specific editorial system rather than a repeated card page. The preserved cinematic hero leads into a four-lens owner-load ledger, a fair program-versus-partnership contrast sheet, an interactive six-pressure field, a four-chapter method movement, a measured 90-day timeline, a three-layer outcome ledger, a two-sided fit boundary, a source-aware Glass Therapy evidence receipt, the native FAQ, and the quiet application close.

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

## Evidence limitations and residual risk

- The required in-app Browser could not be recovered during Review Fix Round 1. Browser-controlled Chrome was used only after parent approval, with exact viewport overrides and the same normal localhost route. This is a tooling substitution, not inferred in-app Browser evidence.
- The Browser evaluation surface did not expose live `history.length` or a mutable event-observer surface. Live focus, scroll, URL, stage geometry, state, and copy were verified. No-history mutation and the exact changed-only event payload remain covered by the executable module gate.
- Locator-level and physical keyboard transports focused the native buttons but did not deliver native Enter/Space activation in this Browser runtime. Native `button` semantics, canonical tab order, visible focus, 44px-plus targets, and pointer behavior were rendered; the limitation is in the available automation evidence, not an observed custom-widget defect.
- Browser-controlled Chrome exposed only a browser-level viewport capability and a tab-level page-assets capability, not operating-system reduced-motion emulation. The rendered surface reported `prefers-reduced-motion: false`. Both local and shared reduced-motion branches are enforced by the focused CSS contract.
- The local Chrome profile emitted browser-extension warnings. URL-filtered application-origin warn/error output was empty; no claim is made that the unrelated extension console was silent.
- A screen-reader traversal was not directly available. The named native group, native buttons, pressed state, polite atomic status, heading relationships, native disclosures, and complete authored fallback were inspected through the accessibility snapshot and executable contracts.
- Screenshot artifacts in `/tmp` are intentionally ephemeral.

No known production defect remains from Task 1.

## Fresh completion gates

All commands were rerun after Review Fix Round 1 and the final rendered evidence corrections:

- `node scripts/qa-offers-forms.mjs` - pass, 17 categories.
- `node --check assets/js/advisory-constraint-map.js` - pass.
- `node scripts/qa-section-foundations.mjs` - pass.
- `node scripts/qa-global-shell.mjs` - pass.
- `node scripts/qa-core-journey.mjs` - pass, 55 contracts.
- `node scripts/qa-strategic-lens.mjs` - pass, 6 outcomes.
- `node scripts/qa-conversion-dock.mjs` - pass.
- `scripts/qa-routes.sh 8379` - `RESULT: PASS`, all 29 production routes.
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
