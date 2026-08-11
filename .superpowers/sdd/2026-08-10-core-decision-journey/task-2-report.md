# Task 2 report: Work With Nick decision field

Initial delivery: 2026-08-10

Review Fix Round 1: 2026-08-11

Route: `/work-with-nick/`

Plan: `docs/superpowers/plans/2026-08-10-core-decision-journey.md`

## Current outcome

Work With Nick now presents one coordinated, equal four-path decision experience while preserving the settled hero, approved offer copy and destinations, global shell, footer, fonts, weights, tokens, Strategic Lens, and shared dock behavior.

- The decision field is a flat 2 by 2 composition in one consistent DOM, visual, reading, and native tab order: Emergency, Advisory, Fractional, Shoulder. Narrow screens keep the same order in one column.
- Each path carries its own Horizon and Relationship microlegend. The orientation language remains useful without implying that a path occupies a literal outer-axis position.
- The four native buttons remain equal in emphasis and rendered footprint, begin with `aria-pressed="false"`, expose a non-color checkmark, and create no initial preferred path.
- Four concise summaries and all four routes remain visible at all times after enhancement.
- One shared, layout-stable detail stage begins in a meaningful neutral state. Selection reveals exactly one complete Situation, Ownership, Horizon, and Outcome panel. The other panels are `hidden`, `inert`, `aria-hidden`, visually absent, and non-interactive while contributing to only the single shared stage footprint.
- All four complete dossiers remain authored and readable without JavaScript. The module moves panels into the shared stage only after the complete contract validates.
- The complete duplicate-Lens bridge, the shared-principle reset, the secondary route ledger, each dossier route, the shared detail stage, and the complete final action section are explicit dock-protection zones.
- Explicit visitor selection emits the approved `nc:experience` detail only after a changed selection. Initial state, repeated selection, invalid input, and Lens synchronization remain analytics-silent.

## Strategic Lens synchronization

The valid result-render path in `assets/js/enhance.js` still emits the existing strategic event and one additional `nc:lens-result` event containing only `{ id: result.id }`.

- `emergency`, `advisory`, `fractional`, and `shoulder` expose the matching complete panel without focus, scroll, URL, or history mutation from the decision-field module.
- A restarted Lens ending in `bottleneck` clears stale Lens-owned service emphasis, restores the neutral shared stage, and preserves a visitor-owned path.
- `speaking` clears Lens-owned service emphasis, restores the neutral stage, preserves visitor ownership when present, and emphasizes only the existing Speaking ledger row. A later explicit path selection clears Speaking emphasis.
- Unknown and malformed results are no-ops. Lens-driven changes do not emit `work_path_select`.

## Progressive enhancement and safety

The controls and shared stage are author-hidden behind authoritative `[hidden]` guards. Initialization validates the four approved IDs, native button state, panel linkage, authored details, exact destinations, required fields, neutral stage, and Speaking integration before moving any authored panel or revealing enhancement.

Controls, dossiers, and panels are mapped independently by approved ID rather than a shared array index. A shuffled-array executable case proves that Fractional still maps to the Fractional button, summary, panel, title, route, and event.

Failed, incomplete, or malformed initialization leaves the controls and shared stage hidden and leaves all four complete author dossiers and routes in place. Initialization is idempotent. The module constructs no authored content with `innerHTML` and calls no focus, scroll, navigation, or history API.

## TDD evidence

Review work began with test-only changes against the prior production implementation.

- The first focused RED retained all Home contracts and failed the three intended review areas: truthful per-path orientation, the shared detail-stage contract, and complete dock protection.
- The expanded runtime RED then failed the new neutral stage, exactly-one-panel, hidden/inert state, malformed fallback, Lens transition, and shuffled-ID mapping contracts before production changed.
- The focused Core journey and Strategic Lens suites returned to GREEN after the smallest production changes.
- Rendered QA found a narrow selection-height defect caused by the shared checkmark occupying flex flow. A new static contract failed first; absolute positioning then kept the visible checkmark without changing control or page height.
- The final five-viewport pass found Advisory growing 9.8px beyond the other controls at 320px. A new narrow equal-row contract failed first; an intrinsic `grid-auto-rows: 1fr` rule then made all four controls 281.80px without arbitrary empty height.

## Automated verification

Fresh final commands:

```text
node --check assets/js/decision-field.js
node --check assets/js/enhance.js
node scripts/qa-core-journey.mjs
node scripts/qa-strategic-lens.mjs
node scripts/qa-section-foundations.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-conversion-dock.mjs
git diff --check
scripts/qa-routes.sh 8286
```

All passed. The fresh-port gate returned `RESULT: PASS` across all 29 production routes, including Core Journey, Strategic Lens, section foundations, global shell, conversion dock, case-study/image, menu, design-contract, form, and sitemap checks. `scripts/qa-routes.sh` required no change.

## Rendered verification

The required in-app Browser was attempted first but its backend was unavailable. After explicit approval, the connected Chrome extension surface was used as the fallback against `http://127.0.0.1:8284/work-with-nick/`.

Tested viewport-only sizes:

- 1440 by 1000
- 768 by 1024
- 390 by 844
- 320 by 568
- 844 by 390

At every viewport:

- source order, visual order, and accessible reading order were Emergency, Advisory, Fractional, Shoulder;
- all four controls had native `tabIndex: 0`; a real desktop Tab sequence traversed Emergency, Advisory, Fractional, Shoulder;
- one route title and URL remained correct, the page was meaningful and non-blank, all four routes remained rendered, horizontal overflow was zero, and no framework error overlay appeared;
- selection exposed one matching panel while the other three were hidden, inert, `aria-hidden`, and computed `visibility: hidden`;
- neutral and selected document height and shared-stage height matched.

Final geometry:

| Viewport | Equal control height | Document height | Shared stage | Tallest summary | Maximum trailing summary space |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 by 1000 | 272px | 5958px | 253.11px | 284.63px | 31px |
| 768 by 1024 | 286px | 5432px | 233.08px | 246.09px | 21px |
| 390 by 844 | 272px | 7047px | 399.50px | 306.61px | 21px |
| 320 by 568 | 281.80px | 7290px | 442.44px | 329.27px | 21px |
| 844 by 390 | 286px | 5037px | 219.11px | 250.89px | 22.09px |

At 390px, every selected detail was 280.88px inside the same 280.88px host. At 320px, selected detail content ranged from 302.56px to 324.25px inside one 324.25px host, leaving at most 21.69px in the single shared stage. There is no repeated inactive-detail void in any summary row. All four selections held document and stage height exactly at both narrow widths.

Every path was selected with direct pointer activation at desktop. With all four buttons already visible, CUA pointer activation held `scrollY` at 905, document height at 5958, shared-stage height at 253.109375, and the same URL for every transition. The selected state, title, active summary, visible panel, inactive states, and direct routes matched each approved ID.

The Strategic Lens was completed through its rendered UI for all six outcomes. Four service outcomes mapped to their exact shared-stage panel. Service to Bottleneck returned to the neutral stage. Service to Speaking returned the stage to neutral and emphasized only Speaking. The overlay remained exclusive, the dock stayed suppressed while open, and closing restored focus to the body `Use the Strategic Lens` link. CUA activation of the final result held `scrollY` and URL exactly.

## Dock geometry

Static contracts require `data-dock-protect` on the entire duplicate-Lens bridge, the entire shared-principle reset, and the complete final section, in addition to the existing controls, stage, route actions, and route ledger.

At 320 by 568, an unprotected interval established an expanded dock band from `390.625` to `550`. The dock was hidden when:

- the Lens bridge occupied `299.92` to `602.72`;
- reset samples occupied `349.72` to `847.16`, `100.72` to `598.16`, and `-88.28` to `409.16`;
- the route-ledger bottom and close-section top crossed the band;
- the final H2 occupied `409.75` to `503.83`;
- the final actions occupied `410` to `526`.

At 1440 by 1000, an unprotected interval established an expanded dock band from `844.22` to `982`. The bridge, reset, final H2 at `859.53` to `912.66`, and final actions at `860.05` to `912.05` all suppressed the dock. The final heading and actions are not occluded at either inspected width.

## Screenshots and inspection

All listed files were reopened at original resolution and inspected for hierarchy, clipping, overlap, dead space, legibility, and dock occlusion. `sips` confirmed their labeled dimensions.

- `/tmp/core-journey-task-2-review-1/work-1440x1000-field-selected.png`
- `/tmp/core-journey-task-2-review-1/work-1440x1000-lens-result.png`
- `/tmp/core-journey-task-2-review-1/work-1440x1000-reset-protected.png`
- `/tmp/core-journey-task-2-review-1/work-1440x1000-final-heading.png`
- `/tmp/core-journey-task-2-review-1/work-768x1024-field-selected.png`
- `/tmp/core-journey-task-2-review-1/work-390x844-field-selected.png`
- `/tmp/core-journey-task-2-review-1/work-390x844-summaries-stage.png`
- `/tmp/core-journey-task-2-review-1/work-320x568-field-selected.png`
- `/tmp/core-journey-task-2-review-1/work-320x568-summaries.png`
- `/tmp/core-journey-task-2-review-1/work-320x568-shared-stage.png`
- `/tmp/core-journey-task-2-review-1/work-320x568-bridge-protected.png`
- `/tmp/core-journey-task-2-review-1/work-320x568-reset-protected.png`
- `/tmp/core-journey-task-2-review-1/work-320x568-ledger-close-transition.png`
- `/tmp/core-journey-task-2-review-1/work-320x568-final-heading.png`
- `/tmp/core-journey-task-2-review-1/work-320x568-final-actions.png`
- `/tmp/core-journey-task-2-review-1/work-844x390-field-selected.png`

## Browser-surface limitations

- The in-app Browser backend was unavailable. The approved connected Chrome fallback completed the rendered matrix.
- Playwright locator retargeting occasionally auto-scrolled the underlying page by 19px while operating controls inside the fixed Lens dialog. Repeating the final result action with coordinate activation held page scroll exactly, identifying this as fallback automation behavior rather than decision-field behavior.
- Chrome emitted third-party wallet-extension stream warnings during repeated viewport reloads. Filtering by the local app origin returned no warning or error entry. No app error overlay appeared.
- The selected surface did not expose JavaScript disablement, reduced-motion emulation, or direct history instrumentation. Author-visible fallback markup, executable failed-initialization cases, the local reduced-motion branch, stable rendered URLs, and zero history calls in the executable harness cover those gaps.

The viewport override was reset, the temporary server was stopped, and all Chrome QA tabs were finalized.

## Ownership and residual risk

Production changes remain limited to `work-with-nick/index.html` and `assets/js/decision-field.js`. Review tests are limited to `scripts/qa-core-journey.mjs`; the existing Lens dispatcher and shared dock implementation required no change. Report and ledger updates remain within the authorized Task 2 records.

No known Task 2 product defect remains. Residual risk is limited to the documented Browser-surface gaps, each backed by static or executable coverage.
