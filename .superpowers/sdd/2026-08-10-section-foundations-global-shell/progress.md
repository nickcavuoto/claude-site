# SDD ledger — plan: docs/superpowers/plans/2026-08-10-section-foundations-global-shell.md

Plan pre-flight: clean. No task conflicts with the plan Global Constraints or review rubric.
Baseline: `scripts/qa-routes.sh 8301` passed all 29 production routes at commit `3daff4f`.
Task 1: fix round 1/5 (1 addressed, 0 open - route-map links now inherit a 44px minimum target; commits 3146c88..3543582)
Task 1: confirmed review gap - newly added fixture sentences include specimen copy not found in approved site language; entering fix round 2.
Task 1: fix round 2/5 (1 addressed, 0 open - all new fixture copy now uses exact approved site phrases; commits 3543582..3549606)
Task 1: complete (commits 3daff4f..3549606, review clean)
Task 2: fix round 1/5 (2 addressed, 0 open - route results are mutation-safe and all 30 route/API/intent contracts are executable; commits 07affff..ac0516d)
Task 2: complete (commits 3549606..ac0516d, review clean; controller reran focused contracts)
Task 3: fix round 1/5 (2 addressed, 2 open - immediate-Escape focus and modal containment added; delayed Menu restoration and integrated ownership evidence remained)
Task 3: fix round 2/5 (1 addressed, 2 open - closed Menu baseline preserved; open Menu ownership and non-stubbed handoff evidence remained)
Task 3: fix round 3/5 (2 addressed, 0 open - open/closed Menu states and Menu/Lens isolation ownership are covered by production-path contracts; commits b98e086..616c684)
Task 3: complete (commits ac0516d..616c684, review clean; controller reran focused contracts; rendered owner screenshots are not a user-reachable path while the modal background is inert)
Task 4: fix round 1/5 (2 addressed, 0 open - case-family overlap protection and exact 20-route reveal thresholds restored; commits 289621f..ac99e77)
Task 4: complete (commits 616c684..ac99e77, review clean; controller reran route/lifecycle contracts and inspected real 390x844 expanded/compact evidence)
Task 5: fix round 1/5 (1 addressed, 1 open - real narrow render obtained, but full-page capture could not prove fixed-header non-occlusion)
Task 5: fix round 2/5 (1 addressed, 0 open - four exact 390x844 viewport-only captures replace the superseded 390x1077 artifacts; commits d1a3890..df21154)
Task 5: complete (commits ac99e77..df21154, review clean; controller reran shell/dock contracts and inspected exact Home/form mobile evidence)
Task 6: fix round 1/5 (3 addressed, 0 open - fixture isolated from enhance/cinematic CSS, no-context bootstrap proved, 14-row route audit and reduced-motion evidence added; commits ba01328..831ca0f)
Task 6: complete (commits df21154..831ca0f, review clean; controller reran the complete foundation gate on port 8248)
Final integration hardening: RED captured for route-native anchors, Quick Navigation dock suppression, semantic instrument states, and the legacy full-menu Lens gate.
Final integration hardening: 8 Important issue groups and feasible minors addressed with production-path contracts; no font, weight, claim, composition, or unrelated copy changes.
Final integration hardening: Browser-first acceptance complete (21/21 rows at 768x1024, 320x568, and 844x390; both Menu handoff flows pass; evidence under /tmp/final-fix-global-shell; prior Task 6 evidence preserved).
Final integration hardening: complete (focused QA, syntax checks, fresh-port full route gate on 8402, and diff hygiene pass; 0 open review items in this wave; see final-fix-report.md).
User-authorized residual round: RED reproduced canceled Menu-to-QuickNav and Menu-to-Lens callbacks with extracted production requests, the real Menu machine, dock listener registration, and a controlled fake clock; both later opened stale overlays and retained matching dock suppression.
User-authorized residual round: GREEN uses one generation-based cancellable handoff owner, Menu close-cancel signaling, committed-closed verification, target-specific dock reconciliation, repeated-request/pagehide cleanup, and scope-faithful QuickNav/Lens production-path contracts.
User-authorized residual round: Browser normal handoffs passed on a fresh tab with Menu hidden/inert, correct overlay focus and mutual exclusion, focus return, and zero fresh-tab console errors/warnings; sub-160ms rendered interruption remains nondeterministic and is covered by fake-clock execution.
User-authorized residual round: final post-documentation gate passed (focused QA, all modified-JS syntax checks, `scripts/qa-routes.sh 8466`, and diff hygiene); focused commit pending.
