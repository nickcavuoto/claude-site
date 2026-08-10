# Strategic Lens 2.0 Design

Date: 2026-08-09
Status: Approved by owner
Target branch: `codex/world-class-site-transformation`

## Purpose

Strategic Lens 2.0 is a sitewide decision-support experience that helps a visitor identify the most appropriate next move in under one minute. It preserves the approved full-screen editorial interaction from the earlier site version while adapting the content, recommendation model, accessibility, and implementation to the current static website.

The experience does not collect contact information. It produces one clear recommendation, explains why it fits, and offers a small number of useful next destinations.

## Product goals

- Turn the site's promise of seeing the relationship between problems into a useful interaction.
- Help visitors choose among the site's primary paths without requiring them to know offer names.
- Preserve the distinctive Strategic Lens design previously approved by the owner.
- Make all three visitor answers materially influence the result.
- Keep the experience fast, calm, accessible, and optional.
- Add value without weakening the normal site when JavaScript is unavailable.

## Entry points and exclusions

The experience has a fixed, sitewide launcher labeled `Find your next move` on normal browsing routes.

It also has contextual inline entry points:

- Homepage: near the four-path work router.
- Work With Nick: the primary action in the existing `Not sure where to start?` section.

The launcher is excluded from legal pages, Contact, and active application or inquiry routes. Those pages are already high-intent or task-focused and should remain distraction-free.

## Interaction flow

The Lens uses three steps. Each step requires an intentional selection before Continue is enabled.

### Step 1: pressure

Question: `Where is the pressure?`

- Too much depends on me.
- One urgent decision is blocking movement.
- Execution or revenue needs an owner.
- I need an ongoing strategic counterpart.
- I need perspective from other owners.
- I need to move a room or leadership team.

### Step 2: horizon

Question: `What time horizon fits the situation?`

- Right now.
- This quarter.
- Ongoing.
- The next 12 to 18 months.
- A specific event or gathering.

### Step 3: support

Question: `What kind of support would help most?`

- A self-guided diagnostic.
- One focused working session.
- Private ongoing advisory.
- Embedded executive leadership.
- A trusted peer room.
- Speaking or facilitation.

The user can move backward without losing answers, restart from the result, or close at any time.

## Recommendation model

Each answer adds weighted points to one or more outcomes. The support answer has the strongest weight because it represents explicit intent. Pressure and horizon refine the recommendation and resolve close matches. A deterministic tie-break order prevents unstable results.

Primary outcomes:

1. Owner's Bottleneck Score
2. The Emergency Room
3. Private 1:1 Advisory
4. Fractional Executive
5. Shoulder to Shoulder
6. Speaking

The result contains:

- One primary recommendation.
- A concise explanation specific to the result.
- Three reasons assembled from the visitor's selected answers.
- One primary action.
- One contextually relevant alternative.
- One lower-pressure proof or education destination selected from Results, Insights, Second to None, or About.
- Start over and Close controls.

No result claims certainty. The standing reassurance is `A recommendation, not a commitment.`

## Visual design

The approved earlier composition remains the visual baseline:

- Full-screen deep navy canvas.
- Concentric lens field behind the content.
- Open answer rows separated by hairlines, never cards.
- Large light-weight PP Neue Montreal question typography.
- Compact Anton usage limited to the brand or utility label.
- Current site signal green `#2AAE70` for selection, progress, and focus.
- A 60/40 result composition on desktop and a single reading column on mobile.
- Stable Back and Continue positions.

The concentric field subtly tightens through the three questions and resolves into a focused target on the result. Under `prefers-reduced-motion: reduce`, these states change without animation.

All styling consumes the existing design tokens in `assets/css/foundations.css`. No new font family is introduced.

## Responsive behavior

- Desktop and large tablet: full editorial composition with generous negative space.
- Small tablet: reduced spacing while preserving full-width answer rows.
- Mobile: icon-led floating launcher, stacked result content, full-width primary actions, and a normally scrolling overlay for short viewports.
- Safe-area insets protect the launcher and overlay controls on mobile devices.

## Accessibility behavior

- The overlay uses dialog semantics with `aria-modal="true"` and a stable accessible title.
- Opening stores the previously focused element and moves focus to the question heading.
- Tab and Shift+Tab remain inside the open Lens.
- Escape closes the Lens and restores focus.
- Background content becomes inert while the Lens is open, with an `aria-hidden` fallback where needed.
- Body scrolling is locked and restored without losing the prior inline value.
- Option buttons expose their selected state and are grouped under the current question.
- Step and recommendation changes are announced without duplicating visible content.
- Continue remains disabled until a selection is made.
- All controls use the global focus contract and meet the 44px minimum target.
- Full behavior remains usable with keyboard only and with reduced motion enabled.

## Interaction coordination

Only one site overlay may be active at a time.

- Opening the Lens closes the command palette and navigation menu if either is open.
- Opening another site overlay closes the Lens.
- Repeated script evaluation does not create duplicate launchers or dialogs.
- The Lens uses a distinct class and data-attribute namespace to avoid page-level style collisions.

## Technical architecture

The site remains static and dependency-free.

- `assets/css/enhance.css` owns all Strategic Lens styling.
- `assets/js/enhance.js` owns configuration, scoring, rendering, focus management, and event handling.
- Homepage and Work With Nick receive small code-native buttons marked with a shared data attribute. The shared script binds both inline and floating launchers.
- Result navigation uses existing canonical routes.
- No framework, API call, cookie, local storage entry, form submission, or external service is added.
- A custom result event remains available for future privacy-conscious analytics without installing analytics now.

If the enhancement script fails, inline Lens triggers are hidden or remain ordinary links to Work With Nick, and all core site content stays usable.

## Error and edge handling

- Invalid or missing internal state restarts at step one rather than rendering an incomplete result.
- A missing configured route falls back to Work With Nick.
- Reopening begins a fresh session. Closing and reopening does not surface a stale recommendation.
- Rapid clicks cannot advance past the final question or create multiple dialogs.
- Focus and body overflow values are restored even when the Lens closes from Escape or route navigation.

## Verification contract

Implementation is not complete until all of the following pass:

- Existing `scripts/qa-routes.sh` gate.
- All six primary outcomes reached by documented answer combinations.
- Every primary, alternative, and supporting URL resolves locally.
- Keyboard-only completion, including backward navigation and restart.
- Escape dismissal and focus restoration from each entry point.
- Screen-reader state and dialog checks.
- Reduced-motion behavior.
- No-JavaScript fallback inspection.
- Desktop visual check at 1440 by 1000.
- Tablet visual check at 768 by 1024.
- Mobile visual check at 390 by 844.
- Short-height viewport check to confirm no clipped controls.
- No retired offer names, forbidden em dashes, new fonts, or generic social URLs.

## Deployment

After implementation and verification on `codex/world-class-site-transformation`, create a focused commit, integrate the verified commit into `main`, push `main`, and verify the production site. The owner explicitly authorized this production release on 2026-08-09.
