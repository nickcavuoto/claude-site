import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../advisory/index.html', import.meta.url), 'utf8');
const thanks = fs.readFileSync(new URL('../advisory/thanks/index.html', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('../assets/css/advisory-landing.css', import.meta.url), 'utf8');
const js = fs.readFileSync(new URL('../assets/js/advisory-landing.js', import.meta.url), 'utf8');
const sitemap = fs.readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');
const routeGate = fs.readFileSync(new URL('../scripts/qa-routes.sh', import.meta.url), 'utf8');

assert.match(html, /<title>Private Advisory Application \| Nick Cavuoto<\/title>/);
assert.match(html, /<link rel="canonical" href="https:\/\/nickcavuoto\.com\/advisory\/">/);
assert.match(html, /<h1 id="advisory-title"><span>Private<\/span>\s+<span>Advisory\.<\/span><\/h1>/);
assert.equal((html.match(/<h1\b/g) || []).length, 1);
assert.match(html, /private-advisory-application-960\.avif 960w, \/assets\/img\/hero\/private-advisory-application-1440\.avif 1440w/);
assert.match(html, /private-advisory-application-960\.webp 960w, \/assets\/img\/hero\/private-advisory-application-1440\.webp 1440w/);
assert.match(html, /<img src="\/assets\/img\/hero\/private-advisory-application-1440\.jpg" alt="" width="1122" height="1402"/);
assert.doesNotMatch(html, /\/assets\/img\/hero\/private-advisory-1440\./);
assert.match(html, /<h2 id="application-title" tabindex="-1">A few questions\. A clear next step\.<\/h2>/);
assert.match(html, /<form\b(?=[^>]*\bname="advisory-application")(?=[^>]*\bmethod="POST")(?=[^>]*\baction="\/advisory\/thanks\/")(?=[^>]*\bdata-netlify="true")(?=[^>]*\bnetlify-honeypot="bot-field")(?=[^>]*\baria-busy="false")[^>]*>/);
assert.equal((html.match(/name="form-name" value="advisory-application"/g) || []).length, 1);
assert.equal((html.match(/name="bot-field"/g) || []).length, 1);
assert.match(html, /<p class="hp-field" hidden aria-hidden="true">/);
assert.match(html, /class="form-privacy"[\s\S]*href="\/privacy-policy\/"/);
assert.doesNotMatch(html, /data-advisory-success|submitted=true/);

const questions = [
  'Full name',
  'Email',
  'Phone',
  'Which best describes your current situation?',
  'What market do you primarily serve?',
  'What best describes your current business stage?',
  'Which describes your desired outcome in the next 90 days?',
  'How would you describe your readiness to invest in outside strategic support right now?',
  'Is there anything else I should know about you, the business, or what is at stake?'
];
for (const question of questions) assert.ok(html.includes(question), `Missing form question: ${question}`);

const approvedIcpChoices = [
  'I own an established business, but too much still depends on me',
  'I lead an established company and need clearer alignment or execution',
  'I am navigating a growth plateau, turnaround, or major transition',
  'Small to mid-sized businesses',
  'Established and profitable, but still heavily owner-dependent',
  'Growing quickly and feeling execution strain',
  'Identify the constraint affecting everything else',
  'Align the leadership team around the right priorities',
  'Reduce owner dependence and strengthen accountability',
  'I am actively looking for an advisor to begin soon'
];
for (const choice of approvedIcpChoices) assert.ok(html.includes(choice), `Missing ICP choice: ${choice}`);

for (const inheritedPhrase of [
  'personal brand',
  'Career professional',
  'thought leadership',
  'Write and launch a book',
  'primary income stream',
  'mentorship and implementation support'
]) {
  assert.ok(!html.includes(inheritedPhrase), `Reference-audience phrase remains: ${inheritedPhrase}`);
}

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

assert.match(css, /\.advisory-hero__grid\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*\.92fr\)\s+minmax\(0,\s*1\.08fr\)/s);
assert.match(css, /\.advisory-hero h1\s*\{[^}]*font:\s*400 clamp\(4\.75rem,\s*7\.4vw,\s*7\.25rem\)\/\.9 var\(--font-display\)/s);
assert.match(css, /\.advisory-hero h1 span\s*\{[^}]*display:\s*block/s);
assert.match(css, /\.advisory-hero__media\s*\{[^}]*display:\s*flex[^}]*padding:/s);
assert.doesNotMatch(css, /\.advisory-hero__media\s*\{[^}]*border-left:/s);
assert.match(css, /\.advisory-hero__media picture\s*\{[^}]*aspect-ratio:\s*4\s*\/\s*5/s);
assert.match(css, /\.application__grid\s*\{[^}]*grid-template-columns:/s);
assert.match(css, /@media \(max-width:\s*48rem\)[\s\S]*?\.advisory-hero__grid\s*\{[^}]*grid-template-columns:\s*1fr/s);
assert.match(css, /@media \(max-width:\s*48rem\)[\s\S]*?\.advisory-hero__media\s*\{[^}]*min-height:\s*0[^}]*padding:/s);
assert.doesNotMatch(css, /\.advisory-hero h1\s*\{[^}]*21vw/s);
assert.match(css, /@media \(max-width:\s*48rem\)[\s\S]*?\.application__grid\s*\{[^}]*grid-template-columns:\s*1fr/s);
assert.match(css, /\.choice input\s*\{[^}]*width:\s*20px[^}]*height:\s*20px/s);
assert.match(css, /\.choice\s*\{[^}]*min-height:\s*44px/s);
assert.doesNotMatch(css, /\.form-field fieldset\s*\{[^}]*display:\s*contents/s);
assert.match(css, /\.form-field > fieldset\s*\{[^}]*display:\s*grid[^}]*grid-template-columns:/s);
assert.match(css, /\.form-privacy\s*\{/);
assert.match(css, /\.advisory-receipt\s*\{/);

assert.match(js, /window\.fetch\('\/',\s*\{/);
assert.match(js, /'Content-Type': 'application\/x-www-form-urlencoded'/);
assert.match(js, /if \(!response \|\| !response\.ok\) throw new Error\('Submission failed'\)/);
assert.match(js, /form\.reset\(\)/);
assert.match(js, /window\.location\.assign\(form\.action\)/);
assert.match(js, /applicationTitle\.focus\(\{ preventScroll: true \}\)/);
assert.doesNotMatch(js, /submitted=true|location\.search|showSuccess/);

assert.match(thanks, /<meta name="robots" content="noindex, follow">/);
assert.match(thanks, /<link rel="canonical" href="https:\/\/nickcavuoto\.com\/advisory\/thanks\/">/);
assert.match(thanks, /<main id="main-content" tabindex="-1">/);
assert.match(thanks, /<h1[^>]*>Responses received\.<\/h1>/);
assert.match(thanks, /href="\/private-advisory\/"/);
assert.doesNotMatch(thanks, /<form\b|data-advisory-success|submitted=true/);

assert.match(sitemap, /<loc>https:\/\/nickcavuoto\.com\/advisory\/<\/loc>/);
assert.doesNotMatch(sitemap, /advisory\/thanks/);
assert.match(routeGate, /ROUTES=\([\s\S]*?\/advisory\//);
assert.match(routeGate, /ROUTES=\([\s\S]*?\/advisory\/thanks\//);
assert.match(routeGate, /MENU_EXEMPT="[^"]*advisory\/thanks\/index\.html/);
assert.equal((routeGate.match(/node scripts\/qa-advisory-landing\.mjs \|\| fail=1/g) || []).length, 1);

assert.doesNotMatch(html, /[—]|&mdash;|&#8212;/);
assert.doesNotMatch(html, /mikekim\.com|Mike Kim/i);

console.log('Private Advisory landing contract: PASS');
