# Sitewide Section Elevation Design

Date: 2026-08-10
Status: Visual direction approved; written specification awaiting owner review
Target branch: `codex/sitewide-section-elevation`

## Purpose

This specification defines the next design elevation of the Nick Cavuoto website across all 29 public routes and the internal design-system fixture. The work improves individual sections, global components, data visualization, interaction, mobile composition, and cross-page continuity while preserving the existing brand foundations and the strongest current compositions.

The goal is not to make every section more elaborate. The goal is to make every section feel deliberately designed for the information it carries. Strong sections remain intact. Basic or repetitive sections gain clearer hierarchy, more distinctive composition, or a useful interaction when that interaction reveals a real relationship.

## Authority and relationship to earlier decisions

This design incorporates the owner rulings in `docs/decisions/2026-08-06-phase-0-decisions.md` and the approved visual reviews completed on 2026-08-10.

The following narrow decisions intentionally supersede earlier implementation details:

1. The route-aware dock lifecycle from `2026-08-09-route-aware-conversion-case-studies-design.md` remains, but its three broad destination modes are replaced by the granular route grammar in this specification.
2. The shared footer no longer contains a generic `Book a call` button. Route-native body actions and the adaptive dock provide conversion before the footer. The footer becomes an orientation system.
3. Privacy, Terms, Disclaimer, and Accessibility become compact reading experiences rather than full cinematic hero experiences. This is a utility-route exception to the earlier sitewide cinematic hero rule.
4. Media becomes eligible for a route-native dock action because it now has a dedicated angle builder and inquiry path. Contact, application, inquiry, legal, design-system, and 404 routes remain dock-free.

All other owner rulings remain in force, including:

- PP Neue Montreal and Anton are the only type families.
- Existing font weights and foundational type roles remain unchanged.
- No italics appear anywhere.
- No em dashes or em-dash entities appear in public site content.
- The current ink palette, signal green, spacing scale, focus contract, and control system remain foundational.
- Owner-attested claims remain unchanged and must not be softened, rounded, extrapolated, or removed.
- Pricing remains hidden.
- The Covenant passage remains quiet, motion-free, and free of adjacent conversion pressure.
- Case pages keep their case-specific identity and compositions.
- The site remains static and dependency-free, with no framework migration or build step.

## Goals

- Improve every production route section by section without redesigning sections that already work.
- Replace repeated card-grid treatments with compositions that fit the meaning of the content.
- Create recognizable page identities within one shared visual foundation.
- Improve existing charts, graphs, dashboards, metric ledgers, comparisons, and interactive evidence.
- Make visitor decisions easier on core, offer, results, speaking, media, and contact routes.
- Give mobile layouts an intentional hierarchy rather than a compressed desktop arrangement.
- Preserve complete meaning and navigation without JavaScript, motion, hover, or a large screen.
- Keep all interactions honest, accessible, fast, and useful.
- Make the internal design-system fixture the source of truth for every new primitive and state.

## Non-goals

- Migrating the site to React, Next.js, another framework, or a component runtime.
- Changing the approved fonts, weights, core palette, claims, offer names, or positioning.
- Replacing all page-specific CSS with a broad unrelated refactor.
- Making every page look like a dashboard.
- Adding decorative interaction that does not clarify content or a decision.
- Inventing case data, episodes, essays, appearances, media assets, members, testimonials, or live activity.
- Adding an analytics, personalization, content-management, search, or recommendation service.
- Persisting sensitive application or inquiry answers in browser storage.
- Creating a new visual language that competes with the existing cinematic hero system.

## Selected design direction

Three visual intensities were reviewed:

1. Controlled Editorial: precise hierarchy, ledgers, chapters, comparisons, and quiet transitions.
2. Cinematic Expressive: image-led or typographic narrative landmarks with meaningful sequencing.
3. Experimental Systems: interactive maps, selectors, explorers, charts, and diagnostics that reveal relationships.

The selected direction is an adaptive system rather than one sitewide treatment.

### Intensity codes

| Code | Name | Use |
| --- | --- | --- |
| P | Preserve | Keep a strong current composition. Limit work to responsiveness, legibility, crop, state, or transition polish. |
| A | Controlled Editorial | Default improvement layer for hierarchy, evidence, comparison, rhythm, and scanning. |
| B | Cinematic Expressive | Use for a meaningful narrative sequence, emotional shift, or landmark idea. |
| C | Experimental Systems | Use only when interaction reveals a relationship, diagnosis, comparison, or decision. |

### Selection rules

- A is the default for sections that need improvement.
- B appears only where sequence and emotional emphasis improve comprehension.
- Most pages receive no more than one signature C system.
- Real tools and evidence ecosystems may contain more than one connected instrument when the information justifies it.
- Existing strong sections remain P even when a more novel treatment is possible.
- Motion explains entry, sequence, selection, or changed state. It does not exist only to make a section feel premium.
- Mobile receives a translated composition, not a smaller version of desktop.

## Technical and compositional architecture

The source remains fully static HTML. Each route retains its own document, semantic content, and route-specific styles. Shared behavior is progressively enhanced.

### Existing shared layers to preserve

- `assets/css/foundations.css`: tokens, typography, controls, focus, reduced motion, and responsive foundation.
- `assets/css/cine-hero.css`: cinematic hero family and page-specific hero motifs.
- `assets/js/menu.js`: the global menu state machine.
- `assets/js/reveal.js`: non-essential scroll reveals.
- `assets/js/form-stepper.js`: shared stepped-form behavior.
- `assets/js/case-widgets.js`: case carousels, accordions, and case-specific selectors.
- `assets/css/enhance.css` and `assets/js/enhance.js`: current global experience layer and Strategic Lens.
- `assets/js/conversion-dock.js`: hardened dock lifecycle and presentation behavior.

### New boundaries

The redesign must not continue adding unrelated page systems to `enhance.js`.

- Shared editorial section patterns belong in a dedicated shared stylesheet such as `assets/css/section-patterns.css`.
- Shared chart and instrument presentation belongs in a dedicated stylesheet such as `assets/css/instruments.css`.
- Route context and non-sensitive intent handoff belong in a small path-driven module such as `assets/js/route-context.js`.
- Each signature instrument belongs in its own route-scoped module, loaded only where used. Examples include constraint map, mandate map, talk selector, media angle builder, and results explorer.
- Existing form and case modules should be extended only within their stated responsibilities.
- A route must remain complete when any optional module fails to load.

The exact filenames may change during implementation planning, but these ownership boundaries are requirements.

## Reusable section themes

These eight themes form the shared compositional vocabulary. They are not generic component skins. Page content determines their scale, ordering, and visual expression.

### 1. Editorial chapter

Contains a chapter marker, premise, supporting copy, optional image or proof, and a deliberate handoff. Use for stories, offers, and case narratives.

### 2. Evidence ledger

Uses aligned labels and values, visible periods, source proximity, and scannable relationships. Use for results, offer proof, media facts, and mandate receipts.

### 3. Decision comparison

Shows real choices with aligned dimensions, differences, fit, and tradeoffs. It must not visually manipulate the reader by hiding disadvantages or making one option artificially dominant.

### 4. Interactive instrument

Includes a selector, explorer, chart, or diagnostic that exposes a real relationship. It always has a meaningful initial state, keyboard parity, visible selected state, and complete static fallback.

### 5. Quiet pause

Uses typography, photography, or negative space without controls. It creates reflection and must not sit beside animated conversion pressure.

### 6. Route map

Organizes a small number of destinations by visitor intent instead of presenting equal generic cards. Use on Home, Contact, the footer, and 404.

### 7. Reading desk

Combines metadata, measured line length, anchors, contents navigation, and related material. Use for legal pages, future Insights articles, and long reference content.

### 8. Process sequence

Connects steps with current state, expectation, and complete reading order. Use for forms, booking, delivery models, and time-bound methods.

## Global component design

### Header and menu

The header remains intentionally minimal:

- `NICK CAVUOTO` brand link.
- Menu control.
- No static booking action.

The full-screen menu preserves its numbered editorial character. Refinements include:

- Clear current-route state.
- Work With Nick routes remain grouped as one family.
- Main public-work routes remain individually scannable.
- One explicit Strategic Lens entry labeled by its purpose.
- One visible quick-navigation entry for visitors who know the page they want.
- Social destinations remain secondary.

The menu remains a true modal interaction with background inertness, focus containment, Escape closure, scroll restoration, and focus return.

### Quick navigation

Quick navigation answers `Where is that page?` It is distinct from the Strategic Lens, which answers `What kind of help fits?`

- The current Cmd or Ctrl + K shortcut remains for experienced desktop users.
- A visible entry in the full-screen menu makes the feature discoverable.
- It searches the known static route list only.
- It does not pretend to search site content.
- Every result is a normal anchor.
- It closes before the menu or Strategic Lens opens.
- The menu, quick navigation, and Strategic Lens may never be open simultaneously.

### Strategic Lens

The approved Strategic Lens 2.0 design remains. It is available from Home, Work With Nick, and the menu utility entry.

- No automatic opening.
- No email collection.
- No hidden personalization service.
- Normal links remain the fallback.
- Its result can provide non-sensitive route intent to Contact or the adaptive dock for the current session.

### Adaptive conversion dock

The current dock lifecycle remains authoritative:

1. Hidden during the opening experience.
2. Expanded after meaningful engagement.
3. Compact after six readable seconds or a later meaningful scroll gesture.
4. Suppressed while menu, Strategic Lens, footer, form work, or overlapping content requires the space.
5. Dismissed for the browser session after explicit dismissal.

Existing protections for visible-time accounting, nested suppression, page visibility, back-forward cache, resize geometry, input intent, safe areas, and 45px controls remain.

#### Route grammar

Unknown routes fail closed and receive no dock.

| Route or family | Native next step |
| --- | --- |
| `/` and `/about/` | Open Strategic Lens, with `/work-with-nick/` as the normal-link fallback. |
| `/work-with-nick/` | Open Strategic Lens. |
| `/owners-bottleneck-score/` | Open Strategic Lens using owner-dependence context. It must not imply a calculated assessment score. |
| `/emergency-room/` | Book the dedicated Emergency Room session. |
| `/private-advisory/` | Start the Private Advisory application. |
| `/fractional-executive/` | Start the Fractional Executive inquiry. |
| `/shoulder-to-shoulder/` | Move to the founding-member interest section. |
| `/results/` | Find the relevant way to work with Nick. |
| West Bay Pools, BMI Imaging, Abundant Mines, and Paychex cases | Explore Fractional Executive as the relevant service path. |
| Glass Therapy, Honey Rock Media, and Lord Studio cases | Explore Private 1:1 Advisory as the relevant service path. |
| `/speaking/` | Start a speaking inquiry. |
| `/second-to-none/` | Move to launch notification and subscription. |
| `/insights/` | Move to editorial subscription. |
| `/media-inquiries/` | Build an approved angle or move to the media inquiry. |
| Contact, application, inquiry, legal, design-system, and 404 routes | No dock. |

The dock copy is concise and route-native. It must never display a generic scheduling action when the route already has a more specific next step.

### Footer

The shared footer becomes a calm orientation system:

- One concise identity statement.
- A `Start here` group for Work With Nick, Results, and About.
- A `Public work` group for Speaking, Second to None, and Insights.
- A `Connect` group for Contact, Media, and verified social destinations.
- Complete Privacy, Terms, Disclaimer, and Accessibility links.
- The existing CAVUOTO masthead remains as the visual close.
- No generic `Book a call` button.

The dock suppresses as the footer enters view. The footer therefore remains complete without the dock.

### Reading orientation

Reading progress and scrollspy appear only when the route benefits:

- Case pages retain chapter scrollspy.
- Legal and Accessibility pages gain an on-page contents rail.
- Long editorial or narrative pages may retain the progress hairline.
- Short pages, forms, inquiry flows, 404, and compact utility moments do not show decorative progress.
- Sticky offsets are computed from actual header and local navigation height.

## Interaction and state contract

### Coordination

Only one fixed or modal experience may be active at a time.

- Opening the menu closes quick navigation and Strategic Lens.
- Opening quick navigation closes the menu and Strategic Lens.
- Opening Strategic Lens closes the menu and quick navigation.
- Any overlay suppresses the adaptive dock.
- Forms and important controls can explicitly suppress the dock while focused or in view.
- Closing an overlay restores the dock only when route, scroll, content, dismissal, and visibility state permit it.

### State storage

- Dock dismissal may use `sessionStorage` exactly as it does now.
- Strategic Lens answers and route-selector emphasis remain in memory or current-session non-sensitive state only.
- URL parameters may carry an editable talk, media angle, service, or contact intent.
- Sensitive application, inquiry, and free-text form answers are not stored in `localStorage` or cookies.
- Storage failure never blocks reading, navigation, or submission.

### Experience events

Existing vendor-neutral `nc:experience` events may be extended for internal verification and future analytics. Events must not transmit data by themselves and must not include sensitive field values.

Useful event families include:

- Section instrument opened or changed.
- Dock revealed, compacted, dismissed, or followed.
- Strategic Lens started and route recommendation followed.
- Route selector changed.
- Form step completed, validation failed, submitted, or succeeded.
- Case chapter entered and evidence control changed.

## Chart and evidence contract

Charts and data-rich elements may be visually improved, but the evidence remains unchanged.

Every quantitative visual must expose:

- Unit.
- Baseline or comparison definition.
- Timeframe.
- Source proximity.
- Relevant engagement or market context.
- Explicit qualification where contribution is not causation.

The following are prohibited:

- Deceptive truncated axes.
- Unlabeled animation.
- Fake live data.
- False precision.
- Decorative charts without suitable evidence.
- Interaction-only access to the claim.
- Implied causation unsupported by the approved record.

Hover and focus reveal the same details. Touch has an intentional selected state. A semantic table, list, or complete text equivalent remains available for reduced motion, no JavaScript, and assistive technology.

## Form system contract

All forms use one calm visual and behavioral grammar:

- Persistent visible labels.
- Explicit required and optional language.
- Contextual `Why this question` help where a field is sensitive or unusual.
- Field-level validation with specific messages.
- A concise error summary for multi-field failures.
- Focus moves to the most useful correction point.
- Entered content survives validation and failed submission.
- Back and forward navigation preserves answers within the active page session.
- Complex flows include review with edit links.
- Prefilled service, talk, format, or media-angle context is visible and editable.
- Submit controls expose busy state without replacing the whole interface.
- Success receipts explain what happens next and the expected response path.
- Netlify remains the submission mechanism.

Mobile shows one coherent question group at a time, with stable progress and large controls. No form uses a dashboard layout.

## Page-family design

### Wave 1: core decision journey

These routes operate as one journey: recognition, orientation, diagnosis, and routing.

#### Home `/`

Purpose: move from `Nick sees differently` to `I recognize my situation`.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Hero | P | Preserve composition. Polish crop behavior, contrast, responsive hierarchy, and motion timing only. |
| Evidence rail | A | Curated proof rail with improved spacing, scanning, and source affordances. |
| The differentiator | C | Interactive constraint map. Selecting a visible symptom reveals related conditions, the leverage point, and the useful move. |
| One gift, different rooms | A | Shared-spine role system that connects four contexts to one central ability. |
| Why are you here? | A | Situation-led route index with sharper scanning and direct continuity into Work With Nick. |
| Ways to work together | A | Condensed decision ledger across situation, ownership, horizon, and next action. |
| Aggregate proof | A | Evidence-led metric redesign with clearer units, scale, context, source proximity, and focus detail. |
| Give something back | B | Controlled full-viewport manifesto transition with sentence-led reveals and a deliberate pause. |
| About, show, and speaking | A | Three distinct editorial scenes: portrait, conversation strip, and stage. |
| Insights and close | A | Honest editorial handoff and clear final routing. |

The interactive constraint map is the signature system. Its complete fallback is an ordered symptom, relationship, leverage, and move list.

#### Work With Nick `/work-with-nick/`

Purpose: help a visitor choose among four equal paths based on the situation and needed ownership.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Hero | P | Preserve composition and remove redundant conversion pressure only. |
| Four-path orientation map | C | Responsive decision field across urgency and ownership. Each path reveals situation, outcome, horizon, and commitment. |
| Four detailed path rows | A | Selected-path dossier. The active path receives full detail while the other three remain concise and scannable. |
| Strategic Lens | C | Coordinate the approved Lens with the decision field so answers visibly map to the same four-path model. |
| Shared principle | A | Quiet typographic reset between the decision system and secondary public routes. |
| Other work and close | A | Editorial route ledger for Speaking, Media, Second to None, Insights, and Contact. |

The four equal paths remain authoritative. No path is visually labeled flagship.

#### Owner's Bottleneck Score `/owners-bottleneck-score/`

Purpose: make the operating framework diagnostic without fabricating a calculated assessment.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Hero | P | Preserve the whiteboard composition and sharpen the handoff into the framework. |
| Constraint narrative | B | Symptom-to-constraint sequence from visible problems to the limiting relationship. |
| Six operating areas | C | Explorable map of direction, demand, decisions, delivery, dollars, and dependence. Each area reveals its core question and neighboring relationships. |
| Fit checklist | A | Recognition ledger grouped by business state, owner load, and recurring symptom. |
| Honest frame, quote, and close | P/A | Preserve the non-test framing and route into Strategic Lens or a normal conversation. |

No numeric score, result screen, progress claim, or assessment completion is introduced.

#### Contact `/contact/`

Purpose: get each visitor to the correct destination with the least necessary friction.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Hero | P | Preserve the calm entry and single downward action. |
| Five route groups | C | Route-aware selector for business, executive, speaking, media, show, and general contact. Same-origin referrer, URL intent, or current-session Lens context may pre-emphasize one route while all remain available. |
| General inquiry form | A | Reveal only when general inquiry is chosen. Other choices link directly to their dedicated flow. |
| Error and success feedback | A | Calm completion panel with retained entries, focus restoration, routing confirmation, and response expectation. |
| Location and close | P | Preserve Nashville and Franklin context with spacing polish. |

The selector never submits or hides an option automatically. Context only changes emphasis.

### Wave 2: offers and attached conversion flows

Each offer receives a visual model that mirrors the responsibility being offered.

#### Private 1:1 Advisory `/private-advisory/`

Experience model: a trusted partner beside the owner across a connected business system.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Hero | P | Preserve the whiteboard composition and application handoff. |
| The situation | A | Owner-load ledger across performance, team ownership, profit, and personal cost. |
| Not a coaching program | A | Editorial contrast sheet with the existing quote as conclusion. |
| What we may work on | C | Connected constraint system across revenue, profit, marketing, people, operations, and AI. |
| The method | B | Four-chapter movement: Diagnose, Decide, Move, Transfer. |
| Days 1 to 90 | A | Measured timeline with phases, outputs, uncertainty note, and mobile reading parity. |
| What success looks like | A | Three-layer outcome ledger across commercial, organizational, and human results. |
| Fit and case proof | A | Fit split with a properly labeled Glass Therapy evidence receipt. |
| FAQ and close | A | Quiet objection resolution and personal-review expectation. |

#### Fractional Executive `/fractional-executive/`

Experience model: an accountable owner inside the operating rhythm with delegated authority.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Hero | P | Preserve executive portrait and singular inquiry action. |
| Fractional proof | A | Contextual delta chart showing baseline, four-month movement, spend context, and source note. |
| Advisor versus executive | A | Role-boundary comparison across scope, authority, cadence, deliverable, and exit. |
| Definition | P/A | Compact explanatory bridge into ownership. |
| How ownership works | C | Interactive mandate map across initiative, authority, functions, cadence, measures, horizon, and transfer. |
| Executive capability | A | Capability dossier grouped by what each capability changes. |
| When to bring Nick in | A | Trigger ledger for initiative risk, integration gaps, sponsor capacity, and empty ownership. |
| Ownership and outcomes | A | Mandate receipts with owned domain, expected outcome, and proof of movement. |
| The method | B | Diagnose, Define, Build, Lead as an operating-state sequence. |
| Consultant, fractional, full-time | A | Fair decision table across authority, horizon, embeddedness, cost shape, and transfer. |
| Fit | A | Sponsor-readiness split. |
| Role patterns | A | Portfolio ledger across owns, best when, horizon, and transition. |
| Proof, FAQ, and close | A | Evidence close leading into the sponsor inquiry. |

#### The Emergency Room `/emergency-room/`

Experience model: one urgent decision narrowed into a clear read and immediate move.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Hero | P | Preserve focused promise and dedicated booking route. |
| Circular problem | A | Decision-pressure editorial built from competing questions and unresolved signals. |
| Four takeaways | A | Decision brief preview for Read, Recommendation, Reason, and First Action. |
| What belongs here | C | Focused triage table. A selected decision shape shows whether it fits one session, needs a larger mandate, or requires licensed advice. |
| The 60 minutes | B | One time-bound line through Context, Constraint, Read, and Move. |
| Fit | A | Authority and readiness split. |
| FAQ | A | Compact answer ledger with useful cross-route links. |
| Booking close | P | Preserve external booking, reschedule expectations, and alternate Contact path. |

The triage table is orientation, not professional advice. Licensed-advice boundaries remain explicit.

#### Shoulder to Shoulder `/shoulder-to-shoulder/`

Experience model: a high-trust room around an owner who should not carry everything alone.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Hero | P | Preserve group image and visible prelaunch status. |
| Owner isolation | B | Image-led room-around-the-owner sequence from hidden weight to shared perspective. |
| Not another group | A | Private-room agenda for decisions, pressure, wins, people, and personal stakes. |
| Member experience | A | Varied editorial progression through clarity, perspective, accountability, connection, momentum, and truth. |
| Community versus advisory | A | Fair comparison across access, environment, depth, responsibility, and best-fit situation. |
| Fit | A | High-trust boundaries around honesty, responsibility, participation, and lead-generation intent. |
| Quote pause | P | Preserve quiet whitespace with no adjacent motion. |
| Known, unknown, founding interest | A | Honest founding-status board separating confirmed principles, open decisions, and the form. |
| FAQ | A | Living prelaunch answers with explicit unknowns and improved controls. |

No simulated member activity, member count, community feed, or fabricated launch certainty is permitted.

#### Private Advisory application `/private-advisory-application/`

Five steps:

1. You and the business.
2. Current state.
3. Primary constraint.
4. Readiness.
5. Review and submit.

The review state is an editorial dossier with edit links, privacy context, and personal-review expectations.

#### Fractional Executive inquiry `/fractional-executive-inquiry/`

Four steps:

1. Company and sponsor.
2. Outcome and obstacle.
3. Scope, authority, and timing.
4. Review and submit.

The review state is a mandate brief with edit links, privacy context, and response expectations.

### Wave 3: Results and case evidence

#### Results hub `/results/`

Purpose: become a browsable, source-aware evidence library rather than a proof collage.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Hero | P | Preserve the current commercial, organizational, and human framing. |
| Where results show up | A | Connected three-layer outcome model. |
| Three featured cases | B | Editorial case chapters with context, ownership, outcome, and source note. |
| Every case record | C | Outcome explorer filtering by engagement, company stage, and result layer while retaining a complete underlying list. |
| Selected results | A | Evidence ledger aligning starting state, ending state, period, engagement, and source proximity. |
| Results by area | A | Outcome taxonomy that connects revenue, operations, leadership, and capacity to the three-layer model. |
| Across every engagement | A | Editorial evidence mosaic with varied scale, insight, and supporting quote. |
| Final next step | P/A | Calm route-aware close that follows the evidence. |

#### Shared case-record contract

Every case retains its own story and composition while following a credibility sequence:

1. Opening record: identity, engagement, period, location, and chapter navigation.
2. Outcome band: metrics with units, periods, and concise meaning.
3. Human narrative: person or company, constraint, work, and outcome.
4. Case instrument: the chart or interaction native to the available evidence.
5. Receipts and close: testimony, source note, disclaimer, service path, and case navigation.

#### Case-specific instruments

| Case | Preserve | Improve | Signature treatment |
| --- | --- | --- | --- |
| West Bay Pools `/results/west-bay-pools/` | Owner story, engagement record, problem-work-outcome ledger, quote carousel | Revenue charts, current-state metrics, source labels | Operating-system explorer connecting build categories to the agents that maintain them. |
| BMI Imaging Systems `/results/bmi-imaging/` | 68-year context, diagnosis, mandate, human evidence, board quote | Plan-versus-actual, quota lines, receipts, source context | Executive operating-system index for eight months of built capability. |
| Abundant Mines `/results/abundant-mines/` | Startup context, ownership story, four-month record, testimony | Monthly revenue, funnel, spend, order size, overhead, sales receipts | Four-month trajectory connecting revenue, lower spend, higher order size, and record cadence without overstating causation. |
| Glass Therapy and Sublimity `/results/glass-therapy/` | Founder story, owner-dependence crisis, advisory work, family and Sabbath evidence | Coordinated year-over-year and cumulative-sales charts, record-month and 5.1x receipts | The truck-accident proof becomes the narrative hinge between transferred capability and commercial evidence. |
| Honey Rock Media `/results/honey-rock/` | Craft, exhaustion, delegation story, 85-task system, testimony | Cumulative sales, operating income, savings, vacation context | The first vacation becomes the human proof at the end of the growth curve. |
| Lord Studio `/results/lord-studio/` | Credibility band, positioning story, testimony | Five-week $15K to $25K delta, three-layer receipt, annualized-value qualification | Restrained two-point positioning and revenue composition. No interactive chart is added. |
| Paychex `/results/paychex/` | Fortune 500 mandate, acquisition context, portfolio integration, testimony | Historical baselines, record duration, brand scorecards, ignored-lead context | Two-brand comparison across prior state, horizon, lead record, revenue movement, and historical significance. |

Case carousels do not autoplay. Accordions and selectors retain visible controls, stable content regions, keyboard behavior, and accessible current state.

### Wave 4: public identity

Each route receives a distinct editorial room while sharing the same foundation.

#### About `/about/`

Experience model: personal monograph. No C interaction is introduced.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Hero and identity rail | P | Preserve the opening and refine only the handoff. |
| Candid opening and path ledger | A | Editorial life ledger that improves chronology without becoming a résumé timeline. |
| Three seasons | B | Continuous chapter sequence across people, business, and leadership. |
| Typographic pause | P | Preserve the silence. |
| Family | P | Preserve the human scale. |
| Covenant | P | Preserve composition, no motion, no adjacent conversion. |
| Owner's genius | A | Sharper comparison between removing the owner and preserving the genius. |
| Nine beliefs | A | Belief chapters with varied scale and pause. |
| How I work | A | Connected decision anatomy across Read, Recommendation, Reason, and First Action. |
| Fit | A | Two-column truth test. |
| Work today | A | Practice map showing distinct expressions of one central gift. |
| Final reflection | P | Preserve the reflective close and let the dock carry the next step. |

#### Speaking `/speaking/`

Experience model: live stage with a practical planner path.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Hero | P | Preserve stage authority. |
| The promise | B | Measured recognition-in-the-room sequence. |
| What Nick brings | A | Stagecraft ledger across authority, pattern recognition, relevance, depth, and activation. |
| Four signature keynotes | C | Talk selector organized by audience, desired shift, and format. It recommends only from approved talk metadata and explains the match. |
| More than a keynote | A | Format spectrum across broadcast, facilitated, and custom modes. |
| Best-fit audiences | A | Group by operator, organization, and event context. |
| Booking process and FAQ | A | Calm booking path with effort, response, and expectation clarity. |
| Final invitation | P | Preserve the close and carry selected talk context into the inquiry. |

The selector never invents a recommendation, claim, format, or talk. The complete accordion list remains available.

#### Speaking inquiry `/speaking-inquiry/`

Four steps:

1. Organizer and event.
2. Audience and desired shift.
3. Format, production, budget, and travel.
4. Review and receipt.

Selected talk and format may enter as visible, editable context. The form remains usable directly without the selector.

#### Second to None `/second-to-none/`

Experience model: conversation studio with honest anticipation.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Studio hero | P | Preserve the custom dark identity. |
| Beneath the résumé | B | Under-the-surface sequence from public outcome to private cost, contradiction, and useful truth. |
| Who you will meet and recurring questions | A | Question field that creates connective tissue without implying booked guests. |
| In production | P | Honest, intentional studio slate. |
| Why Nick hosts | B | Intimate listening-room composition using the current portrait. |
| Follow and subscribe | A | One clear release-notification path with complete feedback. |
| Guest and partnership | A | Separate editorial guest fit from commercial partnership. |

No episode archive, guest cards, transcripts, or filters are introduced until real releases exist. When a meaningful archive exists, a separate design cycle may add a conversation atlas organized by recurring question and turning point.

#### Insights `/insights/`

Experience model: editorial desk that earns anticipation before publishing volume.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Hero | P | Preserve the current promise. |
| Editorial manifesto | A | Editorial spine across the five approved convictions. |
| Essays in progress | P | Confident and honest publication desk. |
| Worth your time today | A | Curated reading desk for Results, Second to None, and About. |
| Pull quote | P | Preserve the pause before subscription. |
| Subscribe | A | Clarify what arrives, frequency, and the no-daily-noise promise. |

No article cards, bylines, dates, reading times, or topic filters are invented. Archive interaction is deferred until a real archive exists.

#### Media `/media-inquiries/`

Experience model: press room optimized for speed and relevance.

| Current section | Level | Designed treatment |
| --- | --- | --- |
| Hero and press rail | P/A | Preserve credibility and make the logo rail quieter, legible, and motion-optional. |
| Topic angle ledger | C | Editorial angle builder across approved topic, format, and audience metadata. Output is a copyable or form-prefilled brief. |
| Approved bios | A | Press-kit dossier with clear versions, copy feedback, and downloads. |
| Media assets | A | Honest asset-request manifest describing what can be requested. |
| Media inquiry | A | Press-ready intake that accepts editable angle context and keeps deadlines visible. |

The angle builder does not generate quotes, claims, appearances, credentials, or facts. It recombines only the approved angles already on the page.

### Wave 5: utility routes

#### Privacy `/privacy-policy/`, Terms `/terms/`, Disclaimer `/disclaimer/`, and Accessibility `/accessibility/`

These four routes share a compact reading architecture:

- Compact legal mast with title, purpose, and last-updated date.
- No oversized cinematic hero.
- Desktop on-page contents rail.
- Collapsible contents list on narrow screens.
- Measured document column.
- Clear anchor focus and sticky offsets.
- Related-policy links at the close.
- Accessibility includes a prominent barrier-reporting route.
- No conversion dock and no decorative motion.
- All approved legal copy remains unchanged.

#### 404 `/404.html`

Keep the current voice, then replace scattered recovery links with a four-path route finder:

1. I need a clearer next move.
2. I want to see evidence.
3. I want to understand Nick.
4. I need to reach the team.

Every option is a normal route link. There is no guessed redirect, fake search, personalization, or dock.

#### Internal design-system fixture `/design-system/`

The fixture remains `noindex, nofollow` and becomes the source of truth for:

- Existing type, color, spacing, surface, and control roles.
- All eight section themes.
- Default, hover, focus, selected, disabled, loading, error, and success states.
- Chart and instrument framing.
- Wide, tablet, narrow, reduced-motion, and no-JavaScript states.

The fixture is not a public marketing route and receives no cinematic treatment or dock.

## Accessibility contract

Implementation is incomplete unless the expressive and resilient versions are both usable.

### Semantics

- Every route retains one clear `h1` and logical heading order.
- Landmarks, lists, tables, figures, captions, forms, and native controls are used according to meaning.
- Visual order and DOM reading order remain aligned.
- Charts receive visible titles, descriptions, and accessible equivalents.
- Dynamic status messages use restrained live regions and are not duplicated.

### Keyboard and focus

- Every interactive system is fully operable with keyboard only.
- Focus uses the existing global visible-focus contract.
- Selection is never communicated by color alone.
- Overlays contain focus, close with Escape, and restore focus.
- Sticky navigation does not hide focused targets.
- Touch and pointer targets are at least 44px, with 45px retained for dock controls.

### Motion

- `prefers-reduced-motion: reduce` removes non-essential movement while preserving every state and piece of content.
- Content never begins hidden when JavaScript or observers fail.
- Auto-advancing carousels, looping section animations, and motion-dependent instructions are prohibited.
- The press rail becomes a readable static or wrapped list under reduced motion.

### Contrast and non-color cues

- Text, controls, focus, errors, selected states, chart series, and disabled states meet the existing contrast contract.
- Chart series use labels, shape, position, or pattern in addition to color.

## Responsive design contract

The existing breakpoints and gutters in `foundations.css` remain authoritative.

- Desktop may use split chapters, sticky local navigation, and coordinated evidence views.
- Tablet reduces simultaneous columns and keeps controls comfortably reachable.
- Mobile establishes one clear reading sequence and replaces hover with explicit selection.
- Wide charts become scroll-safe tables, small multiples, or vertically ordered comparisons rather than unreadable miniatures.
- Dense ledgers expose the most important label and value first.
- Sticky elements cannot combine to consume an unreasonable portion of a short viewport.
- Safe-area insets protect fixed controls.
- Orientation changes recalculate instrument and dock geometry.
- No route produces horizontal page overflow at supported narrow widths.

## Performance and media contract

- No framework runtime, hydration, or client router is introduced.
- Signature instrument code loads only on routes that use it.
- Progressive enhancement never blocks primary content rendering.
- Above-the-fold images use responsive AVIF and WebP sources with a normal fallback.
- Image dimensions or aspect ratios prevent layout shift.
- Below-the-fold images remain lazy loaded.
- Mobile must not download a large desktop source when a suitable smaller source exists.
- Motion and charts use CSS, SVG, Canvas only when accessible text remains, or native HTML. Heavy visualization libraries are not introduced.
- Delayed global components must not move existing content after load.
- Console errors and unhandled promise rejections are release blockers.

## Error and fallback handling

### Optional instruments

- Missing configuration renders the complete static content, not an empty shell.
- Invalid URL or session context is ignored.
- A selected item that no longer exists returns to the first valid static state.
- Rapid input cannot create duplicate dialogs, duplicate listeners, or inconsistent selection.

### Forms

- Validation errors retain all entered content.
- Failed network submission leaves the form editable and announces the failure.
- Double submission is prevented while a request is active.
- Success is shown only after a successful response.
- A direct Contact route remains available when a dedicated flow cannot be completed.

### Charts and case widgets

- Missing data does not render zero, a fabricated line, or an empty axis.
- A static evidence statement remains when an interactive view cannot initialize.
- Carousel and accordion state resets safely after back-forward restoration.

## Verification contract

The implementation plan must define executable checks for each new system. The final release requires all of the following:

### Repository and content gates

- `scripts/qa-routes.sh` passes every configured route.
- All 29 public routes resolve with the intended status.
- The design-system fixture remains noindex.
- Old offer routes retain their approved redirects.
- No retired offer name, forbidden em dash, italic treatment, unsupported font, placeholder text, or fabricated content appears.
- `git diff --check` passes.
- Changed JavaScript passes syntax checks.

### Rendered visual checks

- Representative wide desktop at 1440 by 1000.
- Tablet at 768 by 1024.
- Mobile at 390 by 844.
- Narrow mobile near 320 CSS pixels.
- Short-height desktop or landscape mobile for sticky and fixed-control safety.
- No horizontal overflow, clipped controls, covered text, or unexpected layout shift.

### Interaction checks

- Every C system works with pointer, touch, and keyboard.
- Every C system exposes complete static or no-JavaScript content.
- Menu, quick navigation, Strategic Lens, and dock coordination is deterministic.
- Dock route copy, destination, suppression, dismissal, readable-time compaction, resize, and back-forward behavior remain covered by executable tests.
- Contact context only changes emphasis and never removes routes.
- Speaking and Media prefill remains editable.
- Form review, editing, validation, failure, success, and focus behavior work on every flow.
- Case navigation, charts, accordions, carousels, and selectors work without console errors.

### Accessibility checks

- Keyboard-only review of all shared components and each signature system.
- Screen-reader landmark, control-name, selected-state, error, and status review.
- Reduced-motion rendered review.
- Focus visibility on every surface.
- 44px minimum control target verification.
- DOM order matches visual order at desktop and mobile layouts.

### Performance and media checks

- Responsive image candidate selection is verified on representative desktop and mobile widths.
- No new render-blocking third-party dependency is introduced.
- No route performs unnecessary external requests for a local interaction.
- No app-origin console error or warning remains.

## Implementation sequencing constraints

The implementation plan should divide the work into independently reviewable slices in this order:

1. Update the internal fixture and add shared section, instrument, route-context, and accessibility contracts.
2. Refine the global shell: menu utilities, dock mapping, footer, progress rules, and overlay coordination.
3. Implement the core decision journey: Home, Work With Nick, Bottleneck Score, and Contact.
4. Implement the four offer identities and attached application or inquiry flows.
5. Implement the Results hub, shared evidence contract, and each case-specific instrument.
6. Implement About, Speaking, speaking inquiry, Second to None, Insights, and Media.
7. Implement legal, Accessibility, and 404 utility treatments.
8. Run cross-route rendered QA, accessibility QA, content gates, responsive-image checks, and final regression review.

Each slice must preserve a clean no-JavaScript experience and pass route QA before the next slice begins. Shared primitives are introduced only when a concrete approved route uses them.

## Acceptance summary

The design is complete when:

- Every public section is intentionally preserved, refined, recomposed, or assigned a justified signature system.
- The site feels like one brand without making every page the same template.
- Charts and evidence are more legible, honest, source-aware, and responsive.
- Persistent conversion is contextual and never competes with active work.
- Forms feel private, proportionate, and recoverable.
- About remains human, case studies remain distinctive, and unreleased content remains honest.
- Legal and utility routes are easier to read and navigate.
- The full experience works across desktop, mobile, keyboard, reduced motion, and no JavaScript.
- No foundational typography, approved claim, or owner ruling is accidentally weakened.

There are no unresolved design questions in this specification. Pixel-level decisions that do not alter the approved hierarchy, behavior, content, or accessibility contract may be resolved during implementation and reviewed in rendered slices.
