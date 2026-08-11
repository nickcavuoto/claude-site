# Task 5 Report: Orientation Footer

## Delivered

- Replaced the sales footer in all 29 production documents with the approved orientation-footer skeleton.
- Replaced the three minimal-form `mini-footer` variants; no `mini-footer` markup or rules remain in production documents.
- Added scoped shared footer styles for the desktop grid, tablet identity span, mobile stacked regions, legal links, visible focus states, coarse-pointer target sizing, and masthead containment.
- Added a footer-shell override so minimal-header forms retain their narrow form content while their footer uses the sitewide shell.
- Strengthened `scripts/qa-global-shell.mjs` with all-route footer contracts: exact single-footer count, group and legal landmarks, required approved links, masthead, ordering, removed booking CTA, no inline legacy footer styling, no mini-footer residue, and shared CSS accessibility/responsive hooks.

## TDD record

- RED: `node scripts/qa-global-shell.mjs` initially failed at `index.html footer identity is incomplete` before the new footer markup was applied.
- GREEN: the same contract passes after implementation.

## Verification

- `node scripts/qa-global-shell.mjs` — pass.
- `node scripts/qa-conversion-dock.mjs` — pass.
- `scripts/qa-routes.sh 8245` — pass.
- `git diff --check` — pass.
- Exact skeleton comparison: 29/29 production footers match.

## Rendered QA

- Browser: Codex in-app Browser, localhost port 8245.
- Home at desktop 1440x1000: one complete footer, all groups/legal links/masthead visible, no horizontal overflow, no console warnings or errors. Approaching the footer hid the adaptive dock (`hidden: true`, `display: none`) before overlap; returning to safe content restored it (`hidden: false`, `display: flex`).
- Private Advisory Application at desktop 1440x1000: minimal header retained; footer is complete, uses the full site shell, has no dock, no horizontal overflow, and no console warnings or errors.
- Screenshots saved outside the repository: `/tmp/cavuoto-footer-home-desktop-top.png`, `/tmp/cavuoto-footer-home-desktop-footer.png`, and `/tmp/cavuoto-footer-form-desktop.png`.

## Mobile rendered QA: 390 by 844

- The original in-app Browser viewport override did not apply. One bounded recovery attempt was made, but the previously finalized Browser session was unavailable. The explicitly approved fallback used local headless Google Chrome 151 through CDP, with `Emulation.setDeviceMetricsOverride` set to 390 by 844 and touch emulation enabled. Both routes reported `innerWidth: 390`, `innerHeight: 844`, and `(pointer: coarse): true`.

### Viewport-only capture evidence

Four replacement screenshots were captured with `captureBeyondViewport: false` and no document clip. The image files were then inspected and verified as exactly 390 by 844 PNGs. They show genuine viewport state, not stitched full-page output.

| Route and capture | Header bottom | Relevant measured bounds | Result |
| --- | ---: | --- | --- |
| Home, footer start | 77px | Footer 88.61px; Start here 247.17–435.36px; Work With Nick 303.36–347.36px; Results 347.36–391.36px; About 391.36–435.36px | Every Start here link is beneath the fixed header and fully inside the viewport. |
| Home, footer lower | 77px | Public work 142.36–330.55px; Connect 358.55–590.73px; legal 621.73–778.52px; masthead begins 778.52px | Public work, Connect, legal, and the masthead render below the header without overlap. |
| Private Advisory Application, footer start | 68px | Footer 79.80px; Start here 238.36–426.55px; Work With Nick 294.55–338.55px; Results 338.55–382.55px; About 382.55–426.55px | The minimal fixed header does not cover any Start here link. |
| Private Advisory Application, footer lower | 68px | Public work 142.55–330.73px; Connect 358.73–590.92px; legal 621.92–778.70px; masthead begins 778.70px | The lower footer content is visibly clear of the minimal header. |

- Home and form each have one footer, no blank page or framework overlay, no app console errors, and `document.scrollWidth: 390`. Their orientation groups are a single 350px-wide column in the approved Start here, Public work, Connect order. Masthead `scrollWidth` and `clientWidth` are both 390px, so it is horizontally contained.
- Home dock handoff: with the footer visible at `top: 231.61px`, the dock was `hidden: true` and `display: none`; it did not occlude footer content. After returning to safe content (`footer top: 2443.61px`), it restored as `hidden: false`, `display: grid`.
- Private Advisory Application has no dock. Its form shell remains `max-width: 736px`; its footer-only shell remains `max-width: 1440px`. Both render at 390px wide without horizontal overflow.
- Keyboard focus check: the Accessibility link on both routes was focused after a real Tab key event. Each target is 44px high, uses a visible `2px` solid signal-color outline with `3px` offset, and its outline is not clipped by the footer.
- Replacement screenshots outside the repository: `/tmp/cavuoto-footer-home-mobile-390x844-start-viewport.png`, `/tmp/cavuoto-footer-home-mobile-390x844-lower-viewport.png`, `/tmp/cavuoto-footer-form-mobile-390x844-start-viewport.png`, and `/tmp/cavuoto-footer-form-mobile-390x844-lower-viewport.png`.
- Superseded evidence: `/tmp/cavuoto-footer-home-mobile-390x844.png` and `/tmp/cavuoto-footer-form-mobile-390x844.png` are 390 by 1077 full-footer captures. They are retained only as prior artifacts and are not relied on for viewport or non-occlusion claims.

### Narrow evidence limitation

At maximum scroll, the masthead's calculated lower edge falls 0.30px below the 844px Home viewport and 0.48px below the form viewport because of fractional layout coordinates. The viewport screenshots do not prove that subpixel edge; they do prove the masthead is horizontally contained and that no actionable link or footer group is occluded. No meaningful fixed-header or dock occlusion reproduced.
