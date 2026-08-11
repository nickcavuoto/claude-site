# Task 1 report — Home decision journey

Date: 2026-08-10

Route: `/`

Plan: `docs/superpowers/plans/2026-08-10-core-decision-journey.md`

## Outcome

Home now follows the approved adaptive-intensity journey without changing the hero, shell, footer, fonts, tokens, or claims. Controlled Editorial remains the default; the constraint map is the single Experimental Systems signature; and `Give something back` is the single Cinematic Expressive pause.

The proof rail is quieter, `One gift, different rooms` uses a shared editorial spine, the situation routes read as an index, Ways to Work is a decision ledger, aggregate evidence has explicit context, and About/show/speaking are distinct scenes. The two existing Strategic Lens entry points remain present.

## Constraint-map contract

- The five current/approved records are authored in one defensive JSON island.
- A complete semantic ordered fallback remains in author HTML and is readable when enhancement does not initialize.
- Five native buttons share the named `Choose a visible problem` group, expose `aria-pressed`, retain a minimum 56px rendered height in tested viewports, and use a numbered/non-color selected treatment.
- The labeled stage is a polite atomic status region. Selection updates use `textContent`; focus remains on the selected button and scrolling does not jump.
- Initialization is route-only and idempotent. Initial paint emits no experience event. Explicit non-repeat selections emit only the approved ID as `action` in vendor-neutral `nc:experience` detail.
- Malformed, empty, unsafe, incomplete, unknown, and repeat inputs do not enhance, mutate, or emit.
- The May 2025 client-source/contribution qualification remains adjacent to its record and is revealed only for `owner-dependence`.

## TDD evidence

RED was captured before implementation:

- `node scripts/qa-core-journey.mjs` — 11 intended failures: missing Home module, exact data island, semantic instrument, composition contracts, and executable engine/DOM behavior.
- `scripts/qa-routes.sh 8261` — existing gates passed until the newly wired Core Decision Journey gate, then `RESULT: FAIL`.

GREEN after implementation:

- `node scripts/qa-core-journey.mjs` — 11/11 checks passed.
- The checks execute the pure parser/selector and a fake DOM/window harness for silent initialization, double load, selection/rendering, exact event detail, focus/scroll stability, safe `textContent`, repeat/unknown IDs, source-note visibility, and malformed/empty/missing route handling. They are not substring-only assertions.

## Automated verification

Fresh final commands:

```text
node scripts/qa-core-journey.mjs
node --check assets/js/constraint-map.js
node scripts/qa-section-foundations.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-strategic-lens.mjs
node scripts/qa-conversion-dock.mjs
git diff --check
scripts/qa-routes.sh 8262
```

All passed. The fresh-port route gate returned `RESULT: PASS` across the production route set and included the new core gate plus the existing foundation, global-shell, Strategic Lens, dock, case-study/image, menu, design-contract, and sitemap checks.

The first static run usefully caught that the Home module had been placed between the contractually adjacent `route-context.js` and `enhance.js` scripts. It was moved before that pair and the complete suite was rerun green.

## Rendered verification

Browser: Codex In-app Browser against `http://127.0.0.1:8251/`.

Tested viewports:

- 1440 × 1000
- 768 × 1024
- 390 × 844
- 320 × 568
- 844 × 390

At every viewport the route identity was correct, the page was non-blank, one `h1` was present, horizontal overflow was absent, the instrument targets were at least 56px high, the conversion dock did not cover the focused instrument, no framework overlay appeared, and console logs were empty. Desktop and mobile final passes reloaded the route and exercised every option by pointer; `aria-pressed`, active focus, stage content, and the client-only source note followed the selected record. Direct locator checks confirmed the source note is hidden for `hiring` and visible for `owner-dependence`.

Viewport-only evidence:

- `/tmp/core-journey-task-1/home-1440x1000-hero.png`
- `/tmp/core-journey-task-1/home-1440x1000-constraint.png`
- `/tmp/core-journey-task-1/home-1440x1000-gift-spine.png`
- `/tmp/core-journey-task-1/home-1440x1000-work-ledger.png`
- `/tmp/core-journey-task-1/home-1440x1000-evidence-ledger.png`
- `/tmp/core-journey-task-1/home-1440x1000-pause.png`
- `/tmp/core-journey-task-1/home-1440x1000-about-scene.png`
- `/tmp/core-journey-task-1/home-1440x1000-show-scene.png`
- `/tmp/core-journey-task-1/home-1440x1000-speaking-scene.png`
- `/tmp/core-journey-task-1/home-1440x1000-insights.png`
- `/tmp/core-journey-task-1/home-768x1024-hero.png`
- `/tmp/core-journey-task-1/home-768x1024-constraint.png`
- `/tmp/core-journey-task-1/home-390x844-hero.png`
- `/tmp/core-journey-task-1/home-390x844-constraint.png`
- `/tmp/core-journey-task-1/home-390x844-work-ledger.png`
- `/tmp/core-journey-task-1/home-390x844-show-scene.png`
- `/tmp/core-journey-task-1/home-390x844-speaking-scene.png`
- `/tmp/core-journey-task-1/home-320x568-hero.png`
- `/tmp/core-journey-task-1/home-320x568-constraint.png`
- `/tmp/core-journey-task-1/home-844x390-hero.png`
- `/tmp/core-journey-task-1/home-844x390-constraint.png`

The viewport override was reset and all verification tabs were finalized.

## Accessibility and tool limitations

- The in-app Browser focused each native button with Playwright, CUA, and DOM-CUA, but its Enter/Space/RETURN surfaces did not synthesize the native button's default click. Rendered keyboard activation therefore could not be truthfully confirmed in this tool. Native `<button type="button">` semantics remain intact, and executable DOM tests cover selection state, focus preservation, repeat behavior, and event emission.
- The available Browser tab capabilities did not include JavaScript disablement or reduced-motion emulation. No-JS behavior is covered by the author-visible ordered fallback plus executable missing/malformed-init tests. Reduced-motion behavior is covered by the existing shared CSS contract; this task adds no motion.

## Typography and ownership audit

The original Task 1 implementation changed no shared CSS/JS, font file, font token, foundation token, other route, hero, footer, or shell file. Review Fix Round 1 explicitly widened ownership to the shared conversion dock and its QA; no other shared asset changed. Existing type roles were preserved: the shared-center emphasized sentence remains 500; gift headings remain 500 and body copy 400; work headings remain 300; stage/body copy remains 400; labels remain 500. Newly introduced fallback labels and record copy reuse those same established roles. There is no novel weight or type hierarchy.

Scoped repository files across Task 1 and Review Fix Round 1 are limited to `index.html`, `assets/js/constraint-map.js`, `assets/js/conversion-dock.js`, `scripts/qa-core-journey.mjs`, `scripts/qa-conversion-dock.mjs`, `scripts/qa-routes.sh`, this report, and the Task 1 ledger.

## Residual risk

Rendered keyboard activation, no-JS mode, and reduced-motion mode could not be emulated with the available Browser capability surface, so those behaviors rely on native semantics plus executable/static contracts. No other known Task 1 defects remain.

## Review Fix Round 1 — 2026-08-10

### Findings resolved

- The interactive constraint layout is now author-hidden with a real `hidden` contract and an authoritative CSS guard. Only the semantic ordered fallback is exposed before or after failed initialization. Successful full validation silently formats the selected record, reveals the interactive layout, and hides the fallback in the same branch.
- Home relationship arrays are formatted at render time with sentence boundaries. Existing `.`, `?`, and `!` endings are preserved without double punctuation; the approved JSON island is unchanged.
- Dock geometry protection now applies to explicit `[data-dock-protect]` zones on every route that already has an eligible dock config. Case routes retain `.case-evidence`, `.case-quote`, `.case-close`, `[data-accordion]`, and `[data-agents]`. Home protects exactly the constraint map, work comparison, and manifesto pause.
- The proof rail refinement is now lower-dominance rather than accented: the added signal stripe was removed, resting logo opacity is `0.54`, and the existing marquee cycle is slowed to `60s`. No new interaction or motion mode was added.
- The premature 1440 × 1000 hero capture and mislabeled 390 × 844 Speaking capture were replaced after layout, animation, and image settlement. Their file contents were visually reopened and verified, not inferred from dimensions.

### RED → GREEN evidence

RED before production edits:

- `node scripts/qa-core-journey.mjs` — six intended failures covering the missing relationship formatter, author-visible dead controls/stage, missing hidden-state guards, accent-stripe proof rail, missing work/pause protection, and missing successful visibility swap.
- `node scripts/qa-conversion-dock.mjs` — failed on the missing generalized protected-zone selector and rectangle-overlap behavior.

GREEN after the minimal fixes:

```text
node scripts/qa-core-journey.mjs
node --check assets/js/constraint-map.js
node --check assets/js/conversion-dock.js
node scripts/qa-section-foundations.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-strategic-lens.mjs
node scripts/qa-conversion-dock.mjs
git diff --check
scripts/qa-routes.sh 8272
```

Core QA passed all 13 contracts. The dock route, geometry, lifecycle, timer, overlay, focus, gesture, visibility, and BFCache contracts passed. The fresh-port 29-route gate returned `RESULT: PASS`.

### Rendered evidence

Browser plugin available; its URL selection used the connected Chrome browser against `http://127.0.0.1:8271/`.

- At 1440 × 1000, successful initialization produced `interactiveHidden: false`, `fallbackHidden: true`, a punctuated initial relationship, no overflow, one `h1`, no framework overlay, `60s` proof duration, and `0.54` proof-logo opacity.
- At 390 × 844, successful initialization produced the same visibility and relationship state with no overflow. Pointer checks across all five options preserved the correct selection, punctuation, client-note visibility, and map dock suppression.
- Desktop dock checks showed the dock visible before the work ledger, hidden when the ledger and its CTA intersected its bounds, restored between protected zones, hidden over the manifesto, and hidden over the constraint map after the dock had already revealed.
- Mobile checks showed the dock visible before the work ledger, hidden when the ledger entered its bounds, restored between the ledger and pause, and hidden as the pause entered its bounds.
- Chrome extension-origin warnings were present; filtering to `http://127.0.0.1:8271/` returned zero app-origin warnings or errors.

Corrected and content-verified viewport captures:

- `/tmp/core-journey-task-1/home-1440x1000-hero.png` — settled hero at scroll position zero.
- `/tmp/core-journey-task-1/home-390x844-speaking-scene.png` — visible `Speaking` eyebrow, `Bring the conversation into the room.` heading, complete loaded stage image (`naturalWidth: 389`).

The Browser surface still did not provide JavaScript-disablement or reduced-motion emulation. Failed/missing/empty initialization is therefore verified by executing the production module against controlled DOM states and by the author/CSS hidden contract; the existing shared reduced-motion contract remains unchanged. The temporary viewport override was reset and all review tabs were finalized.

## Post-fix evidence refresh — 2026-08-10

Evidence-only cleanup against committed head `7a7f846` at `http://127.0.0.1:8274/`; no product defect was reproduced and no production or test file changed.

- `/tmp/core-journey-task-1/home-1440x1000-work-ledger.png` was replaced after stable layout. The work comparison occupied the dock geometry, `dockHidden` was `true`, and the visible `Enter the Emergency Room` CTA occupied y=896–940 without overlap.
- `/tmp/core-journey-task-1/home-1440x1000-pause.png` was replaced with the manifesto occupying y=187–1007. `dockHidden` was `true`, the pause contained zero controls, and no dock appeared in the frame.
- Both files were reopened at original detail and visually inspected for the stated content. `sips` reported `pixelWidth: 1440` and `pixelHeight: 1000` for each file.
- The temporary viewport override was reset and the capture tab was finalized.
