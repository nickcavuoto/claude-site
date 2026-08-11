# Task 6 Report: Route-Selective Progress and Global-Shell Fixture

## Delivered

- Updated `assets/js/enhance.js` to resolve `window.NCRouteContext` once and create the `.sx-progress` hairline only when the resolved route has `progress: true`.
- Kept scroll scheduling, header glass, and case scrollspy safe when no progress bar exists; unknown and missing route context leave the bar absent.
- Added a safely scoped, CSS-only global-shell documentation surface to `design-system/index.html`: Menu utility, expanded and compact docks, orientation footer groups, eligible/ineligible reading-progress states, and Menu / Quick Navigation / The Strategic Lens coordination.
- The fixture remains `noindex, nofollow`, has no scripts, does not load dock, cinematic, enhancement, or Menu behavior, and its examples do not contain runtime overlay hooks. Documentation docks and progress remain static in document flow.
- Strengthened `scripts/qa-global-shell.mjs` to execute the actual progress bootstrap code against the public route-context resolver for all 30 configured routes and an unknown path. It verifies one-or-zero creation, decoration, scroll painting, header safety, route eligibility, and fixture safety invariants.

## TDD record

- RED: `node scripts/qa-global-shell.mjs` failed at `progress creation must follow route-context eligibility` while `enhance.js` still created a progress bar unconditionally.
- GREEN: the contract passes after route-context gating and null-safe painting were added.

## Verification

- `node scripts/qa-section-foundations.mjs` — pass.
- `node scripts/qa-global-shell.mjs` — pass.
- `node scripts/qa-strategic-lens.mjs` — pass.
- `node scripts/qa-conversion-dock.mjs` — pass.
- `node --check assets/js/enhance.js` — pass.
- `node --check assets/js/route-context.js` — pass.
- `scripts/qa-routes.sh 8246` — pass.
- `git diff --check` — pass.

## Rendered QA

- Browser: Codex in-app Browser on `http://127.0.0.1:8246`; exact viewport overrides succeeded at 1440 by 1000 and 390 by 844. No fallback used.
- Every acceptance route was meaningful, free of horizontal overflow and framework overlays, and had no console warnings or errors at both viewports.

| Route | Progress | Dock | Footer | Quick Navigation |
| --- | --- | --- | --- | --- |
| Home | present | `Find your next move` | present | present |
| Contact | absent | absent | present | present |
| Private Advisory Application | absent | absent | present | intentionally absent |
| West Bay Pools | present | `Explore Fractional Executive` | present | present |
| Media Inquiries | present | `Build a media angle` | present | present |
| Privacy | absent | absent | present | present |
| 404 | absent | absent | present | present |

- Home: Menu to Quick Navigation to Escape returned focus to the visible Menu control; both overlays were closed afterward.
- Work With Nick: The Strategic Lens opened with focus inside the Lens, Quick Navigation closed, no overflow occurred, and Escape closed the Lens.
- Fixture: desktop and mobile have no scripts, no runtime dock/progress/lens/Menu elements, no overflow, and no console errors. It includes one expanded and one compact dock, one progress sample, Start here / Public work / Connect groups, and every static control is at least 44px high with a visible focus outline. The dock and progress samples resolve to `position: static`.

## Screenshots

Saved outside the repository:

- `/var/folders/27/z1k823t97cgfy5_4bmnrrwrr0000gn/T/task-6-global-shell/home-desktop-1440x1000.png`
- `/var/folders/27/z1k823t97cgfy5_4bmnrrwrr0000gn/T/task-6-global-shell/fixture-desktop-1440x1000.png`
- `/var/folders/27/z1k823t97cgfy5_4bmnrrwrr0000gn/T/task-6-global-shell/fixture-mobile-390x844.png`

## Limitation

- The in-app Browser exposes viewport control but no reduced-motion emulation. The current browser reported `prefers-reduced-motion: no-preference`; the reduced-motion branches remain statically covered by `assets/css/enhance.css` and the existing motion-safe implementation, but were not force-rendered with a reduced-motion preference.
