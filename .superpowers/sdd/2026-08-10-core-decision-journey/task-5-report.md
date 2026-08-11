# Task 5 report: integrate, document, and close out the Core decision journey

Date: 2026-08-11

Plan: `docs/superpowers/plans/2026-08-10-core-decision-journey.md`

Authority: `.superpowers/sdd/2026-08-10-core-decision-journey/task-5-brief.md`

## Outcome

Task 5 is complete. The four production instruments now have one executable integration gate, and the noindex design-system fixture documents recognition, orientation, diagnosis, and routing as static composed examples. The closeout required no production route, production module, shared stylesheet, or route-gate wiring change.

The existing 47 Core contracts stayed green throughout the focused test-first cycle. The initial closeout gate passed 54 contracts; after Review Fix Round 1, the finished gate passes 55. The in-app Browser also passed the complete desktop and mobile production journey and the five required fixture viewports. No production defect or scope conflict was found.

## Scope and authority audit

- `scripts/qa-core-journey.mjs` already contained 47 focused contracts covering Tasks 1-4.
- `scripts/qa-routes.sh` already invoked `node scripts/qa-core-journey.mjs` exactly once. It was inspected and intentionally left unchanged.
- The four production routes, their four enhancement modules, the shared foundations, the global shell, Strategic Lens, and conversion dock were already green before Task 5 changes.
- `design-system/index.html` was already `noindex, nofollow`, static, and script-free. Its generic Instrument states documentation was preserved.
- The only implementation changes are the integration contracts in `scripts/qa-core-journey.mjs` and the local documentation example in `design-system/index.html`.

## Test-first RED and GREEN

The first committed test surface added seven closeout contracts without changing the fixture or production code. The RED result was deliberate and fixture-only:

- 47 pre-existing contracts: pass.
- Three new production integration contracts: pass.
- Four new fixture contracts: fail because the Core fixture section did not yet exist.
- Production routes/modules and `design-system/index.html`: unchanged during RED.

The four failing categories were:

1. exactly one Core fixture section with four labeled examples;
2. approved content, canonical order, truthful states, and real routes;
3. noindex/script-free/runtime-hook-free/local isolation and state-shape cues;
4. intrinsic responsive layout and overflow protection.

After adding only the static fixture markup and fixture-local `.ds-core-*` styles, the focused GREEN result was 54 of 54 contracts passing.

## Review Fix Round 1

The target-geometry review found that the Work With Nick, Owner's Bottleneck, and Contact integration matchers used `(?:[4-9]\d|\d{3,})`, which accepted every integer from 40 through 99 rather than enforcing a 44px minimum.

- RED: a new executable boundary probe mutated each route's real target declaration to 43px and 44px. Home rejected 43px and accepted 44px; the other three routes incorrectly accepted both values. All 54 pre-existing contracts remained green while this one boundary contract failed.
- GREEN: the four manifest entries now identify their target selectors, and one numeric CSS-declaration helper parses the matching rule's pixel value and compares it with the 44px minimum. The retained probe rejects 43px and accepts 44px for all four routes. The focused gate now passes 55 contracts.
- Scope: only the closeout QA changed. No production route, module, fixture, shared stylesheet, or route-gate wiring changed.

The screenshot evidence list was also corrected. The attempted `fixture-1440x1000-full.png` capture was reopened at original resolution and confirmed malformed: it repeats partial page segments and does not constitute a valid full-page artifact. It was discarded and is not retained evidence. The valid focused `fixture-1440x1000-top.png` and `fixture-1440x1000-bottom.png` captures jointly cover all four Core examples.

## Integration contracts

The final Core gate joins the four production surfaces through an explicit manifest and proves:

- exactly one production instrument root per route;
- complete authored fallback records;
- exactly one route module with the approved script order;
- one H1 and unique IDs on each route;
- native controls or links, at least 44px targets, and reduced-motion handling;
- exact experience event names with `nc:experience` emission;
- no route module construction of authored content through `innerHTML` or `insertAdjacentHTML`;
- every internal route and fragment resolves to a repository document and owning ID;
- external new-tab links protect their opener;
- Strategic Lens entries remain available on Home, Work With Nick, and Owner's Bottleneck;
- Owner's Bottleneck remains non-scoring and non-persistent;
- Contact remains permanently ineligible for the conversion dock; and
- the full route harness invokes the Core gate exactly once.

## Static fixture design and isolation

The fixture adds one section labeled `Core decision journey instruments` with four composed examples in this order:

1. Home constraint recognition: the approved hiring symptom, Relationships, Leverage, Move, and explicit authored-fallback treatment.
2. Work With Nick path orientation: Emergency, Advisory, Fractional, Shoulder in canonical order; one selected example plus distinct neutral and selected detail treatments.
3. Owner's Bottleneck relationship inspection: all six canonical areas; Direction selected; Demand and Decision-Making related; the approved Direction question; no score language.
4. Contact route selection: all six real route destinations; Business shown as suggested; General shown separately as selected.

The example is documentation, not a second runtime implementation:

- no scripts;
- no production runtime hooks;
- only local `data-ds-*` documentation hooks;
- no new shared CSS dependency;
- only fixture-local `.ds-core-*` styles and existing design tokens;
- no new hex values, fixed/sticky positioning, z-index, backdrop filter, animation, transition, or fixed pixel width;
- static labels and unchanged button state after activation;
- in-flow intrinsic grids with one-column narrow fallbacks; and
- selected, related, and suggested states distinguished by text and shape as well as color.

The existing generic Instrument states example remains present exactly once.

## Rendered production journey

The required in-app Browser was available and used first. A local server on port 41873 was used for the rendered review and stopped after the session. The valid focused screenshots retained below were reopened and inspected at original resolution. The malformed 1440px full-page attempt is explicitly discarded in Review Fix Round 1 and omitted from the evidence list.

The exact journey was exercised at 1440x1000 and 390x844:

`Home recognition -> Work With Nick orientation -> Strategic Lens -> Owner's Bottleneck relationship inspection -> Contact routing -> General disclosure and native form validation`

### Desktop, 1440x1000

- Home: one H1; constraint stage changed only after an explicit choice; focus remained on the chosen control; URL and scroll position remained stable; the dock stayed suppressed while the protected map overlapped.
- Work With Nick: reached through normal site navigation; the four controls remained in Emergency, Advisory, Fractional, Shoulder order at equal 272px heights; the shared stage remained 253.148px tall between neutral and selected states; Advisory was selected explicitly; the route remained visible; the dock stayed suppressed.
- Strategic Lens: opened from the Work body link; exactly one modal; title received focus; menu and quick navigation were absent; the dock stayed hidden; the sequence `Too much depends on me -> Ongoing -> Private ongoing advisory` produced `Explore Private 1:1 Advisory.` with the approved three links/reasons and no personal-data prompt. Closing restored focus, URL, and scroll to the opener.
- Owner's Bottleneck: reached through the normal Work bridge link; one H1 and the canonical six areas; Direction and then Demand were exercised. Selected and related states, questions, and neighbors updated truthfully; controls remained 132px tall; the detail stage remained 480px; URL and scroll remained stable; no score language appeared; the dock stayed suppressed.
- Contact: reached through the Bottleneck footer Contact link, then loaded with `?intent=advisory` to exercise the silent suggestion. All six route destinations were present; only Business was suggested; no route was selected initially; the conversion dock was absent. Selecting General produced a distinct selected state, revealed and focused the General heading, retained the suggestion, and preserved the URL. Empty submission used native validation, focused Name, marked Name/Email/Message invalid, preserved Location, and caused no transport, busy, error, or success state.
- Warn/error console: empty.
- Horizontal overflow and framework overlays: none.

### Mobile, 390x844

- The same end-to-end sequence passed without order changes, clipping, horizontal overflow, or modal/shell/dock collisions.
- Work controls remained equal at 272px and the shared stage remained 399.594px between neutral and selected states.
- Strategic Lens produced the same outcome and restored focus, URL, and scroll to its originating link.
- Bottleneck controls remained equal at 112px and the detail stage remained 370.094px while Direction and Demand changed.
- Contact kept all six routes available, Business suggested, General explicitly selected, Location visible, and native invalid-form focus on Name. The pre-existing `#paths` hash came from the deliberate `Choose your path` anchor navigation and did not mutate during selection or validation.
- Warn/error console: empty.
- Horizontal overflow and framework overlays: none.

No live Netlify submission was sent during this closeout.

## Five-viewport fixture matrix

All measurements came from the rendered design-system fixture in the in-app Browser.

| Viewport | Layout and geometry | Target range | Result |
| --- | --- | --- | --- |
| 1440x1000 | two columns; cards 596px wide; matched row heights 553.688px and 525.594px | 63.398-65.398px | pass |
| 768x1024 | one column; cards 704px wide | 63.398-65.398px | pass |
| 390x844 | one column; cards 350px wide | 63.398-65.398px | pass |
| 320x568 | one column; cards 280px wide | 63.398-84.297px | pass |
| 844x390 | two columns; cards 378px wide; matched row heights 575.570px and 559.750px | 63.398-84.297px | pass |

Every viewport had exactly four Core examples and 17 controls/route anchors. All six route hrefs were correct. There were zero card collisions and zero card, Core-section, or document horizontal overflow. There were zero scripts, Core runtime hooks, Core global-shell/runtime surfaces, or framework overlays. Static buttons retained their initial state after activation. Text, labels, and text-plus-shape state cues remained readable. Natural vertical continuation at 320x568 and 844x390 is ordinary in-flow document scrolling, not clipping. Fixture warn/error console output was empty.

## Original-resolution screenshot evidence

All valid retained artifacts are under `/tmp/core-task5-rendered-ra2u6a/`.

Production:

- `desktop-home-recognition.png`
- `desktop-work-orientation.png`
- `desktop-strategic-lens-result.png`
- `desktop-bottleneck-relationships.png`
- `desktop-contact-general-validation.png`
- `mobile-home-recognition.png`
- `mobile-work-orientation.png`
- `mobile-strategic-lens-result.png`
- `mobile-bottleneck-relationships.png`
- `mobile-contact-routing.png`
- `mobile-contact-general-validation.png`

Fixture:

- `fixture-1440x1000-top.png`, `fixture-1440x1000-bottom.png`
- `fixture-768x1024-recognition.png`, `fixture-768x1024-orientation.png`, `fixture-768x1024-diagnosis.png`, `fixture-768x1024-routing.png`
- `fixture-390x844-recognition.png`, `fixture-390x844-orientation.png`, `fixture-390x844-diagnosis.png`, `fixture-390x844-routing.png`
- `fixture-320x568-recognition.png`, `fixture-320x568-orientation.png`, `fixture-320x568-diagnosis.png`, `fixture-320x568-routing-final.png`
- `fixture-844x390-recognition.png`, `fixture-844x390-orientation.png`, `fixture-844x390-diagnosis.png`, `fixture-844x390-top-details.png`, `fixture-844x390-bottom-details.png`

## Evidence limitations and residual risk

- The in-app Browser evaluation surface did not expose a usable live `window.history` length. Live URL, focus, and scroll stability were verified; the no-history-mutation behavior remains covered by executable module contracts.
- The Browser session did not expose a passive pre-initialization event interception API. Explicit-event-only behavior, exact event names, and PII-free payloads remain covered by the executable production-module contracts; this report does not claim live event capture.
- JavaScript-disabled mode, operating-system reduced-motion mode, and a screen-reader traversal were not directly exposed by the Browser tooling. Static fallback markup, native semantics, reduced-motion branches, labels, and focus contracts were inspected or executed through the focused gate.
- No live Netlify transport was attempted. Native invalid-form behavior was rendered here; the existing Contact module harness continues to cover failure, retry, and success with mocked transport.
- The malformed `fixture-1440x1000-full.png` attempt is discarded rather than cited. The valid focused 1440px top/bottom captures cover all four fixture examples.
- Screenshot evidence is stored in `/tmp` and is intentionally ephemeral.

These are evidence limitations, not observed product defects. No known production defect remains from this closeout.

## Fresh completion and review-fix gates

All commands below were rerun after Review Fix Round 1:

- `node scripts/qa-core-journey.mjs` - pass, 55 contracts.
- `node --check assets/js/constraint-map.js` - pass.
- `node --check assets/js/decision-field.js` - pass.
- `node --check assets/js/operating-map.js` - pass.
- `node --check assets/js/contact-router.js` - pass.
- `node scripts/qa-section-foundations.mjs` - pass.
- `node scripts/qa-global-shell.mjs` - pass.
- `node scripts/qa-strategic-lens.mjs` - pass, 6 outcomes.
- `node scripts/qa-conversion-dock.mjs` - pass.
- `scripts/qa-routes.sh 42833` - `RESULT: PASS`, all 29 production routes.
- `git diff --check` - pass.

## Ownership and closeout

Task 5 changes only:

- `scripts/qa-core-journey.mjs`
- `design-system/index.html`
- `.superpowers/sdd/2026-08-10-core-decision-journey/task-5-report.md`
- `.superpowers/sdd/2026-08-10-core-decision-journey/progress.md`

`scripts/qa-routes.sh` was audited but not modified because its wiring was already correct. Production routes/modules/shared code were not changed. Unrelated work was not touched.
