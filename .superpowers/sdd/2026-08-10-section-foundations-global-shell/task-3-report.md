# Task 3 Report: Visible Quick Navigation and Overlay Coordination

## Outcome

- Added one `data-nc-quicknav-open` utility to every 26 full-menu production route.
- Kept the three minimal-header application and inquiry routes free of the utility.
- Quick Navigation now emits `nc:quicknav-open` and `nc:quicknav-close`, closes when Menu or Strategic Lens opens, and returns focus to its initiator when visible or to the Menu opener after a menu-originated launch.
- Menu-originated activation closes the menu and releases its focus and inert state before Quick Navigation opens.

## TDD Record

- RED: appended the overlay and route-markup contracts to `scripts/qa-global-shell.mjs`; `node scripts/qa-global-shell.mjs` failed on the missing `closest('[data-nc-quicknav-open]')` activation path. `node scripts/qa-strategic-lens.mjs` stayed green.
- GREEN: implemented the trigger markup, styling, event lifecycle, and menu-close-first handoff. The focused global-shell and Strategic Lens contracts pass.
- Rendered follow-up: browser validation found that a hidden menu utility could not regain focus on Escape. Added the safe Menu-opener fallback and reran the flow successfully.

## Verification

- `node scripts/qa-global-shell.mjs` - pass
- `node scripts/qa-strategic-lens.mjs` - pass
- `node --check assets/js/enhance.js` - pass
- `scripts/qa-routes.sh 8263` - pass
- `git diff --check` - pass

## Fix Round 3: Menu Owner Handoff

### Outcome

- Added `quickNavPreserveMenuOwner`, used by the production release path. On `nc:menu-open`, it preserves the newly opened `#nc-menu` together with Menu-owned background isolation. When the Menu is closed, the existing hidden or aria-hidden baseline continues to reassert `inert=true`.

### TDD and Integrated Coordination

- RED: added an executable open-Menu-owner assertion. It failed until the production preservation predicate was introduced.
- GREEN: replaced the earlier release stub with a stateful integration harness that evaluates the production Quick Navigation engine helpers, `quickNavReleaseBackground`, `closeK`, and the exact Menu/Lens listener registrations together.
- Menu handoff assertion: a normally closed-menu snapshot is followed by the actual Menu-open state (`hidden=false`, `inert=false`, no `aria-hidden`; background inert). Dispatching the real `nc:menu-open` listener closes Quick Navigation while retaining the interactive Menu, all Menu-owned background inert states, a previously inert unrelated sibling, and restoration of a previously active unrelated sibling.
- Lens handoff assertion: the real `nc:lens-open` listener closes Quick Navigation and releases its isolation before the actual `isolateLensBackground` function makes Lens the sole interactive overlay.

### Browser Evidence and Limitation

- Chrome Browser direct production flow at `1440x1000`: Home -> Menu -> Jump to a page -> wait 220 ms -> Escape leaves `#nc-menu` `hidden=true`, `inert=true`, and `aria-hidden=true`; focus is the visible header Menu; Quick Navigation is closed; there is no horizontal overflow and no site console warning or error.
- The Browser evaluation sandbox exposes read-only DOM projections: `MouseEvent`, `Event`, and element `.click()` are unavailable. With Quick Navigation correctly modal, background Menu and Lens controls also cannot receive a user gesture. Therefore this Browser surface could not invoke the requested registered Menu/Lens owner paths or capture their owner-state screenshots.
- The stateful integration contract above is the exact fallback required for that limitation. It executes the real production release function, `closeK`, Menu/Lens listener registrations, and Lens isolation function without a duplicated release-state model.

### Fix Round 3 Verification

- `node scripts/qa-global-shell.mjs` - pass
- `node scripts/qa-strategic-lens.mjs` - pass
- `node --check assets/js/enhance.js` - pass
- `scripts/qa-routes.sh 8266` - pass
- `git diff --check` - pass

## Browser Evidence

- Browser path: connected in-app Browser, no fallback needed.
- Desktop `1440x1000`, `http://localhost:8244/`: Menu -> Jump to a page left Menu closed, Quick Navigation open, and focus on Search pages. Escape closed Quick Navigation and returned focus to Menu. Strategic Lens then opened with Menu and Quick Navigation both closed and focus inside Lens. No console warnings/errors, framework overlay, or horizontal overflow.
- Mobile `390x844`, `http://localhost:8244/`: visible utility fits inside the menu, the shortcut hint is hidden, and there is no horizontal overflow.
- Screenshots outside the repository: `/tmp/nc-quicknav-desktop-open.png` and `/tmp/nc-quicknav-mobile-menu.png`.

## Concerns

- None. The Browser viewport override was used only for validation and should be reset after the browser session is finalized.

## Fix Round 1: Modal Lifecycle and Menu Handoff

### Outcome

- Menu-originated Quick Navigation now waits for `nc:menu-close`, then opens after the menu's synchronous focus restoration is complete. Its return target is the visible header Menu control rather than the soon-to-be-hidden menu utility.
- Quick Navigation now uses a real modal lifecycle: body siblings are isolated with `inert`, prior inert states are restored, late-added body siblings are captured during the modal session, and Tab and Shift+Tab wrap within the dialog.
- Escape, backdrop click, route navigation, Menu open, and Lens open release Quick Navigation isolation. Menu-open handoff preserves Menu's newly established isolation instead of overwriting it.

### TDD Record

- RED: added executable `QUICK_NAV_ENGINE` contracts for return-target eligibility through an `aria-hidden` ancestor, return-target selection, focus wrapping, inert snapshot and restore, and Menu preservation. The global-shell contract initially failed on the missing `nc:menu-close` handoff. A second focused RED check failed until inert-attribute snapshots were implemented.
- GREEN: added the scoped Quick Navigation engine and lifecycle helpers in `assets/js/enhance.js`; the global-shell contract and Strategic Lens contract pass.

### Fix Round 1 Verification

- `node scripts/qa-global-shell.mjs` - pass
- `node scripts/qa-strategic-lens.mjs` - pass
- `node --check assets/js/enhance.js` - pass
- `scripts/qa-routes.sh 8264` - pass
- `git diff --check` - pass

### Browser Evidence and Limitation

- The original in-app Browser session was released after the prior round and returned `Browser is not available` on reuse. Recovery documentation was followed; the available Browser-plugin connection was Chrome, so Chrome Browser validation was used without shell Playwright.
- Desktop `1440x1000`: Menu -> Jump to a page -> immediate Escape focused the visible header Menu control, never the menu utility or an `aria-hidden` ancestor. Quick Navigation rendered with every non-dialog body sibling inert; Shift+Tab wrapped from Search pages to the final route, and Tab wrapped back to Search pages. Escape restored header and main inert states while retaining the already-inert closed menu.
- Mobile `390x844`: the utility remained visible, its shortcut hint was hidden, and there was no horizontal overflow or framework overlay.
- Chrome console output included MetaMask extension warnings only. No site warning or error was observed.
- The recovered Chrome Browser correctly blocked synthetic background Menu and Lens clicks while Quick Navigation was open because those controls were inert. That prevents a direct UI simulation of externally initiated Menu or Lens opening during an active real modal. The explicit event lifecycle is covered by the focused contract and production listeners.
- Screenshots outside the repository: `/tmp/nc-quicknav-immediate-escape.png`, `/tmp/nc-quicknav-modal-isolation.png`, and `/tmp/nc-quicknav-modal-mobile.png`.

## Fix Round 2: Delayed Menu Close Baseline

### Outcome

- Moved the closed-menu safeguard into the production restoration path. `quickNavRestoreWithClosedMenuBaseline` restores every snapshot, then reasserts `inert` whenever `#nc-menu` is hidden or `aria-hidden=true`.
- This prevents an old `inert=false` snapshot from weakening the menu after its 160 ms close timer has set the closed baseline.

### TDD and Integrated Coordination

- RED: added the delayed lifecycle sequence to the executable contract: snapshot the closing menu with `aria-hidden=true` and `inert=false`, simulate the menu timer setting `hidden=true` and `inert=true`, then execute the production restoration function. It failed until that function was added.
- GREEN: the contract now invokes the same `quickNavRestoreWithClosedMenuBaseline` function used by `quickNavReleaseBackground` and verifies the final hidden, inert, and aria-hidden menu state.
- The contract also evaluates the actual `closeK` function and the actual `nc:menu-open` and `nc:lens-open` listener registrations. It verifies that Menu closes Quick Navigation while preserving Menu isolation, and Lens closes Quick Navigation before taking ownership.

### Browser Evidence

- Chrome Browser at `1440x1000`: Home -> Menu -> Jump to a page -> wait 220 ms -> Escape left `#nc-menu` with `hidden=true`, `inert=true`, and `aria-hidden=true`; focus returned to the visible header Menu and Quick Navigation was closed.
- A fresh Quick Navigation session verified prior inert state capture, Shift+Tab wrap to the final route, Tab wrap back to Search pages, immediate Escape focus restoration, and no site console errors.
- Mobile `390x844`: no horizontal overflow and no framework overlay.
- Screenshot outside the repository: `/tmp/nc-quicknav-delayed-escape.png`.

### Fix Round 2 Verification

- `node scripts/qa-global-shell.mjs` - pass
- `node scripts/qa-strategic-lens.mjs` - pass
- `node --check assets/js/enhance.js` - pass
- `scripts/qa-routes.sh 8265` - pass
- `git diff --check` - pass
