# Phase 0 Decisions — World-Class Website Transformation

Recorded 2026-08-06 from Nick Cavuoto's answers to the Stage 0 decision interview
(Claude Code popup Q&A, this date). These rulings exercise the owner authority
defined in the transformation brief (§11, §18.6) and supersede conflicting
statements in the brief or in older strategy documents.

Baseline: commit `17136781977ecf590474642d99ca6748a300bdd2` = production deploy
`6a74f17528a9e800089cc0e2` (Netlify site `04035dea-7620-44a6-97ad-7c78530fe155`).

## Structural

1. **Source of truth: this repository.** Claude Design becomes a visual-exploration
   sketchpad only (brief §§4–8, 12). The `/website-update` export→publish pipeline is
   retired; no Claude Design zip may be published to this repo again.
2. **Workspace:** isolated clone at `~/dev/claude-site` (outside iCloud). The old
   clone at `~/Documents/GitHub/claude-site` is reference-only. Disk cleanup
   (~10GB target) pending.
3. **Git safety (approved):** all work on `codex/world-class-site-transformation`;
   never push `main`; explicit-path staging only; production publish only on Nick's
   explicit approval naming the SHA.

## Authorities

4. **Master Brand & Credibility Document:** does not exist / skipped. Authority =
   Lane A/B/C docs + Testimonial Bank. Claims that cannot be traced there (or to
   Nick's explicit rulings below) come off the site until sourced.
5. **Business Context v3:** skipped as superseded. Nick will deliver new superseding
   strategy docs later; claim sources must be swappable when those land.
6. **PP Neue Montreal license:** Nick confirms he holds a license and, as owner,
   waives the brief's documentation requirement. Web-format conversion (WOFF2
   subsets, exact weights) is authorized. (Owner attestation, 2026-08-06.)

## Verified profile URLs (replace all generic platform roots)

- LinkedIn: https://www.linkedin.com/in/nickcavuoto
- Instagram: https://www.instagram.com/nickcavuoto
- YouTube: https://www.youtube.com/@nick.cavuoto
- Facebook: https://www.facebook.com/realnickcavuoto
- X: https://x.com/nickcavuoto
- Apple Podcasts / Spotify: none yet — podcast platform icons stay off until real
  show destinations exist.

## Content rulings

7. **Migration recovery:** joint Google Search Console session approved (pending
   scheduling, ~10 min) to export legacy URLs for the full redirect map. Note:
   GSC "removal" hides URLs temporarily and burns link equity; 301s preserve it.
8. **Assessment:** removed for launch. Strip every "Take the Assessment" promise and
   the fake `62/100` results page. Real assessment is a post-launch project.
9. **Covenant School passage:** stays on About — presented quietly, no animation,
   no lead capture or conversion pressure adjacent. (Owner sign-off, 2026-08-06.)
10. **Aggregate claims (owner-approved wording, one set everywhere):**
    `$2.4B in client results` · `$600M+ client revenue generated` ·
    `215+ CEOs advised` · `17+ years experience`.
    Results page copy (currently `$550M+ across 215+ brands`) aligns to this set.
    Registry status: owner-attested 2026-08-06; deeper source lineage still welcome
    when future docs land.
11. **Fractional ICP:** `$3M–$25M` annual revenue (Lane B wording wins over the
    live page's `$10M–$100M`).
12. **Pricing visibility: hidden everywhere** — including the Emergency Room price.
    Offer pages say terms are discussed after qualification/booking.
13. **Emergency Room:** the session is now **60 minutes** (was 90 — update all copy).
    CTA books the real session directly via a dedicated Calendly event.
    **EXECUTED 2026-08-07:** event "The Emergency Room | 60-Minute Session" created
    on Nick's Calendly (calendly.com/nickcavuoto/the-emergency-room-60-minute-session,
    60 min, instant booking, prep question included, no payment collection —
    consistent with hidden pricing; payment-at-booking can be added in Calendly
    settings later if desired).
14. **Offer menu (Work With Nick router): RESOLVED 2026-08-07** — working session
    held in-chat with rendered mockups. Nick chose **Variant A: four equal paths**
    ("here's the 4 ways to work with me"), orientation map + numbered
    situation-framed rows, each pointing to one specific next step and CTA —
    "that's the best way to get someone into action." Two-lane emphasis shelved.
15. **"Flagship" label:** dropped entirely, on both Partnership and Fractional.
16. **"Bottleneck" framework name:** kept; the older retirement rule is superseded.
17. **Offer rename (2026-08-07, via brand coach Mike, relayed and endorsed by Nick):**
    "The Profitable Partnership" becomes **"Private 1:1 Advisory"** across all copy.
    Nick additionally approved renaming the routes: /profitable-partnership/ ->
    /private-advisory/ and /profitable-partnership-application/ ->
    /private-advisory-application/, with permanent 301s from the old URLs and the
    Netlify form renamed to private-advisory-application. Lane A doc keeps its
    historical title; its claims map to the new offer name.
18. **Fractional engagement horizon (2026-08-07):** typical engagements run
    **12–18 months** (supersedes the brief's "3–6+ months where verified" and all
    prior page copy; shorter terms remain reserved for tightly scoped initiatives).

## Open items owed by Nick

- GSC session (10 min, unlocks redirect map — item 7)
- Offer-menu working session (item 14)
- Future superseding strategy docs (item 5)
- ~10GB disk cleanup on this Mac (item 2)

19. **Claims: ALL owner-attested (2026-08-07).** Nick rules that every claim on the
    live site — including everything the brief's §11.5 lists as "unsupported until
    records attached" (Selected Results names, Dave/Trey/AM/West Bay/BMI detail
    figures, capacity statements) — is legitimate and verified. Do NOT remove,
    soften, or gate live claims on registry grounds. The claims registry remains
    useful for lineage but is not a removal mechanism. Restore anything removed on
    that basis (Selected Results wall restored to /results/ this date).
20. **Design elevation workstream (2026-08-07).** Nick's direction: the rebuilds
    must not strip the site's unique visuals. The interactive charts, rich case
    layouts, and distinctive design moments are to be RESTORED AND SURPASSED —
    a dedicated design pass over every rebuilt page, with Claude Design available
    as the visual sketchpad (per decision #1) and Nick reviewing. Case microsites
    (/results/*) were ported with broken asset paths and missing page CSS — fix
    immediately; then elevate.

## Decision #21 — Sitewide design theme (2026-08-09, owner)
The **Second to None hero format is the theme for all pages**: full-bleed
studio/cinematic photo, heavy scrim, centered Anton display wordmark, H1 +
lede + CTAs beneath. Owner dislikes the wordmark words stacked on top of
each other ("Second / to None") — arrange display wordmarks on a single
line (or otherwise not stacked). Format/layout otherwise "pretty solid."

## Decision #22 — Photo source (2026-08-09, owner)
Photos App album/folder "personal branding images" on Nick's Mac is
approved as a site image source — use anything in it. Export via osxphotos
(see photo-library-branding-assets memory for pipeline + traps).

## Decision #23 — home-v2 constraints learned (2026-08-09, owner)
No italics anywhere. No typefaces beyond PP Neue Montreal + Anton.
Trust bar: 13 white logos (owner-supplied 5 + CBS/NBC/Fox/Salesforce/
Google/iHeartRadio/Paychex/Pandora from Commons), scrolling marquee.

## Decision #24 (final) — Reduced-motion handling KEPT (2026-08-09, owner)
Resolved after clarification: prefers-reduced-motion only affects users
who enabled "Reduce Motion" in their OS accessibility settings; all other
visitors always get full motion. Owner is fine with that — §6.8 handling
stays exactly as built (foundations kill block, reveal.js gate, home-v2
static fallbacks, accessibility-statement claim all restored).

## Decision #25 (2026-08-09) — Sitewide cinematic hero theme + motion icons + no em-dashes
Owner directives after the S2N review:
1. The Second to None hero format is the template for EVERY page except the homepage: full-bleed image background with gradient scrim, single-line Anton wordmark, a statement or question, the paragraph under it, then an icon, then button(s).
2. The S2N soundwave icon gets idle motion; every page's hero icon is animated (page-specific motifs: rings, EKG pulse, stepper dots, chart bars, converge, clock, chevrons, ticks, cursor, duo, dot). Static under OS Reduce Motion only (per decision #24).
3. NO em-dashes anywhere on the site. All 150+ instances rewritten; qa-routes.sh now fails on any literal or entity em-dash.
4. Image sourcing widened: the Photos App folder "personal branding images" is the starting point, but ANY image in the entire Photos library may be used.
Implementation: assets/css/cine-hero.css + assets/img/hero/ (16 image sets from owner's confirmed-Nick pools), rolled out to 22 routes (commits 471e554, 7cdd328, f384043). The 7 /results/* case pages were left with their protected client-led compositions (decision #20) pending owner's call on whether the template should override them.

## Decision #26 (2026-08-09) — Case pages restored to original compositions; no cine-hero on case pages
Owner: "all those awesome charts and graphs and interactive elements ... I like how they were before" and "the client case study pages dont need the new hero style". All 7 /results/* pages re-ported from the baseline (SHA 1713678) sections: stat bands, bar/line charts, funnel panels, portrait ledgers, plus vanilla-JS quote carousels, inventory accordions, and the West Bay AI-agent day selector (assets/js/case-widgets.js). Case pages keep the slim breadcrumb hero.

## Decision #27 (2026-08-09) — Owner punch list rulings
1. Covenant section on /about/ links the WSMV News 4 interview via a quiet grayscale image (owner-supplied URL).
2. Every photo is used at most once across the site; imagery may come from the ENTIRE Photos library, not just the branding folder.
3. Leadership chapter header changed ("I see businesses as living systems" did not fit leadership).
4. Work With Nick orientation map rebuilt as linked quadrant cards (concept approved, first implementation rejected).
5. Speaking keynotes get photo columns; root cause of the "aligned left" bug was the page .t-body class colliding with the foundations.css typography utility (max-width 68ch) — renamed .tk-body. Watch for utility-name collisions.

## Decision #28 (2026-08-09) — Experience layer (design-elevation round two)
Owner asked for unique feature improvements sourced from claude-directory, vibecodecomponents.com, and Untitled UI (React references, translated to vanilla for the static site). Shipped sitewide via assets/css/enhance.css + assets/js/enhance.js: Cmd/Ctrl+K command palette, scroll-progress hairline, header glass-blur on scroll, sticky scrollspy chip nav on all 7 case studies, count-up stat numerals (Reduce Motion safe), cursor spotlight on the Work With Nick cards, and an "As seen on" press marquee on Media Inquiries. All progressive enhancement.

## Stage 6 — PRODUCTION LAUNCH (2026-08-09 evening)
Owner approved and pushed main himself ("push these changes live -- im ready"; merged and pushed main to 6d3f426). First deploy attempt was skipped (Netlify Free-plan credits exhausted); owner upgraded the plan; redeploy of 6d3f426 went READY. Live verification: all 28 routes 200 with the new theme + experience layer, zero em-dashes, zero retired offer names, all shared assets 200, /profitable-partnership/ 301s to /private-advisory/, unknown routes 404, Googlebot parity byte-identical, 9 Netlify forms registered including the new media-inquiry. Homepage remains the pre-theme design pending the home-v2 decision.
