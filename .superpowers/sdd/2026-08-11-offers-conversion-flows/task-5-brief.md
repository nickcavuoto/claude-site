# Task 5 brief - Unified private application and inquiry form system

## Ownership

- Create `assets/css/forms.css` as the shared visual and responsive contract for these two long-form task routes.
- Modify `assets/js/form-stepper.js` as the shared controller for Private Advisory, Fractional Executive, and the existing Speaking Inquiry compatibility path. The new validation, review, reset, native-fallback, and PII-safe event contract applies only to Private and Fractional; Speaking keeps its current visible controller behavior through an explicit compatibility initializer.
- Modify `private-advisory-application/index.html`.
- Modify `fractional-executive-inquiry/index.html`.
- `speaking-inquiry/index.html` is outside Task 5 ownership and must not be modified under any condition in this scope. Protect its current four-step markup and normal-JavaScript behavior through executable compatibility coverage against the production controller. If compatibility cannot be preserved without changing that file, stop Task 5 as `BLOCKED` and request a parent-approved scope revision. This brief grants no authority to edit Speaking.
- Extend `scripts/qa-offers-forms.mjs` without weakening, deleting, replacing, or renaming the 60 approved offer-family categories inherited from Tasks 1 through 4.
- Create `.superpowers/sdd/2026-08-11-offers-conversion-flows/task-5-report.md` and update the Offers progress ledger after implementation.
- Retain exactly one `qa-offers-forms.mjs` invocation in `scripts/qa-routes.sh`. Task 6 owns final route-harness integration cleanup and the design-system form specimen. Do not edit either for Task 5 unless a narrowly reproduced existing wiring conflict prevents the focused gate from running.
- Do not change `assets/js/route-context.js`, `assets/js/conversion-dock.js`, `assets/js/enhance.js`, `assets/css/foundations.css`, `assets/css/section-patterns.css`, `assets/css/instruments.css`, `assets/css/cine-hero.css`, `design-system/index.html`, `speaking-inquiry/index.html`, the offer pages, other forms, other routes, metadata meaning, schema, claims, destinations, or shared shell behavior.
- You are not alone in the codebase. Preserve every approved Foundation, Core Journey, Private Advisory, Fractional Executive, Emergency Room, and Shoulder to Shoulder change. Never revert edits you do not own.

## Authority and preservation baseline

Preserve both routes as focused task pages. Keep each exact mini header, brand link, route-specific back link, cinematic hero, desktop and mobile hero media, masthead, H1, lede, hero CTA and `#form` destination, eyebrow, metadata, canonical, robots state, shell, complete site footer, privacy destination, and script relationship. Keep exactly one H1 and one semantic footer per route. Keep both routes free of Menu, Quick Navigation, Strategic Lens entry points, scroll-progress hairlines, and conversion docks.

Preserve PP Neue Montreal and Anton only. Preserve every current type role and its current 300, 400, or 500 weight. `forms.css` may improve spacing, hierarchy, grouping, borders, state emphasis, responsive layout, and focus/error treatment, but it must not introduce a font, a weight, italics, a new palette value, a foundation override, or route-local `font-style: italic`.

Preserve every authored form contract and public sentence unless this brief explicitly describes a structural enhancement:

- exact form names, POST methods, Netlify discovery attributes, hidden `form-name` controls, honeypots, IDs, names, elements, input types, required states, autocomplete attributes, textarea rows, range bounds/default, option values and labels, group legends, field labels, required/optional annotations, step legends, review heading, privacy statement and link, failure copy, success copy and route-back link;
- exact five-step Private Advisory and four-step Fractional Executive architecture;
- exact `Continue`, `Back`, `Submit application`, and `Submit inquiry` interface labels in their appropriate native or enhanced states;
- exact hero and page shell content; and
- existing field order in the DOM and in serialized submissions.

Do not soften, strengthen, summarize, rename, reorder, infer, or remove a question. Do not add a qualification score, calculated fit result, pricing guidance, revenue interpretation, budget recommendation, availability statement, response-time promise, testimonial, dashboard, chart, KPI, progress percentage, or new offer claim.

## Audit findings and authoritative conflict resolution

The implementation must resolve these current conflicts:

1. **Sensitive default persistence is not approved.** The current controller writes every non-hidden answer to `sessionStorage` on input and navigation and restores it on load. That contradicts the approved privacy default. Both production forms must author `data-persist="none"`; initialization, input, Continue, Back, review editing, invalid states, failure, retry, success, pagehide, and pageshow must make zero storage reads or writes for these routes.
2. **Active-page retention is not persistence.** The parent specification's statement that Back and forward navigation preserve answers means the stepper's own Back and Continue/Edit controls retain values already held in the live DOM while the same document remains active. It does not authorize localStorage, default sessionStorage, cookies, IndexedDB, URL/query/hash data, history state, reload restoration, cross-tab restoration, or a guarantee after route navigation. Browser history must remain untouched.
3. **Session persistence remains explicit and dormant.** The shared module may enter session persistence only when `form.getAttribute('data-persist') === 'session'`. Neither production form may use that value. Any future use requires a separate privacy review; Task 5 does not demonstrate or authorize persistence of either production manifest. No visitor-provided value from these two forms may exist outside the live form controls, the local review DOM, or the one encoded POST body in flight.
4. **The current Private/Fractional blocked-module fallback is incomplete.** Today `[data-fnav]` is author-hidden and the only native submit control is inside `noscript`; when JavaScript runs but `form-stepper.js` is blocked or throws, all questions appear but no submit control does. On the two owned form pages, replace that arrangement with one always-authored, visible, real `type="submit"` fallback control. The controller may convert it to step navigation only after the complete durable contract validates. No `noscript`-only submit dependency may remain on Private/Fractional. Speaking's same baseline limitation is explicitly deferred under item 13.
5. **Current initialization is not fail-open.** The module validates too few hooks, mutates state immediately, and assumes the remaining controls exist. Validate the entire durable contract before any step is hidden, any native submit type/label is changed, or any navigation listener owns behavior. Missing, duplicate, malformed, or unsupported markup leaves the complete native form unchanged and usable.
6. **Current review construction uses HTML-writing APIs.** `innerHTML` is unnecessary for the review and empty states. Build every review node, error item, and state label through `createElement`, `appendChild`, `removeChild`, `replaceChildren`, `setAttribute`, and `textContent` only. Never parse visitor input as HTML.
7. **Current validation lacks a usable overview.** `reportValidity()` on only the first invalid control does not give a long-form visitor a linked understanding of what remains. Add one global, linked, accessible error summary plus specific field errors without including any entered value.
8. **Current success leaves PII in hidden DOM.** Hiding the form and clearing storage is insufficient. A confirmed success must call `form.reset()` exactly once, restore the range output, clear review/error DOM, and leave the hidden Netlify identity intact before the success receipt is revealed and focused.
9. **Netlify discovery attributes are source-only.** `data-netlify` and `netlify-honeypot` must remain in authored HTML for deployment discovery, but Netlify may strip them from served HTML. Runtime initialization and behavior may not require, query, recreate, or branch on either attribute. A post-Netlify transformed fixture must remove only those two attributes and pass the full real-module matrix.
10. **The parent spec uses `Primary constraint` as shorthand.** The approved Offers plan and current visible legend say `The primary constraint`. Preserve the exact visible current legend. Use `Review and submit` only as the structural progress title for the final step; retain the exact visible H2 `Review your answers`.
11. **The large first steps are a layout problem, not permission to change the manifest.** At 390 by 844, Private Step 1 is about 1,090px tall with 10 controls and Fractional Step 1 is about 1,111px tall with 11 controls. Improve scanability through editorial subgroups, desktop pairing of short fields, clear spacing, and responsive controls. Do not add steps, remove fields, compress touch targets, or use a sticky local navigation bar that consumes a short viewport.
12. **These routes intentionally have no dock.** RouteContext already resolves both as `{ family: 'task', progress: false, dock: null }`. Do not add `data-dock-protect`, a route entry, a progress hairline, a form-local sticky dock, or changes to dock code. At every rendered viewport, assert that no conversion dock or progress hairline exists.
13. **`form-stepper.js` has a third production consumer.** `speaking-inquiry/index.html` currently depends on the shared module for its normal-JavaScript four-step flow, per-step native validation, review/Edit behavior, exact enhanced POST, failure retention, and success receipt. A two-form-only initializer would silently break that route. Task 5 must preserve Speaking through a named compatibility path and exact field-manifest regression fixture while making its absent `data-persist` attribute resolve to the new default of no persistence. The Speaking markup, inline CSS, step architecture, and current baseline blocked-module limitation are not migrated in this task. A later Public Identity task owns its native-submit fail-open migration.

## Design outcome

Create one calm, private, editorial form system that makes two substantial conversations feel deliberate instead of mechanically long:

1. **Preserved cinematic opening:** retain the full current hero and focused mini header. The page should move cleanly from the emotional framing into a quieter working surface without a competing dashboard or animated product UI.
2. **Editorial form frame:** place progress, current step title, global error summary, question groups, and navigation in one coherent `.nc-form` system. Use restrained rules, spacing, and tonal surfaces rather than placing every question in an individual card.
3. **Legible enhanced progress:** after successful initialization, show the real step name and `Step n of N`. On wide screens, a compact ordered step list may expose all step names; on narrow or landscape screens, use the current step name and count without horizontal scrolling. Current/completed meaning must be text- and shape-supported, never color-only. Before initialization, the entire progress/current/completion surface remains author-hidden so a native long form never misleadingly announces Step 1. Do not show a completion percentage or estimate.
4. **Question chapters:** within each approved step, use small semantic subgroup headings to reduce cognitive load. These headings organize existing fields only and add no claim.
5. **Context at sensitive decision points:** use native `details` disclosures labeled exactly `Why this question` only at the approved revenue, authority, budget, information-sharing, and personal-meaning questions listed below. The disclosure copy explains form context without judging an answer or promising a result.
6. **Review as an editorial proofread:** group answers by step, use the exact visible field labels, show selected option labels instead of raw serialized values, preserve line breaks in long responses, and provide one `Edit <step name>` control per answer group. Do not truncate, score, or reinterpret answers.
7. **Quiet state transitions:** busy, failure, retry, and success are explicit, focused, and resilient. Motion is limited to optional short opacity/position transitions and is completely removed under reduced motion. No state depends on animation completion.

Do not solve the forms with a multi-column dashboard, glass panels, floating widgets, assistant/chat UI, floating submit dock, gamified progress, accordion-hidden required questions, or a repeated stack of identical cards.

## Exact shared markup contract

Each production form must expose exactly one durable controller surface:

```html
<form
  name="..."
  method="POST"
  data-netlify="true"
  netlify-honeypot="bot-field"
  data-stepper
  data-persist="none"
  class="nc-form"
  aria-busy="false">
```

The exact form `name`, hidden `form-name`, and field manifests differ by route and are pinned below. Do not add `action`, `enctype`, `target`, `novalidate`, or `autocomplete="off"` to the form.

Required structural hooks, each exactly once unless stated otherwise:

- `[data-stepper-progress] hidden` containing the enhanced current-step name and any ordered current/completed affordances;
- `[data-counter] hidden` inside the otherwise visible nav shell;
- the exact route step count of `[data-step]`, with stable `data-step-id` and `data-step-title` values;
- one global `[data-error-summary] hidden tabindex="-1" role="alert" aria-labelledby="..."` before the step collection;
- one `[data-review]` final step and one `[data-review-list]` inside it;
- one `[data-error] hidden tabindex="-1" role="alert"` containing the exact current failure copy;
- one `[data-success] hidden tabindex="-1" role="status"` outside the form, containing the exact current success copy and back link;
- one always-authored `[data-fnav]` that is visible before enhancement;
- one `[data-back]` real button, author-hidden before enhancement;
- one `[data-next]` real `type="submit"` native fallback control;
- one dedicated `[data-next-label]` child inside `[data-next]`, initialized to the exact route submit label; and
- the existing `data-submit-label="Submit application"` or `data-submit-label="Submit inquiry"` attribute retained as immutable route configuration.

The author fallback button text is `Submit application` or `Submit inquiry`, not `Continue`. The nav shell and native submit are visible in authored HTML; the progress surface, current-step label, completion states, counter, and Back button are author-hidden. Only after successful atomic initialization may the controller set `[data-next].type = 'button'`, reveal the progress/counter/back system as appropriate, change `[data-next-label].textContent` to `Continue`, and hide inactive steps. When the review step becomes active, the same label child returns to the exact submit label. Never replace the whole button text, clone the button, or use an HTML-writing API.

Author HTML and `forms.css` must leave all steps, review/privacy content, and native submit semantics understandable without JavaScript. Failure and success receipts plus every enhanced progress/current/completion affordance begin hidden. The visible nav shell contains the visible native submit but no visible Step 1 counter. The controller owns inactive-step and progress visibility only after it commits `data-stepper-ready="true"`.

## Exact Private Advisory structure and manifest

Form identity is `private-advisory-application`. Keep `method="POST"`, hidden `name="form-name" value="private-advisory-application"`, and the current visually hidden `bot-field` honeypot with `tabindex="-1" autocomplete="off"`.

The exact step architecture is:

1. `you-business` / `You and the business`
2. `current-state` / `Current state`
3. `primary-constraint` / `The primary constraint`
4. `readiness` / `Readiness`
5. `review-submit` / structural title `Review and submit`, with visible H2 `Review your answers`

Permitted structural subgroup labels, in DOM order:

- Step 1: `Your details`, `Business profile`, `Business context`.
- Step 2: no additional heading is needed; the three questions already form one current-state chapter.
- Step 3: `Constraint`, `Desired result`, `Decision delayed`.
- Step 4: `Decision environment`, `Working readiness`, `Support sought`, `Fit context`.

Subgroup headings are not form labels and must not detach a control from its existing label or legend.

### Private manifest, Steps 1 through 3

| Step | Element | ID | Name | Type / attributes | Required | Exact visible label or legend | Exact options / default |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | input | `paa-name` | `name` | text, autocomplete `name` | yes | `Full name (required)` | empty |
| 1 | input | `paa-email` | `email` | email, autocomplete `email` | yes | `Email (required)` | empty |
| 1 | input | `paa-phone` | `phone` | tel, autocomplete `tel` | no | `Mobile number (optional)` | empty |
| 1 | input | `paa-business` | `business` | text, autocomplete `organization` | yes | `Business name (required)` | empty |
| 1 | input | `paa-website` | `website` | url, autocomplete `url` | no | `Website (optional)` | empty |
| 1 | input | `paa-location` | `location` | text | no | `Location (optional)` | empty |
| 1 | textarea | `paa-what_you_sell` | `what_you_sell` | rows `4` | yes | `What does the company sell, and to whom? (required)` | empty |
| 1 | select | `paa-revenue` | `revenue` | select-one | no | `Approximate revenue, last 12 months (optional)` | selected empty `Select…`; `Below $250,000`; `$250,000–$999,999`; `$1M–$2.49M`; `$2.5M–$4.99M`; `$5M–$9.99M`; `$10M+` |
| 1 | input | `paa-team_size` | `team_size` | text | no | `Team size (optional)` | empty |
| 1 | input | `paa-years` | `years` | text | no | `Years in operation (optional)` | empty |
| 2 | textarea | `paa-working_well` | `working_well` | rows `5` | no | `What is working well right now? (optional)` | empty |
| 2 | textarea | `paa-should_be_better` | `should_be_better` | rows `5` | no | `What should be working better than it is? (optional)` | empty |
| 2 | textarea | `paa-depends_on_you` | `depends_on_you` | rows `5` | no | `What still depends too heavily on you? (optional)` | empty |
| 3 | textarea | `paa-top_problems` | `top_problems` | rows `5` | yes | `The three most important problems or opportunities in the business (required)` | empty |
| 3 | textarea | `paa-core_constraint` | `core_constraint` | rows `5` | no | `Which one do you believe is affecting everything else? (optional)` | empty |
| 3 | textarea | `paa-already_tried` | `already_tried` | rows `5` | no | `What have you already tried? (optional)` | empty |
| 3 | textarea | `paa-12mo_result` | `12mo_result` | rows `5` | no | `What result do you want in the next 12 months? (optional)` | empty |
| 3 | textarea | `paa-personal_meaning` | `personal_meaning` | rows `5` | no | `What would that make possible personally? (optional)` | empty |
| 3 | textarea | `paa-delayed_decision` | `delayed_decision` | rows `5` | no | `What decision have you delayed? (optional)` | empty |

### Private manifest, Step 4

| Element | ID | Name | Type / attributes | Required | Exact visible label | Exact value / default |
| --- | --- | --- | --- | --- | --- | --- |
| input | `paa-other_decision_makers` | `other_decision_makers` | text | no | `Who else is involved in major business decisions? (optional)` | empty |
| radio | `paa-share_financials-0` | `share_financials` | radio | no | `Yes` under exact information-sharing legend | `yes` |
| radio | `paa-share_financials-1` | `share_financials` | radio | no | `I need to understand the boundaries first` under exact information-sharing legend | `boundaries` |
| radio | `paa-share_financials-2` | `share_financials` | radio | no | `No` under exact information-sharing legend | `no` |
| select | `paa-pace` | `pace` | select-one | no | `How quickly do you act once a decision becomes clear? (optional)` | selected empty `Select…`; `Immediately`; `Within a few days`; `I usually need accountability`; `I often delay even when I know what to do` |
| input | `paa-openness` | `openness` | range, min `1`, max `10`, value `7` | no | `How open are you to changing your own role, behavior, or priorities if they are affecting the company? (1–10) (optional)` | `7`; paired output remains `for="paa-openness" aria-live="polite"` and begins `7` |
| checkbox | `paa-support-0` | `support_strategy` | checkbox | no | `Strategic advice` | `yes` |
| checkbox | `paa-support-1` | `support_revenue` | checkbox | no | `Revenue & profit growth` | `yes` |
| checkbox | `paa-support-2` | `support_marketing` | checkbox | no | `Marketing & sales` | `yes` |
| checkbox | `paa-support-3` | `support_team` | checkbox | no | `Team & leadership` | `yes` |
| checkbox | `paa-support-4` | `support_systems` | checkbox | no | `Systems & owner dependence` | `yes` |
| checkbox | `paa-support-5` | `support_ai` | checkbox | no | `AI & operational leverage` | `yes` |
| textarea | `paa-prior_experience` | `prior_experience` | rows `5` | no | `Have you worked with a coach, advisor, consultant, or agency before? What worked, what disappointed you? (optional)` | empty |
| radio | `paa-ready_to_invest-0` | `ready_to_invest` | radio | no | `Yes` under exact investment legend | `yes` |
| radio | `paa-ready_to_invest-1` | `ready_to_invest` | radio | no | `Possibly, I need details` under exact investment legend | `details` |
| radio | `paa-ready_to_invest-2` | `ready_to_invest` | radio | no | `No` under exact investment legend | `no` |
| textarea | `paa-why_nick` | `why_nick` | rows `5` | no | `Why do you believe Nick is the right advisor for this season? (optional)` | empty |
| input | `paa-how_heard` | `how_heard` | text | no | `How did you hear about Nick? (optional)` | empty |
| textarea | `paa-anything_else` | `anything_else` | rows `5` | no | `Anything else Nick should know? (optional)` | empty |

The information-sharing legend remains exactly `Are you willing to share the financial and operational information required to make good decisions? (optional)`. The support legend remains exactly `What kind of support are you looking for? (optional)`. The investment legend remains exactly `Are you prepared to invest in an ongoing advisory relationship if the fit and value are clear? (optional)`.

Private review privacy copy remains exactly: `By submitting, you confirm the information is accurate. It goes directly to Nick’s team, is used only to evaluate fit, and is handled per the privacy policy.` The words `privacy policy` remain the existing `/privacy-policy/` link.

Private failure copy remains exactly: `Your submission did not send. Everything you entered is still here. Please try again.`

Private success remains exactly:

- H2 `Application received.`
- `Nick’s team reads every application personally. You hear back either way, whether the answer is a conversation, a better-fitting path, or an honest no.`
- existing `Back to Private 1:1 Advisory` link to `/private-advisory/`.

## Exact Fractional Executive structure and manifest

Form identity is `fractional-executive-inquiry`. Keep `method="POST"`, hidden `name="form-name" value="fractional-executive-inquiry"`, and the current visually hidden `bot-field` honeypot with `tabindex="-1" autocomplete="off"`.

The exact step architecture is:

1. `company-sponsor` / `Company and executive sponsor`
2. `outcome-obstacle` / `The outcome and the obstacle`
3. `scope-authority-timing` / `Scope, authority, and timing`
4. `review-submit` / structural title `Review and submit`, with visible H2 `Review your answers`

Permitted structural subgroup labels, in DOM order:

- Step 1: `Your details`, `Company profile`, `Executive sponsor`.
- Step 2: `Outcome`, `Functions and role`.
- Step 3: `Mandate`, `Timing and resources`, `Success and context`.

### Fractional manifest, Steps 1 and 2

| Step | Element | ID | Name | Type / attributes | Required | Exact visible label or legend | Exact options / default |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | input | `fei-name` | `name` | text, autocomplete `name` | yes | `Name (required)` | empty |
| 1 | input | `fei-title` | `title` | text | no | `Title (optional)` | empty |
| 1 | input | `fei-company` | `company` | text, autocomplete `organization` | yes | `Company (required)` | empty |
| 1 | input | `fei-email` | `email` | email, autocomplete `email` | yes | `Email (required)` | empty |
| 1 | input | `fei-phone` | `phone` | tel, autocomplete `tel` | no | `Phone (optional)` | empty |
| 1 | input | `fei-website` | `website` | url, autocomplete `url` | no | `Website (optional)` | empty |
| 1 | input | `fei-location` | `location` | text | no | `Company location (optional)` | empty |
| 1 | select | `fei-revenue` | `revenue` | select-one | no | `Approximate annual revenue (optional)` | selected empty `Select…`; `Under $1M`; `$1M–$3M`; `$3M–$10M`; `$10M–$25M`; `$25M+` |
| 1 | input | `fei-employees` | `employees` | text | no | `Approximate number of employees (optional)` | empty |
| 1 | select | `fei-ownership` | `ownership` | select-one | no | `Ownership structure (optional)` | selected empty `Select…`; `Privately held`; `Owner-led`; `Private-equity backed`; `Family-owned`; `Public company`; `Other` |
| 1 | input | `fei-sponsor` | `sponsor` | text | no | `Who is the executive sponsor? (optional)` | empty |
| 2 | textarea | `fei-outcome_needed` | `outcome_needed` | rows `5` | yes | `What outcome does the company need? (required)` | empty |
| 2 | textarea | `fei-why_not_now` | `why_not_now` | rows `5` | no | `Why is that outcome not happening now? (optional)` | empty |
| 2 | checkbox | `fei-functions-0` | `fn_revenue` | checkbox | no | `Revenue` under exact functions legend | `yes` |
| 2 | checkbox | `fei-functions-1` | `fn_marketing` | checkbox | no | `Marketing` under exact functions legend | `yes` |
| 2 | checkbox | `fei-functions-2` | `fn_sales` | checkbox | no | `Sales` under exact functions legend | `yes` |
| 2 | checkbox | `fei-functions-3` | `fn_ai` | checkbox | no | `AI / technology` under exact functions legend | `yes` |
| 2 | checkbox | `fei-functions-4` | `fn_ops` | checkbox | no | `Operations` under exact functions legend | `yes` |
| 2 | checkbox | `fei-functions-5` | `fn_leadership` | checkbox | no | `Leadership` under exact functions legend | `yes` |
| 2 | select | `fei-role_type` | `role_type` | select-one | no | `What kind of role are you considering? (optional)` | selected empty `Select…`; `Fractional CMO`; `Fractional revenue executive`; `AI implementation lead`; `Strategic initiative owner`; `Executive bridge during a search`; `Unsure` |

The functions legend remains exactly `Which functions are involved? (optional)`.

### Fractional manifest, Step 3

| Element | ID | Name | Type / attributes | Required | Exact visible label | Default |
| --- | --- | --- | --- | --- | --- | --- |
| textarea | `fei-authority` | `authority` | rows `3` | no | `What authority would the role hold? (optional)` | empty |
| textarea | `fei-internal_resources` | `internal_resources` | rows `3` | no | `What internal team and resources are available? (optional)` | empty |
| input | `fei-start_date` | `start_date` | date | no | `Desired start date (optional)` | empty |
| input | `fei-length` | `length` | text | no | `Expected engagement length (optional)` | empty |
| input | `fei-budget` | `budget` | text | no | `Budget range (optional)` | empty |
| textarea | `fei-success_definition` | `success_definition` | rows `3` | no | `What would success look like in measurable terms? (optional)` | empty |
| textarea | `fei-cost_of_delay` | `cost_of_delay` | rows `3` | no | `What happens if the initiative remains unresolved? (optional)` | empty |
| input | `fei-how_heard` | `how_heard` | text | no | `How did you hear about Nick? (optional)` | empty |
| textarea | `fei-additional_context` | `additional_context` | rows `3` | no | `Additional context (optional)` | empty |

Fractional review privacy copy remains exactly: `By submitting, you confirm the information is accurate. It goes directly to Nick’s team, is used only to evaluate fit, and is handled per the privacy policy.` The words `privacy policy` remain the existing `/privacy-policy/` link.

Fractional failure copy remains exactly: `Your submission did not send. Everything you entered is still here. Please try again.`

Fractional success remains exactly:

- H2 `Inquiry received.`
- `Nick’s team reviews every inquiry personally. You hear back either way. If the fit is real, the next step is a direct executive conversation about scope and shape.`
- existing `Back to Fractional Executive` link to `/fractional-executive/`.

## Speaking Inquiry compatibility path

`form-stepper.js` must use an explicit form-mode registry, not a two-name hard limit. Supported modes are:

```js
{
  'private-advisory-application': 'task5-private',
  'fractional-executive-inquiry': 'task5-fractional',
  'speaking-inquiry': 'speaking-compat'
}
```

Unknown `form[data-stepper]` names remain untouched. The compatibility path is required because `speaking-inquiry/index.html` is a current production consumer, but Task 5 does not opt that page into `forms.css` or any new Private/Fractional markup contract.

Update the production module's header comments to describe all three supported modes and no-persistence default accurately. Remove the current claim that sessionStorage persistence is restored by default.

Pin the existing Speaking source at audited SHA-256 `a4560aee4aaa30f72cb26ddf61d4c34479d27808217cf32f49a86371e2ec2216`. Task 5's scoped diff must leave that file byte-for-byte unchanged. Its identity is `form[name="speaking-inquiry"]`, `method="POST"`, authored Netlify discovery attributes, hidden `form-name=speaking-inquiry`, current honeypot, four `[data-step]` nodes, current review/failure/success/nav hooks, and submit label `Submit speaking inquiry`.

The exact current step titles are:

1. `Organizer and event`
2. `Audience, format, and outcome`
3. `Budget, production, and travel`
4. visible review H2 `Review your answers`

The Speaking compatibility manifest is immutable in Task 5:

| Step | Element | ID | Name | Type / attributes | Required | Exact visible label | Exact options / default |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | input | `spk-name` | `name` | text, autocomplete `name` | yes | `Name (required)` | empty |
| 1 | input | `spk-organization` | `organization` | text, autocomplete `organization` | yes | `Organization (required)` | empty |
| 1 | input | `spk-role` | `role` | text | no | `Role (optional)` | empty |
| 1 | input | `spk-email` | `email` | email, autocomplete `email` | yes | `Email (required)` | empty |
| 1 | input | `spk-phone` | `phone` | tel, autocomplete `tel` | no | `Phone (optional)` | empty |
| 1 | input | `spk-event_name` | `event_name` | text | no | `Event name (optional)` | empty |
| 1 | input | `spk-event_date` | `event_date` | date | no | `Event date (optional)` | empty |
| 1 | input | `spk-event_location` | `event_location` | text | no | `Location / virtual (optional)` | empty |
| 2 | input | `spk-audience_size` | `audience_size` | text | no | `Estimated audience size (optional)` | empty |
| 2 | textarea | `spk-audience_description` | `audience_description` | rows `3` | no | `Describe the audience (optional)` | empty |
| 2 | select | `spk-format` | `format` | select-one | no | `Desired format (optional)` | selected empty `Select…`; `Keynote`; `Workshop`; `Executive session`; `Fireside conversation`; `Panel`; `Event host / emcee`; `Live podcast recording`; `Other` |
| 2 | input | `spk-topic` | `topic` | text | no | `Topic of interest (optional)` | empty |
| 2 | textarea | `spk-desired_outcome` | `desired_outcome` | rows `3` | no | `What should the audience think, feel, or do afterward? (optional)` | empty |
| 2 | input | `spk-length` | `length` | text | no | `Desired length (optional)` | empty |
| 3 | input | `spk-budget` | `budget` | text | no | `Budget range (optional)` | empty |
| 3 | textarea | `spk-travel_production` | `travel_production` | rows `3` | no | `Travel and production details (optional)` | empty |
| 3 | input | `spk-links` | `links` | url, autocomplete `url` | no | `Links to the event or prior programs (optional)` | empty |
| 3 | input | `spk-how_heard` | `how_heard` | text | no | `How did you hear about Nick? (optional)` | empty |
| 3 | textarea | `spk-additional_context` | `additional_context` | rows `3` | no | `Additional context (optional)` | empty |

Normal JavaScript Speaking behavior must remain submittable and visibly equivalent:

- after its own complete pre-mutation validation, show Step 1, reveal the existing nav/counter, keep current `Step n of 4`, Back, Continue, and final `Submit speaking inquiry` behavior, and retain answers in the live DOM while stepping;
- validate the active step with the current native `checkValidity()` / first-invalid `reportValidity()` behavior; do not require or generate the new Private/Fractional error-summary markup;
- build the current review with safe DOM APIs and `textContent`, without changing current visible labels or answer mapping: create a group only for a question step that has an entered/submitted value, keep `Edit` visible with accessible name `Edit <step title>`, and show `Nothing entered yet.` only when no group exists;
- on valid final submit, use the same exact enhanced `/` URL-encoded POST required below, prevent duplicates, retain values on failure, show/focus the exact current failure receipt, and show/focus the exact current success receipt only after 2xx;
- preserve the current success behavior rather than applying the new Private/Fractional reset/event contract: the compatibility path may hide the form after confirmed success without adding a Task 5 receipt, field reset, error summary, or experience event; and
- default persistence to none because the absent `data-persist` attribute is not exactly `session`. Across normal navigation, validation, review, failure, retry, and success, Speaking makes zero storage calls.

Preserve its exact privacy sentence/link, failure sentence, and current success receipt:

- privacy: `By submitting, you confirm the information is accurate. It goes directly to Nick’s team, is used only to evaluate fit, and is handled per the privacy policy.`, with the existing `/privacy-policy/` link;
- failure: `Your submission did not send. Everything you entered is still here. Please try again.`; and
- success: H2 `Inquiry received.`, body `Nick’s team reviews every speaking inquiry personally and replies either way, with availability, fit, and next steps when the room is right.`, and `Back to Speaking` linking to `/speaking/`.

Speaking compatibility does not require `[data-stepper-progress]`, `data-step-id`, `data-step-title`, `data-persist="none"`, `[data-error-summary]`, `[data-next-label]`, `.nc-form`, `forms.css`, Task 5 subgroup/help markup, or Task 5 events. Its existing `[data-next]` has no label child, so the compatibility controller may update the button's own `textContent`; it still may not use `innerHTML`, `outerHTML`, or `insertAdjacentHTML`.

With JavaScript fully disabled, the current Speaking `noscript` submit remains its native baseline. With JavaScript enabled but `form-stepper.js` blocked, or with a missing required compatibility capability, its current authored limitation remains: questions are visible, nav is hidden, and no active submit control is available. Task 5 must neither worsen nor claim to fix that limitation. A compatibility initialization failure must leave the authored Speaking DOM byte-for-byte unchanged rather than partially hiding steps.

Regression coverage must execute the real production module against the current authored Speaking form and a post-Netlify clone with only `data-netlify` and `netlify-honeypot` removed. It must pin the complete 19-control manifest, exact metadata/copy/hooks, four-step navigation, required validation, review/Edit, exact request, failure/retry, 2xx-only success, zero storage calls, zero Task 5 experience events, and unchanged DOM for failed compatibility initialization. The pinned hash, no-edit rule, and ownership boundary are absolute. If the shared controller cannot preserve this compatibility without modifying Speaking, make no Speaking change, stop implementation as `BLOCKED`, record the reproduced incompatibility, and request a parent-approved scope revision.

## Approved `Why this question` disclosures

Use a native `<details class="nc-form-help">` with a `<summary>Why this question</summary>` and one paragraph. It must remain keyboard-operable and understandable without the controller. Do not add a disclosure anywhere else.

Exact approved placements and copy:

| Route / field | Exact explanation |
| --- | --- |
| Private `paa-revenue` | `Used to understand the business context behind your answers.` |
| Private `paa-personal_meaning` | `Used to understand why the result named above matters to you.` |
| Private `share_financials` group | `Used to understand whether the working relationship can include the information named in this question.` |
| Fractional `fei-revenue` | `Used to understand the company context behind your answers.` |
| Fractional `fei-authority` | `Used to understand the decision rights available inside the proposed mandate.` |
| Fractional `fei-budget` | `Used to understand the resources available for the proposed scope.` |

These explanations are context labels, not eligibility rules or service promises. Do not add help beside investment readiness, internal resources, success definition, cost of delay, sponsor, openness, or any other field. Do not infer a preferred revenue, authority, budget, willingness, or personal motivation.

## Shared `forms.css` contract

Create `assets/css/forms.css` and load it exactly once on both routes after `cine-hero.css` and before the route's inline `<style>`. Keep `foundations.css`, `section-patterns.css`, and `instruments.css` in their existing required order. The inline layer may retain only route shell, mini-header, cinematic spacing, and genuinely route-specific declarations. Move duplicated form styling to the shared file; do not leave duplicate `.fstep`, `.frow`, `.field`, `.group`, `.optrow`, `.fnav`, `.ferror`, `.fsuccess`, review, or form-button rules inline.

The shared file must include and visibly exercise:

- `.nc-form`, `.nc-form-progress`, `.nc-form-step`, `.nc-form-help`, `.nc-form-error-summary`, `.nc-form-field-error`, `.nc-form-group`, `.nc-form-grid`, `.rev-group`, `.rev-edit`, `.nc-form-busy`, and `.nc-form-success`;
- token-only colors, borders, radii, shadows, spacing, and focus treatments from the current foundation contract;
- current form heading, legend, label, field, option, button, review, privacy, error, and success type families and weights;
- a 44px minimum target for every input, select, range thumb interaction area, option row, `summary`, review Edit control, Back control, and Continue/Submit control;
- persistent visible labels, obvious required/optional text, and a visible focus ring at least as clear as the global focus contract;
- `textarea { resize: vertical; }` with the current effective 120px minimum; no horizontal resize;
- an error state that combines text, border/shape, `aria-invalid`, and a nearby linked error message rather than color alone;
- a busy state that does not visually erase the form or make content appear submitted before confirmation;
- a review grid whose values use `white-space: pre-wrap` and `overflow-wrap: anywhere`, with no ellipsis, line clamp, fixed height, or clipped overflow;
- `hidden` remaining authoritative, including success, failure, inactive steps, Back, and optional progress details;
- authored `[data-stepper-progress]`, current/completed state, and `[data-counter]` remaining hidden until the ready-state controller explicitly reveals them;
- single-column DOM/visual order below 48rem and a two-column short-field grid only where both labels and controls remain comfortably readable above that boundary;
- full-width textareas, fieldsets, help disclosures, error summary, review groups, and navigation when a two-column grid is active;
- buttons that wrap without overlap at 320 by 568 and 844 by 390;
- no sticky or fixed form component at any viewport; and
- a `prefers-reduced-motion: reduce` rule that removes form transitions and smooth scrolling without changing content or focus behavior.

Do not change the `.shell` maximum width, hero composition, mini-header, or footer composition. Do not allow a route-local `.shell` rule to override shared footer layout. Preserve exact form control order when short fields pair visually: DOM order remains row-major and matches what a sighted keyboard visitor sees.

## Atomic progressive-enhancement contract

### Capability profiles before mutation

Structural hooks alone are insufficient. The controller must select the form mode, validate that mode's complete markup contract, and validate every platform capability that any reachable enhanced path for that mode will use before attaching a listener or changing `hidden`, `type`, text, classes, attributes, focus, or scroll.

The Private/Fractional Task 5 capability profile must verify support for:

- `form.requestSubmit`, `form.reset`, `form.addEventListener`, and `form.removeEventListener`;
- `querySelector`, `querySelectorAll`, `closest`, `getAttribute`, `setAttribute`, `removeAttribute`, `hasAttribute`, and `classList.add`/`classList.remove` on the validated nodes;
- `checkValidity` on every visible form control;
- `focus` on step headings, controls, summary, failure, and success targets;
- `getBoundingClientRect` on the form/focus targets and `window.scrollTo` for the specified fixed-header clearance;
- `document.createElement`, `appendChild`, `removeChild`, `replaceChildren`, and `textContent` for safe error/review construction;
- callable `fetch`, constructible `FormData`, and constructible `URLSearchParams` for the one permitted request;
- constructible `CustomEvent`, callable `window.dispatchEvent`, and a readable string `window.location.pathname` for the Task 5 experience contract; and
- the state properties the controller mutates or reads on validated nodes: `hidden`, `type`, `disabled`, `value`, `checked`, `name`, `elements`, and `textContent`.

Capability detection is read-only. Do not construct `FormData`/`URLSearchParams` with visitor data, dispatch a probe event, call `fetch`, focus, scroll, reset, submit, or mutate the DOM during detection. Existence/callability checks happen before commit; an exception from a capability that passed detection but later fails during actual use follows the specified rollback or submit-failure path.

The Speaking compatibility profile validates only what its current reachable behavior needs: `form.requestSubmit` plus listener add/remove; `querySelector`, `querySelectorAll`, `closest`, `getAttribute`, `setAttribute`, `hasAttribute`; `document.createElement`, `appendChild`, `removeChild`, `replaceChildren`, and `textContent`; control `checkValidity` and first-invalid `reportValidity`; heading/error/success `focus`; `getBoundingClientRect` plus `window.scrollTo`; callable `fetch`; constructible `FormData`/`URLSearchParams`; and its existing `hidden`, `disabled`, `value`, `checked`, `name`, `elements`, and `textContent` properties. It must not fail Speaking initialization merely because `CustomEvent`, `window.dispatchEvent`, `form.reset`, Task 5 error-summary methods, Task 5 label-child methods, or Task 5 progress hooks are absent; the compatibility path does not use those features.

For every member of the Private/Fractional profile, the focused test gate must remove or make that capability non-callable in turn for each of the two authored fixtures and prove the complete native baseline is untouched: all steps remain visible, enhanced progress/counter/completion remain hidden, nav shell/native submit remain visible, submit type and label remain exact, no ready marker/listener-owned behavior appears, and no storage, event, focus, scroll, reset, or network call occurs. Run the equivalent profile-specific missing-capability matrix for Speaking and prove its current authored DOM remains unchanged; do not incorrectly expect the Task 5 native-submit fallback on that unmigrated route.

### Durable validation and fail-open initialization

The controller scans `form[data-stepper]`, resolves one of the three exact registry modes in this brief, then applies only that mode's structural and capability contract. For Private/Fractional, before mutation validate:

- supported exact form name and `method="post"`;
- `data-persist="none"` on both production forms;
- one intact hidden `form-name` whose value equals the form's name;
- one honeypot named `bot-field` that is not part of the visible manifest;
- exact route step count, step IDs/titles/order, one review final step, and exact field manifest;
- one progress/counter surface, one global error summary, one review list, one failure receipt, and one success receipt;
- one visible native nav surface, one hidden Back button, one `type="submit"` next/submit button, one dedicated label child, and the exact immutable `data-submit-label` value; and
- unique IDs and resolvable label/legend relationships for every visible control.

Do not validate or inspect `data-netlify` or `netlify-honeypot` at runtime. Those are authored-source QA only.

Initialization is idempotent. A form already marked ready receives no second listeners, no second progress surface, and no duplicate event stream. Validate into local references before changing any DOM. If validation fails, add no event listeners, storage calls, or marker, and leave all steps plus the native submit control intact. If an unexpected exception occurs during commit, roll back every changed `hidden`, `type`, label, counter, busy, and ready state and remove any listeners already attached so native behavior remains available.

Only after validation succeeds may the controller:

1. bind handlers;
2. switch `[data-next]` from submit to button;
3. set only `[data-next-label].textContent` to `Continue`;
4. set `aria-busy="false"` and `data-stepper-ready="true"`;
5. reveal the enhanced progress/current/counter affordances and the Back control only when current-step state calls for it;
6. hide all but Step 1; and
7. focus nothing automatically on initial page load.

The setup path uses no `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, dynamic script, or string-to-DOM parser.

### Persistence and privacy

`persistInSession` must be derived only through:

```js
var persistInSession = form.getAttribute('data-persist') === 'session';
```

The two Task 5 form pages set `none`, and Speaking's absent attribute is also not `session`, so every persistence function returns before calling `sessionStorage` on all three production modes. There is no localStorage, cookie, IndexedDB, Cache API, service worker, URL, history, window name, clipboard, or analytics persistence. Do not log form values, `FormData`, encoded bodies, labels paired with answers, validation messages, response bodies, or network errors to the console.

If the generic module retains a future session mode, it must remain unreachable from Private, Fractional, and Speaking and must exclude hidden inputs and `bot-field`. Task 5 acceptance is based on instrumented proof that all three production modes make zero `sessionStorage.getItem`, `setItem`, or `removeItem` calls through their complete tested lifecycle. Do not add a synthetic persistence demonstration to production markup.

### Step navigation, focus, and URL stability

- Continue validates only the active question step. If valid, commit the next step, progress state, counter, Back visibility, and button label, then focus the new step legend or review H2 with `tabindex="-1"` and scroll it below the fixed mini header.
- Back never validates, never clears values, and never calls `history.back()`. Commit the prior step and then focus/scroll its legend.
- Step navigation must not set or change query parameters, hashes, `history.state`, document title, or route. The original `#form` hash, if present from the hero CTA, remains unchanged.
- Browser Back/Forward is not repurposed as step navigation. If the document is restored from BFCache, values already retained by the browser may remain, but the controller must neither promise nor create persistence.
- Enter in a multiline textarea adds a line break. Enter/Space on native buttons and summaries retain native semantics. Do not add document-wide key handlers or custom arrow-key behavior to native radio, checkbox, select, range, date, or details controls.
- Back and Continue/Submit remain after the questions in DOM order. No keyboard trap, roving tabindex, autofocus, or positive tabindex is allowed.

### Per-step and full-form validation

Required visible controls remain exactly:

- Private: `paa-name`, `paa-email`, `paa-business`, `paa-what_you_sell`, and `paa-top_problems`.
- Fractional: `fei-name`, `fei-company`, `fei-email`, and `fei-outcome_needed`.

Optional typed controls such as email, URL, and date must still be valid when non-empty.

Use native `checkValidity()` as the truth source. On a Continue attempt, collect invalid controls only inside the active step. On a final submit attempt, validate the complete form in DOM order, including fields in currently hidden steps. Do not call `reportValidity()` repeatedly or allow a hidden invalid field to receive focus before its step is shown.

For every invalid control:

- set `aria-invalid="true"`;
- create one adjacent controller-owned `.nc-form-field-error` with a stable, collision-free ID and `data-stepper-error-for="<control-id>"`;
- append that ID to, never overwrite, the control's existing `aria-describedby` tokens; and
- create one controller-owned summary item marked `data-stepper-summary-for="<control-id>"` whose link `href` points to the control ID and whose text contains the visible field label plus a value-free correction.

Use exact value-free message rules:

- empty required control: `<Visible field label without (required)> is required.`
- email type mismatch: `Enter an email address in the expected format.`
- URL type mismatch: `Enter a complete website address, including https://.`
- any other typed/range validity failure: `Correct <visible field label without required or optional text>.`

The global summary heading is `Check the following answers`. Its intro is `Some answers need your attention before you continue.` Each item is a real anchor. The summary contains no entered value, raw option value, response detail, status code, attempt count, or inferred fact.

Commit the error DOM before revealing and focusing the summary. Activating a summary link first reveals the owning step, updates navigation/progress, then focuses and scrolls the actual invalid control.

Correction is incremental and ownership-safe. On input/change, when that control now passes `checkValidity()`, immediately:

1. remove only its controller-generated field-error node;
2. remove only its controller-generated summary item;
3. remove `aria-invalid` only when the controller set it, without weakening any authored/pre-existing invalid state;
4. remove only that generated error ID token from `aria-describedby`, preserving token order and every pre-existing help/description token; remove the attribute only if no tokens remain; and
5. if no generated summary items remain, `replaceChildren()` the controller-owned summary content and set the summary back to `hidden`; otherwise leave the remaining items, heading, and intro intact.

If the control is still invalid, retain the existing generated error without duplicating it. Do not announce success on every keystroke. A later validation attempt refreshes messages in place and never duplicates nodes or links. A fully valid step transition removes any remaining generated error state for that step and hides/clears an empty summary before the next step is focused. All cleanup functions operate only on controller-owned nodes/tokens and preserve authored `aria-describedby`, help disclosures, labels, and unrelated ARIA state.

### Radio, checkbox, range, and native control semantics

- Preserve each radio/checkbox group as a real nested `fieldset` with its exact visible `legend`. Do not convert choices to ARIA buttons, cards, or custom listboxes.
- Keep every existing radio/checkbox ID, name, value, optional state, and label. Increase the complete label row target to at least 44px; the native input remains discoverable and focusable.
- The review shows selected visible labels, not raw values such as `yes`, `details`, or `boundaries`. Multiple checkboxes retain DOM order.
- Keep `paa-openness` as native `input[type="range"]` with min 1, max 10, default 7, and its associated live output. Update only `output.textContent`. The output returns to `7` after confirmed success/reset. Reduced motion does not change range behavior.
- Keep native email, URL, date, select, and textarea semantics. Do not mask, autoformat, autocorrect, or transform visitor input before serialization.

## Review and Edit contract

Build the review from the current live controls every time the final step opens. Use only safe DOM construction. Never concatenate a label or visitor value into HTML.

- Create one semantic `.rev-group` per question step in exact step order.
- Each group exposes its exact step legend as a heading and one `Edit <exact step legend>` button.
- Use a `dl` with exact visible field labels as `dt` and visitor-facing answer text as `dd`.
- Omit untouched optional fields rather than filling the review with invented defaults. If an entire step has no entered optional value, retain the safe current empty-state copy `Nothing entered yet.`
- Treat the range default `7` as an entered current answer because it is submitted.
- Show selected select/radio/checkbox label text, not option values. Preserve line breaks and all visitor-entered characters as text.
- Do not show hidden `form-name`, `bot-field`, control IDs, raw field names, or required/optional annotations in the answer list.
- Long URLs, business names, and multiline answers wrap without clipping at all five viewports.

An Edit button commits the target step, progress/counter/nav state, and correct Continue label before focus moves to the target legend. Scroll the legend below the mini header. Returning to Review rebuilds from the latest values. Edit never changes the URL/history, clears another step, submits, stores, or emits an event by itself.

## Private/Fractional native and enhanced submission contract

### Native no-JavaScript and blocked-module behavior

With JavaScript disabled, `form-stepper.js` blocked, an initialization prerequisite missing, or module evaluation failing:

- every question and the review/privacy section remain visible in canonical order;
- the one authored native submit control remains visible with `Submit application` or `Submit inquiry`;
- native browser validation remains active;
- the form performs a same-document POST because `method="POST"` remains and no `action` is authored: `/private-advisory-application/` for Private and `/fractional-executive-inquiry/` for Fractional, preserving any server-required same-origin resolution behavior;
- default encoding remains `application/x-www-form-urlencoded`;
- hidden `form-name` and the honeypot remain included under native HTML form rules; and
- no stepper event, storage operation, or enhanced `fetch` occurs.

Do not hide the native submit through CSS that depends on script success. Do not use an inert placeholder, anchor-as-button, or `noscript`-only duplicate.

### Exact enhanced request

After successful initialization, `[data-next]` remains `type="button"` throughout the enhanced flow. On the final step, its click handler performs the complete-form validation described above and, only when valid, calls `form.requestSubmit()` exactly once with no submitter argument. That native-validating path dispatches the form's submit event, which the controller intercepts for the enhanced request. Do not temporarily change the button type, call `form.submit()`, synthesize a submit event, or bypass constraint validation. A full-form invalid attempt does not call `requestSubmit()`, issue a request, or emit a submitting event; it commits the linked error state instead.

The only permitted enhanced network operation is this exact same-origin request:

```js
fetch('/', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams(new FormData(form)).toString()
})
```

Do not derive the destination, method, or header from mutable markup. Do not issue any other `fetch`, XMLHttpRequest, beacon, image request, navigation request, preflight-triggering request, or external request from `form-stepper.js`. Preserve DOM order and the browser's normal `FormData` handling so the body includes hidden `form-name`, current editable controls, selected options, and an empty honeypot exactly as HTML form rules provide.

The Speaking compatibility path uses this same exact request without inheriting the Private/Fractional error-summary, reset, label-child, or event behaviors.

Wrap `FormData`, `URLSearchParams`, request construction, the `fetch` call, and response handling in the same recoverable failure lifecycle. A synchronous construction/fetch exception, rejected promise, missing response, or non-2xx response is failure. Do not parse or display a response body.

### Busy, failure, retry, and success

A valid enhanced submit:

1. clears a prior failure and validation summary;
2. sets form `aria-busy="true"` and `.nc-form-busy`;
3. disables Back, Submit, and every generated Edit control while leaving answer text readable;
4. changes only `[data-next-label].textContent` to `Sending…`;
5. commits that complete busy UI; then
6. emits the submitting event and issues exactly one request.

A busy duplicate issues no request and emits no event.

Failure, including synchronous failure:

1. sets `aria-busy="false"` and removes the busy class;
2. re-enables Back, Submit, and Edit controls;
3. restores only the label child's exact submit text;
4. leaves every editable value, selection, hidden `form-name`, honeypot, review group, current review step, and URL byte-for-byte unchanged;
5. reveals and focuses the exact failure receipt; then
6. emits the failed event.

Retry uses the values currently in the controls, including edits made after failure. It follows the same validation, one-request, busy, and outcome contract.

Success occurs only after `response.ok === true`:

1. set `aria-busy="false"`, remove busy class, re-enable controls, and restore the exact submit label;
2. call `form.reset()` exactly once and only now;
3. clear all editable names, emails, phones, business/company details, URLs, locations, text answers, dates, selections, radios, and checkboxes to their authored defaults;
4. restore `paa-openness` and its output to `7`;
5. assert hidden `form-name` remains present, enabled, and exactly `private-advisory-application` or `fractional-executive-inquiry`; leave the honeypot contract intact;
6. clear only controller-generated field errors, controller-set `aria-invalid`, generated `aria-describedby` tokens, error-summary content, failure state, and review DOM while preserving every authored/pre-existing descriptive token and ARIA attribute;
7. reset internal step state to Step 1 without revealing the form;
8. hide the form, reveal the exact route success receipt, and focus that receipt; then
9. emit the succeeded event.

Success does not navigate, append a hash/query, retain a review copy, store a receipt, or issue a second request. If any pre-success reset/receipt prerequisite is unavailable, follow failure rather than displaying an ambiguous success.

## Exact Private/Fractional PII-free event contract

Emit vendor-neutral `nc:experience` only for explicit enhanced state transitions, with exactly these keys:

```js
{
  event: 'private_form_flow',
  route: window.location.pathname,
  mode: 'advisory-application',
  state: 'step_completed',
  action: 'you-business'
}
```

Allowed values:

- `route`: exactly `/private-advisory-application/` or `/fractional-executive-inquiry/`.
- `mode`: `advisory-application` for Private or `fractional-inquiry` for Fractional.
- `state`: `step_completed`, `validation_failed`, `submitting`, `failed`, or `succeeded`.
- `action` for `step_completed`: the step being left, limited to `you-business`, `current-state`, `primary-constraint`, `readiness`, `company-sponsor`, `outcome-obstacle`, or `scope-authority-timing`.
- `action` for `validation_failed`: the current step ID, or `full-form` for a final complete-form attempt.
- `action` for `submitting`, `failed`, and `succeeded`: `submit`.

Dispatch each event only after its matching UI state is fully committed:

- `step_completed` follows the next step/progress/button/focus/scroll commit;
- `validation_failed` follows field errors plus the linked summary being visible and focused;
- `submitting` follows complete busy/disabled/label state;
- `failed` follows value retention, restored controls/label, and revealed/focused failure receipt; and
- `succeeded` follows reset, PII clearing, error/review clearing, intact hidden identity, hidden form, and revealed/focused success receipt.

Tests must synchronously snapshot DOM state inside the event listener. Initial setup, initial display, Back, Edit, input/change, help open/close, range movement, native-invalid fallback, malformed initialization, busy duplicate, reset itself, page lifecycle, and no-JavaScript/blocked-module behavior emit nothing.

Never include a visitor value, field ID/name/label, invalid-control list/count, raw option, serialized body, storage key, validation message, error object, response body/status, attempt count, revenue, budget, authority, personal meaning, business identity, or inferred detail in an event. The module contains no `console.*` statements.

## Script and route-context contract

Keep the Private, Fractional, and unchanged Speaking route's exact four external scripts once and in this order:

1. `form-stepper.js`
2. `route-context.js`
3. `enhance.js`
4. `conversion-dock.js`

`route-context.js` remains immediately before `enhance.js`; `conversion-dock.js` remains immediately after. Do not add `menu.js`, `reveal.js`, a form library, framework runtime, analytics SDK, validation package, or network dependency.

Runtime must continue to resolve all three paths as task routes with progress false and dock null. No `.sx-progress` or `[data-sx-dock]` may be created. The form itself remains in ordinary document flow; no `data-dock-protect` is needed or allowed.

## Private/Fractional accessibility, keyboard, responsive, and motion acceptance

- Keep exactly one H1. Step question groups remain real fieldsets with visible legends; the review is a named section with its existing H2.
- The progress surface is named `Application progress` or `Inquiry progress`. The current item uses `aria-current="step"`; completed status includes visible text or a check plus screen-reader text. Do not use `role="progressbar"` without a real numeric value.
- Hidden inactive steps are absent from the accessibility tree only after enhancement. No-JavaScript and fail-open modes expose the complete form in a coherent sequence.
- Error summary is a named alert, focusable only programmatically, and its links resolve to unique controls. Field errors are programmatically associated. Failure and success receipts are focused after commit and retain their exact role/copy.
- Native radio/checkbox/range/select/date/details semantics remain intact. Labels and legends are persistent. Required state is both native and visible in text.
- Every interactive target is at least 44px. Visible focus is never clipped beneath the mini header, form container, or viewport edge.
- Keyboard-only visitors can complete every step, move Back and Continue, open help, select every control type, activate every error-summary link, use every Edit button, submit, recover from failure, and reach success without a trap.
- At 1440 by 1000, 768 by 1024, 390 by 844, 320 by 568, and 844 by 390: no horizontal page overflow; no clipped label, option, focus ring, error, disclosure, long review value, or button; no footer overlap; and no fixed/sticky local form UI.
- At 320 by 568 and 844 by 390, progress and nav compact to content height, buttons wrap or stack in DOM order, and the current question remains usable with the on-screen keyboard assumption. Do not require hover.
- At narrow widths, `dl` review pairs collapse label over answer rather than compressing either column. Long URLs and unbroken business names wrap.
- Reduced motion removes step/review/help transitions and any smooth scroll while preserving immediate focus, hidden state, validation, and submission outcomes.
- Form content never begins observer-hidden and does not depend on `IntersectionObserver`, animation events, fonts finishing, image load, or scroll position.

## Authored-source and post-Netlify runtime validation

Static authored-source assertions must prove both HTML files retain:

- exact `data-netlify="true"` and `netlify-honeypot="bot-field"` once;
- exact form name, POST method, hidden `form-name`, honeypot, complete manifests, privacy/success/failure copy, native submit, styles/scripts, shell, and footer; and
- no action, external transport, default session persistence, unsafe inline form script, duplicate native submit, or Task 6 specimen work.

Build one post-Netlify transformed fixture per Private/Fractional route by removing only `data-netlify` and `netlify-honeypot` from the authored form. Do not hand-author a simplified fixture. Execute the real production `form-stepper.js` against both authored and transformed fixtures. The transformed runtime must pass the same initialization, validation, navigation, review, Edit, busy, failure, retry, success, reset, event, storage, and no-extra-network contracts without either stripped attribute.

Separately assert that `speaking-inquiry/index.html` is byte-for-byte unchanged by Task 5 and retains the pinned 19-control/four-step baseline. Execute its authored and stripped-attribute compatibility clones as defined above, but do not make Speaking satisfy the new Private/Fractional markup, persistence-attribute, native-submit, forms.css, error-summary, reset, or event contracts.

Do not assert that served HTML keeps the source-only attributes. Do not restore them client-side. For Private/Fractional, durable runtime identity is the supported form name/method, `data-stepper`, `data-persist`, hidden form name, exact step/field/nav/review/receipt contract, route, and Task 5 capability profile. Speaking uses its separately pinned compatibility identity and capability profile.

## Strict test-first contract

Before any production edit, add focused assertions to `scripts/qa-offers-forms.mjs` and capture strict test-only RED while all 60 inherited Task 1 through 4 categories remain green. Do not add placeholder, skipped, expected-failure, snapshot-only, source-token-only, or reimplemented-helper tests.

The intended Task 5 RED categories are:

1. Private source shell, hero, metadata, stylesheet/script order, no-dock task context, exact five-step structure, and native fallback;
2. Fractional source shell, hero, metadata, stylesheet/script order, no-dock task context, exact four-step structure, and native fallback;
3. byte-for-byte two-form field-manifest preservation, including metadata controls, element/type, ID, name, required, autocomplete, rows, min/max/default, step membership, labels/legends, and option text/value/order;
4. exact privacy, failure, success, back-link, and submit-label preservation;
5. approved subgroup and `Why this question` placement/copy with no unapproved disclosure or new claim;
6. shared `forms.css` ownership, token/type/weight rules, touch targets, error/busy/review states, five-viewport responsive clauses, reduced motion, and no fixed/sticky UI;
7. author-hidden enhanced progress/current/completion/counter state plus visible nav shell/native submit, with atomic, idempotent fail-open initialization for no-JavaScript, blocked module, missing/duplicate hooks, bad name/method, and malformed manifests;
8. the complete pre-mutation Private/Fractional missing-capability matrix, proving each absent/non-callable capability leaves each native authored form untouched and performs no side effect;
9. zero persistence for Private, Fractional, and Speaking across initialization and each mode's full lifecycle, exact dormant session gate, and no alternate storage/logging/URL/history path;
10. Private authored and transformed real-module step navigation, per-step validation, focus/scroll, URL stability, range output, and DOM-value retention;
11. Fractional authored and transformed real-module step navigation, per-step validation, focus/scroll, and DOM-value retention;
12. full-form validation across hidden steps, linked value-free error summary, field errors, summary-link step reveal/focus, and clean correction lifecycle;
13. incremental correction cleanup that removes only controller-owned field/summary nodes, `aria-invalid`, and generated `aria-describedby` token while preserving all authored tokens/state and hiding an empty summary;
14. safe review DOM, exact groups/order/labels, selected label mapping, empty-step state, multiline/long-value retention, Edit focus/scroll, and no HTML-writing API;
15. exact same-origin `/` enhanced POST method/header/encoding/body and absolute prohibition on another network operation;
16. Private/Fractional busy and duplicate-submit semantics with dedicated text-only label mutation;
17. synchronous construction failure, rejected request, missing/non-2xx response, complete value-preserving failure, post-failure edits, and current-value retry;
18. Private/Fractional 2xx-only success, exactly-once reset, complete editable-PII clearing, range default/output restoration, intact hidden identity/honeypot, ownership-safe error cleanup, hidden form, and focused exact receipt;
19. exact Private/Fractional PII-free event allowlists, ordering, no-event states, and synchronous after-commit DOM snapshots;
20. byte-for-byte unchanged Speaking source and 19-control manifest, explicit authored/transformed compatibility initialization, profile-specific missing-capability rollback, successful initialization when Task 5-only reset/event/progress/label capabilities are absent, normal four-step JS validation/navigation/review/Edit, exact request/failure/retry/2xx success, zero storage/events, and documented unchanged blocked-module baseline; and
21. shared global shell/dock/accessibility compatibility with no progress/dock or minimal-header regression.

Runtime tests must execute the real production module with controlled DOM, `FormData`, `URLSearchParams`, `fetch`, storage, event, focus, scroll, and history surfaces. Do not duplicate controller decisions in a test helper and call that production coverage. Instrument and assert:

- exact request URL `/`, method, single Content-Type header, encoded body, and one-call maximum;
- no XMLHttpRequest, beacon, image/network creation, form-action derivation, navigation, or external destination;
- zero session/local storage calls for Private, Fractional, and Speaking compatibility fixtures;
- exact hidden and editable values before failure, after failure, in retry, and after success;
- event listener state at dispatch time;
- exact focus target and scroll target/order;
- no history or URL mutation; and
- identical mode-appropriate behavior for every authored and transformed fixture, including normal-JavaScript Speaking submittability without making it satisfy Task 5-only markup or reset/event contracts.

## Rendered validation and evidence rules

Use the in-app Browser as the primary rendered tool. Run from a fresh local HTTP server on a non-conflicting port. Never submit either form to real Netlify or another external service. Use an isolated local transport recorder or request interception that captures method, URL, header, and encoded body without leaving the local environment. Use synthetic values only and clear them at the end.

Capture browser console and failed-resource diagnostics, but classify them instead of making a blanket clean-console claim:

1. **Application-authored output:** any `console.*` call from `form-stepper.js` is forbidden by source/runtime tests. Any uncaught application exception, page-script warning, or page-script error during an ordinary claimed path is a failure until investigated and resolved.
2. **Browser-generated failed-resource diagnostics:** a browser may report a missing incidental resource, the deliberately blocked module in the blocked-script category, or another network-layer resource failure without an application `console.*` call. Record the exact URL, status/reason, route, and state; classify it as expected only when it directly matches the controlled test condition. An unrelated or unexplained resource failure remains a defect to investigate.
3. **Intentional local failure transport:** the controlled non-2xx/rejected request used to exercise the form failure path may produce a browser/network diagnostic. Tie it to the exact local request and expected response, keep it distinct from application output, and prove the UI failure contract still commits. Do not describe that run as having zero errors; describe it as an expected controlled transport failure with no application-authored console output.

Expected diagnostics do not excuse unexpected ones and do not prove the entire console clean. The report must state what was observed, its source class, and why it is expected or resolved.

If the in-app Browser cannot safely or reliably perform a finite category, record the exact tool limitation for that category and obtain controller approval for a bounded local fallback for that category only. Approval for one limitation does not authorize another. Label retained fallback evidence as fallback. Do not use a fallback merely for convenience, do not claim unsupported interaction, and do not substitute static source inspection for rendered behavior.

Inspect both routes at all five viewports:

| Viewport | Required checks |
| --- | --- |
| 1440 by 1000 | full hero-to-form handoff, short-field pairing, every step, progress hierarchy, review, summary, busy/failure/success, footer |
| 768 by 1024 | tablet reflow, step names, controls, long labels, help, review, focus/scroll |
| 390 by 844 | single-column density, every control type, error links, long review values, keyboard order, success |
| 320 by 568 | minimum-width wrapping, target sizes, no overflow/clipping, compact progress/nav, footer |
| 844 by 390 | short landscape height, no sticky obstruction, wrapped buttons, focus visibility, native controls |

The rendered matrix must cover:

- every step in default, partially completed, validation-error, corrected, review, and Edit-return states;
- all required errors plus at least one optional invalid email or URL case;
- radio, checkbox, select, range, date, multiline textarea, native help disclosure, and long unbroken review content;
- keyboard-only completion and reverse navigation;
- failure, edit-after-failure, retry, busy duplicate, and success against controlled local transport;
- no-JavaScript and deliberately blocked-`form-stepper.js` native submission for both routes;
- malformed-controller fixture fail-open behavior without changing production markup;
- authored and post-Netlify transformed enhanced behavior without a real Netlify request;
- accessibility-tree confirmation of form/fieldset/legend/labels, progress current step, error alert/links, review headings/Edit names, and success status;
- reduced-motion behavior;
- route/hash/history stability; and
- absence of `.sx-progress`, `[data-sx-dock]`, fixed/sticky form controls, horizontal overflow, and footer overlap.

Because the shared production module changes, add a bounded normal-JavaScript Speaking compatibility spot-check at 1440 by 1000 and 390 by 844. Without editing Speaking markup, exercise required-field validation, all four steps, Back/Continue, review, every Edit control, one controlled local failure/retry, and one confirmed 2xx success. Confirm the route remains submittable with the exact current labels/copy/request and no Task 5 event. Use executable instrumentation for its zero-storage claim. Do not claim its JavaScript-blocked submit limitation, new error summary, forms.css migration, reset, or five-viewport redesign is fixed; those are outside Task 5.

For Private/Fractional no-JavaScript and blocked-module native POST evidence, the controlled local server may return a local receipt or deliberately record and stop the POST. It must not forward the submission. Document the exact local target and response. Do not retain encoded bodies, screenshots containing synthetic form data, browser profiles, trace archives, videos, or storage dumps in the repository.

## Mandatory gates

Run from the repository root after production GREEN and again after any fix:

```bash
node scripts/qa-offers-forms.mjs
node --check assets/js/form-stepper.js
node --check assets/js/advisory-constraint-map.js
node --check assets/js/fractional-mandate-map.js
node --check assets/js/emergency-triage.js
node --check assets/js/shoulder-interest.js
node --check assets/js/route-context.js
node --check assets/js/conversion-dock.js
node scripts/qa-section-foundations.mjs
node scripts/qa-global-shell.mjs
node scripts/qa-core-journey.mjs
node scripts/qa-strategic-lens.mjs
node scripts/qa-conversion-dock.mjs
git diff --check
scripts/qa-routes.sh <fresh-nonconflicting-port>
```

Also confirm the focused gate still reports all 60 inherited categories plus only the real Task 5 additions, and `scripts/qa-routes.sh` invokes it exactly once. A passing source gate does not replace rendered interaction evidence.

## Required implementation, commit, and review workflow

Task 5 implementation follows this order:

1. add the exact focused RED coverage, including the inherited 60-category proof and Speaking compatibility baseline;
2. implement only the owned production files until focused and shared gates are GREEN;
3. complete controlled rendered verification and evidence classification, then run every mandatory gate;
4. inspect the scoped diff and create one implementation/test commit containing only `assets/css/forms.css`, `assets/js/form-stepper.js`, both Private/Fractional form pages, and `scripts/qa-offers-forms.mjs`; never include `speaking-inquiry/index.html`, Task 6 files, report/progress files, unrelated work, temporary evidence, or ignored browser artifacts in this commit;
5. create/update `task-5-report.md` and the Offers progress ledger as preliminary review documents. They record implementation evidence and gate results, identify the implementation/test commit, and state exactly `Independent review: Pending`; they must not claim READY, final reviewer disposition, or Task 5 completion;
6. create a separate preliminary docs-only commit containing only `task-5-report.md` and the Offers progress ledger;
7. request an independent read-only code and evidence review against this brief, the implementation/test commit, and the preliminary docs commit;
8. for every verified finding, add focused RED where behavior changes, implement the fix only in owned production/tests, rerun all mandatory gates and affected rendered categories, and create a scoped production/test fix commit. Update report/progress evidence in a separate preliminary docs-only follow-up commit that still says review is pending, then request read-only re-review. Repeat without editing Speaking until the reviewer returns READY;
9. after READY, perform final artifact cleanup and create one final docs-only closeout commit that modifies only `task-5-report.md` and the Offers progress ledger. That closeout records the independent reviewer disposition, final READY status, implementation/fix commit hashes, review rounds, final gate/evidence status, and any residual unclaimed items. It must contain no production or test change; and
10. hand the reviewed local branch back to the parent. Do not push, open a pull request, deploy, publish, merge, or change external state without explicit approval.

The implementation/test and preliminary docs commits occur before independent review. A preliminary report is evidence for review, not a completion claim. Reviewer findings remain traceable in scoped production/test fix commits and separate pending-review docs updates. Only the post-READY docs-only closeout may record final reviewer disposition, READY, and Task 5 completion. The closeout need not and cannot cite its own commit hash.

## Artifact hygiene and report requirements

- Keep only intentional source, QA, brief/report, and progress-ledger files.
- Any screenshot or rendered evidence file under `.superpowers/sdd/2026-08-11-offers-conversion-flows/artifacts/task-5/` is sanitized, ignored, temporary, and review-local. Use route, viewport, step/state, and `iab` or `fallback` in a temporary filename. Crop or clear synthetic PII before local review; omit the file when redaction would undermine the evidence.
- Never force-add, stage, or commit rendered evidence artifacts. The tracked Task 5 brief/report/progress documents are not evidence binaries. A report may cite a temporary local path and whether it still existed during review, but it must label that evidence ephemeral and must not promise permanent repository retention or future availability.
- Retain temporary evidence only while it is needed for the active implementation/review cycle, then delete it during final cleanup unless the parent explicitly requests a separate approved retention workflow. A cited path may therefore be unavailable after handoff; the report must say so plainly.
- Do not leave server logs, encoded bodies, browser profiles, traces, videos, temporary fixtures, storage dumps, caches, or generated dependencies in the repository.
- Finalize browser tabs and restore viewport state after rendered validation. Stop every local server.
- Keep implementation and fix commits scoped exactly as described above. Never include unrelated or temporary review files.

Before independent review, the preliminary Task 5 report and progress update must record:

- strict RED showing all 60 inherited categories green and only intended Task 5 failures;
- GREEN category count and exact focused-gate invocation count;
- complete files changed;
- the implementation/test commit hash and the exact status `Independent review: Pending`;
- Private/Fractional authored and transformed runtime results plus authored/transformed Speaking compatibility results;
- the complete Private/Fractional missing-capability matrices, the Speaking profile-specific matrix, and proof of unchanged pre-init DOM for every failure;
- exact controlled local transport and proof that no external submission occurred;
- browser-log classification separating application-authored output, browser-generated failed-resource diagnostics, and intentional local non-2xx/rejected transport, with no blanket clean-console overclaim;
- zero-storage evidence for Private, Fractional, and Speaking;
- five-viewport matrix with every claimed state and tool used;
- the bounded desktop/mobile normal-JavaScript Speaking compatibility spot-check and explicit statement that its blocked-module native-submit migration remains unclaimed;
- Private/Fractional keyboard, accessibility tree, reduced-motion, no-JavaScript, blocked-module, failure/retry/success/reset, URL/history, no-dock, and overflow results;
- every IAB limitation and separately approved fallback category;
- ephemeral artifact paths, tool/source label, redaction status, and cleanup/retention status without promising permanent evidence;
- mandatory gate results;
- residual unclaimed items known before review; and
- no READY, final reviewer disposition, or Task 5 completion claim.

After the independent reviewer returns READY, the final docs-only closeout must update only `task-5-report.md` and the Offers progress ledger to add:

- the reviewer's final disposition and exact READY status;
- every production/test implementation or fix commit hash and each review/fix round;
- final mandatory-gate and affected rendered-evidence status after the last fix;
- final ephemeral artifact cleanup/retention status;
- residual unclaimed items, if any, rather than inferred completion; and
- the Task 5 completion state.

The closeout commit may not change production, tests, the brief, Speaking, Task 6 files, or evidence artifacts. The report must not claim the closeout commit's own hash.

## Final acceptance criteria

Task 5 is complete only after independent READY and the final docs-only closeout commit, when all of the following are true:

1. Both routes retain their exact focused shell, hero, metadata, footer, fonts, weights, claims, privacy/success/failure copy, routes, and complete field manifests.
2. Private exposes exactly five approved steps and Fractional exactly four, with the final structural title `Review and submit` while the visible H2 remains `Review your answers`.
3. The shared form system materially improves hierarchy, density, error recovery, review, and mobile usability without a dashboard, new claim, changed field, or sticky obstruction.
4. Private and Fractional author `data-persist="none"`; Speaking's absent attribute also resolves to none. All three production modes make zero storage calls across their tested lifecycle.
5. On Private/Fractional, no-JavaScript, blocked module, malformed setup, missing dependency, and every missing enhanced capability retain a complete visible native POST form with a real submit control and no misleading progress/current/completion state.
6. Authored Private/Fractional Netlify markers remain exact, while the real module behaves identically against post-Netlify transformed fixtures that omit those source-only attributes.
7. Per-step and complete-form validation expose linked, value-free errors; focus and scroll land on useful visible targets; correction removes only controller-owned nodes and tokens, preserves authored `aria-describedby`/ARIA state, and hides an empty summary.
8. Review groups are safely built, exact, editable, untruncated, and show visitor-facing option labels without exposing hidden metadata.
9. Every supported enhanced mode issues exactly one allowed same-origin `/` URL-encoded POST and no other network operation.
10. On Private/Fractional, busy duplicates are inert; failure retains every value; retry uses current edits; success occurs only after 2xx and then clears editable PII, restores the range default, preserves hidden form identity, hides the form, and focuses exact success copy.
11. Every Private/Fractional experience event is exact, PII-free, allowlisted, and emitted only after the complete matching UI state is committed; Speaking emits none.
12. Keyboard, accessibility, reduced-motion, no-JavaScript, blocked-module, and five-viewport rendered checks pass for both routes.
13. Both routes remain task-context pages with no scroll progress, conversion dock, menu utility, history mutation, or URL state.
14. `speaking-inquiry/index.html` remains byte-for-byte unchanged at the pinned hash, its exact 19-control/four-step manifest is protected, normal JavaScript remains submittable through its own capability-validated compatibility path, and its pre-existing blocked-module limitation is documented rather than misclaimed. If that compatibility cannot be achieved without a Speaking edit, Task 5 is `BLOCKED`, not complete, until the parent explicitly approves a scope revision.
15. All 60 inherited offer categories and every mandatory shared gate remain green, no Task 6 placeholder or design-system change enters this task, and evidence is complete without retained sensitive artifacts.
16. Browser diagnostics are truthfully classified; expected failed-resource or controlled non-2xx transport output is not conflated with forbidden application-authored console output.
17. A scoped implementation/test commit and separate preliminary report/progress commit precede read-only review; any fix/re-review cycle remains traceable; independent review reaches READY; and a final scoped docs-only closeout changes only `task-5-report.md` and Offers progress to record the final disposition/completion without modifying production or tests. Temporary evidence is never committed, and nothing is pushed or deployed without explicit approval.
