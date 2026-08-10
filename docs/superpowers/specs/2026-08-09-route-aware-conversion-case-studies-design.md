# Route-Aware Conversion and Case-Study Experience

Date: 2026-08-09  
Status: Approved design direction

## Summary

This project removes the permanent `Book a call` link from the site header, replaces the current always-visible Strategic Lens launcher with a route-aware conversion dock, and reformats all seven detailed case studies around a shared editorial evidence spine.

The experience must feel calm, premium, and specific to Nick Cavuoto. It must not resemble a generic SaaS dashboard or a conventional marketing pop-up. The case pages will gain a consistent reading order while retaining their original charts, interaction models, evidence, claims, and individual visual character.

The governing design principle is:

> Editorial outside. Interactive evidence inside.

## Context

The current site has a strong cinematic brand layer and a newly shipped Strategic Lens. Three gaps remain visible:

1. `Book a call` is permanently present in 22 route headers, asking for conversion before the visitor has developed intent.
2. The Strategic Lens launcher is also permanently fixed near the bottom of the viewport, creating a second persistent conversion element and occasionally covering mobile content.
3. The seven detailed case pages contain strong evidence and bespoke interactive work, but their shared hierarchy is weak. They open with a small case title, a clipped mobile chapter navigation, a large empty interval, and dense content that does not consistently guide the reader from context to proof.

The detailed case pages are:

- `/results/west-bay-pools/`
- `/results/bmi-imaging/`
- `/results/abundant-mines/`
- `/results/glass-therapy/`
- `/results/honey-rock/`
- `/results/lord-studio/`
- `/results/paychex/`

## Goals

- Present the right conversion action only after meaningful engagement.
- Remove booking pressure from the global header.
- Keep one conversion surface active at a time.
- Improve the hierarchy, pacing, responsiveness, and legibility of every case page.
- Preserve all owner-attested claims and case-specific evidence.
- Preserve and polish the existing charts, accordions, quote carousels, agent selector, and other interactive elements.
- Improve mobile loading through responsive case imagery.
- Add vendor-neutral measurement hooks without transmitting visitor data.
- Maintain the static, dependency-free architecture.

## Non-Goals

- Migrating the site to React or another framework.
- Rewriting case-study claims or softening owner-attested outcomes.
- Replacing unique case compositions with a universal dashboard grid.
- Inventing decorative charts where the underlying case does not contain suitable evidence.
- Selecting or installing an analytics provider.
- Creating the seven case-specific social-sharing images.
- Rebuilding the Results index page beyond changes required for continuity with the detailed cases.
- Changing the approved PP Neue Montreal and Anton type system.

## Selected Direction

Three conversion patterns were considered:

1. Full-width command bar: highly visible, but too conventional and too dominant on small screens.
2. Editorial card: expressive, but visually resembles an advertisement and covers too much content.
3. Adaptive dock: compact, route-aware, visually related to Strategic Lens, and able to enter without interrupting the page.

The adaptive dock is selected.

Three case-study structures were considered:

1. Executive dashboard: evidence-forward, but too rigid for positioning-led and advisory cases.
2. Narrative chapters: highly readable, but delays quantitative proof.
3. Editorial evidence spine: strong case identity, immediate outcomes, human context, and bespoke evidence chapters.

The editorial evidence spine is selected. It will not impose dashboard styling on every case. Each existing visual proof experience remains distinct within a clearer shared reading sequence.

## Route-Aware Conversion Dock

### Header

The site header contains only:

- The `NICK CAVUOTO` brand link.
- The menu control.

The permanent header booking link is removed from every route. Intentional booking links within body content and the footer remain valid.

### Route Modes

The dock uses an explicit path configuration. Unknown routes fail closed and do not show the dock.

| Mode | Routes | Expanded message | Primary action |
| --- | --- | --- | --- |
| Discovery | `/`, `/about/`, `/results/`, `/insights/`, `/speaking/`, `/second-to-none/` | `Not sure where to start?` | `Find your next move`, opens Strategic Lens |
| Case study | All seven `/results/*/` routes | `See what this could unlock for you` | `Talk with Nick`, opens the 15-minute Calendly destination |
| Offer | `/work-with-nick/`, `/owners-bottleneck-score/`, `/emergency-room/`, `/private-advisory/`, `/fractional-executive/`, `/shoulder-to-shoulder/` | `Talk through whether this fits` | `Book 15 minutes`, opens the 15-minute Calendly destination |
| Suppressed | `/contact/`, `/privacy-policy/`, `/terms/`, `/disclaimer/`, `/accessibility/`, `/media-inquiries/` | None | No dock |

The route configuration will be a small, isolated JavaScript unit so copy, destination, and thresholds can be changed without editing component behavior.

### Entrance and State Model

The dock has five states:

1. Hidden: the opening experience remains unobstructed.
2. Expanded: a short contextual message and action appear after meaningful engagement.
3. Compact: after the visitor has had time to read the prompt, it settles into a concise pill.
4. Suppressed: hidden while the menu or Strategic Lens is open and while the footer is in view.
5. Dismissed: hidden for the remainder of the browser session after explicit dismissal.

The primary trigger is the visitor reaching the second substantive content section. A scroll-depth fallback is used when a page lacks a suitable section marker:

- Discovery routes: approximately 30 percent of scrollable distance.
- Case routes: after the initial outcome band or approximately 28 percent.
- Offer routes: after the primary offer explanation or approximately 24 percent.

The trigger fires once per page view. The expanded state settles into the compact state after approximately six seconds or after the next meaningful scroll, whichever happens first.

### Coordination

- Only one fixed conversion surface may be visible.
- The current Strategic Lens launcher is absorbed into the adaptive dock rather than displayed beside it.
- Opening Strategic Lens suppresses the dock immediately.
- Opening the navigation menu suppresses the dock immediately.
- The dock hides as the footer conversion area enters the viewport.
- Closing an overlay restores the dock only when the route, scroll position, and dismissal state still permit it.
- The dock is positioned above device safe areas.
- On mobile it must not cover the case navigation, charts, carousel controls, form controls, or the final visible line of reading content.

### Dismissal

The expanded dock includes a clearly labeled dismissal control. Dismissal is stored in `sessionStorage`, scoped to the current browser session. Storage failure is harmless and leaves the component functional for the current page view.

### Progressive Enhancement

The dock is created only when shared enhancement JavaScript loads. Its absence never removes inline service links, booking destinations, footer navigation, or the existing inline Strategic Lens entry points.

The Calendly destination remains a standard anchor with `target="_blank"` and `rel="noopener"`. Strategic Lens triggers retain a valid `/work-with-nick/` fallback destination.

## Case-Study Editorial Evidence Spine

### Shared Page Sequence

Each case uses the following sequence where its source material supports it:

1. Case identity
2. Chapter navigation
3. Outcome band
4. Human context and constraint
5. What changed
6. Bespoke evidence stage
7. Client words
8. Source note and next step

Sections may be omitted when a case does not contain meaningful evidence for them. Empty structural sections and invented visualizations are prohibited.

### 1. Case Identity

The existing small breadcrumb hero becomes a compact but decisive introduction:

- Results breadcrumb and case number or label.
- Large client name as the page `h1`.
- One concise transformation statement using existing approved copy.
- Engagement type, dates, and location where available.

The large empty interval between the case navigation and first content section is removed. The page must establish the client, problem, and result within the opening viewport at common desktop and mobile sizes.

### 2. Chapter Navigation

The sticky chapter navigation remains, with these refinements:

- It sits below the global header when the header is visible.
- The active chapter receives a clear text and signal-color state.
- On narrow screens the row scrolls horizontally.
- Edge fades or partial next-item visibility communicate that additional chapters are available.
- The active item scrolls into view as chapters change.
- Anchored sections include scroll margin so headings are not hidden behind fixed elements.

### 3. Outcome Band

Each case opens with three or four approved headline outcomes where available. The band uses strong numerals, concise labels, and restrained separators. It is not enclosed in a generic dashboard card grid.

Text-led cases may use named achievements or transformation markers instead of forcing numeric metrics.

### 4. Human Context and Constraint

The opening narrative combines available portrait imagery, company context, and the commercial, organizational, or human pressure that made the engagement necessary.

The layout uses readable line lengths and explicit sublabels rather than long undifferentiated paragraphs. The treatment should make the business feel specific and human before presenting a large evidence system.

### 5. What Changed

This chapter explains what Nick owned, built, or changed. Content may use:

- A concise sequence of operating changes.
- Expandable inventories for unusually dense implementation records.
- Before and after comparisons.
- Timelines or process maps when supported by the case.

Progressive disclosure must reduce initial density without hiding the core transformation.

### 6. Bespoke Evidence Stage

The evidence stage is intentionally not standardized into one component. A shared surface, spacing rhythm, labeling system, and accessibility contract will frame case-specific visualizations.

| Case | Evidence character to preserve and polish |
| --- | --- |
| West Bay Pools | Revenue trajectory, pipeline evidence, full system inventory, AI-agent day selector |
| BMI Imaging Systems | Quota performance, funnel movement, rep performance, built-system evidence |
| Abundant Mines | Consecutive revenue records, growth trajectory, operating changes |
| Glass Therapy and Sublimity Advertising | Before and after transformation, comparative growth evidence, client testimony |
| Honey Rock Media | Revenue growth, owner-capacity change, team operating model |
| Lord Studio | Positioning transformation, credibility ledger, editorial proof with lighter quantitative treatment |
| Paychex | Acquisition-brand record, portfolio scale, historical lead-generation performance |

Interactive evidence must expose a visible affordance, keyboard support, a clear selected state, and an understandable static first state. Visualizations must retain accessible text equivalents.

### 7. Client Words

Quote carousels remain part of the case pages. Their controls will gain:

- Larger touch targets.
- Clear previous and next labels.
- Current quote position.
- Consistent source formatting.
- A stable content region that does not cause disruptive layout shifts.

Autoplay will not be introduced.

### 8. Source Note and Next Step

The existing source and disclaimer language remains. The closing area includes:

- The relevant service destination.
- Return to all results.
- Previous or next case navigation when a meaningful sequence is available.

The route-aware dock hides in this area to avoid duplicating the closing CTA.

## Visual System

- Retain the approved ink palette, signal green, PP Neue Montreal, and Anton.
- Use stronger type scale for case names and chapter openings.
- Keep body line lengths near 58 to 68 characters where practical.
- Replace the current excessive opening whitespace with purposeful rhythm.
- Use deep blue evidence surfaces selectively, not as a universal card background.
- Use signal green for state, progress, selected evidence, and important outcomes rather than general decoration.
- Preserve square and restrained rounded geometry already established by the site.
- Avoid introducing new gradients, glass panels, icon libraries, or ornamental chart chrome that is not grounded in the design system.

## Responsive Images and Performance

Large case portraits will receive responsive alternatives sized for their rendered use. AVIF and WebP sources will be preferred with the original format retained as fallback.

Requirements:

- No multi-megabyte source should be downloaded by default for a small mobile rendering.
- Above-the-fold case imagery may use eager loading only when it is actually visible in the opening viewport.
- Below-the-fold imagery remains lazy loaded.
- Explicit dimensions or aspect ratios prevent layout shift.
- The pass will not add a runtime image library.

## Accessibility and Motion

- All interactive targets meet a 44 by 44 CSS pixel target where layout permits.
- Dock dismissal, carousel controls, agent tabs, and accordion states have programmatic labels.
- Keyboard focus is visible and never trapped outside the existing modal and menu systems.
- Section anchors and sticky navigation work with keyboard navigation.
- The dock entrance uses transform and opacity only.
- Reduced-motion users receive an immediate or short fade transition without travel or pulsing effects.
- Color is never the only indicator of selected or active state.
- All charts and visual evidence retain adjacent human-readable values or summaries.

## Measurement Hooks

The implementation dispatches vendor-neutral custom events for:

- Dock impression.
- Dock expansion.
- Dock compaction.
- Dock dismissal.
- Dock primary action.
- Strategic Lens open from dock.
- Booking click from dock.
- Case chapter navigation.
- Case evidence interaction.

Event detail includes the current route, route mode, component state, and action identifier. The site will not install an analytics script or transmit the events during this project.

## Error Handling

- Unknown or malformed routes show no dock.
- Missing section markers use the scroll-depth fallback.
- Missing `sessionStorage` support affects only cross-page dismissal persistence.
- A missing Strategic Lens controller follows the trigger anchor fallback.
- A missing case interaction script leaves the first evidence state visible and readable.
- Image format fallback preserves the original source.

## Testing and Quality Gates

Automated checks will cover:

- Header booking link removal across all routes.
- Correct dock route classification, copy, destination, and exclusions.
- Dock state transitions and session dismissal.
- Required case hierarchy and valid anchor targets.
- All existing case-widget data contracts.
- Current route and forbidden-content QA rules.

Browser verification will cover:

- 1440 by 1000 desktop.
- 1024 by 768 tablet.
- 390 by 844 mobile.
- A short-height desktop viewport.
- Keyboard-only navigation.
- Reduced motion.
- Menu, Strategic Lens, dock, and footer coordination.
- No horizontal page overflow.
- Mobile chapter navigation discovery and active-item visibility.
- Every carousel, accordion, chart state, and West Bay agent selection.
- Zero new console errors.

Performance verification will compare case-image transfer size before and after the responsive image work.

## Acceptance Criteria

The design is complete when:

1. No route displays `Book a call` permanently in the header.
2. Every eligible route displays exactly one correctly configured dock after its engagement threshold.
3. The dock never competes visually with the menu, Strategic Lens, footer, or mobile controls.
4. Every case identifies the client, transformation, and primary outcomes without the current empty opening interval.
5. Mobile chapter navigation remains discoverable and usable without clipping page content.
6. All seven cases preserve their approved evidence, claims, and distinctive interactions.
7. Large case portraits use responsive modern image sources with stable layout dimensions.
8. All automated route and component QA passes.
9. Browser verification passes at the specified sizes with no horizontal overflow or console errors.

## Deferred Audit Work

Three follow-on improvements remain outside this implementation:

1. Select and connect an analytics platform to consume the new measurement hooks.
2. Create a case-specific social-sharing image for each detailed result.
3. Establish an ongoing publishing and editorial system for Insights.
