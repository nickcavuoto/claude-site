import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../advisory/index.html', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('../assets/css/advisory-landing.css', import.meta.url), 'utf8');
const js = fs.readFileSync(new URL('../assets/js/advisory-landing.js', import.meta.url), 'utf8');
const sitemap = fs.readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');
const routeGate = fs.readFileSync(new URL('../scripts/qa-routes.sh', import.meta.url), 'utf8');

assert.match(html, /<title>Private Advisory Application \| Nick Cavuoto<\/title>/);
assert.match(html, /<link rel="canonical" href="https:\/\/nickcavuoto\.com\/advisory\/">/);
assert.match(html, /<h1 id="advisory-title">Private Advisory\.<\/h1>/);
assert.equal((html.match(/<h1\b/g) || []).length, 1);
assert.match(html, /src="\/assets\/img\/hero\/private-advisory-1440\.jpg"/);
assert.match(html, /<form\b(?=[^>]*\bname="advisory-application")(?=[^>]*\bmethod="POST")(?=[^>]*\baction="\/advisory\/\?submitted=true#application-response")(?=[^>]*\bdata-netlify="true")(?=[^>]*\bnetlify-honeypot="bot-field")(?=[^>]*\baria-busy="false")[^>]*>/);
assert.equal((html.match(/name="form-name" value="advisory-application"/g) || []).length, 1);
assert.equal((html.match(/name="bot-field"/g) || []).length, 1);

const questions = [
  'Full name',
  'Email',
  'Phone',
  'Which best describes your current situation?',
  'What market do you primarily serve?',
  'What best describes your current business stage?',
  'Which describes your desired outcome in the next 90 days?',
  'How would you describe your willingness to invest in professional growth right now?',
  'Is there anything else you think I should know about you?'
];
for (const question of questions) assert.ok(html.includes(question), `Missing form question: ${question}`);

const expectedGroups = {
  current_situation: 5,
  primary_market: 6,
  business_stage: 4,
  desired_outcome: 5,
  investment_readiness: 3
};
for (const [name, count] of Object.entries(expectedGroups)) {
  const matches = html.match(new RegExp(`name="${name}"`, 'g')) || [];
  assert.equal(matches.length, count, `${name} option count changed`);
}

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, 'advisory landing contains duplicate IDs');
for (const target of [...html.matchAll(/\bfor="([^"]+)"/g)].map((match) => match[1])) {
  assert.ok(ids.includes(target), `label target does not exist: ${target}`);
}

assert.match(css, /\.advisory-hero__grid\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*\.78fr\)\s+minmax\(0,\s*1\.22fr\)/s);
assert.match(css, /\.application__grid\s*\{[^}]*grid-template-columns:/s);
assert.match(css, /@media \(max-width:\s*48rem\)[\s\S]*?\.advisory-hero__grid\s*\{[^}]*grid-template-columns:\s*1fr/s);
assert.match(css, /@media \(max-width:\s*48rem\)[\s\S]*?\.application__grid\s*\{[^}]*grid-template-columns:\s*1fr/s);
assert.match(css, /\.choice input\s*\{[^}]*width:\s*20px[^}]*height:\s*20px/s);
assert.match(css, /\.choice\s*\{[^}]*min-height:\s*44px/s);

assert.match(js, /new URLSearchParams\(window\.location\.search\)/);
assert.match(js, /params\.get\('submitted'\) === 'true'/);
assert.match(js, /window\.fetch\('\/',\s*\{/);
assert.match(js, /'Content-Type': 'application\/x-www-form-urlencoded'/);
assert.match(js, /window\.history\.replaceState\(\{\}, '', '\/advisory\/\?submitted=true#application-response'\)/);

assert.match(sitemap, /<loc>https:\/\/nickcavuoto\.com\/advisory\/<\/loc>/);
assert.match(routeGate, /ROUTES=\([\s\S]*?\/advisory\//);
assert.equal((routeGate.match(/node scripts\/qa-advisory-landing\.mjs \|\| fail=1/g) || []).length, 1);

assert.doesNotMatch(html, /[—]|&mdash;|&#8212;/);
assert.doesNotMatch(html, /mikekim\.com|Mike Kim/i);

console.log('Private Advisory landing contract: PASS');
