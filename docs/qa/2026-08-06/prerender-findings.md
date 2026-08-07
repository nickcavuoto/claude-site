# Crawler-Parity Investigation — Netlify Prerender Extension

Date: 2026-08-06 · Production commit at test time: `1713678` · Read-only investigation (no settings changed).

## Reproduced divergence (live, this date)

| Request | Bytes | `data-reveal` blocks | Headers |
|---|---:|---:|---|
| `/results/` normal browser UA | 184,030 | 122 | no prerender headers |
| `/results/` Googlebot UA | 33,326 | 24 | `x-prerendered: true`, `x-prerendered-by: netlify-extension`, `x-prerender-int-type: netlify-extension` |

The bot copy contains none of the aggregate proof strings and none of the expanded case studies. GPTBot receives the same reduced snapshot (per same-day SEO audit).

## Mechanism

The **Netlify Prerender extension** (slug `prerender`, author Netlify, team CavuotoX) intercepts crawler user agents at the edge and serves a headless-browser snapshot cached in Netlify's durable cache.

Key facts from the extension's own documentation:

1. Cached renders live **up to 3 days** and are *supposed* to be cleared by each new deployment — the observed snapshot does not match current production, so the cache is either not clearing as documented or serving an old variant.
2. By default the extension does **not** prerender Googlebot/Bing (they render JS themselves) — yet live Googlebot requests return `x-prerendered: true`, so the site's config diverges from defaults.
3. Cache can be cleared manually via the extension UI or API; enabling/disabling prerendering requires a redeploy to take effect.

## Options (owner decision required — production behavior change)

- **A. Clear the prerender cache now** (least invasive): bots immediately get a fresh snapshot of current production. Staleness fixed today; parity risk returns if the cache again fails to clear on deploys.
- **B. Disable the extension**: Googlebot renders the site itself (fine); non-JS AI crawlers (GPTBot, ClaudeBot, PerplexityBot) get raw HTML — full current copy, but with x-dc template tokens present until the static-first rebuild ships.
- **C. Recommended sequence**: A now → parity test in CI (brief §9.2) → B permanently once Stage 2–4 produces static-first pages that need no prerendering.

## Status

UNVERIFIED remains: why deploy-triggered cache clearing is not working (needs extension UI/logs, owner session). No settings were modified in this investigation.

## Resolution (2026-08-07, owner-approved)

The serving integration was **Prerender.io** (third-party, token-based), not Netlify's own
prerender extension — its stale cache lives in a Prerender.io account with no active login
in Nick's browser. Nick approved disabling it. Executed: extension uninstalled via Netlify
API (`change-extension-installation`, slug `prerenderio`) after its sandboxed dashboard
iframe rejected UI automation; a no-cache production redeploy of the already-published
commit `1713678` (deploy `6a75fe92706fad69a52fd4a5`) removed the leftover edge function.

Verified live: Googlebot now receives 184,030 bytes / 122 content blocks on /results/ —
byte-identical to the browser response; no `x-prerendered` headers. Post-change smoke:
4/4 routes 200, GA4 snippet injected, form registration intact, MX ×5.

Crawler parity for the CURRENT production site: achieved. CI parity tests (brief §9.2)
still pending for the transformation branch.
