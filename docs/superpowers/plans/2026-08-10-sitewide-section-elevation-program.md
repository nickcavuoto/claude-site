# Sitewide Section Elevation Program Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver the approved section-by-section redesign across all 29 public routes as six independently reviewable, progressively enhanced releases.

**Architecture:** The program keeps the static HTML architecture and adds small shared CSS contracts, a pure route-context module, and route-scoped interaction modules. Each child plan leaves the site deployable, passes the existing route gate, and establishes only the shared interfaces needed by later plans.

**Tech Stack:** Static HTML, CSS custom properties, vanilla JavaScript, SVG where evidence requires it, Netlify Forms, Node.js contract tests, shell route QA, browser-rendered verification.

## Global Constraints

- Work only on `codex/sitewide-section-elevation`; do not push or deploy without explicit owner approval.
- Preserve PP Neue Montreal, Anton, existing weights, the approved palette, and all owner-attested claims.
- No italics, em dashes, retired offer names, visible pricing, fabricated content, fake live data, or unsupported causation.
- Keep the site static, dependency-free, and complete without JavaScript; do not add React, hydration, a client router, or a build step.
- A is the default treatment, B is reserved for narrative landmarks, and C is reserved for useful relationship-revealing interaction.
- Preserve the homepage hero, strongest existing heroes, About humanity, Covenant quiet treatment, and case-specific identities.
- Every interaction requires keyboard, touch, pointer, reduced-motion, and static fallback behavior.
- Run `scripts/qa-routes.sh` and all applicable `scripts/qa-*.mjs` contracts before each task commit.

---

## Plan set and execution order

The specification contains six subsystems that can be accepted or rejected independently. Execute these plans in order:

1. `docs/superpowers/plans/2026-08-10-section-foundations-global-shell.md`
2. `docs/superpowers/plans/2026-08-10-core-decision-journey.md`
3. `docs/superpowers/plans/2026-08-10-offers-conversion-flows.md`
4. `docs/superpowers/plans/2026-08-10-results-evidence-system.md`
5. `docs/superpowers/plans/2026-08-10-public-identity-pages.md`
6. `docs/superpowers/plans/2026-08-10-utility-routes-final-qa.md`

Do not start a child plan until the prior plan's final rendered gate is approved.

## Cross-plan interfaces

| Interface | Defined in | Consumed by |
| --- | --- | --- |
| `window.NCRouteContext.resolve(pathname)` | Foundations and global shell | Dock, Contact router, forms, speaking, media |
| `window.NCRouteContext.readIntent(input)` | Foundations and global shell | Contact router |
| `[data-nc-instrument]` shell contract | Foundations and global shell | Every route-scoped C system |
| `nc:experience` event schema | Foundations and global shell | All route and evidence modules |
| Shared `.sp-*` editorial patterns | Foundations and global shell | All later page plans |
| Shared `.ins-*` instrument patterns | Foundations and global shell | Core, offer, results, speaking, and media systems |
| Shared form state contract | Offers and conversion flows | Speaking inquiry and media inquiry |
| Case evidence JSON contract | Results evidence system | Seven case routes only |

## Coverage map

| Approved specification area | Implementation plan |
| --- | --- |
| Adaptive A/B/C/P system, reusable themes, module boundaries | Foundations and global shell |
| Header, menu, quick navigation, Strategic Lens coordination, footer, route dock, progress | Foundations and global shell |
| Home, Work With Nick, Owner's Bottleneck Score, Contact | Core decision journey |
| Private Advisory, Fractional Executive, Emergency Room, Shoulder to Shoulder, two high-commitment forms | Offers and conversion flows |
| Results hub, all seven case records, chart and evidence contract | Results evidence system |
| About, Speaking, speaking inquiry, Second to None, Insights, Media | Public identity pages |
| Privacy, Terms, Disclaimer, Accessibility, 404, internal fixture completion | Utility routes and final QA |
| Accessibility, performance, responsive behavior, error handling | Included in every child plan and closed in final QA |

## Program gates

- [ ] **Gate 1: Confirm the approved source and branch before execution**

Run:

```bash
git branch --show-current
git status --short
git log -1 --oneline
```

Expected: branch is `codex/sitewide-section-elevation`, worktree is clean, and the approved design commit is in history.

- [ ] **Gate 2: Execute child plans in the listed order**

After each child plan, run:

```bash
git diff --check
scripts/qa-routes.sh
```

Expected: both pass and the slice has a rendered desktop and mobile review record before the next plan begins.

- [ ] **Gate 3: Run the final whole-site contract**

Run:

```bash
node scripts/qa-section-foundations.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-core-journey.mjs
node scripts/qa-offers-forms.mjs
node scripts/qa-results-evidence.mjs
node scripts/qa-public-identity.mjs
node scripts/qa-utilities.mjs
node scripts/qa-strategic-lens.mjs
node scripts/qa-conversion-dock.mjs
node scripts/qa-case-studies.mjs
node scripts/qa-case-images.mjs
scripts/qa-routes.sh
```

Expected: every command exits 0 and `scripts/qa-routes.sh` reports `RESULT: PASS` for all 29 routes.

- [ ] **Gate 4: Create the release candidate commit only after owner approval of rendered QA**

Run:

```bash
git status --short
git log --oneline origin/main..HEAD
```

Expected: only reviewed commits are present. Do not merge, push `main`, or deploy until the owner explicitly names the approved release commit.
