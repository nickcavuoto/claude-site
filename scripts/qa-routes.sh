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

ROUTES=(/ /404.html /about/ /accessibility/ /contact/ /disclaimer/ /emergency-room/
  /fractional-executive/ /fractional-executive-inquiry/ /insights/ /media-inquiries/
  /owners-bottleneck-score/ /privacy-policy/ /profitable-partnership/
  /profitable-partnership-application/ /results/ /second-to-none/ /shoulder-to-shoulder/
  /speaking/ /speaking-inquiry/ /terms/ /work-with-nick/)
# assessment-results is intentionally absent post-retirement; baseline run adds it via ASSESSMENT=1
[ "${ASSESSMENT:-0}" = "1" ] && ROUTES+=(/assessment-results/)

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
for s in '\[Placeholder\]' 'Client Name' 'Episode details coming soon' 'Full clip coming soon' 'being finalized' 'Take the Assessment' 'Immediate results'; do
  hits=$(grep -rl "$s" --include='*.html' . 2>/dev/null | grep -v node_modules || true)
  [ -z "$hits" ] || bad "forbidden string '$s' in: $(echo $hits | tr '\n' ' ')"
done

note "== generic social/platform roots =="
for u in 'href="https://www.linkedin.com/"' 'href="https://linkedin.com/"' 'href="https://www.youtube.com/"' 'href="https://www.instagram.com/"' 'href="https://x.com/"' 'href="https://twitter.com/"' 'href="https://podcasts.apple.com/"' 'href="https://open.spotify.com/"' 'href="https://www.facebook.com/"'; do
  hits=$(grep -rl "$u" --include='*.html' . 2>/dev/null || true)
  [ -z "$hits" ] || bad "generic root $u in: $(echo $hits | tr '\n' ' ')"
done

note "== visible form controls without name= =="
python3 - <<'PY'
import re, glob, sys
bad = 0
for f in glob.glob('**/*.html', recursive=True):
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

note "== noindex pages present in sitemap =="
for p in $(grep -rl 'noindex' --include='index.html' . | sed 's|^\./||;s|/index.html||'); do
  grep -q "nickcavuoto.com/$p/" sitemap.xml && bad "noindex /$p/ is in sitemap.xml"
done

note "== unresolved-looking tokens outside x-dc templates: informational =="
note "(x-dc runtime resolves {{ }} client-side; count tracked, not gated, until static rebuild)"
note "pages with {{ }}: $(grep -rl '{{' --include='*.html' . | wc -l | tr -d ' ')"

if [ $fail -eq 0 ]; then note "RESULT: PASS"; else note "RESULT: FAIL"; fi
exit $fail
