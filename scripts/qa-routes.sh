#!/bin/bash
# Minimal Phase-1 QA harness — route + truth checks against a local server.
# Usage: scripts/qa-routes.sh [port]   (run from repo root; starts/stops its own server)
set -u
PORT="${1:-8199}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

python3 -m http.server "$PORT" >/dev/null 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
sleep 1

ROUTES=(/ /404.html /about/ /accessibility/ /advisory/ /advisory/thanks/ /contact/ /disclaimer/ /emergency-room/
  /fractional-executive/ /fractional-executive-inquiry/ /insights/ /media-inquiries/
  /owners-bottleneck-score/ /privacy-policy/ /private-advisory/
  /private-advisory-application/ /results/ /results/west-bay-pools/ /results/bmi-imaging/ /results/abundant-mines/ /results/glass-therapy/ /results/honey-rock/ /results/lord-studio/ /results/paychex/ /second-to-none/ /shoulder-to-shoulder/
  /speaking/ /speaking-inquiry/ /terms/ /work-with-nick/)
# assessment-results is intentionally absent post-retirement; baseline run adds it via ASSESSMENT=1
[ "${ASSESSMENT:-0}" = "1" ] && ROUTES+=(/assessment-results/)

# Scan tracked and non-ignored candidate pages only. This keeps local worktrees,
# caches, and other ignored tooling from being mistaken for production routes.
HTML_FILES=()
while IFS= read -r f; do HTML_FILES+=("$f"); done < <(git ls-files -co --exclude-standard -- '*.html')

fail=0
note() { printf '%s\n' "$*"; }
bad()  { printf 'FAIL %s\n' "$*"; fail=1; }

note "== route status + titles + H1s =="
for r in "${ROUTES[@]}"; do
  code=$(curl -s -o /tmp/qa-page.html -w '%{http_code}' "http://localhost:$PORT$r")
  [ "$code" = "200" ] || { bad "$r status $code"; continue; }
  grep -q '<title' /tmp/qa-page.html || bad "$r missing <title>"
  h1s=$(grep -o '<h1' /tmp/qa-page.html | wc -l | tr -d ' ')
  [ "$h1s" = "1" ] || note "WARN $r has $h1s <h1> tags"
done

note "== forbidden production strings =="
for s in '\[Placeholder\]' 'Client Name' 'Episode details coming soon' 'Full clip coming soon' 'being finalized' 'Take the Assessment' 'Immediate results' 'Profitable Partnership' 'profitable-partnership'; do
  hits=$(grep -l "$s" "${HTML_FILES[@]}" 2>/dev/null || true)
  [ -z "$hits" ] || bad "forbidden string '$s' in: $(echo $hits | tr '\n' ' ')"
done

note "== no em-dashes anywhere on site (owner rule, 2026-08-09) =="
for s in '—' '&mdash;' '&#8212;'; do
  hits=$(grep -l "$s" "${HTML_FILES[@]}" 2>/dev/null | grep -v '^design-system/elevated' | grep -v '^design-system/router' | grep -v '^design-system/elevation' || true)
  [ -z "$hits" ] || bad "em-dash '$s' in: $(echo $hits | tr '\n' ' ')"
done

note "== generic social/platform roots =="
for u in 'href="https://www.linkedin.com/"' 'href="https://linkedin.com/"' 'href="https://www.youtube.com/"' 'href="https://www.instagram.com/"' 'href="https://x.com/"' 'href="https://twitter.com/"' 'href="https://podcasts.apple.com/"' 'href="https://open.spotify.com/"' 'href="https://www.facebook.com/"'; do
  hits=$(grep -l "$u" "${HTML_FILES[@]}" 2>/dev/null || true)
  [ -z "$hits" ] || bad "generic root $u in: $(echo $hits | tr '\n' ' ')"
done

note "== Strategic Lens entry points =="
MINIMAL_MENU_FILES=(advisory/thanks/index.html speaking-inquiry/index.html fractional-executive-inquiry/index.html private-advisory-application/index.html)
for f in "${MINIMAL_MENU_FILES[@]}"; do
  grep -q 'data-sx-lens-open' "$f" && bad "$f must remain free of Strategic Lens entry points"
  grep -q 'data-nc-quicknav-open' "$f" && bad "$f must remain free of Quick Navigation entry points"
done
for r in "${ROUTES[@]}"; do
  case "$r" in
    /) f=index.html ;;
    /*.html) f="${r#/}" ;;
    *) f="${r#/}index.html" ;;
  esac
  case " ${MINIMAL_MENU_FILES[*]} " in
    *" $f "*) continue ;;
  esac
  [ -f "$f" ] || continue
  grep -Fq '<a href="/work-with-nick/" class="nc-menu-utility" data-sx-lens-open>' "$f" || bad "$f missing full-menu Strategic Lens fallback anchor"
  grep -Fq '<span>See which kind of help fits</span><span>Strategic Lens</span>' "$f" || bad "$f missing approved Strategic Lens utility copy"
done
node scripts/qa-strategic-lens.mjs || fail=1

note "== core decision journey =="
node scripts/qa-core-journey.mjs || fail=1

note "== offers and conversion flows =="
node scripts/qa-offers-forms.mjs || fail=1
node scripts/qa-advisory-landing.mjs || fail=1

note "== route-aware conversion dock =="
node scripts/qa-global-shell.mjs || fail=1
node scripts/qa-conversion-dock.mjs || fail=1

note "== Results evidence system =="
node scripts/qa-results-evidence.mjs || fail=1

note "== public identity pages =="
node scripts/qa-public-identity.mjs || fail=1

note "== utility routes and final fixture =="
node scripts/qa-utilities.mjs || fail=1

note "== case-study contract + responsive images =="
node scripts/qa-case-studies.mjs || fail=1
node scripts/qa-case-images.mjs || fail=1

note "== visible form controls without name= =="
python3 - "${HTML_FILES[@]}" <<'PY'
import re, sys
bad = 0
for f in sys.argv[1:]:
    html = open(f, encoding='utf-8', errors='ignore').read()
    for m in re.finditer(r'<(input|textarea|select)\b[^>]*>', html):
        tag = m.group(0)
        if re.search(r'type="(hidden|submit|button)"', tag): continue
        if 'name=' not in tag:
            print(f'FAIL unnamed <{m.group(1)}> in {f}: {tag[:90]}')
            bad = 1
sys.exit(bad)
PY
[ $? -eq 0 ] || fail=1

note "== foundations wiring (Phase 2) =="
PAGES_ALL=(index.html 404.html)
for d in */index.html; do [ "$d" = "design-system/index.html" ] || PAGES_ALL+=("$d"); done
for f in "${PAGES_ALL[@]}"; do
  grep -q '/assets/css/foundations.css' "$f" || bad "$f missing foundations.css link"
  grep -q '/assets/css/fonts.css' "$f" || bad "$f missing fonts.css link"
  grep -q '@font-face' "$f" && bad "$f still has inline @font-face"
  grep -q 'fonts.googleapis\|fonts.gstatic\|\.otf' "$f" && bad "$f references third-party fonts or OTF"
done

note "== semantic shell per route =="
for f in "${PAGES_ALL[@]}"; do
  [ "$(grep -c '<main id="main-content"' "$f")" = "1" ] || bad "$f main count != 1"
  [ "$(grep -c '<footer' "$f")" = "1" ] || bad "$f footer count != 1"
  grep -q 'class="skip-link" href="#main-content"' "$f" || bad "$f missing skip link"
done

note "== menu state-machine contract (§6.4) =="
# Application/inquiry routes use the §8.1 minimal header (brand + back link, no menu).
MENU_EXEMPT="advisory/thanks/index.html private-advisory-application/index.html fractional-executive-inquiry/index.html speaking-inquiry/index.html"
for f in "${PAGES_ALL[@]}"; do
  case " $MENU_EXEMPT " in *" $f "*)
    grep -q 'class="mini-header"' "$f" || bad "$f exempt from menu but missing mini-header"
    continue;;
  esac
  grep -q 'data-menu-toggle aria-expanded="false" aria-controls="nc-menu"' "$f" || bad "$f toggle missing aria contract"
  grep -q 'id="nc-menu"' "$f" || bad "$f missing #nc-menu overlay"
  grep -q 'data-menu-close' "$f" || bad "$f missing close control"
  grep -q '/assets/js/menu.js' "$f" || bad "$f missing menu.js"
  grep -q 'onClick="{{ toggleMenu }}"' "$f" && bad "$f residual x-dc menu binding"
done
if [ -f motion.js ]; then
  grep -q 'ncMenuBound\|nc-odo\|nc_visited' motion.js && bad "motion.js still contains old menu/preloader code"
fi

note "== design contract parses; colors match foundations =="
python3 - <<'PY' || fail=1
import json, re, sys
c = json.load(open('docs/design-contract.json'))
css = open('assets/css/foundations.css').read()
bad = 0
for name, val in c['colors'].items():
    pat = re.escape(name) + r':\s*' + re.escape(val).replace(r'\ ', r'\s*')
    if not re.search(pat, css):
        print(f'FAIL contract color {name} = {val} not found in foundations.css'); bad = 1
sys.exit(bad)
PY

note "== design-system fixture =="
code=$(curl -s -o /tmp/qa-ds.html -w '%{http_code}' "http://localhost:$PORT/design-system/")
[ "$code" = "200" ] || bad "/design-system/ status $code"
grep -q 'noindex' /tmp/qa-ds.html || bad "/design-system/ missing noindex"
grep -q 'design-system' sitemap.xml && bad "design-system leaked into sitemap"

note "== noindex pages present in sitemap =="
for p in $(grep -l 'noindex' "${HTML_FILES[@]}" | sed 's|/index.html||'); do
  grep -q "nickcavuoto.com/$p/" sitemap.xml && bad "noindex /$p/ is in sitemap.xml"
done

note "== unresolved-looking tokens outside x-dc templates: informational =="
note "(x-dc runtime resolves {{ }} client-side; count tracked, not gated, until static rebuild)"
note "pages with {{ }}: $(grep -l '{{' "${HTML_FILES[@]}" | wc -l | tr -d ' ')"

node scripts/qa-section-foundations.mjs || fail=1

if [ $fail -eq 0 ]; then note "RESULT: PASS"; else note "RESULT: FAIL"; fi
exit $fail
