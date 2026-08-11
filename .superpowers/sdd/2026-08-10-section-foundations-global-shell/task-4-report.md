# Task 4 Report: Route-Native Conversion Actions

## Outcome

- Replaced dock-owned route arrays and copy with `window.NCRouteContext.resolve(pathname).dock`.
- Retained the prior discovery, offer, case, and public reveal thresholds as presentation-only family thresholds. Dock copy, action, and destination are all owned by route context.
- Lens actions retain their real anchor fallback and dialog semantics. Only external HTTP(S) links receive `target="_blank"` and `rel="noopener"`; internal links and anchors remain same-tab.
- Added composed content suppression so protected focus and geometric overlap cannot clear each other. Focusout reconciles against the next frame's active element.

## TDD Record

- RED: replaced the old broad-mode matrix with all 30 route action and href expectations. `node scripts/qa-conversion-dock.mjs` failed at `/` because the old dock configuration did not expose the route-native `lens` action.
- GREEN: wired the dock to the extracted route-context engine, implemented action-aware link attributes and analytics, then added focus/geometry composition tests. The complete lifecycle, timer, geometry, and gesture suite passes.

## Verification

- `node scripts/qa-conversion-dock.mjs` - pass
- `node --check assets/js/conversion-dock.js` - pass
- `node scripts/qa-global-shell.mjs` - pass
- `scripts/qa-routes.sh 8251` - pass
- `git diff --check` - pass

## Browser Evidence

- Browser path: in-app Browser, no fallback used. Desktop viewport reported `1280x720`; no relevant console warnings or errors and no framework overlay were observed.
- External link: `/emergency-room/` rendered the expanded dock with `Book the session`, `href="https://calendly.com/nickcavuoto/the-emergency-room-60-minute-session"`, `target="_blank"`, and `rel="noopener"`. After six readable seconds it compacted to the pill; dismissal hid it and moved focus to `#main-content`.
- Internal link: `/private-advisory/` rendered `Start the application` with `/private-advisory-application/` and no `target` or `rel` attribute.
- Lens: `/work-with-nick/` rendered `Use the Strategic Lens` with `/work-with-nick/`, dialog ARIA, and no new-tab attributes. Activation kept the route in place and opened `#sx-strategic-lens` as the modal dialog.
- Anchor and protected form: `/shoulder-to-shoulder/` rendered `#founding-interest` without new-tab attributes. Focusing its visible `Name (required)` field hid the dock while the input remained active in the form.
- No dock: `/contact/` rendered no `[data-sx-dock]` after scrolling.
- Footer: at direct footer overlap, the dock remained hidden; the focused lifecycle contract also verifies footer-first jumps cannot reveal the dock and safe content restores its initial presentation.
- Screenshot evidence was emitted through the Browser runtime during validation; no screenshot files were persisted in the repository.

## Limitation

- The Browser viewport override call did not apply: page evaluation still reported `1280x720`, and a fresh-loopback mobile navigation timed out. Mobile visual validation was therefore not claimed. Desktop behavior and the responsive CSS contract remain covered by the existing route and dock tests.

## Concerns

- None for the production behavior. The only open QA limitation is the unavailable mobile viewport verification described above.
