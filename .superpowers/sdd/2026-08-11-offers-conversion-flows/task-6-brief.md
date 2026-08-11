# Task 6 brief - Offer-family integration, static reference, and rendered closeout

## Ownership and stop conditions

Task 6 implementation owns only:

- scripts/qa-offers-forms.mjs
- design-system/index.html
- .superpowers/sdd/2026-08-11-offers-conversion-flows/task-6-report.md
- .superpowers/sdd/2026-08-11-offers-conversion-flows/progress.md

The implementation must not edit scripts/qa-routes.sh. The audited file already invokes node scripts/qa-offers-forms.mjs exactly once at line 83 and the full route harness passes. If implementation preflight finds that invocation missing, duplicated, or nonfunctional, stop BLOCKED, record the reproduced condition, and request a parent-approved scope revision. Do not repair or reformat scripts/qa-routes.sh inside Task 6.

Task 6 owns no production route, route-local style, shared style, runtime module, form markup, RouteContext, dock, menu, foundation, font, or asset file. In particular, do not edit:

- private-advisory/index.html
- fractional-executive/index.html
- emergency-room/index.html
- shoulder-to-shoulder/index.html
- private-advisory-application/index.html
- fractional-executive-inquiry/index.html
- speaking-inquiry/index.html
- assets/js/advisory-constraint-map.js
- assets/js/fractional-mandate-map.js
- assets/js/emergency-triage.js
- assets/js/shoulder-interest.js
- assets/js/form-stepper.js
- assets/js/route-context.js
- assets/js/conversion-dock.js
- assets/js/menu.js
- assets/js/enhance.js
- assets/css/forms.css
- assets/css/foundations.css
- assets/css/fonts.css
- assets/css/section-patterns.css
- assets/css/instruments.css
- assets/css/enhance.css
- assets/css/cine-hero.css

If a new Task 6 integration test reproduces a production defect, stop before editing any out-of-scope file. Report the exact route, fixture, failing behavior, current source hash, and smallest suspected owner. Production repair requires an explicit parent-approved scope revision. A suspected defect, visual preference, or stale artifact is not authority to expand scope.

No push, deploy, Netlify submission, external message, or external form submission is authorized.

## Authority and audited baseline

This brief is subordinate to:

1. docs/superpowers/specs/2026-08-10-sitewide-section-elevation-design.md
2. docs/superpowers/plans/2026-08-10-offers-conversion-flows.md
3. docs/decisions/2026-08-06-phase-0-decisions.md
4. the final Task 1 through Task 5 briefs and READY reports
5. the current production source and executable contracts at audited HEAD 87f352dc0264471c54b76306c0f8f0eea0925535
6. this Task 6 integration-closeout brief

The following baseline was verified on 2026-08-11 before this brief was written:

- node scripts/qa-offers-forms.mjs passes exactly 92 of 92 named categories.
- scripts/qa-routes.sh 53846 passes the complete route harness.
- node scripts/qa-section-foundations.mjs passes.
- node scripts/qa-global-shell.mjs passes.
- node scripts/qa-core-journey.mjs passes.
- node scripts/qa-strategic-lens.mjs passes.
- node scripts/qa-conversion-dock.mjs passes.
- scripts/qa-routes.sh contains exactly one offer-gate invocation.
- design-system/index.html is noindex, has no script element, and loads exactly fonts.css, foundations.css, section-patterns.css, and instruments.css.
- the fixture's existing Foundation, Editorial, Instrument, Core decision journey, and Global shell contracts pass.
- all four offer routes, both target private forms, and the Speaking compatibility route retain the approved source and runtime contracts.

Pin these audited hashes before implementation. They must remain unchanged through Task 6:

| File | Audited SHA-256 |
| --- | --- |
| private-advisory/index.html | b8516c4f2253f1253a916043a5c17391c6834e49e47d6c496ccdd128fe747d3c |
| fractional-executive/index.html | 30e0ebc512ab521cf2dea4f8f058e5409433e4e80a31b22f10a7bc9adda2cb84 |
| emergency-room/index.html | 865384c5647bb428e4b59e2e71b0954269ebcf54473fc5813be82a8059ea1b6a |
| shoulder-to-shoulder/index.html | ecc473fc9d283786f9ec5e8185716d7b0abd87701d3422b5c2a88667fee3422b |
| private-advisory-application/index.html | 4aa8d0e8eaa8deaffe23ca99c1eb4fd7cf69da8bc6f4576789224967385b4c26 |
| fractional-executive-inquiry/index.html | 3f8302f945d39425daca22897fbb6e477e14d3e323207e09366ac73c0cef100d |
| speaking-inquiry/index.html | a4560aee4aaa30f72cb26ddf61d4c34479d27808217cf32f49a86371e2ec2216 |
| assets/js/advisory-constraint-map.js | be8f0c436e0f1ca1cbf6b8cb1c5e818944268272ed3b386bacc035cdf8b53732 |
| assets/js/fractional-mandate-map.js | 4d2f79bc4bbe23b85557eb91408af52330a7403c986c02a5d648ddf4a050b59f |
| assets/js/emergency-triage.js | 7b3fa1b6b5a672613306ce7724266a4812b18135588241d429fe8541591a9479 |
| assets/js/shoulder-interest.js | 45a1d73687e2f1e58401d19dc938f5bf13ed18852f02a0056cbf4f59bd361a3c |
| assets/js/form-stepper.js | 5fe2823591501d04f8d80ed184814e7035c0b6855a5db655f32b112268f7214e |
| assets/js/route-context.js | f156a482352832263ee76cf820f362ee86fecca835186d45ec2b6d11b27cef8f |
| assets/js/conversion-dock.js | 3bbeee8d0bf30e58fcbc5d4bdf6404a87c32811c449d0b5a6d1a9f2422a290dd |
| assets/js/menu.js | 3c9fed3ff806c09408d52204ef6e29afe0d6e52a2e44b922fd1e7b182f065b9e |
| assets/js/enhance.js | bd11a58d399dd96a78cc5e2b599f315777bee212880dfe4352a72663cee513c1 |
| assets/css/forms.css | e93bb375a3d59a4ac6e01a2b3abba63ac7a826ab5fac85c36cc70dd1494ccb1f |
| assets/css/fonts.css | b47433a1c515849f0c4befa2875b4c3a208367c33c8115111651480bb37cca3f |
| assets/css/foundations.css | 20ccbbbd8c82af1cdc7306769554a20a1fbacab8e0f881321bbc9611aa61b4cd |
| assets/css/section-patterns.css | d026f1d97e315c7a31a78a9ee37f265c3a7852848636ed9a7c7a23b293d7e051 |
| assets/css/instruments.css | 022b914928735a605e812caca5c36cef6615afb110f7439137d6b4dd14b809a1 |
| assets/css/enhance.css | e34931fb27d8bac03cb0606ac3f31cad8264f44b44593153d331fb20924b123b |
| assets/css/cine-hero.css | 14a56136c67f7fe9c18fb9f5ff5a90460df0fdad19a85401d79ce98ec3f9ec80 |
| scripts/qa-routes.sh | 892b665130bd8982f78dc690cb3652f5b52d15ee425413949f4bbd1de672f307 |

The initial design-system/index.html hash is 44eddca3b50dde4566d3a3c58dac6dd400d301506791b7f890dbbd773f66f8a5. It is expected to change only for the isolated Task 6 style and markup slices defined below.

## Audit findings and authority resolution

The integrated family currently has no reproduced production defect. Task 6 is an integration and documentation closeout, not a sixth redesign pass.

- The Offers child plan listed scripts/qa-routes.sh among possible files. Current source and the parent assignment narrow that authority: the single invocation is already correct, so the file is read-only.
- The parent spec treats the design-system fixture as a source of truth. That does not authorize replacing its existing Core, Foundation, Editorial, Instrument, or Global shell examples. Task 6 adds one isolated Offers and private forms reference while preserving every existing section and fixture contract.
- Fractional Executive needs a proportional proof example, while the parent assignment forbids fake proof and dashboards. Resolve this by using only the approved company-reported values, time context, contribution qualifier, and Results link. Do not add a percentage claim, missing monthly data, attribution ratio, forecast, trend, KPI, or dashboard frame.
- Shoulder to Shoulder needs community documentation, while the parent assignment forbids simulated community UI. Resolve this with the exact Confirmed and Open prelaunch truth ledger only. Do not add member profiles, names, avatars, counts, activity, online state, timestamps, capacity, price, launch date, or social-feed behavior.
- Private and Fractional forms need state documentation, while their two fixture examples may not collect or copy visitor-entered data. Resolve this with noninteractive state descriptions. Those two examples contain no actual form fields, form element, submission control, example identity, email address, phone number, company response, or serialized value. This restriction does not remove the approved public Abundant Mines proof context from the Fractional offer example.
- Task 5 keeps form-stepper.js compatible with Speaking Inquiry and leaves Speaking's blocked-module native-submit migration outside that task. Task 6 must preserve the current normal-JavaScript Speaking compatibility path and exact source hash. It must not alter Speaking markup or claim the deferred blocked-module limitation is fixed.
- Task 5's final report truthfully leaves broad responsive, keyboard-only, state-specific Fractional accessibility-tree, and native reduced-motion evidence boundaries unclaimed. Task 6 may reuse exact evidence only under the rules below. It must perform fresh bounded checks for uncovered Task 6 integration dimensions and must not relabel an unverified historical result as a pass.

Owner rulings remain absolute: preserve the existing fonts, weights, type roles, foundations, source claims, route copy, offer names, hero compositions, shell, footer, metadata, forms, field manifests, and prelaunch status. Do not soften owner-attested claims and do not invent new ones.

## Design outcome

Task 6 must leave the site with:

1. one executable integration gate that proves the four offers and two target private forms still work as one route family without flattening their distinct identities;
2. one static, script-free, noindex design reference that teaches the approved offer and private-form states without pretending to be live UI;
3. one truthful rendered closeout across the six target routes and the fixture;
4. no production behavior or visual changes;
5. no new colors, fonts, weights, type roles, motion, fixed UI, runtime hooks, unsupported claims or proof, community activity, or dashboard conventions, and no visitor-entered values in the two form examples.

The fixture should feel editorial and composed, not like an executive dashboard. It documents visual grammar and semantic boundaries. It does not reproduce complete production sections or become an alternate application.

## Integrated route-family contract

### Routes, modules, CTAs, fragments, and dock policy

The integration gate must join this exact manifest:

| Route | Family and progress | Route-owned module | Canonical next action | Dock |
| --- | --- | --- | --- | --- |
| /private-advisory/ | offer, true | /assets/js/advisory-constraint-map.js | /private-advisory-application/ | advisory link |
| /fractional-executive/ | offer, true | /assets/js/fractional-mandate-map.js | /fractional-executive-inquiry/ | fractional link |
| /emergency-room/ | offer, true | /assets/js/emergency-triage.js | exact current Calendly session URL, plus authored Fractional and Disclaimer boundaries | emergency link |
| /shoulder-to-shoulder/ | offer, true | /assets/js/shoulder-interest.js | #founding-interest | shoulder anchor |
| /private-advisory-application/ | task, false | /assets/js/form-stepper.js | exact native or enhanced same-route POST | null |
| /fractional-executive-inquiry/ | task, false | /assets/js/form-stepper.js | exact native or enhanced same-route POST | null |

For each offer route, retain exactly one route-owned module between menu.js and route-context.js, followed by enhance.js and conversion-dock.js in the approved current order. No offer route may load another offer's module.

For each target form route, retain exactly form-stepper.js, route-context.js, enhance.js, and conversion-dock.js in the approved current order. The conversion-dock module may load, but RouteContext must return dock null and progress false, and no dock DOM may render.

Assert all canonical internal route targets resolve to repository documents. Assert #founding-interest exists exactly once on Shoulder, is the exact RouteContext dock target, and remains the exact authored interest-form section. Assert fixture route links resolve, including their fragments.

Do not change any hero, section order, copy, metadata, schema, header, footer, CTA text, form success/failure/privacy copy, or offer-specific composition.

### Runtime, event, storage, and transport boundaries

The integration gate must prove these systems remain distinct and compatible:

- Advisory emits only the approved advisory_pressure_select nc:experience detail after an explicit changed selection.
- Fractional emits only the approved fractional_mandate_select nc:experience detail after an explicit changed selection.
- Emergency emits only the approved emergency_triage_select nc:experience detail after an explicit changed selection.
- Shoulder emits only the approved shoulder_interest_form submitting, failed, and succeeded details after the matching UI state commits.
- Private and Fractional forms emit only the approved private_form_flow step_completed, validation_failed, submitting, failed, and succeeded details after the matching UI state commits.
- The fixture emits no event and has no runtime.

Event tests must preserve the exact route, mode, state, and allowlisted action values from the final Task 1 through Task 5 contracts. They must assert no visitor value, form value, serialized body, company detail, problem statement, inferred diagnosis, proof amount, error object, status code, or licensed topic enters event detail.

The four offer-specific presentation modules use no storage. Shoulder interest and the two target forms use no storage. form-stepper.js keeps the dormant explicit session persistence gate, while both target forms author data-persist="none" and Speaking does not opt in. The only allowed offer-page persistence remains conversion-dock.js using sessionStorage key ncDockDismissed for the shared dock lifecycle. It contains no PII and must not leak into task routes. No localStorage, cookie, IndexedDB, Cache API, service worker, URL/history persistence, window.name, clipboard, or analytics path may be introduced.

The only JavaScript form transports remain:

- Shoulder interest: one same-origin POST to / with application/x-www-form-urlencoded and URLSearchParams(new FormData(form)).toString().
- Private and Fractional enhanced forms: the same exact one-request transport.

Normal Emergency Calendly navigation remains an authored anchor, not a fetch path. Advisory, Fractional mandate, and Emergency triage modules make no network request. There is no alternate endpoint, beacon, analytics call, prefetch, external form forwarding, or fixture transport.

### Field manifests and Speaking compatibility

Reassert the exact Task 5 manifests without rewriting them:

- Private Advisory Application: 38 controls, five steps, exact IDs, names, types, required states, values, labels, help, metadata, and order.
- Fractional Executive Inquiry: 29 controls, four steps, exact IDs, names, types, required states, values, labels, help, metadata, and order.
- Speaking Inquiry: 19 controls and the current four-step speaking-compat controller path.

The integration gate must continue to run the real form-stepper.js against authored and post-Netlify transformed fixtures for Private, Fractional, and Speaking. Transformed fixtures remove only data-netlify and netlify-honeypot. Runtime must not require the stripped attributes.

Pin speaking-inquiry/index.html to SHA-256 a4560aee4aaa30f72cb26ddf61d4c34479d27808217cf32f49a86371e2ec2216 and preserve its current normal-JavaScript controller, review, failure/retry, receipt-focus, zero-storage, and zero-Task-5-event behavior. Task 6 makes no Speaking markup or controller change and makes no blocked-module fallback claim.

## Static Offers and private forms reference

### Placement, isolation, and exact inventory

Add exactly one section to design-system/index.html after the existing Core decision journey section and before the existing Global shell section.

Wrap the new CSS in exactly one pair of comments:

    /* OFFERS_PRIVATE_FORMS_DOCS_START */
    /* OFFERS_PRIVATE_FORMS_DOCS_END */

Wrap the new markup in exactly one pair of comments:

    <!-- OFFERS_PRIVATE_FORMS_DOCS_START -->
    <!-- OFFERS_PRIVATE_FORMS_DOCS_END -->

The new section must have:

- one section with aria-label="Offers and private forms";
- one h2 with id="ds-offer-title" and visible text Offers & private forms;
- one visible introduction stating that all examples are static references and do not change, and that the two form examples contain no visitor-entered values;
- exactly six article examples in this order: Advisory, Fractional, Emergency, Shoulder, Private form, Fractional form;
- a visible Static reference label in every article;
- a unique h3 for every article, associated through aria-labelledby;
- only data-ds-* data hooks, with all new hooks using the data-ds-offer-* prefix;
- only Task 6-owned structural and state class names using the ds-offer-* prefix;
- only ds-offer-* IDs inside the slice;
- normal anchors to real routes;
- no script, form, input, select, textarea, button, details, dialog, img, svg, canvas, meter, progress, iframe, video, audio, template, or contenteditable element.

Do not apply role="status", role="alert", aria-live, aria-busy, aria-current, aria-pressed, disabled, inert, or hidden to the static examples. Those attributes would make a frozen reference sound or behave like live UI. State is communicated by visible labels and semantic prose.

Use this exact Task 6 hook vocabulary:

- data-ds-offer-reference on the one section;
- data-ds-offer-example with values advisory, fractional, emergency, shoulder, private-form, and fractional-form on the six articles;
- data-ds-offer-state for visible static state records;
- data-ds-offer-proof with values start and end on the two decorative proof bars;
- data-ds-offer-route on normal route anchors.

Do not add any other data attribute inside the new slice. Existing approved fixture utility and type-role classes, including ds-section and t-* classes, may be reused in the new markup. They are not Task 6-owned classes, must remain unchanged, and must never be selected or redefined by the new CSS.

The existing fixture preloads, four stylesheet links, noindex/nofollow directive, h1, skip link, Core block, Foundation sections, Editorial patterns, Instrument states, and Global shell documentation must remain unchanged. Before editing, hard-code normalized SHA-256 expectations for each existing section slice and for the existing Core and Global shell CSS slices in the Task 6 gate. The new Task 6 style and markup slices are the only permitted fixture differences.

### Advisory connected-field example

The Advisory article must teach selected, related, fallback, and live-status behavior without becoming interactive.

Use Revenue as the one visible selected example, with exact current source content:

- visible state label Selected example;
- heading Revenue;
- description Strategy, new and recurring revenue, sales process, pipeline, conversion, partnerships.;
- visible relationship label Inspect next;
- exactly Profit and Marketing as Related examples.

Show one separate visible Authored fallback record using the same Revenue description and the same two neighbors. State exactly that all six areas remain available and that the relationships are navigation prompts, not causation, frequency, scope, diagnosis, or importance claims.

Add one visible Live status behavior note explaining that on the live route an explicit changed selection announces the selected name, exact description, and both Inspect next names without moving focus. Also state This static reference does not announce or change state. Do not add aria-live to the fixture.

End with a normal route link labeled View Private 1:1 Advisory and href="/private-advisory/".

### Fractional proportional proof, mandate, and table example

The Fractional article must contain three clearly labeled static subexamples.

Source-backed proof:

- a visible semantic definition list with Engagement context, Start, End, Unit, Period, Record context, Spend context, Contribution, and Source;
- Engagement context: Abundant Mines, a hosted bitcoin-mining company, brought Nick in to own demand.
- Start: $282K/mo;
- End: $1.29M/mo;
- Unit: Company-reported monthly revenue;
- Period: Four months during the engagement;
- Record context: Four consecutive company-record months;
- Spend context: $3.18M in revenue associated with $144K in ad spend;
- Contribution: Team, market, and product contributed.;
- Source: Monthly revenue reported by the company;
- one normal Results page link to /results/.

Pair that ledger with two equal-thickness decorative bars on the same scale. The End bar is the maximum. The Start bar is 282 / 1290 of the End width within one rendered CSS pixel. Keep the ratio in CSS or test logic only. Do not expose a percentage, uplift, intermediate month, forecast, causal claim, ad-attribution ratio, animation, sparkline, KPI tile, or dashboard shell.

Mandate:

- use a semantic definition list;
- visible state label Selected mandate;
- Initiative: Revenue strategy;
- Authority: Holds delegated executive authority within an agreed mandate;
- Measures: One commercial system with a measurable revenue cadence;
- Transfer: The cadence and scorecard transfer to internal leadership.

Comparison table:

- use a native table with a visible caption, thead, tbody, th scope="col", and th scope="row";
- caption: Fractional decision boundary;
- columns: Decision boundary and Fractional executive;
- Authority value: Executive authority within an agreed mandate;
- Transfer value: Ends with the result delivered or transferred to a permanent owner.

This compact two-column excerpt teaches table semantics without copying the complete live comparison or creating a dashboard. End with a normal route link labeled View Fractional Executive and href="/fractional-executive/".

### Emergency neutral, selected, and licensed-boundary example

Show exactly three adjacent static records in this order:

1. visible state label Neutral, with exact text Nothing is selected. Choose the boundary that matches your own question.
2. visible state label Selected example, label One defined business problem or decision, heading One focused session, and guidance It fits whenever there is a defined problem that can be meaningfully advanced in one focused session.
3. visible state label Licensed boundary, label Legal, tax, medical, or licensed financial advice, heading Use the appropriate licensed professional, and guidance The Emergency Room is not a substitute for legal, tax, medical, or licensed financial advice. Engage the appropriate licensed professional for those questions.

Include normal links to /emergency-room/ and /disclaimer/. The selected example is an authored category demonstration, not a diagnosis, score, personalized recommendation, emergency-service simulation, or promise of resolution. Do not use medical-monitor, severity, alert, countdown, score, urgency, or red-warning treatment.

### Shoulder Confirmed, Open, and prelaunch example

Use one visibly prelaunch-qualified status board with two semantic groups.

Confirmed must contain exactly:

1. A high-trust owner community and advisory room, not a traditional short-term cohort
2. Direct access to Nick inside the defined community format
3. Founding members hear final details first, with no obligation to join

Open must contain exactly:

1. Format and call cadence
2. Capacity and boundaries
3. Launch timing
4. Founding pricing: pricing has not been finalized

Use visible labels Confirmed, Open, and Prelaunch truth. State that Open items are not settled. Do not add pricing, launch timing, member count, wait-list count, capacity number, profile, avatar, quote, activity, presence, post, feed, chat, message, attendance, social proof, or simulated member UI.

End with a normal route link labeled View founding interest and href="/shoulder-to-shoulder/#founding-interest".

### Private and Fractional form-state examples

Each form article must be a static documentation ledger with no visitor-entered values, not a form. Each shows exactly these six visible state names in order:

1. Progress
2. Error
3. Review
4. Busy
5. Success
6. Native fallback

Private Progress must list the exact five step names:

1. You and the business
2. Current state
3. The primary constraint
4. Readiness
5. Review and submit

Fractional Progress must list the exact four step names:

1. Company and executive sponsor
2. The outcome and the obstacle
3. Scope, authority, and timing
4. Review and submit

For both forms:

- Error contains two static subrecords labeled Validation and Send failure. Validation shows exact heading Check the following answers and exact introduction Some answers need your attention before you continue. Send failure shows the exact sentence Your submission did not send. Everything you entered is still here. Please try again. Neither subrecord names a field or includes a visitor-entered value.
- Review states Answers appear in step order. Edit returns to the original step and focuses its heading. Visitor-entered values are intentionally omitted from this reference.
- Busy shows exact label Sending…
- Native fallback states All questions are visible and the native submit remains available when enhancement is unavailable.

Both form articles must also include a visible note labeled Live production behavior with this exact prose:

The live form exposes exactly one current step. Validation reveals and focuses a linked alert. Submission commits the busy state before its event. An enhanced send failure reveals and focuses the failure alert, preserves every answer, and leaves retry available. Only a 2xx response reveals and focuses the success status. This static reference has no live ARIA.

Private Success shows Application received. Fractional Success shows Inquiry received.

End the Private article with a normal link labeled Open the Private Advisory application and href="/private-advisory-application/". End the Fractional article with a normal link labeled Open the Fractional Executive inquiry and href="/fractional-executive-inquiry/".

In the two form examples only, do not include actual field labels beyond the generic state copy above, sample answers, identities, email addresses, phone numbers, sample URL answers, company names, revenue selections, budgets, authority answers, personal meaning, validation target fragments, form-name values, hidden metadata, serialized bodies, or success snapshots. This form-example restriction must not reject the exact approved public Abundant Mines engagement context in the Fractional offer example or either form article's required real route anchor.

### Local styling and responsive semantics

All new CSS selectors must begin with .ds-offer-. Data selectors may qualify those classes only when they begin with data-ds-offer-. Do not style global elements, existing fixture utilities, or existing type-role classes from the new slice.

Use only existing spacing, radius, border, surface, text, and signal tokens. Do not define a new custom color token or use a raw hex, rgb, rgba, hsl, hsla, named color, gradient, image, or filter. Do not add font, font-family, font-face, font-size, font-weight, font-style, letter-spacing, or text-transform declarations. Apply existing type-role classes in markup.

Do not add em or i elements, italic or oblique styles, new weights, shadows, glow, blur, backdrop, transparency theater, animation, transition, transform-based state change, keyframes, scroll behavior, parallax, sticky or fixed position, z-index, overlay, popover, tooltip, carousel, horizontal rail, or floating control.

Forbidden dashboard structures and class concepts in the new slice include dashboard, dashboard-grid, KPI or metric tiles, stat cards, executive-summary panels, sparklines, gauges, dials, score widgets, rankings, leaderboards, trend arrows, traffic-light indicators, live tickers, and progress rings. Do not use a broad score or scorecard substring ban: the exact approved copy The cadence and scorecard transfer to internal leadership is allowed, and production-source integration checks may also encounter the approved Shared scorecard & operating cadence copy.

Use intrinsic layout:

- the six-example wrapper uses a responsive grid based on repeat(auto-fit, minmax(min(100%, a token-compatible readable measure), 1fr)) or an equivalent tested intrinsic pattern;
- every grid and flex child has min-width: 0 where long content could otherwise overflow;
- proof bars use available inline size, never a fixed pixel width;
- the compact Fractional table stays within its article without relying on page-level horizontal scroll;
- anchors have a rendered minimum target of 44 by 44 CSS pixels;
- at the narrow breakpoint, examples and state groups become one column in DOM order;
- no content is clipped or made dependent on hover.

The reference may use border thickness, border style, shape, and exact visible state words to distinguish states. Color may reinforce but never carry meaning alone. The DOM, visual, reading, and keyboard order must stay identical.

## Strict test-first contract

Task 6 uses the real scripts/qa-offers-forms.mjs. Do not create a duplicate gate, snapshot-only test, production mock, browser-only substitute, or expected-failure bypass.

### Baseline

Before editing, run the gate and save only the count and category names in the temporary work log. It must report 92 PASS and zero FAIL. The audited complete scripts/qa-offers-forms.mjs SHA-256 is:

    67a9fabf0454d7a305cceb79ae705a64b6e20246e0ca1ac42c6c49b1c4e84f53

The exact audited prefix through the closing line of category 92, including its final LF and excluding the following blank line, is the first 4627 lines and has SHA-256:

    dd82070cae215f9573c90665002ef1fa070480a690fe136e8c707549db4c25ff

Mechanically freeze the first 92 category names, order, and bodies. Do not rely on review discipline alone.

Add exactly one append block immediately after the closing line of category 92 and before the existing blank line and failure footer. Its marker lines are exactly:

    // TASK6_OFFER_FAMILY_APPEND_START
    // TASK6_OFFER_FAMILY_APPEND_END

Every Task 6 addition to the gate, including constants, source reads, helpers, integrity assertions, and categories 93 through 104, must be inside this single block. Change no byte outside it. The exact marker literals may occur only on those two marker lines; self-inspection code must construct marker strings from fragments so it does not create duplicate literal occurrences.

The gate must read its own UTF-8 source and prove:

1. each marker line occurs exactly once and the start precedes the end;
2. the bytes before the start marker hash to dd82070cae215f9573c90665002ef1fa070480a690fe136e8c707549db4c25ff;
3. removing exactly the start marker line, the complete Task 6 block, the end marker line, and the end marker's LF, while retaining the original blank line after the block, produces SHA-256 67a9fabf0454d7a305cceb79ae705a64b6e20246e0ca1ac42c6c49b1c4e84f53;
4. no marker remains in the stripped remainder; and
5. the stripped remainder is otherwise byte-identical to the audited complete baseline.

Extract named top-level check and checkAsync calls in source order with this exact expression:

    /^(?:await\s+)?(?:check|checkAsync)\('([^']+)'/gm

Serialize the name array as UTF-8 JSON.stringify(names) with no added whitespace. The first 92 names must count exactly 92 and hash to:

    c798f8ef7ca6b33181277618a6a9cd539a5a87e2945b47930d28529b8dbead62

The complete final array must count exactly 104, consist of those 92 names followed by the 12 names below in their listed order, and hash to:

    72463243432eb64d7083b39b03ade5c0fc7032cb75f1abcbf0d3f7542c53f70d

These body, prefix, name-order, and count assertions belong to the new characterization checks. Any mismatch is baseline drift and must fail the focused gate.

### Test-only RED

Edit only scripts/qa-offers-forms.mjs first. Add exactly these 12 named categories:

93. Task 6 joins the exact six-route offer family and canonical CTA fragments
94. Task 6 preserves route-specific modules events storage and transport boundaries
95. Task 6 preserves exact Private Fractional and Speaking manifests and compatibility
96. Task 6 preserves every existing isolated design-system fixture contract
97. Task 6 adds exactly one static Offers and private forms reference
98. Task 6 documents Advisory selected related fallback and live-status semantics
99. Task 6 documents Fractional proportional proof mandate and table semantics
100. Task 6 documents Emergency neutral selected and licensed boundaries
101. Task 6 documents Shoulder Confirmed Open and prelaunch truth
102. Task 6 documents static Private and Fractional form states without visitor-entered values
103. Task 6 fixture uses only isolated tokenized static hooks and styles
104. Task 6 fixture is semantic linked responsive and intrinsically ordered

Categories 93 through 96 are characterization checks and must pass immediately against the audited current source, including the self-source freeze. Categories 97 through 104 must fail because the new fixture slice is absent. The required test-only RED result is exactly 96 PASS and 8 FAIL, with the eight failures limited to categories 97 through 104 and each failure explaining the missing Task 6 contract. The command must exit nonzero. The complete 104-name count, order, and hash already pass during RED because all 12 check call sites exist inside the append block.

If any of the original 92 fail, or any of categories 93 through 96 fail, stop. That is baseline drift or a reproduced integration defect, not the intended RED. Do not edit production to make RED cleaner.

Do not retain a machine log in the repository. The preliminary report records the exact command, counts, failed category names, and why each failure was expected.

### GREEN

Edit only design-system/index.html to satisfy categories 97 through 104. Do not touch the gate after the captured test-only RED unless a Task 6 test itself is proven defective; any permitted test correction stays inside the one append block and requires a renewed exact RED. Final focused output must be exactly 104 PASS and zero FAIL. The stripped gate remainder must still hash to the full audited baseline, its prefix must still match the pinned prefix, and all 92 original categories must remain byte-identical in name, order, body, and asserted strength.

The new tests must:

- execute the real production modules where runtime behavior is in scope;
- parse current source and post-Netlify transformed fixtures rather than a second handwritten contract;
- assert every pinned production route, runtime, shared CSS/JS support asset, form stylesheet, and route harness hash before any evidence-reuse or no-production conclusion;
- verify exact routes, fragments, script order, event allowlists, storage boundaries, transport boundaries, field manifests, and Speaking pin;
- extract the new fixture by its exact comments and reject duplicate or nested markers;
- hard-code hashes for all pre-existing fixture section slices and reject drift;
- verify exact approved public text rather than approximate keywords;
- verify Start and End proof bar geometry within one rendered CSS pixel through the existing rendered method or a deterministic CSS contract plus rendered closeout;
- reject scripts, runtime hooks, controls, visitor-entered or PII-like sample content inside the two form examples, unsupported numeric proof, simulated community UI, the explicitly forbidden dashboard structures/classes, new tokens, raw colors, type declarations, italics, motion, fixed/sticky UI, global selectors, duplicate IDs, broken labels, and unresolved links;
- allow the exact approved Abundant Mines public proof context and exact approved scorecard copy without weakening the form-example privacy or dashboard-structure bans;
- test the static reference at both wide and narrow structural conditions without treating source regex alone as rendered proof.

Test names must describe behavior and the regression they prevent. A test that only proves a class string exists is insufficient when semantic structure, route resolution, value safety, or state truth can be asserted.

## Rendered integration closeout

### Evidence reuse and fresh-check rule

Use the in-app browser as the primary rendered surface. Start one controlled local server on an unused loopback port and record the exact port. Do not browse a deployed site for implementation proof.

Evidence from Tasks 1 through 5 may be reused only when all of the following are true:

1. the cited report names the exact route, state, viewport, capability, and result;
2. the current route, module, and every applicable pinned shared dependency hash, including fonts.css, foundations.css, section-patterns.css, instruments.css, enhance.css, cine-hero.css, menu.js, and enhance.js, equal the reviewed source or are independently proven unchanged;
3. the 104-category focused gate and all shared gates pass at current HEAD;
4. the prior artifact or observation was a completed pass, not a partial run, limitation, stale screenshot, or inferred result;
5. Task 6's report names the source report, reviewed commit, exact reused category, and hash comparison.

Never reuse an earlier result to cover a different viewport, browser capability, interaction method, runtime mode, or source version. Task 5's unverified matrix, keyboard-only flow, state-specific Fractional accessibility trees, and native reduced-motion boundaries remain unverified. Task 6 must close the keyboard-only and Fractional accessibility categories defined below before READY. Historical viewport/state combinations outside the exact Task 6 matrix may remain explicitly unclaimed. Native OS reduced-motion evidence may remain explicitly unverified if reliable emulation is unavailable.

Fresh Task 6 checks are always required for the new design reference, current cross-route links/fragments, current script/module integration, current page overflow, and the exact rendered matrix below. Deep per-task sweeps such as every Advisory edge, every Fractional mandate, every Emergency triage record, or the five-viewport expanded/compact dock sweep may be cited from unchanged READY evidence. Task 6 performs a representative current-state smoke, not a duplicate redesign audit.

If the in-app browser cannot perform a required category, record the exact unsupported action or failed capability first. A controller-approved bounded fallback may then cover only that category. Use one corrected rerun only when the first fallback failure is a demonstrated harness false positive and the controller explicitly approves it. Label fallback evidence as fallback evidence. Do not infer a pass from static tests or another category. The fresh form keyboard and state-specific Fractional accessibility categories are READY blockers: if neither the primary surface nor an approved bounded fallback completes them, stop BLOCKED and do not request or record READY.

### Exact viewport matrix

Render the complete design-system fixture at:

- 1440 by 1000
- 768 by 1024
- 390 by 844
- 320 by 568
- 844 by 390

At every fixture viewport, inspect the complete new section at original resolution. Confirm all six examples, exact state labels, readable proof, intact native table semantics, 44 by 44 route-link targets, DOM/visual order parity, no overlap, no clipped focus, no horizontal page overflow, and no fixed or sticky surface. Confirm existing Core and Global shell sections still render normally before and after it.

Render all six target routes at both:

- 1440 by 1000
- 390 by 844

At both sizes confirm current hero and shell integrity, section order, route identity, script initialization, canonical next action, normal internal link behavior, unique fragment behavior, no unexpected horizontal overflow, and no application-authored exception. On offer routes, inspect neutral state and one representative explicit state. On form routes, inspect initialized progress and at least one validation, review, busy, failure/retry, and success state across the two-size closeout without claiming that one state proves another.

Add this representative safety distribution:

| Viewport | Routes | Required representative state |
| --- | --- | --- |
| 320 by 568 | /shoulder-to-shoulder/ and /private-advisory-application/ | founding anchor and status truth; long synthetic review/error wrapping and no dock |
| 768 by 1024 | /fractional-executive/ and /fractional-executive-inquiry/ | selected mandate plus proof/table geometry; long synthetic review and no dock |
| 844 by 390 | /private-advisory/ and /emergency-room/ | selected Advisory relationship; neutral then licensed Emergency boundary |

Use synthetic non-PII placeholders only where a form requires data to advance. Do not preserve entered values in screenshots, logs, traces, report prose, URLs, or artifacts. A report can state that long multiline and unbroken synthetic values wrapped; it must not reproduce them.

The matrix above is the complete Task 6 viewport obligation. Do not claim historical Private/Fractional viewport and state combinations that this matrix does not exercise, and do not turn those unclaimed combinations into a Task 6 failure when the exact mandatory matrix passes.

### Dock, keyboard, focus, and accessibility

For the four offer routes at 1440 and 390, perform a bounded current smoke of expanded and compact dock state, canonical CTA, dismissal, footer clearance, meaningful-inner-only protection, and no overlap. Cite the final Task 1 through Task 4 five-viewport at-or-under-8px sweeps only if all pinned route/module/dock hashes remain unchanged. Do not repeat every scroll stop in Task 6.

The two form routes must render no dock in any checked state or viewport.

Complete a fresh keyboard-only path for both target forms at 390 by 844 because Task 5 did not retain a completed keyboard-only result. Cover:

- skip-link then visible form order;
- Tab and Shift+Tab order;
- Enter and Space activation where native semantics permit;
- required validation and focus;
- linked error-summary activation to the owning control;
- Back and Continue;
- review Edit returns to the original step and focuses that step's heading;
- submit, failure, retry, and success focus;
- visible focus at every stop;
- no keyboard trap and no history or URL mutation.

Do not apply fixed-header clearance rules to the intentional top-of-page skip link.

At one exact current viewport, preferably 390 by 844, capture four separate full-page accessibility-tree snapshots for Fractional Executive Inquiry. Pair every snapshot with a DOM active-element and state observation. One tree cannot stand in for multiple mutually exclusive states:

1. Default/current: named progress, exactly one current step, current fieldset and legend, persistent labels, and named help disclosures.
2. Validation alert: the linked error summary is present as an alert, its heading and value-free links are exposed, the alert owns focus, and a link returns to the owning step and control.
3. Busy: Review and submit remains the one exposed current step; its review-group headings remain exposed; every Edit control retains a unique accessible name and exposes its disabled state; the form exposes its committed busy state; Back and submit expose their disabled state; and the exact Sending… label is exposed before any completion state.
4. Success: only a controlled 2xx response has hidden the form, revealed the named success status, and moved focus to that status after reset.

These four fresh Fractional snapshots and paired focus observations must complete through the in-app browser or a controller-approved bounded fallback before READY. A source test, one combined tree, or a historical Task 5 tree cannot substitute. Reuse the completed Private tree only if its exact route, controller, forms CSS, and shared-support hashes remain unchanged; otherwise capture the affected Private state again.

The enhanced send-failure behavior is verified through the exact static Live production behavior prose plus the fresh controlled-transport and keyboard paths. It does not add a fifth Fractional accessibility snapshot. The required Fractional snapshot count remains exactly four.

For the four offer instruments, either cite exact unchanged READY keyboard and accessibility evidence or perform a bounded representative Tab, activation, state cue, announcement, and focus-stability check. The static fixture itself has only normal anchors in its new section; verify their keyboard order and visible focus.

### Reduced motion, no JavaScript, and fail-open behavior

For reduced motion:

- verify the new fixture adds no motion source at all;
- cite unchanged Task 1 through Task 4 reduced-motion evidence when hashes match;
- perform a fresh current reduced-motion media-emulation check on both target forms if the primary surface supports reliable emulation;
- if native media emulation is unavailable, report the exact limitation and use only a controller-approved bounded forced-media or browser fallback. Do not call forced CSS a native OS pass. Native OS reduced-motion may remain explicitly unverified and does not by itself block READY when the exact limitation and fallback classification are preserved.

For no JavaScript and blocked-module behavior:

- cite the complete authored fallbacks from unchanged Task 1 through Task 5 reports;
- fresh-smoke all four offer routes once with JavaScript disabled to confirm the complete Advisory and Fractional ledgers, Emergency boundaries, and Shoulder founding form/status remain available;
- fresh-smoke both target forms once with form-stepper.js blocked to confirm all questions and native submit remain visible, progress/current/completion affordances remain hidden, RouteContext creates no dock, and no partial enhanced state appears;
- do not include Speaking in this rendered fallback claim. Speaking's known blocked-module migration remains outside scope.

Malformed or missing enhancement capability must continue to fail open. Task 6 relies on the existing executable matrices and performs only a bounded current smoke if the source hashes remain pinned.

### Controlled local transport and browser diagnostics

No Task 6 rendered check may submit to Netlify, Calendly, analytics, or any other external endpoint.

For Shoulder and both target forms, use a controlled loopback recorder or request interception that:

- serves the current authored route or exact transformed fixture;
- records only method, same-origin path, content type, request count, and allowlisted key count in memory;
- returns one intentional non-2xx response followed by one 2xx response;
- never forwards a body;
- proves failure retains current values, retry uses current data, busy duplicates add no request, success clears the required PII state, and event timing matches committed UI;
- discards encoded bodies immediately and stops after the bounded path.

Use synthetic .invalid addresses and non-identifying placeholders. Never use a real visitor submission. Do not click the live external Emergency booking link during verification.

Classify browser observations precisely:

- browser-generated failed-resource diagnostics expected from an intentionally blocked module;
- browser transport diagnostics caused by the intentional local non-2xx or navigation behavior;
- application-authored console warning/error or page exception;
- unexpected unrelated failed resource;
- attempted external request.

An expected browser diagnostic is not an application error, and the absence of a surfaced browser diagnostic is not proof that no request condition occurred. The report may claim no unexpected application-authored output only for inspected paths. It must not describe the entire console as universally clean.

## Artifact truth and cleanup

Rendered evidence is sanitized, temporary, and review-local:

- store temporary screenshots, accessibility snapshots, request metadata, or matrices only in an ignored temporary location;
- never force-add or commit an artifact;
- never retain request bodies, storage dumps, form values, browser profiles, cookies, traces with PII, or real identity data;
- inspect screenshots at original resolution before claiming a pass;
- name the route, viewport, state, tool, source hash, and limitation for every cited observation;
- distinguish fresh Task 6 evidence from reused Task 1 through Task 5 evidence;
- reports may cite temporary paths and whether they still existed at report time, but no permanent artifact availability is promised;
- remove temporary fixtures and synthetic state, stop every local server and recorder, restore viewport/media overrides, and close owned tabs after review.

A screenshot is supporting evidence, not proof of DOM semantics, keyboard behavior, storage, event order, network isolation, or source preservation. Pair it with the appropriate executable or accessibility evidence.

## Mandatory gates

Run all commands from the repository root and record exact commands, exit codes, and concise results in the preliminary report:

1. node --check scripts/qa-offers-forms.mjs
2. node --check assets/js/advisory-constraint-map.js
3. node --check assets/js/fractional-mandate-map.js
4. node --check assets/js/emergency-triage.js
5. node --check assets/js/shoulder-interest.js
6. node --check assets/js/form-stepper.js
7. node --check assets/js/route-context.js
8. node --check assets/js/conversion-dock.js
9. node scripts/qa-offers-forms.mjs
10. node scripts/qa-section-foundations.mjs
11. node scripts/qa-global-shell.mjs
12. node scripts/qa-core-journey.mjs
13. node scripts/qa-strategic-lens.mjs
14. node scripts/qa-conversion-dock.mjs
15. scripts/qa-routes.sh with one fresh unused port
16. git diff --check
17. a scoped source-hash comparison for every pinned production and harness file
18. a scoped status and diff audit proving only Task 6-owned files changed

The final focused result is exactly 104 PASS and zero FAIL. The full route harness must invoke the focused gate exactly once and end RESULT: PASS.

Also run explicit fixture hygiene checks that prove:

- one noindex/nofollow directive;
- zero script elements;
- the exact existing four stylesheet links and no others;
- exactly one CSS marker pair and one markup marker pair;
- unique IDs and valid aria-labelledby targets;
- every new data hook begins data-ds-offer-;
- every Task 6-owned structural or state class begins ds-offer-, with only the explicitly allowlisted unchanged fixture utility and type-role classes reused;
- every new route link resolves;
- zero actual form controls in the new slice and zero visitor-entered values in its two form examples;
- zero new raw color, font, weight, italic, motion, fixed/sticky, overlay, runtime-hook, forbidden dashboard structure/class, simulated-community, or unsupported-proof construct, while the exact approved scorecard copy remains allowed;
- all existing fixture section hashes remain exact.

## Required implementation, commit, and review workflow

1. Confirm a clean or understood worktree and record current HEAD.
2. Recompute every pinned hash. If an out-of-scope file differs, stop and reconcile with the parent before implementation.
3. Run the 92-category baseline and shared fixture gates.
4. Add only the 12 Task 6 tests to scripts/qa-offers-forms.mjs.
5. Run the strict test-only RED and record exactly 96 PASS, 8 expected Task 6 FAIL, nonzero exit.
6. Add only the isolated CSS and markup slices to design-system/index.html.
7. Run the focused GREEN and every mandatory gate.
8. Complete the rendered matrix, both mandatory fresh form keyboard paths, exactly four mandatory state-specific Fractional accessibility snapshots including the Busy Review/Edit semantics, reduced-motion classification, no-JavaScript, controlled-transport, and cleanup work with truthful reuse boundaries. Do not proceed to READY while either mandatory keyboard or Fractional accessibility category is incomplete.
9. Commit only scripts/qa-offers-forms.mjs and design-system/index.html as one scoped implementation/test commit.
10. Create task-6-report.md and update progress.md with implementation evidence and status independent review pending. Record the implementation/test commit SHA and the exact text Preliminary docs commit SHA: pending final closeout. Commit only those two docs as a preliminary docs commit.
11. Request an independent read-only review against this brief and the implementation commit.
12. If review finds an issue, add a focused failing regression before any permitted fixture/test fix. Keep fixes within the two implementation-owned files, rerun gates and affected rendered checks, make a scoped fix commit, update the preliminary docs without claiming READY, and request re-review.
13. If a finding requires production, shared-style, route-harness, or Speaking markup changes, stop BLOCKED and request a parent-approved scope revision.
14. Only after the reviewer returns READY, update task-6-report.md and progress.md with the reviewer disposition, reviewed HEAD, final gate count, final evidence boundary, cleanup state, the now-known preliminary docs commit SHA, and every prior fix or pending-review docs SHA. Never attempt to record the SHA of the closeout commit inside the closeout documents themselves. Commit only those two docs as the final docs-only closeout. Do not modify production, tests, or the fixture in this closeout commit.

No preliminary report may claim independent review READY, final completion, or a reviewer result that has not occurred. No push or deploy follows automatically from READY.

## Report requirements

The preliminary task-6-report.md must include:

- current and audited HEADs;
- exact owned files and confirmation that no production file changed;
- all preflight hashes and the final unchanged comparison;
- audit of the six routes, Speaking compatibility boundary, exactly one route-gate invocation, and fixture isolation;
- authority conflicts and their resolution;
- the 92-category baseline;
- all 12 new category names;
- exact test-only RED result of 96 PASS and 8 expected FAIL;
- exact GREEN result of 104 PASS;
- existing fixture slice hashes before and after;
- the exact new reference structure, why it contains no live controls, why the two form examples contain no visitor-entered or PII-like values, and why the exact public proof context is neither fake proof nor a dashboard/community simulation;
- route, fragment, module, event, storage, network, form-manifest, and Speaking results;
- every mandatory gate command and result;
- the complete rendered matrix with route, viewport, state, tool, and result;
- reused evidence with source report, reviewed commit, exact hashes, and exact category;
- fresh evidence and any exact unsupported capability;
- both fresh keyboard-only results and exactly four state-specific full Fractional accessibility-tree results, including the primary or approved fallback tool, paired focus observation, and the Busy tree's current Review and submit step, review headings, and uniquely named disabled Edit controls;
- reduced-motion evidence classified as native emulation, forced-media fallback, or unverified;
- no-JavaScript and blocked-module results, excluding any Speaking fallback claim;
- controlled transport method/path/content type/count findings without bodies, including focused enhanced-failure alert, preserved answers, and available retry;
- browser diagnostics classified by source;
- dock smoke and cited prior deep sweeps;
- temporary artifact paths, sanitization, inspection, cleanup, server shutdown, viewport restoration, and tab cleanup;
- the implementation/test commit SHA;
- exact text Preliminary docs commit SHA: pending final closeout;
- status Independent review pending.

After READY, the final docs-only closeout must add:

- reviewer identity or task reference;
- reviewed implementation HEAD;
- READY disposition and any findings/fixes;
- final implementation, every prior fix and pending-review docs commit, preliminary docs commit, and reviewed-HEAD traceability, without attempting to record the final closeout commit's own SHA;
- final 104-category and full-route gate results at the reviewed source;
- final clean or understood worktree state;
- remaining explicit evidence boundaries, if any;
- confirmation that no production, test, fixture, or shared file changed in the closeout commit.

## Final acceptance criteria

Task 6 is complete only when:

- the first 92 offer/form categories remain unchanged and green;
- the one Task 6 append block is the only gate difference, the stripped remainder and prefix match their exact pinned hashes, the first-92 name/order hash matches, and the final 104-name count/order hash matches;
- exactly 12 Task 6 categories bring the focused gate to 104 PASS;
- strict RED was captured before fixture implementation;
- scripts/qa-routes.sh remains byte-identical and invokes the focused gate exactly once;
- all pinned production routes, modules, shared styles and support assets, RouteContext, dock, Speaking source, and form manifests remain byte-identical;
- design-system/index.html remains noindex, script-free, and limited to its exact four current stylesheets;
- every existing fixture section and isolated Core/Foundation/Shell contract is preserved;
- the new section contains exactly six static examples with only data-ds-offer-* hooks and ds-offer-* local styles;
- Advisory truthfully teaches selected, related, fallback, and live-status semantics;
- Fractional uses only exact source-backed proportional proof and semantic mandate/table excerpts;
- Emergency distinguishes neutral, selected, and licensed boundaries without diagnosis or urgency theater;
- Shoulder distinguishes Confirmed, Open, and Prelaunch truth without simulated members or finalized unknowns;
- the Fractional example includes the exact approved Abundant Mines engagement context and complete approved proof qualification;
- both private form examples show exact progress, error, review, busy, success, native-fallback, and Live production behavior prose without actual fields or visitor-entered values, including enhanced-failure alert focus, answer preservation, and available retry;
- the reference adds no unsupported claim, fake proof, forbidden dashboard structure/class, community simulation, new color, font, weight, italic, motion, fixed UI, runtime hook, form-example PII, or network behavior, while exact approved scorecard copy remains allowed;
- every real route and fragment link resolves;
- the fixture passes all five exact viewports;
- all six routes pass 1440 by 1000 and 390 by 844, plus the exact representative 320, tablet, and landscape distribution;
- both fresh form keyboard-only paths and exactly four state-specific full Fractional accessibility-tree snapshots complete through the in-app browser or an approved bounded fallback, with the Busy tree exposing the current Review and submit step, review headings, and uniquely named disabled Edit controls; no fifth AX snapshot is required, and otherwise Task 6 is BLOCKED and cannot be READY;
- reduced-motion, no-JavaScript, blocked-module, controlled-transport, dock, event, storage, and diagnostic evidence is correctly scoped as reused, fresh, fallback, or unverified; only unavailable native OS reduced-motion and historical viewport/state combinations outside the exact Task 6 matrix may remain unverified, while every Task 6-mandatory check must pass or block READY;
- all mandatory gates pass;
- implementation/test, preliminary docs, independent review, any fix/re-review, and final post-READY docs closeout follow the scoped workflow;
- no temporary evidence, local server, recorder, override, synthetic state, or owned browser tab remains;
- the independent reviewer returns READY;
- nothing is pushed or deployed without separate explicit approval.
