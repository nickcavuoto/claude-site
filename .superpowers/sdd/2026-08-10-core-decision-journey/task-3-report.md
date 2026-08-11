# Task 3 report: Owner's Bottleneck operating map

Date: 2026-08-11

Route: `/owners-bottleneck-score/`

Plan: `docs/superpowers/plans/2026-08-10-core-decision-journey.md`

Authoritative brief: `.superpowers/sdd/2026-08-10-core-decision-journey/task-3-brief.md`

## Outcome

Owner's Bottleneck is now one connected recognition-to-diagnosis journey without becoming a scored assessment or dashboard. The settled whiteboard hero remains unchanged. Existing copy is recomposed into a symptom-to-constraint sequence, an explorable six-area operating map, a three-part fit ledger, a protected Strategic Lens handoff, a quiet non-test pause, and the existing final conversation close.

The route introduces no numeric score, result, grade, progress claim, personalized diagnosis, storage, arithmetic, or new destination. The map only helps a visitor inspect one area, its exact current core question, and two truthful neighboring areas.

## Preservation baseline and design audit

The pre-implementation route contained six main sections:

1. the whiteboard cinematic hero;
2. one merged constraint narrative;
3. six static cards in a 3 by 2 grid;
4. one flat five-item fit list;
5. the non-test reassurance and Nick quote in one standard content section;
6. the final normal-conversation close.

The audit found the approved language and routes were already present, but the narrative did not express a visible sequence, the six areas did not expose relationships, the fit list was not grouped, and the reassurance did not read as a quiet protected pause. The brief and current production baseline did not conflict.

The implementation preserves:

- the hero composition, media sources, masthead, exact H1, lede, actions, and type roles;
- every sentence in the three original constraint paragraphs;
- all six exact core questions;
- all five fit statements, each exactly once;
- the complete non-test reassurance and exact Nick quote;
- the conversation, Work With Nick, About, and Calendly destinations;
- the global menu, Quick Navigation, Strategic Lens, adaptive dock, footer, route context, foundations, fonts, weights, and tokens;
- the adjacent `route-context.js` and `enhance.js` load order. `operating-map.js` loads before that settled pair.

The resulting intensity sequence is Cinematic Expressive for the restrained symptom-to-constraint progression, Experimental Systems for the single operating map, Controlled Editorial for the fit ledger and Lens handoff, and a quiet pause for the reassurance and quote.

## Truthful relationship graph

The one authored JSON island, the author-visible fallback, the six controls, and the executable schema use this canonical order and symmetric graph:

| ID | Area | Inspect next |
| --- | --- | --- |
| `direction` | Direction | Demand, Decision-Making |
| `demand` | Demand | Direction, Delivery |
| `decisions` | Decision-Making | Direction, Dollars |
| `delivery` | Delivery | Demand, Dependence |
| `dollars` | Dollars | Decision-Making, Dependence |
| `dependence` | Dependence | Delivery, Dollars |

Neighbor labels are presented as neutral `Inspect next` prompts. Selection never claims that an area is the visitor's actual constraint.

## Interaction, enhancement, and event contract

- `getOperatingArea(areas, id)` is exposed inside the exact `OPERATING_MAP_ENGINE_START` and `OPERATING_MAP_ENGINE_END` markers and returns `null` for unsafe, missing, malformed, or unknown input.
- Six native `button type="button"` controls share one named group, remain in canonical source, visual, and tab order, use stable control/detail IDs, begin at `aria-pressed="false"`, and exceed the 44px target at every rendered viewport.
- No area is selected and no event is emitted on initialization.
- One explicit changed selection produces one selected control, exactly two restrained non-color `Related` cues, one exact question, and the two exact neighbor labels. Repeat and invalid selections are silent no-ops.
- The selected cue uses a checkmark and the related cue uses a bidirectional arrow in addition to color and border treatment. Visible focus uses a 2px solid signal outline plus a 5px outer focus shadow.
- Selection updates authored content only through `textContent`. The module contains no authored `innerHTML`, focus, scroll, navigation, history, arithmetic, score, result, progress, personal-data, local-storage, or session-storage behavior.
- The author HTML contains six complete fallback records in canonical order. Each contains number, name, exact question, and both named neighbors.
- Controls and the detail stage are author-hidden. Only after the JSON, schema, graph, controls, stage, cue nodes, fallback records, IDs, states, questions, and neighbor names all validate does the module reveal the interactive field and hide the fallback in one successful branch.
- Missing, malformed, incomplete, asymmetric, or reordered-invalid initialization preserves the complete visible fallback and hidden dead controls. The initialization guard is idempotent.

For an explicit changed visitor selection only, the module emits:

```text
{
  event: 'operating_area_select',
  route: window.location.pathname,
  mode: 'bottleneck',
  state: 'selected',
  action: area.id
}
```

## TDD evidence

Production work began only after the route audit and a focused failing contract run.

Initial RED:

- `node scripts/qa-core-journey.mjs` retained all 26 existing Home and Work checks as GREEN.
- Exactly eight new Bottleneck contracts failed: missing module/graph, author-hidden controls and stage, complete fallback, recomposition/preservation, responsive/no-assessment guardrails, atomic initialization, all-six selection behavior, and malformed/asymmetric fallback preservation.

Focused GREEN:

- `node scripts/qa-core-journey.mjs` passed all 34 contracts.
- `node --check assets/js/operating-map.js` passed.
- The production module is executed in a controlled DOM/window harness for no-selection initialization, double load, every selection, exact selected/related rendering, exact event detail, repeat/invalid silence, safe text assignment, scroll/focus/URL/history stability, and malformed/missing/incomplete initialization. These are not substring-only assertions.

Rendered QA then found three layout defects. Each received a focused test-only RED before its minimal production fix:

1. The selected/related cue occupied a grid cell and changed card geometry. A new contract first failed, then absolute cue positioning restored stable geometry.
2. The shared `.nc-instrument__option[aria-pressed="true"]::before` checkmark entered the map grid. A new contract first failed, then a route-local `content: none` override kept the map's own checkmark and stable geometry.
3. Demand's longer 320px question expanded the shared stage by about 26px. A narrow-stage contract first failed, then a route-local fixed 430px stage at widths up to 360px kept all six transitions stable.

The first global-shell regression run correctly failed because the route now had the approved menu Lens trigger plus one approved in-body Lens trigger while the test still expected one total. With explicit authorization, `scripts/qa-global-shell.mjs` received a narrow test-only correction: an exact three-route allowlist now expects two triggers for Home, Work With Nick, and Owner's Bottleneck, while every other full-shell route remains limited to one. No production shell or Lens code changed.

## Automated verification

Fresh final commands:

```text
node scripts/qa-core-journey.mjs
node --check assets/js/operating-map.js
node scripts/qa-section-foundations.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-strategic-lens.mjs
node scripts/qa-conversion-dock.mjs
git diff --check
scripts/qa-routes.sh 8293
```

All passed. The fresh-port route gate returned `RESULT: PASS` across all 29 production routes and included the Core Journey, Strategic Lens, global shell, conversion dock, section foundation, case-study/image, form, menu, design-contract, and sitemap checks. `scripts/qa-routes.sh` required no change.

## Rendered verification

The required Codex in-app Browser was used directly against `http://127.0.0.1:8291/owners-bottleneck-score/`; no fallback browser was used.

| Viewport | Layout | Control footprint | Detail stage | Document height | Horizontal overflow |
| --- | --- | ---: | ---: | ---: | ---: |
| 1440 by 1000 | 2 columns by 3 rows | 132px high | 480px | 6049px | 0px |
| 768 by 1024 | 2 columns by 3 rows | about 302.09 by 132px | 308.5625px | 5942px | 0px |
| 390 by 844 | 1 canonical column | 298 by 112px | 370.09375px | 7064px | 0px |
| 320 by 568 | 1 canonical column | 228 by 112px | 430px | 7562px | 0px |
| 844 by 390 | 2 columns by 3 rows | about 335 by 132px | 313.734375px | 5478px | 0px |

At every viewport, the route title and URL were correct, one H1 was present, the page was meaningful and non-blank, all six controls were in canonical DOM and visual order with `tabIndex: 0`, no framework error overlay appeared, and app-origin warnings/errors were empty.

The complete whiteboard hero, exact three-step narrative, three-part fit ledger, in-body Lens handoff, quiet non-test pause, quote, and final actions were inspected. The connector SVG visibly maps the symmetric 2-column graph at desktop/tablet/landscape widths. It is hidden at 390px and 320px, where a non-relational vertical spine supports the canonical stack and the text cues remain authoritative.

All six selections were exercised by pointer at 1440px, 390px, and 320px. For every selection:

- exactly one button showed `Selected` and exactly two showed `Related`;
- the exact title, question, and two graph neighbors appeared;
- focus remained on the chosen native button;
- URL remained unchanged, and the executable harness recorded zero history calls;
- document and shared-stage height remained fixed within that viewport;
- direct coordinate activation with all six desktop controls visible held `scrollY` at 2000.5 for every transition.

Tablet Delivery and landscape Dependence spot checks produced the exact state and neighbors. The computed focus treatment was `2px solid rgb(52, 200, 132)` with a 5px signal shadow. No numeric score, result, progress, grade, completion, or personalized diagnosis appeared.

## Lens and dock continuity

The body `Use the Strategic Lens` normal link opens the single existing `role="dialog"` Strategic Lens, leaves the menu hidden/inert and Quick Navigation closed, suppresses the dock, and moves focus inside the dialog. Close returns focus to the body opener. The Browser locator retargeted that visible opener by about 13px before activation; URL remained unchanged. This is reported as automation behavior, not as a verified zero-scroll body-link activation.

The route-native compact dock action was then exercised from a safe fit interval. Opening the Lens held `scrollY` exactly at 2450 and preserved the URL, hid the dock, kept the menu closed, and moved focus inside. Closing returned focus to the dock action and restored the dock at the same scroll position.

Desktop geometry confirmed the compact dock restored in safe narrative and fit content. It hid whenever the protected map/detail, Lens bridge, honest pause, or final close crossed its band. The honest pause contained zero controls. At mobile width:

- a safe fit interval at `scrollY` 4017.5 showed the compact dock at y=495 to 550;
- the Lens bridge at y=422.07 to 878.58 suppressed it;
- the final close at y=136.33 to 520.05 suppressed it while both actions remained visible;
- horizontal overflow remained zero throughout the transition.

## Screenshots and inspection

Every file below was reopened with original-resolution image inspection, not inferred from dimensions. `sips` confirmed each labeled width and height.

- `/tmp/core-journey-task-3/bottleneck-1440x1000-hero.png`
- `/tmp/core-journey-task-3/bottleneck-1440x1000-constraint-sequence.png`
- `/tmp/core-journey-task-3/bottleneck-1440x1000-map-selected.png`
- `/tmp/core-journey-task-3/bottleneck-1440x1000-fit-ledger.png`
- `/tmp/core-journey-task-3/bottleneck-1440x1000-lens-bridge.png`
- `/tmp/core-journey-task-3/bottleneck-1440x1000-lens-open.png`
- `/tmp/core-journey-task-3/bottleneck-1440x1000-honest-pause.png`
- `/tmp/core-journey-task-3/bottleneck-1440x1000-final.png`
- `/tmp/core-journey-task-3/bottleneck-768x1024-map-selected.png`
- `/tmp/core-journey-task-3/bottleneck-390x844-map-selected.png`
- `/tmp/core-journey-task-3/bottleneck-320x568-map-selected.png`
- `/tmp/core-journey-task-3/bottleneck-320x568-detail-stage.png`
- `/tmp/core-journey-task-3/bottleneck-320x568-final.png`
- `/tmp/core-journey-task-3/bottleneck-844x390-map-selected.png`

The viewport override was reset after the rendered matrix. Final in-app Browser logs contained zero warning or error entries.

## Browser-surface limitations

- The in-app Browser's Tab surfaces did not reliably advance active focus during this run. Live Tab traversal is therefore not claimed. Canonical source/visual order, native buttons with `tabIndex: 0`, and rendered visible focus are established, while executable production-path tests cover focus preservation and every selection.
- The available in-app Browser capabilities did not expose JavaScript disablement or reduced-motion emulation. No-JS/failure behavior is therefore established by complete author-visible fallback markup plus executed missing/malformed/incomplete module cases. Reduced-motion behavior is established statically by the route-local media branch that removes map and connector transitions. Neither is claimed as live-emulated behavior.

## Ownership and residual risk

Production changes are limited to `owners-bottleneck-score/index.html` and the new `assets/js/operating-map.js`. Tests are limited to `scripts/qa-core-journey.mjs` plus the explicitly authorized exact allowlist correction in `scripts/qa-global-shell.mjs`. Report and ledger changes remain inside the Task 3 SDD record. `scripts/qa-routes.sh`, shared production CSS/JS, fonts, weights, tokens, shell, footer, Lens, route context, dock, and unrelated routes did not change.

No known Task 3 product defect remains. Residual risk is limited to live Tab traversal, no-JS mode, and reduced-motion mode on the unavailable Browser capability surfaces, each backed by native semantics and executable/static contracts as stated above.
