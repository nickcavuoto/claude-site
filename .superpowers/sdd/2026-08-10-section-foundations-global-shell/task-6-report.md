# Task 6 Report: Route-Selective Progress and Isolated Global-Shell Fixture

## Delivered

- `assets/js/enhance.js` resolves `window.NCRouteContext` once and creates `.sx-progress` only for routes with `progress: true`. Header glass, scheduling, and case scrollspy continue safely when the bar is absent.
- `design-system/index.html` now loads only `fonts.css`, `foundations.css`, `section-patterns.css`, and `instruments.css`. It does not load `enhance.css`, scripts, cinematic CSS, or runtime hooks.
- Replaced the fixture samples with fully local `.global-shell-doc .ds-shell-*` styles. The Menu utility, docks, progress sample, and orientation footer are static document-flow examples with no animation, transition, fixed/sticky positioning, backdrop filter, or global z-index.
- Removed the fixture-only presentation block from production `assets/css/enhance.css`.
- `scripts/qa-global-shell.mjs` now verifies fixture isolation and runs the real progress bootstrap both through the public route resolver and with `window.NCRouteContext` absent.

## TDD record

- RED: `node scripts/qa-global-shell.mjs` failed with `fixture must load only its safe static stylesheets` while the fixture still linked `enhance.css`.
- GREEN: fixture isolation, all documented shell states, and no-context progress safety pass after the local-style conversion.

## Verification

- `node scripts/qa-section-foundations.mjs` — pass.
- `node scripts/qa-global-shell.mjs` — pass.
- Full final command list is recorded below after the fresh port run.

## Route acceptance audit

Artifact: `/tmp/task-6-global-shell/route-acceptance.json`

All 14 rows passed their machine checks: exact `innerWidth` and `innerHeight`, expected one-or-zero progress and dock counts, expected Quick Navigation count, one footer, no horizontal overflow, no framework overlay, no blank page, and zero app-origin warning/error logs. Every row has a viewport-only PNG with the matching exact dimensions.

| Route | Viewport | Progress | Dock action / href | Footer | Quick Nav | Screenshot |
| --- | --- | ---: | --- | ---: | ---: | --- |
| Home | 1440x1000 | 1 | Find your next move / `/work-with-nick/` | 1 | 1 | `route-home-1440x1000.png` |
| Home | 390x844 | 1 | Find your next move / `/work-with-nick/` | 1 | 1 | `route-home-390x844.png` |
| Contact | 1440x1000 | 0 | absent | 1 | 1 | `route-contact-1440x1000.png` |
| Contact | 390x844 | 0 | absent | 1 | 1 | `route-contact-390x844.png` |
| Private Advisory Application | 1440x1000 | 0 | absent | 1 | 0 | `route-private-advisory-application-1440x1000.png` |
| Private Advisory Application | 390x844 | 0 | absent | 1 | 0 | `route-private-advisory-application-390x844.png` |
| West Bay Pools | 1440x1000 | 1 | Explore Fractional Executive / `/fractional-executive/` | 1 | 1 | `route-west-bay-pools-1440x1000.png` |
| West Bay Pools | 390x844 | 1 | Explore Fractional Executive / `/fractional-executive/` | 1 | 1 | `route-west-bay-pools-390x844.png` |
| Media Inquiries | 1440x1000 | 1 | Build a media angle / `#angle-builder` | 1 | 1 | `route-media-inquiries-1440x1000.png` |
| Media Inquiries | 390x844 | 1 | Build a media angle / `#angle-builder` | 1 | 1 | `route-media-inquiries-390x844.png` |
| Privacy | 1440x1000 | 0 | absent | 1 | 1 | `route-privacy-1440x1000.png` |
| Privacy | 390x844 | 0 | absent | 1 | 1 | `route-privacy-390x844.png` |
| 404 | 1440x1000 | 0 | absent | 1 | 1 | `route-404-1440x1000.png` |
| 404 | 390x844 | 0 | absent | 1 | 1 | `route-404-390x844.png` |

The 14 route screenshot files above live in `/tmp/task-6-global-shell/`; `sips` verified each as exactly 1440 by 1000 or 390 by 844, respectively. West Bay Pools and Media Inquiries were recaptured at safe reveal positions with their dock actions visibly rendered. Home desktop was also visibly revealed.

### Bounded visibility limitation

On Home at 390 by 844, bounded native-scroll attempts through 3200px left the dock `hidden` even though its route-native element and `Find your next move` action were present in the DOM. That one screenshot records the correct dock count/action but not a visible dock surface. This is retained as a precise capture limitation rather than treated as a route failure.

## Fixture rendered QA

- Desktop and mobile viewport-only captures: `/tmp/task-6-global-shell/fixture-desktop-1440x1000.png` and `/tmp/task-6-global-shell/fixture-mobile-390x844.png`.
- Both have exact requested dimensions, zero scripts, no overflow, static/in-flow menu, dock, and progress examples, visible focus styles, and 44px-or-larger controls.
- The fixture remains `noindex, nofollow` and does not create a runtime dock, Lens, Menu, or progress bar.

## Reduced-motion CDP audit

Artifact: `/tmp/task-6-global-shell/reduced-motion-audit.json`

Fresh headless Google Chrome used `Emulation.setEmulatedMedia` with `prefers-reduced-motion: reduce`; every checked page returned `matchMedia('(prefers-reduced-motion: reduce)').matches === true`.

- Dock: computed transition duration `0s`; transform `none`.
- Media press marquee: computed animation name `none`; duration `0s`.
- Strategic Lens: opened through the real Lens trigger; its pseudo-element and main content computed animation `none`, and main transition duration `0s`.
- Fixture static samples: computed animation `none`, transition `0s`, and position `static`.
- Viewport-only screenshots: `/tmp/task-6-global-shell/reduced-motion-home-1440x1000.png` and `/tmp/task-6-global-shell/reduced-motion-lens-1440x1000.png`.

## Final command gate

- `node scripts/qa-section-foundations.mjs`
- `node scripts/qa-global-shell.mjs`
- `node scripts/qa-strategic-lens.mjs`
- `node scripts/qa-conversion-dock.mjs`
- `node --check assets/js/enhance.js`
- `node --check assets/js/route-context.js`
- `scripts/qa-routes.sh 8247`
- `git diff --check`
