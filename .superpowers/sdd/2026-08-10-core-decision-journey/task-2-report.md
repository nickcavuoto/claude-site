# Task 2 report — Work With Nick decision field

Date: 2026-08-10

Route: `/work-with-nick/`

Plan: `docs/superpowers/plans/2026-08-10-core-decision-journey.md`

## Outcome

Work With Nick now presents one coordinated four-path decision experience while preserving the settled hero, exact offer copy and destinations, global shell, footer, fonts, weights, tokens, and existing dock behavior.

- The responsive orientation field is a genuine urgency × ownership map. Desktop and tablet render Emergency/Advisory above Shoulder/Fractional through explicit grid areas while author and mobile order remains Emergency, Advisory, Fractional, Shoulder.
- The four native path buttons remain equal in emphasis and footprint, start with `aria-pressed="false"`, expose a non-color checkmark, and do not create an initial flagship.
- All four complete dossiers remain authored and readable without JavaScript. Each retains Situation, Ownership, Horizon, Outcome, Route, and its approved destination.
- A selected dossier keeps its complete detail treatment. The other three retain their layout boxes and accessibility-tree content while receiving a clipped, faded concise treatment. This creates real active/full versus inactive/concise hierarchy without hiding a route or changing document height.
- `What all four paths have in common` remains a quiet editorial reset. Speaking, Media & Interviews, and Second to None remain a restrained route ledger.
- Explicit visitor selection emits the approved `nc:experience` detail only after a changed selection. Initial state, repeated selection, invalid input, and Lens synchronization remain silent.

## Strategic Lens synchronization

The valid result-render path in `assets/js/enhance.js` retains `nc:strategic-lens-result` and emits exactly one additional `nc:lens-result` event containing only `{ id: result.id }`.

- `emergency`, `advisory`, `fractional`, and `shoulder` emphasize the matching path without focus, scroll, URL, or history mutation.
- A restarted Lens ending in `bottleneck` clears stale Lens-owned path emphasis but preserves a visitor-owned selection.
- `speaking` clears Lens-owned path emphasis, preserves visitor ownership when present, and emphasizes only the existing Speaking ledger row as the Lens recommendation. A later explicit path selection clears Speaking emphasis.
- Unknown and malformed results are no-ops. Lens-driven changes do not emit `work_path_select`.

## Progressive enhancement and safety

The enhancement controls are author-hidden and protected by an authoritative `[hidden]` rule. The module validates all four buttons, all four dossiers, source order, IDs, fields, route destinations, and Speaking integration before revealing controls. Failed, incomplete, or malformed initialization leaves every dossier and route readable and exposes no dead controls.

Initialization is idempotent. The module uses safe attribute/class/`hidden` updates and does not construct authored content with `innerHTML`. Selection does not call focus, scroll, navigation, or history APIs. The field, dossier actions, and secondary route ledger use explicit dock-protection zones.

## TDD evidence

Initial RED was captured before production edits:

- `node scripts/qa-core-journey.mjs` kept all existing Home checks green and produced eight intended Work failures for the missing module, field markup, fallback, runtime selection, state, and integration contracts.
- `node scripts/qa-strategic-lens.mjs` failed on the missing result dispatcher and `nc:lens-result` path.
- Both changed test files were syntax-clean.

Follow-up RED → GREEN cycles covered defects and review findings discovered during implementation:

- service → Bottleneck and service → Speaking transition ownership;
- dossier collapse changing document height and Lens-bridge scroll position;
- the initially inert `is-condensed` class, replaced with a genuine box-preserving concise treatment;
- mobile grid-area specificity stacking all four buttons into one hit target;
- unequal supported-width mobile control heights;
- the secondary route ledger entering the adaptive dock band.

Each cycle failed on the focused new assertion before its production change and returned the focused Core/Lens checks to green afterward.

## Automated verification

Fresh final commands:

```text
node scripts/qa-core-journey.mjs
node scripts/qa-strategic-lens.mjs
node --check assets/js/decision-field.js
node --check assets/js/enhance.js
node scripts/qa-section-foundations.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-conversion-dock.mjs
git diff --check
scripts/qa-routes.sh 8282
```

All passed. The fresh-port gate returned `RESULT: PASS` across all 29 production routes, including Core Journey, Strategic Lens, section foundations, global shell, conversion dock, case-study/image, menu, design-contract, form, and sitemap checks. `scripts/qa-routes.sh` required no production change.

## Rendered verification

Browser: Codex In-app Browser against `http://127.0.0.1:8281/work-with-nick/`.

Tested viewport-only sizes:

- 1440 × 1000
- 768 × 1024
- 390 × 844
- 320 × 568
- 844 × 390

At every viewport the route title and URL were correct, the page was meaningful and non-blank, controls initialized, four dossiers and four destinations remained visible, horizontal overflow was zero, no framework overlay appeared, and app-origin console logs were empty.

Rendered geometry confirmed the approved map:

- 1440 × 1000: two 620px columns and equal 220px controls with grid areas `"emergency advisory" "shoulder fractional"`.
- 768 × 1024: two 311px columns and equal 190px controls with the same map order.
- 844 × 390: two 347px columns and equal 190px controls with the same map order.
- 390 × 844 and 320 × 568: one column, `grid-area: auto`, strict author order, horizontal axis labels, and four equal 228px controls.

Every path was selected by pointer on desktop, with additional selections at each responsive viewport. `aria-pressed`, active dossier, focus, URL, four visible routes, three concise dossiers, and dock suppression matched the chosen path. The final mobile cascade test proved distinct increasing control positions and the requested control, rather than an overlapping last child, received selection.

The Lens was completed through its rendered UI for all six outcomes. Service results mapped to the correct path, Bottleneck and Speaking followed their ownership policies, the overlay stayed exclusive, the dock suppressed while open, and close restored focus to the original body Lens link. A fresh open → Emergency result → close sequence held `scrollY` at exactly `2484.5` throughout, kept document height at `5439`, and retained the same URL. After selection, inactive computed detail styles were `opacity: 0.52` plus a non-`none` clip/mask; every detail still had `hidden: false`, no `aria-hidden`, its original measured height, and all four routes remained rendered.

The quiet reset and three-row secondary ledger were inspected at desktop and mobile. Mobile rendered all three route links in a single-column reading order with zero overflow, and the adaptive dock hid when the protected ledger entered its collision band.

Viewport evidence:

- `/tmp/core-journey-task-2/work-1440x1000-hero.png`
- `/tmp/core-journey-task-2/work-1440x1000-field.png`
- `/tmp/core-journey-task-2/work-1440x1000-concise-dossiers.png`
- `/tmp/core-journey-task-2/work-1440x1000-lens-open.png`
- `/tmp/core-journey-task-2/work-1440x1000-reset-ledger.png`
- `/tmp/core-journey-task-2/work-768x1024-field.png`
- `/tmp/core-journey-task-2/work-390x844-field.png`
- `/tmp/core-journey-task-2/work-390x844-reset.png`
- `/tmp/core-journey-task-2/work-390x844-ledger.png`
- `/tmp/core-journey-task-2/work-320x568-field.png`
- `/tmp/core-journey-task-2/work-844x390-field.png`

`sips` confirmed the five required field captures have their labeled pixel dimensions. The viewport override was reset, the temporary server was stopped, and all Browser tabs were finalized.

## Browser-surface limitations

- The in-app Browser's Playwright `press("Enter")`, CUA Enter/Space, and DOM-CUA Enter paths focused the native button but did not synthesize its default click. Native `<button type="button">` semantics remain intact; executable production-module tests cover click selection, state, focus/scroll stability, repeat behavior, and exact event emission.
- JavaScript disablement and reduced-motion emulation were unavailable. The no-JS contract is covered by author-hidden controls, complete author-visible dossiers/routes, and executable failed-initialization cases. The page-local reduced-motion branch removes the new transitions.
- Browser evaluation did not expose reliable history inspection. Rendered URL stability was observed for every path and Lens outcome; the executable harness asserts unchanged URL, history length/state, and zero history calls.
- The Browser surface did not expose `tab.playwright.screenshot()` or `networkidle`. Supported viewport-only `tab.screenshot()` and `load` settlement were used instead.

## Ownership and residual risk

Production changes are limited to `work-with-nick/index.html`, the new `assets/js/decision-field.js`, and the minimal valid-result dispatcher in `assets/js/enhance.js`. Test/report/ledger changes are limited to the authorized Core and Lens QA plus this evidence. No other route, shared style, font, token, image, shell, footer, route copy, or destination changed.

The remaining risk is limited to Browser-surface gaps for synthesized native keyboard activation, JavaScript disablement, reduced-motion emulation, and direct history inspection; each has executable/static coverage. No known Task 2 product defect remains.
