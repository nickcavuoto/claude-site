<!-- TASKPLANNER:START -->
# TaskPlanner workflow

- Tasks are tracked in `.tasks/` using the state files configured in `.tasks/config.json`.
- Select the highest-priority task from Next, then Backlog, unless the user chooses one.
- Move a selected task to In Progress before implementation.
- When `aiPlanRequired` is enabled, add a concise `### Plan` before coding.
- Implement and verify the task, condense its plan to a done-summary, move it to Done, and add a short entry to `.tasks/WORK_LOG.md` when present.
- Preserve task IDs and unrelated task content.
<!-- TASKPLANNER:END -->

# nickcavuoto.com (Athos Dark)

Astro 7 static site + Tailwind v4, deployed on Netlify (`npm run build` → `dist/`). Routes: `/`, `/about/`, `/services/`, `/blog/` (+ `/blog/[slug]/`), `/secondtonone/`, `/contact/`, plus `/privacy-policy/`, `/terms/`, `/disclaimer/`, `/accessibility/`, `/thanks/`, `/404`.

## Non-negotiable content rules
- Never state or imply a client-count cap (no "3 to 6 clients", "3–6", "limited spots"). Position as deliberately selective: Nick "topgrades" every opportunity and gives direct executive ownership, never a junior handoff.
- Name only public brands and media (Microsoft, Google, TikTok, Verizon, Paychex, Cross Country Mortgage, Forbes, Entrepreneur, ABC, NBC, Fox, Apple TV, TEDx) and public-figure descriptors (3x World Champion Michael Chandler, #1 female content creator with 1B+ monthly views, former NY Yankees Mental Performance Coach). Private clients are industry labels only.
- Location is always "Franklin, TN (Greater Nashville Area)"; airport "Nashville, TN (BNA)".
- Plain, crisp 7th-grade voice.
- No preview toolbars, headline vaults, or prompt buttons on production. Hero options live in `src/data/heroConcepts.ts` (production = `PRODUCTION_HERO_ID`).

## Structure
- Pages in `src/pages`, shared data in `src/data`, blog posts in `src/content/blog/*.md`, all client interactions in `src/scripts/site.ts` (progressive enhancement; pages must work without JS).
- Forms use Netlify Forms (`data-netlify`, honeypot `bot-field`, hidden `form-name`). Keep form names `contact`, `insights-subscribe`, `second-to-none-subscribe` so existing notifications keep working.
- Old URLs are 301-redirected in `public/_redirects`. The previous static site is archived on the `legacy-site` branch and `legacy-site-2026-12-11` tag.
