<!-- TASKPLANNER:START -->
# TaskPlanner workflow

- Tasks are tracked in `.tasks/` using the state files configured in `.tasks/config.json`.
- Select the highest-priority task from Next, then Backlog, unless the user chooses one.
- Move a selected task to In Progress before implementation.
- When `aiPlanRequired` is enabled, add a concise `### Plan` before coding.
- Implement and verify the task, condense its plan to a done-summary, move it to Done, and add a short entry to `.tasks/WORK_LOG.md` when present.
- Preserve task IDs and unrelated task content.
<!-- TASKPLANNER:END -->

# nickcavuoto.com (Life & Business Strategist)

Astro 7 static site + Tailwind v4, deployed on Netlify (`npm run build` → `dist/`). Routes: `/`, `/work-with-nick/`, `/process/`, `/checkup/`, `/about/`, `/contact/`, plus `/privacy-policy/`, `/terms/`, `/disclaimer/`, `/accessibility/`, `/thanks/`, `/404`.

## Non-negotiable content rules
- Never state or imply a client-count cap (no "3 to 6 clients", "3–6", "limited spots"). Position as deliberately selective, with direct ownership from Nick and no junior handoff.
- Never publish private client names. Describe clients by industry only.
- Location is always "Franklin, TN (Greater Nashville Area)"; airport "Nashville, TN (BNA)".
- Plain, conversational, grounded voice. No hype, fake urgency or invented testimonials.
- Private 1:1 Advisory always says it includes "Instant Access to Simple Systems + Advanced AI Training".

## Structure
- Pages in `src/pages`. Shared copy in `src/data/content.ts`; checkup questions, scoring and gift text in `src/data/checkup.ts` (used by the browser and the function).
- Client behavior in `src/scripts/site.ts`. Pages must read fine without JavaScript.
- Photos in `public/images/` (six named `nick-*.jpg`). Strip location metadata before adding photos.
- Forms use Netlify Forms (`data-netlify`, honeypot `bot-field`, hidden `form-name`): `contact` and `business-checkup`. Keep the names so email notifications keep working.
- `netlify/functions/checkup.mts` serves `POST /api/checkup`. Env vars: `CHECKUP_WEBHOOK_URL` (CRM webhook), `RESEND_API_KEY` and `CHECKUP_FROM_EMAIL` (emails to Nick and the owner). Without them nothing is emailed by the function, and the UI must not say it was. Redeploy after adding them.
- Old URLs are 301-redirected in `public/_redirects`. Earlier sites are kept on the `legacy-site` branch and the `athos-dark-2026-12` tag.
