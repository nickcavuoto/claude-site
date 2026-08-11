# Section Foundations + Global Shell — final integration hardening report

Date: 2026-08-10
Branch: `codex/sitewide-section-elevation-build`
Baseline: `831ca0f67a916f4ac05a924878b4a30a6eac8d6e`

## Outcome

The plan-wide review issues are fixed on the production path. The implementation keeps the existing foundations, fonts, weights, route copy, owner-attested claims, case compositions, and prior evidence intact. No dependency was installed and the Browser fallback was not needed.

The production changes now provide:

- valid dock anchors on Shoulder to Shoulder (`#founding`) and Media Inquiries (`#media-form`), with activation tests against the owning production documents;
- exact dock timer pause/resume and suppression ownership across Menu, Quick Navigation, and Strategic Lens handoffs, including the Menu closing transition;
- one purpose-labeled Strategic Lens fallback anchor and one progressively enhanced Quick Navigation control in every full menu, while all three minimal-header form routes remain free of both controls;
- race-free Menu/Quick Navigation/Lens mutual exclusion and return focus to the visible header Menu control;
- accessible combobox/listbox Quick Navigation with real anchors, stable option IDs, active-descendant state, selected state, live selection status, nearest scrolling, and 44px-or-taller result rows;
- hardened intent lookup and same-site referrer provenance;
- the two shared section stylesheets exactly once, in the approved order, on all 29 production documents;
- the published semantic instrument contract, grouped controls, explicit state coverage, and a restrained non-color selected indicator;
- real approved anchors in the script-free fixture footer.

The child plan was corrected only where its samples named nonexistent anchors or the superseded menu utility contract. The approved parent design specification was not changed.

## Test-driven change record

RED was captured before implementation for each contract group:

| Contract group | RED evidence |
| --- | --- |
| Route-native dock anchors | `node scripts/qa-global-shell.mjs` failed on the obsolete `#founding-interest` route expectation. |
| Quick Navigation dock suppression | `node scripts/qa-conversion-dock.mjs` failed because the production Quick Navigation suppression listeners were absent. |
| Instrument semantics and explicit states | `node scripts/qa-section-foundations.mjs` failed because the fixture instrument was not a semantic `section`. |
| Full-menu Lens policy | `scripts/qa-routes.sh 8397` failed on six obsolete no-Lens exclusions after the approved full-menu utility was integrated. |

The last legacy Lens gate was corrected narrowly in `scripts/qa-routes.sh`: all full-menu production routes must expose the approved fallback anchor/copy, and the three minimal form routes must expose neither Lens nor Quick Navigation.

## Automated verification

All commands below were run from the worktree root against the final source state.

| Command | Result |
| --- | --- |
| `node scripts/qa-section-foundations.mjs` | PASS — `Shared section foundation QA passed.` |
| `node scripts/qa-global-shell.mjs` | PASS — `Global shell QA passed.` |
| `node scripts/qa-strategic-lens.mjs` | PASS — 6 outcomes verified. |
| `node scripts/qa-conversion-dock.mjs` | PASS — route, lifecycle, exact timer, geometry, gesture, anchor activation, and overlay handoff contracts. |
| `node --check assets/js/enhance.js` | PASS |
| `node --check assets/js/route-context.js` | PASS |
| `node --check assets/js/conversion-dock.js` | PASS |
| `node --check assets/js/menu.js` | PASS |
| `scripts/qa-routes.sh 8402` | PASS — fresh server, all 29 production routes and complete foundation gate. |
| `git diff --check` | PASS |

Focused dock tests exercise the actual registered overlay listeners. They prove that 2,100ms of readable dock time plus 3,900ms after Quick Navigation closes compacts at exactly 6,000ms total, that time does not advance while Quick Navigation is open, and that `nc:menu-close` cannot release Menu suppression during the 160ms closing handoff. Lens and Quick Navigation request suppression before Menu emits committed `nc:menu-closed`, so there is no renderable dock gap.

## Browser-first rendered acceptance

Surface: in-app Browser
Origin: `http://127.0.0.1:8377/`
Fallback: not used
Machine-readable evidence: `/tmp/final-fix-global-shell/acceptance.json`

All 21 viewport/route rows were captured at the exact reported `window.innerWidth × window.innerHeight`. Every row passed focus/click interaction, route eligibility, footer presence, horizontal overflow, fixed-control collision, and app-origin console-error checks. All 21 screenshots were inspected visually after capture.

| Viewport | Route | Exact inner size | Focus/click | Focus return | Fixed overlap | H overflow | Footer/route eligibility | App-origin errors | Screenshot |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 768×1024 | `/` | 768×1024 | PASS | PASS | none | none | PASS | 0 | `screenshots/768x1024--home.png` |
| 768×1024 | `/contact/` | 768×1024 | PASS | PASS | none | none | PASS | 0 | `screenshots/768x1024--contact.png` |
| 768×1024 | `/private-advisory-application/` | 768×1024 | PASS | n/a (minimal header) | none | none | PASS | 0 | `screenshots/768x1024--private-advisory-application.png` |
| 768×1024 | `/results/west-bay-pools/` | 768×1024 | PASS | PASS | none | none | PASS | 0 | `screenshots/768x1024--west-bay-pools.png` |
| 768×1024 | `/media-inquiries/` | 768×1024 | PASS | PASS | none | none | PASS | 0 | `screenshots/768x1024--media-inquiries.png` |
| 768×1024 | `/privacy-policy/` | 768×1024 | PASS | PASS | none | none | PASS | 0 | `screenshots/768x1024--privacy-policy.png` |
| 768×1024 | `/404.html` | 768×1024 | PASS | PASS | none | none | PASS | 0 | `screenshots/768x1024--404.png` |
| 320×568 | `/` | 320×568 | PASS | PASS | none | none | PASS | 0 | `screenshots/320x568--home.png` |
| 320×568 | `/contact/` | 320×568 | PASS | PASS | none | none | PASS | 0 | `screenshots/320x568--contact.png` |
| 320×568 | `/private-advisory-application/` | 320×568 | PASS | n/a (minimal header) | none | none | PASS | 0 | `screenshots/320x568--private-advisory-application.png` |
| 320×568 | `/results/west-bay-pools/` | 320×568 | PASS | PASS | none | none | PASS | 0 | `screenshots/320x568--west-bay-pools.png` |
| 320×568 | `/media-inquiries/` | 320×568 | PASS | PASS | none | none | PASS | 0 | `screenshots/320x568--media-inquiries.png` |
| 320×568 | `/privacy-policy/` | 320×568 | PASS | PASS | none | none | PASS | 0 | `screenshots/320x568--privacy-policy.png` |
| 320×568 | `/404.html` | 320×568 | PASS | PASS | none | none | PASS | 0 | `screenshots/320x568--404.png` |
| 844×390 | `/` | 844×390 | PASS | PASS | none | none | PASS | 0 | `screenshots/844x390--home.png` |
| 844×390 | `/contact/` | 844×390 | PASS | PASS | none | none | PASS | 0 | `screenshots/844x390--contact.png` |
| 844×390 | `/private-advisory-application/` | 844×390 | PASS | n/a (minimal header) | none | none | PASS | 0 | `screenshots/844x390--private-advisory-application.png` |
| 844×390 | `/results/west-bay-pools/` | 844×390 | PASS | PASS | none | none | PASS | 0 | `screenshots/844x390--west-bay-pools.png` |
| 844×390 | `/media-inquiries/` | 844×390 | PASS | PASS | none | none | PASS | 0 | `screenshots/844x390--media-inquiries.png` |
| 844×390 | `/privacy-policy/` | 844×390 | PASS | PASS | none | none | PASS | 0 | `screenshots/844x390--privacy-policy.png` |
| 844×390 | `/404.html` | 844×390 | PASS | PASS | none | none | PASS | 0 | `screenshots/844x390--404.png` |

Screenshot paths in the table are relative to `/tmp/final-fix-global-shell/`.

### Production interaction flows

Machine-readable evidence: `/tmp/final-fix-global-shell/interaction-flows.json`

- At 320×568, Menu → Quick Navigation committed Menu to hidden/inert before Quick Navigation opened, kept Lens closed, focused the expanded combobox, and maintained its listbox relationship. Nineteen ArrowDown actions selected the real `/results/lord-studio/` anchor. The active option was visible after scrolling (`scrollTop: 951`), `aria-selected="true"`, `role="option"`, and 63px tall. The live status read `21 pages. Lord Studio case selected.` Enter navigated to the selected destination. A second handoff followed by Escape closed Quick Navigation, removed the background isolation, and returned focus to the visible header Menu. Screenshot: `/tmp/final-fix-global-shell/flows/320x568-menu-to-quicknav-keyboard.png`.
- At 844×390, Menu → Strategic Lens committed Menu closed before Lens opened, kept Quick Navigation closed, moved focus into Lens, and isolated the critical background. Escape closed Lens, restored the background snapshot without a stale isolation leak, and returned focus to the visible header Menu. Screenshot: `/tmp/final-fix-global-shell/flows/844x390-menu-to-lens.png`.
- Both flows produced zero app-origin console errors.

The prior Task 6 desktop, 390×844, and reduced-motion artifacts under `/tmp/task-6-global-shell/` were not modified or replaced.

## Progressive enhancement and fallback

Quick Navigation remains author-hidden in every full-menu document. `assets/js/enhance.js` reveals the controls only after its production handlers are bound, and `[hidden]` remains authoritative in CSS. With JavaScript unavailable, there is no dead visible button. The Strategic Lens utility remains a normal `/work-with-nick/` anchor, so its approved fallback is useful without JavaScript. The isolated design-system fixture remains script-free and its strict stylesheet allowlist is unchanged.

## Downstream ownership and remaining limits

- Offers Task 4 owns the later remap from `#founding` to `#founding-interest` after it introduces the richer destination.
- Public Identity Task 6 owns the later remap from `#media-form` to `#angle-builder` after it introduces the richer destination.
- The rendered evidence uses exact synthetic Browser viewports, not a physical-device laboratory. The Browser viewport override worked, so the approved local headless Chrome/CDP fallback was not used.
- The PNG and JSON evidence is machine-local under `/tmp`; this report preserves the exact paths and observed results, but `/tmp` cleanup can remove those binary artifacts.

No other open production-path issue was observed in this fix wave.
