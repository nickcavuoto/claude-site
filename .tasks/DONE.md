# Done

## TASK-012: Relaunch as the Life & Business Strategist site
**Priority:** P1 | **Tags:** relaunch, design, checkup

Replaced the Athos Dark site with the approved Life & Business Strategist design and copy, and added the Business Checkup.

### Done summary

- Built `/`, `/work-with-nick/`, `/process/`, `/checkup/`, `/about/`, `/contact/` from the approved design, with six real photos.
- Added the 15-statement checkup pop-up, `POST /api/checkup`, a `business-checkup` Netlify form and a printable One-Page Plan.
- Retired the blog and Second to None pages with 301 redirects, and updated the legal pages, sitemap and llms.txt.

---

## TASK-011: Enrich Nick Cavuoto Person structured data
**Priority:** P1 | **Tags:** seo, schema

Improved the existing canonical Person entity on the homepage and About page for the Knowledge Panel project without changing its stable ID or duplicating the entity.

### Done summary

- Added the canonical bio, live portrait URL, and Franklin location to the existing `https://nickcavuoto.com/#person` node on both pages.
- Parsed both JSON-LD graphs, confirmed exactly one Person per page and unchanged HTML outside the schema block, and confirmed the image returns HTTP 200 as JPEG.

---

## TASK-010: Rebuild the Private Advisory hero composition
**Priority:** P1 | **Tags:** advisory, hero, visual-design, responsive

Replaced the cramped workshop hero with the approved portrait composition, established deliberate desktop and mobile spacing, and protected the result with visual and regression checks without changing the approved copy or application flow.

### Done summary

- Replaced the workshop action shot with the approved black-and-white portrait and preserved its complete 4:5 composition across responsive sources.
- Rebuilt the hero as a controlled two-line headline, 46/54 desktop split, inset portrait, tighter copy rhythm, and clean stacked mobile composition without the hard divider seam.
- Added regression coverage for the chosen asset, headline scale and leading, media ratio, balanced split, and mobile behavior.
- Verified zero overflow or copy/photo collision at 320, 390, 768, 769, 1024, 1440, and 1920 pixels; confirmed the CTA focus handoff and no site-origin console errors.
- Passed the focused contract and complete route harness, then verified the rebuilt hero on the Netlify PR preview at desktop and mobile sizes.

---

## TASK-009: Audit and repair the Private Advisory application page
**Priority:** P1 | **Tags:** advisory, frontend, accessibility, responsive

Audited the live `/advisory/` experience and repaired confirmed submission, receipt, focus, semantic, privacy, and responsive defects without changing the approved brand direction or unrelated routes.

### Done summary

- Replaced the forgeable query-string receipt with a dedicated noindex `/advisory/thanks/` page and a native Netlify fallback that works without JavaScript.
- Hardened enhanced submission so synchronous and asynchronous failures restore the form, preserve responses, and focus a clear error; successful requests reset PII before the receipt redirect.
- Restored accessible in-page focus, native radio-group semantics, a truly hidden honeypot, and adjacent privacy context.
- Added focused release contracts for the new behavior and route, then passed the complete site harness plus rendered checks at 320px, 390px, 768px, and 1440px with no site-origin console errors or horizontal overflow.
- Prepared the isolated `codex/advisory-audit-fix` branch for review; production remains unchanged until the verified commit receives explicit release approval.

---

## TASK-008: Align advisory application with Nick's ICP
**Priority:** P0 | **Tags:** production, advisory, conversion, copy, responsive

Retained the concise five-question advisory application while rewriting its choices for established owners, executives, and leadership teams facing owner dependence, execution strain, plateaus, or consequential transitions.

### Done summary

- Replaced personal-brand and creator-oriented choices with owner, executive, market, business-stage, and outcome language grounded in Nick's current positioning.
- Preserved the accessible field structure, five-question completion path, Netlify field names, option counts, and submission behavior.
- Added regression coverage requiring the approved ICP language and rejecting inherited reference-audience phrases.
- Passed focused and complete route verification, exercised the rendered selection flow with no overflow or browser errors, and published the change to production.

---

## TASK-007: Launch concise private advisory application page
**Priority:** P0 | **Tags:** production, advisory, conversion, form, responsive

Launched a new `/advisory/` route that preserves the existing advisory work while translating the reference page's short, qualification-first application flow into Nick's established visual system.

### Done summary

- Added a distinct photo-led advisory landing page and retained `/private-advisory/` plus `/private-advisory-application/` unchanged.
- Implemented the reference question sequence as an accessible one-page Netlify form with native fallback, resilient enhanced submission, and a focused receipt state.
- Added responsive, metadata, sitemap, route, and form contracts and verified the complete site release harness.
- Matched the approved desktop concepts, passed 1512px and 390px rendered QA with no overflow or console warnings, and published through the existing production path.

---

## TASK-006: Refine evidence and homepage compositions
**Priority:** P0 | **Tags:** production, responsive, results, homepage, work

Corrected the remaining screenshot-backed composition issues across Results, Home, and Work With Nick.

### Done summary

- Rebuilt all seven case-study evidence surfaces as compact aligned desktop grids with a natural mobile stack and no horizontal overflow.
- Replaced Austin Lord's nonexistent-control instruction with static-record language and a dedicated two-column layout.
- Aligned Second to None copy beneath its image at desktop and mobile and restored the approved PP Neue Montreal headline treatment in the shared-gift section.
- Recast Find Your Path as a balanced 2x2 desktop decision grid using the existing cursor-following green spotlight, while preserving a readable single-column mobile order.
- Added stable clearance between the Work With Nick selection rail and its numbered dossier marker.
- Passed focused RED/GREEN regressions, rendered desktop/mobile inspection, every family gate, and the complete route harness.

---

## TASK-005: Correct launch-polish regressions
**Priority:** P0 | **Tags:** production, responsive, results, homepage, media

Repaired the live case-study spacing, podcast imagery, mobile hero and dock behavior, homepage typography, and selective motion without weakening accessibility or the approved visual identity.

### Done summary

- Corrected malformed West Bay and BMI case markup and established a centered shared desktop measure for evidence and chart sections across all seven case records.
- Rebuilt the complete Second to None responsive and social image set from the owner-approved studio photo.
- Stabilized the adaptive dock with immediate collision suppression and a settled safe-area release, eliminating mobile boundary flicker.
- Hardened the homepage mobile hero, restored the approved display face, moved the audience router earlier, simplified narrow cards, and introduced varied section rhythms.
- Restored progressive metric counting while reducing repetitive scroll reveals and preserving reduced-motion and no-JavaScript behavior.
- Passed the complete syntax, family, accessibility, image, dock, and 29-route production release gates.

---

## TASK-004: Bust prelaunch immutable asset caches
**Priority:** P0 | **Tags:** production, release, caching

Guaranteed that returning visitors cannot reuse prelaunch CSS or JavaScript that was previously served with a one-year immutable cache policy.

### Done summary

- Added an executable release contract requiring one launch version token on every production CSS and JavaScript reference.
- Versioned every shipped HTML reference without changing asset content, page copy, or runtime behavior.
- Updated exact source-order and immutable-boundary assertions to recognize the release URLs.
- Passed every syntax, family, route, fixture, and diff gate before production deployment.

---

## TASK-003: Remove launch-blocking mobile overflow
**Priority:** P0 | **Tags:** frontend, responsive, production, hotfix

Resolved the stale-asset condition behind mobile overflow seen during the live launch check without changing approved page content or behavior.

### Done summary

- Reproduced the apparent 390px overflow on West Bay and Media, then isolated it to year-long immutable browser caching of mutable shared CSS and JavaScript.
- Proved the current merged assets render both routes at 390px with zero horizontal overflow and complete enhancements when fetched fresh.
- Changed mutable `/assets/*` responses to revalidate on release while preserving immutable one-year caching for version-stable font files.
- Added an executable Global Shell regression that rejects immutable caching on mutable asset URLs.
- Re-ran the complete 29-route release harness and every affected family gate successfully.

---

## TASK-002: Elevate every site section with a cohesive visual system
**Priority:** P0 | **Tags:** ux, visual-design, frontend, sitewide, accessibility

Audited and elevated every production route while preserving the established typography, brand foundations, approved claims, strongest heroes, and case-study identities.

### Done summary

- Established the approved adaptive intensity system: Controlled Editorial by default, Cinematic Expressive for landmark narrative moments, and Experimental Systems only where exploration clarifies a real decision.
- Completed and independently reviewed the shared foundations, global shell, Strategic Lens coordination, adaptive conversion dock, and isolated static design reference.
- Rebuilt the Core Decision Journey across Home, Work With Nick, the Owner's Bottleneck Score, and Contact with truthful fail-open instruments and native-first routing.
- Completed all four offer pages and their attached conversion flows, including resilient forms, exact transport/privacy contracts, semantic comparisons, accessibility trees, and complete dock-lifecycle evidence.
- Completed the Results hub and all seven case records with source-aware evidence views, approved mappings, visible fallback, and 34/34 executable contracts.
- Completed About, Speaking, Speaking Inquiry, Second to None, Insights, and Media with bounded approved-record selectors and recoverable public forms; 15/15 executable contracts pass.
- Replaced cinematic legal pages with compact native reading desks, added the Accessibility barrier-report path, built the four-way 404 route finder, and completed the final design-system fixture; 14/14 utility contracts and all 30 utility viewport rows pass.
- Ran the consolidated release gate across all 29 production routes plus the isolated fixture. All JavaScript syntax, family contracts, shared gates, images, links, targets, and fresh-route checks pass.

### Direction selected

- Preserve existing typography, weights, color foundations, approved claims, and page identities.
- Use evidence labels, normal links, native controls, complete fallbacks, and PII-free changed-only events.
- Keep page-specific moments distinct without turning the site into a component demo.
- Protect only meaningful inner surfaces from the adaptive dock so honest transition space remains available.

### Specification

- `docs/superpowers/specs/2026-08-10-sitewide-section-elevation-design.md`

### Implementation plans

- `docs/superpowers/plans/2026-08-10-sitewide-section-elevation-program.md`
- `docs/superpowers/plans/2026-08-10-section-foundations-global-shell.md`
- `docs/superpowers/plans/2026-08-10-core-decision-journey.md`
- `docs/superpowers/plans/2026-08-10-offers-conversion-flows.md`
- `docs/superpowers/plans/2026-08-10-results-evidence-system.md`
- `docs/superpowers/plans/2026-08-10-public-identity-pages.md`
- `docs/superpowers/plans/2026-08-10-utility-routes-final-qa.md`

---

## TASK-001: Build and deploy Strategic Lens 2.0
**Priority:** P0 | **Tags:** ux, frontend, accessibility, responsive, production

Implemented the approved Adaptive Strategic Lens 2.0 on the current static website, verified all six recommendations and accessibility paths, and prepared the verified branch for production integration.

### Done summary

- Added a deterministic weighted recommendation engine with six primary destinations and dependency-free contract tests.
- Built the approved full-screen editorial Lens with intentional answer gating, responsive layouts, focus management, background isolation, restart, and reduced-motion support.
- Added fallback-safe inline entry points on Home and Work With Nick plus a sitewide launcher on normal browsing routes.
- Verified all routes, recommendation URLs, keyboard behavior, overlay coordination, and desktop, tablet, mobile, and short-height layouts.
- Fixed mobile view transitions so every question and result begins at the top without clipping the overlay header.

---
