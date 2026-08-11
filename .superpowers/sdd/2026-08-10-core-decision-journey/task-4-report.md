# Task 4 report: route-aware Contact selector

Date: 2026-08-11

Route: `/contact/`

Plan: `docs/superpowers/plans/2026-08-10-core-decision-journey.md`

Authoritative brief: `.superpowers/sdd/2026-08-10-core-decision-journey/task-4-brief.md`

## Outcome

Contact is now a calm editorial switchboard with six equal choices, one subordinate known-path ledger, and a progressively disclosed General inquiry form. Context may suggest one route, but never selects, ranks, focuses, opens, scrolls to, or navigates to it. Explicit outbound choices remain normal anchors. Explicit General activation reveals the complete existing form and focuses its heading without changing the URL.

The module consumes the frozen `NCRouteContext` API, adds no storage or personal-data analytics, and validates the complete switchboard, dependency, General target, form, feedback, and route model before hiding any authored fallback content or attaching handlers.

## Preservation baseline and design audit

The pre-implementation route contained the settled cinematic Contact hero, five stacked routing groups, four direct business links inside the first group, the complete visible Netlify form with an inline enhancement handler, the Nashville / Franklin location line, and the global shell/footer.

The audit found that the hero already matched the approved baseline exactly. The body did not yet provide the required equal six-choice orientation model: business was inflated into four primary links, `/work-with-nick/` was absent from the main routing field, and General was separate from the route list. The form fallback was complete and visible, but its inline handler immediately prevented native submission and assumed the feedback/button nodes existed. RouteContext already enforced query over Lens over trusted referrer, rejected inherited and untrusted values, returned no intent for `/work-with-nick/`, and froze Contact as a no-progress, no-dock task route. No brief, current-production, or existing-QA conflict was found.

The implementation preserves exactly:

- Contact metadata, hero image sources, masthead, H1, lede, one downward action, type roles, and mobile portrait;
- the four direct business destinations, now in one compact known-path ledger;
- every existing dedicated inquiry/show destination;
- the Netlify form name, POST method, honeypot, hidden form-name field, name/email/company/message fields, error copy, success copy, and button labels;
- the Nashville / Franklin location line, shell, footer, global scripts, fonts, weights, tokens, RouteContext, Strategic Lens, and conversion-dock production code;
- the required `route-context.js` -> `enhance.js` -> `conversion-dock.js` adjacency, with `contact-router.js` loaded once afterward.

`scripts/qa-routes.sh` required no change.

## Canonical route and intent models

The authored DOM, visual order, tab order, executable route model, and destinations are:

| Order | ID | Label | Destination |
| ---: | --- | --- | --- |
| 1 | `business` | Business and advisory | `/work-with-nick/` |
| 2 | `executive` | Fractional executive leadership | `/fractional-executive-inquiry/` |
| 3 | `speaking` | Speaking | `/speaking-inquiry/` |
| 4 | `media` | Media and interviews | `/media-inquiries/` |
| 5 | `show` | Second to None | `/second-to-none/` |
| 6 | `general` | General inquiry | `#general-inquiry` |

The complete known-path ledger retains Emergency Room, Private 1:1 Advisory, Shoulder to Shoulder, and the Bottleneck framework exactly once each inside the ledger.

Only these RouteContext intent values map:

| Returned intent | Contact route |
| --- | --- |
| `emergency`, `advisory`, `shoulder` | `business` |
| `fractional` | `executive` |
| `speaking` | `speaking` |
| `media` | `media` |
| `show` | `show` |
| `general` | `general` |

`bottleneck`, unknown values, inherited keys, malformed input, untrusted referrers, and valid referrers not recognized by RouteContext are no-ops. The Contact module does not parse URLs or referrers independently.

## Progressive enhancement, suggestions, choices, and form

- `selectContactRoute(routes, id)` and `mapContactIntent(intent)` are exposed inside the exact `CONTACT_ROUTER_ENGINE` markers and return `null` for unsafe, missing, inherited, malformed, or unknown input.
- All six authored choices are normal anchors with meaningful context, at least 154px rendered height in the tested matrix, canonical source order, and a 3px visible focus outline.
- Successful initialization adds one idempotency marker, hides General unless the page loaded with `#general-inquiry`, and starts with no explicit choice or event.
- Missing RouteContext, root, route, exact destination, suggestion note, choice note, General section, heading, form, field, feedback panel, or button leaves General visible and the native form handler-free.
- Query, referrer, and Lens context attach exactly one visible non-color `Suggested route` note through `aria-describedby`. A valid replacement clears the old cue. Invalid new input preserves the last valid suggestion.
- Query notes say `Suggested from this link`; Lens notes say `Suggested by the Strategic Lens`; recognized referrer notes say `Suggested from the page you came from`.
- Suggestion never creates explicit selection, reveals General, emits analytics, moves focus/scroll/history, or hides another route.
- Explicit route choice uses a separate `Selected route` cue. Five outbound anchors are not prevented and navigate normally. General alone is prevented after successful enhancement, reveals the complete section, sets `aria-expanded="true"`, and focuses `#general-inquiry-title` while preserving URL.
- Only an explicit changed route choice emits `contact_route_select` with pathname, `mode: contact`, `state: selected`, and route ID. Initialization, suggestion, invalid/repeat input, and the entire form lifecycle are silent and contain no form values.
- Native constraint validation runs first. Valid enhanced submission uses `URLSearchParams(new FormData(form))`, POSTs to `/`, prevents a duplicate busy request, exposes `aria-busy`, disables/restores the button, and preserves the existing sending label.
- Failure retains every entry, restores the button, reveals the existing alert, and focuses it. A retry can succeed; success hides the form, reveals the existing status, resets `aria-busy`, and focuses the status at `tabindex="-1"`.
- The module uses attributes, classes, `hidden`, and `textContent`; it contains no authored-content `innerHTML`, storage, redirect, history mutation, logging, persistence, or auto-submit.

## TDD evidence

Production work began only after the Contact audit and test-only RED.

Initial structural RED:

- `node scripts/qa-core-journey.mjs` kept all 34 Task 1-3 contracts GREEN.
- Exactly five new Contact contracts failed: missing module/engine, missing six-anchor switchboard, missing four-link known-path ledger, missing authored General fallback contract, and missing module wiring/preservation contract.
- `git status --short` showed only `scripts/qa-core-journey.mjs`; `contact/index.html` was unchanged and `assets/js/contact-router.js` did not exist.

Expanded behavioral RED retained the same 34 existing passes and failed 13 Contact contracts: the five structural categories plus atomic/idempotent initialization and hash fallback; query/referrer mapping; invalid/untrusted/inherited no-op; live Lens replacement; six explicit choices and normal navigation; malformed dependency/markup fallback; native invalid and busy behavior; and encoded failure-preservation/successful-retry behavior.

Focused GREEN:

- `node scripts/qa-core-journey.mjs` passed all 47 contracts: 34 pre-existing and 13 Contact.
- `node --check assets/js/contact-router.js` passed.
- The actual `route-context.js` and `contact-router.js` production modules execute together in a controlled DOM/window harness. Tests cover all canonical mappings and sources, RouteContext precedence, untrusted and inherited values, all six explicit actions, exact events, unchanged URL/history/scroll/focus for suggestion and outbound behavior, General disclosure/focus, malformed setup, native invalid submission, duplicate busy prevention, exact URL encoding, failure value retention/focus, and successful retry/focus.

No existing QA assertion conflicted with the authoritative brief, so no out-of-scope QA file changed.

## Automated verification

Fresh final commands:

```text
node scripts/qa-core-journey.mjs
node --check assets/js/contact-router.js
node scripts/qa-section-foundations.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-strategic-lens.mjs
node scripts/qa-conversion-dock.mjs
git diff --check
scripts/qa-routes.sh 8794
```

All passed. The fresh-port gate returned `RESULT: PASS` across all 29 production routes and included Core Journey, Strategic Lens, global shell, dock, section foundation, case/image, form, menu, design-contract, and sitemap checks.

## Rendered viewport verification

The required Codex in-app Browser was used directly against `http://127.0.0.1:8764/contact/`. Its first bootstrap attempt encountered a bundled client API mismatch; the documented recovery path established the required in-app surface. No fallback browser was used.

| Viewport | Switchboard layout | Card footprint | Horizontal overflow | Dock count |
| --- | --- | --- | ---: | ---: |
| 1440 by 1000 | 3 columns by 2 rows | 447 by 211px | 0px | 0 |
| 768 by 1024 | 2 columns by 3 rows | 351 by 188px | 0px | 0 |
| 390 by 844 | 1 canonical column | 348 by 180px | 0px | 0 |
| 320 by 568 | 1 canonical column | 278 by 204px | 0px | 0 |
| 844 by 390 | 2 columns by 3 rows | 389 by 188px | 0px | 0 |

At every viewport, one meaningful H1 was present, the preserved hero/media/type hierarchy remained legible, all six normal anchors were visible in canonical DOM and visual order with equal row geometry, all four known paths remained present, General was hidden only after validated enhancement, the page was meaningful and non-blank, and there was no horizontal overflow.

Keyboard focus on the Business anchor produced a computed `3px solid rgb(52, 200, 132)` outline with a 3px offset while preserving URL and neutral state. The smallest rendered route target was 154px high.

## Rendered context, Lens, navigation, form, and no-dock verification

Direct Contact produced no suggestion or explicit selection. Browser-rendered query results were:

- `?intent=speaking` -> `speaking`;
- `?intent=media` -> `media`;
- `?intent=fractional` -> `executive`;
- `?intent=general` -> `general`, without revealing General;
- `?intent=unknown` -> no suggestion.

Each valid query showed exactly one accessible source note, kept all alternatives visible, did not focus or select a route, preserved the URL, kept General hidden, and created no dock. An actual same-origin local navigation from `/work-with-nick/` supplied `document.referrer` and produced no suggestion. An unsafe-url test fixture supplied the exact external referrer `http://localhost:8765/speaking/`; it was rejected and produced no suggestion.

A complete live Strategic Lens run began with a speaking query suggestion and returned the Fractional Executive outcome. While the existing overlay retained focus, Contact silently replaced the suggestion with `executive` and the exact Lens source note. General stayed hidden, no route became selected, the URL remained unchanged, and closing the overlay returned focus to the visible Menu trigger because the originating menu Lens link had become hidden/inert.

All five outbound choices were activated as normal anchors and reached their exact local destinations. The Second to None load waiter timed out after its exact URL and title were already established; the page itself loaded and the fresh route gate passed. General activation preserved `http://127.0.0.1:8764/contact/#paths`, revealed all authored fields, focused its H2, selected only General, and created no dock. Repeat activation preserved one choice state, the visible form, and the URL; executable coverage establishes changed-only event silence.

Native invalid submission left the form visible and feedback hidden, kept `aria-busy="false"`, issued no POST, preserved the URL, and moved native focus to the required Name input. A real local HTTP 501 response then verified the exact failure alert, error focus, restored button, retained values, hidden success panel, and retry readiness. Without reloading, the same values retried against a local HTTP 200 response; the form hid, the existing confirmation appeared and received focus, and the URL stayed unchanged. This is local transport behavior only; live Netlify delivery is not claimed.

Contact produced no adaptive dock at the hero, switchboard, direct/query/referrer/Lens states, focused General heading, invalid/failure/success form states, location line, or footer. The conversion-dock route engine also returns `null` for `/contact/`, so form busy state cannot create a dock. No `data-dock-protect` workaround was added.

Final in-app Browser warning/error logs were empty. No framework overlay appeared. The viewport override was reset and the Browser tab was finalized.

## Screenshots and inspection

Every screenshot below was reopened at original resolution for visual inspection. `sips` confirmed every labeled width and height.

- `/tmp/core-journey-task-4/contact-1440x1000-hero.png`
- `/tmp/core-journey-task-4/contact-1440x1000-routes.png`
- `/tmp/core-journey-task-4/contact-768x1024-hero.png`
- `/tmp/core-journey-task-4/contact-768x1024-routes.png`
- `/tmp/core-journey-task-4/contact-390x844-hero.png`
- `/tmp/core-journey-task-4/contact-390x844-routes.png`
- `/tmp/core-journey-task-4/contact-320x568-hero.png`
- `/tmp/core-journey-task-4/contact-320x568-routes.png`
- `/tmp/core-journey-task-4/contact-844x390-hero.png`
- `/tmp/core-journey-task-4/contact-844x390-routes.png`
- `/tmp/core-journey-task-4/contact-390x844-speaking-suggestion.png`
- `/tmp/core-journey-task-4/contact-390x844-general-suggestion.png`
- `/tmp/core-journey-task-4/contact-390x844-general-cue.png`
- `/tmp/core-journey-task-4/contact-390x844-lens-result.png`
- `/tmp/core-journey-task-4/contact-390x844-lens-suggestion.png`
- `/tmp/core-journey-task-4/contact-390x844-route-focus.png`
- `/tmp/core-journey-task-4/contact-390x844-general-revealed.png`
- `/tmp/core-journey-task-4/contact-390x844-form-failure.png`
- `/tmp/core-journey-task-4/contact-390x844-form-success.png`
- `/tmp/core-journey-task-4/contact-390x844-footer-no-dock.png`

## Browser-surface limitations and residual risk

- The in-app Browser exposes viewport control but not a production-host referrer override. A local server cannot naturally produce the allowlisted `nickcavuoto.com` or `www.nickcavuoto.com` referrer, so the supported-referrer suggestion is not claimed as rendered. It is established by executing the actual RouteContext and Contact production modules for every supported referrer mapping and exact source note. Real local Work referrer and external same-path rejection were rendered.
- The available Browser capabilities do not expose JavaScript disablement or reduced-motion emulation. Author fallback is established by complete visible authored markup plus executed missing/dependency/malformed setup cases. Reduced motion is established by the route-local media branch that removes the Contact transition. Neither is claimed as live-emulated.
- The local success transport proves client-side success handling, not Netlify receipt or delivery. Live Netlify delivery was not attempted or claimed.
- The local responses completed too quickly to save a meaningful busy-state screenshot. Duplicate busy prevention and exact `aria-busy`/disabled state are executed in the production-module harness; no-dock behavior is independently fixed by the frozen route policy and was rendered throughout the form lifecycle.

No known Task 4 product defect remains.

## Ownership

Production changes are limited to `contact/index.html` and new `assets/js/contact-router.js`. Test changes are limited to `scripts/qa-core-journey.mjs`. Report and ledger changes remain inside the Task 4 SDD record. Shared CSS/JS, fonts, weights, tokens, shell, footer, RouteContext, Strategic Lens, conversion dock, unrelated routes, dedicated forms, and destination URLs did not change.
