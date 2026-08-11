# Task 1 report: Private 1:1 Advisory connected constraint system

Date: 2026-08-11

Plan: `docs/superpowers/plans/2026-08-10-offers-conversion-flows.md`

Parent authority: `docs/superpowers/specs/2026-08-10-sitewide-section-elevation-design.md`

Task authority: `.superpowers/sdd/2026-08-11-offers-conversion-flows/task-1-brief.md`

Implementation commit: `27b8a90`

## Outcome

Task 1 implementation is complete and ready for independent read-only review. Private 1:1 Advisory now reads as a page-specific editorial system rather than a repeated card page. The preserved cinematic hero leads into a four-lens owner-load ledger, a fair program-versus-partnership contrast sheet, an interactive six-pressure field, a four-chapter method movement, a measured 90-day timeline, a three-layer outcome ledger, a two-sided fit boundary, a source-aware Glass Therapy evidence receipt, the native FAQ, and the quiet application close.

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

## Rendered five-viewport matrix

The in-app Browser was available and used as the primary rendered QA surface. All retained screenshots were reopened and inspected at original resolution.

| Viewport | Map geometry | Document result | Dock result |
| --- | --- | --- | --- |
| 1440x1000 | 2-column controls, about 341px by 135px; stage 591.75px by 430px | all sections inspected; one H1; no overflow, clipping, overlay, or console output | hidden through map, fit/evidence, FAQ, and close; visible in safe sections |
| 768x1024 | 2-column controls, 346px by 132px; stacked stage 704px by 430px | all signature sections inspected; natural tablet stacking; no overflow or clipping | suppression and safe editorial visibility preserved |
| 390x844 | 1-column controls, 350px by 112px; stage 350px by 440px | every section inspected; selected and neutral map states inspected; no overflow or clipping | expanded, compact, protected, and restored states verified |
| 320x568 | 1-column controls, 280px by 112px; stage 280px by 440px | narrow headings, comparison, map, method, fit, FAQ, close, and stage remain readable in natural flow | initially hidden on fresh navigation; protected zones remain clear |
| 844x390 | 2-column controls, 384px by 132px; stacked stage 780px by 430px | every section entry inspected; short-height continuation is ordinary document scroll, not clipping | initially hidden on fresh navigation; protected zones remain clear |

At every viewport, document and body scroll width equaled client width, the page had exactly one H1, all six controls remained in canonical order, the enhancement was visible, the fallback was hidden only after successful validation, and framework overlay count was zero. Warn/error console output was empty.

## Six rendered interaction states

At 1440x1000, all six controls were exercised with direct coordinate input while the complete map was visible. For every state:

- exactly one control had `aria-pressed="true"` and `.is-selected`;
- exactly two controls had `.is-related`;
- visible cues read `Selected` and `Related` with distinct text-and-shape treatment;
- title, exact description, and both neighbor names matched the approved record;
- focus remained on the chosen native button;
- scroll stayed at 2723.5px;
- URL stayed `http://127.0.0.1:8317/private-advisory/`;
- stage geometry stayed 591.75px by 430px at the same coordinates; and
- the adaptive dock remained hidden.

The selected mobile Revenue state was also inspected at 390x844. Revenue, Profit, and Marketing showed the correct selected/related cues; the 440px detail stage showed the exact Revenue description and Profit/Marketing paths; and the dock remained hidden.

## Fallback, shell, disclosure, and conversion QA

A controlled local server on port 8329 served the real page and deliberately withheld only `assets/js/advisory-constraint-map.js`. No production file was changed. In that rendered failed-init state:

- controls remained hidden;
- the interactive root was not enhanced;
- the fallback remained visible and styled;
- all six canonical records were present;
- every exact description and both exact neighbor names were readable;
- document width remained 390px with no overflow; and
- the dock remained suppressed over the fallback map.

The controlled server was stopped after capture.

The normal rendered route also passed:

- full menu open/close, Strategic Lens entry, dock suppression, and focus restoration to the menu opener;
- native FAQ open and close with focus retained on the 350px by 64px summary;
- application and Contact actions at 350px by 52px with exact route destinations;
- initial dock hidden on a fresh navigation;
- mobile expanded dock at 362px by 137.789px;
- timed compact dock at 241.227px by 55px;
- map, fit/evidence, FAQ, and final suppression;
- compact restoration in Method and Timeline safe content; and
- no shell, footer, dock, menu, or framework overlay collision.

## Original-resolution screenshot evidence

Valid evidence is under `/tmp/offers-task1-rendered-qa/`.

Desktop:

- `1440x1000-hero-v2.jpg`
- `1440x1000-owner-v2.jpg`
- `1440x1000-comparison-v2.jpg`
- `1440x1000-map-v2.jpg`
- `1440x1000-map-ai-selected.jpg`
- `1440x1000-method-v2.jpg`
- `1440x1000-timeline-v2.jpg`
- `1440x1000-outcomes-v2.jpg`
- `1440x1000-fit-evidence-v2.jpg`
- `1440x1000-faq-v2.jpg`
- `1440x1000-close-v2.jpg`

Tablet:

- `768x1024-owner.jpg`
- `768x1024-comparison.jpg`
- `768x1024-map.jpg`
- `768x1024-method.jpg`
- `768x1024-timeline.jpg`
- `768x1024-outcomes.jpg`
- `768x1024-fit-evidence.jpg`
- `768x1024-close.jpg`

Mobile and landscape:

- all `390x844-*.jpg` section captures, including neutral/selected map stages and `menu-open`;
- all `320x568-*.jpg` focused section captures; and
- all `844x390-*.jpg` section captures.

Fallback:

- `390x844-fallback-top.jpg`
- `390x844-fallback-bottom.jpg`

The initial full-page baseline attempt was malformed because it repeated partial page segments and is explicitly discarded. The first 1440px section batch was also discarded because smooth scrolling left several files mid-transition and mislabeled. Only the stable `-v2` desktop captures above are cited as evidence. A JPEG temporarily saved with a `.png` extension was likewise excluded.

## Evidence limitations and residual risk

- The Browser evaluation surface did not expose live `history.length` or a mutable event-observer surface. Live focus, scroll, URL, stage geometry, state, and copy were verified. No-history mutation and the exact changed-only event payload remain covered by the executable module gate.
- Locator-level and physical keyboard transports focused the native buttons but did not deliver native Enter/Space activation in this Browser runtime. Native `button` semantics, canonical tab order, visible focus, 44px-plus targets, and pointer behavior were rendered; the limitation is in the available automation evidence, not an observed custom-widget defect.
- The Browser exposed only viewport and page-asset capabilities, not operating-system reduced-motion emulation. The current rendered surface reported `prefers-reduced-motion: false`. Both local and shared reduced-motion branches are enforced by the focused CSS contract.
- A screen-reader traversal was not directly available. The named native group, native buttons, pressed state, polite atomic status, heading relationships, native disclosures, and complete authored fallback were inspected through the accessibility snapshot and executable contracts.
- Screenshot artifacts in `/tmp` are intentionally ephemeral.

No known production defect remains from Task 1.

## Fresh completion gates

All commands were rerun after the final implementation and visual fixes:

- `node scripts/qa-offers-forms.mjs` - pass, 16 categories.
- `node --check assets/js/advisory-constraint-map.js` - pass.
- `node scripts/qa-section-foundations.mjs` - pass.
- `node scripts/qa-global-shell.mjs` - pass.
- `node scripts/qa-core-journey.mjs` - pass, 55 contracts.
- `node scripts/qa-strategic-lens.mjs` - pass, 6 outcomes.
- `node scripts/qa-conversion-dock.mjs` - pass.
- `scripts/qa-routes.sh 8339` - `RESULT: PASS`, all 29 production routes.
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
