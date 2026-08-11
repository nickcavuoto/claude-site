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

No shared CSS/JS, font file, font token, foundation token, other route, hero, footer, or shell file changed. Existing type roles were preserved: the shared-center emphasized sentence remains 500; gift headings remain 500 and body copy 400; work headings remain 300; stage/body copy remains 400; labels remain 500. Newly introduced fallback labels and record copy reuse those same established roles. There is no novel weight or type hierarchy.

Scoped repository files are limited to `index.html`, `assets/js/constraint-map.js`, `scripts/qa-core-journey.mjs`, `scripts/qa-routes.sh`, this report, and the Task 1 ledger.

## Residual risk

Rendered keyboard activation, no-JS mode, and reduced-motion mode could not be emulated with the available Browser capability surface, so those behaviors rely on native semantics plus executable/static contracts. No other known Task 1 defects remain.
