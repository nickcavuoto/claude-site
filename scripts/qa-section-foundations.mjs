import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const sectionCss = readFileSync(new URL('../assets/css/section-patterns.css', import.meta.url), 'utf8');
const instrumentCss = readFileSync(new URL('../assets/css/instruments.css', import.meta.url), 'utf8');
const fixture = readFileSync(new URL('../design-system/index.html', import.meta.url), 'utf8');
const sharedFixture = fixture.slice(fixture.indexOf('aria-label="Editorial section patterns"'));

for (const selector of [
  '.nc-chapter', '.nc-ledger', '.nc-comparison', '.nc-pause',
  '.nc-route-map', '.nc-reading-desk', '.nc-sequence'
]) {
  assert.ok(sectionCss.includes(selector), `missing ${selector}`);
  assert.ok(fixture.includes(selector.slice(1)), `fixture missing ${selector}`);
}

for (const selector of [
  '.nc-instrument', '.nc-instrument__controls', '.nc-instrument__option',
  '.nc-instrument__stage', '.nc-instrument__fallback'
]) assert.ok(instrumentCss.includes(selector), `missing ${selector}`);

for (const token of [
  'prefers-reduced-motion: reduce', ':focus-visible', 'min-height: 44px',
  'var(--font-sans)', 'var(--border-subtle)', 'var(--signal-on-dark)'
]) assert.ok(`${sectionCss}\n${instrumentCss}`.includes(token), `missing ${token}`);

assert.match(
  sectionCss,
  /\.nc-route-map\s*>\s*a\s*\{[^}]*min-height:\s*44px;/s,
  'route-map links must provide a 44px minimum touch target'
);

assert.match(fixture, /<section class="nc-instrument" data-nc-instrument="[^"]+"/, 'instrument fixture must use the published semantic section contract');
assert.match(fixture, /class="nc-instrument__controls" role="group" aria-label="[^"]+"/, 'instrument controls must expose a named group');
for (const [state, pattern] of [
  ['default', /class="nc-instrument__option" type="button">Default<\/button>/],
  ['documented hover', />Hover documentation<\/button>/],
  ['focusable', />Focusable<\/button>/],
  ['selected', /class="nc-instrument__option" type="button" aria-pressed="true">Selected<\/button>/],
  ['disabled', /class="nc-instrument__option" type="button" disabled>Disabled<\/button>/],
  ['error', /class="nc-instrument__option" type="button" aria-invalid="true">Error<\/button>/],
  ['loading', /class="nc-instrument__option" type="button" aria-busy="true">Loading<\/button>/],
  ['success', /class="nc-instrument__stage" data-nc-state="success" aria-live="polite"/],
  ['fallback', /class="nc-instrument__fallback\b/]
]) assert.match(fixture, pattern, `fixture missing explicit ${state} state`);
assert.match(instrumentCss, /\[aria-(?:pressed|selected)="true"\]::before\s*\{[^}]*content:\s*["']✓["']/s, 'selected instruments need an unmistakable non-color check indicator');

for (const [href, label] of [
  ['/work-with-nick/', 'Work With Nick'], ['/results/', 'Results'], ['/about/', 'About'],
  ['/speaking/', 'Speaking'], ['/second-to-none/', 'Second to None'], ['/insights/', 'Insights'],
  ['/contact/', 'Contact'], ['/media-inquiries/', 'Media Inquiries'],
  ['https://www.linkedin.com/in/nickcavuoto', 'LinkedIn'], ['https://x.com/nickcavuoto', 'X'],
  ['/privacy-policy/', 'Privacy'], ['/terms/', 'Terms'], ['/disclaimer/', 'Disclaimer'], ['/accessibility/', 'Accessibility']
]) assert.match(fixture, new RegExp(`<a(?: class="[^"]+")? href="${href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>${label}<\\/a>`), `fixture footer must use a real ${label} anchor`);
assert.doesNotMatch(fixture.slice(fixture.indexOf('aria-label="Orientation footer"')), /<button\b/, 'fixture footer navigation must not contain inert buttons');

for (const phrase of [
  'Not another idea. Not another slide deck.',
  'The move that changes what happens next.',
  'The visible problem is rarely the whole problem. My job is to find the thing affecting everything else.',
  'When the moment is important, the problem is complicated, and the right move is no longer obvious, that is usually where I belong.',
  'See the real problem.',
  'Make the right move.',
  'Four talks. One intent: recognition that moves.',
  'Inquiry received.',
  'Answer three quick questions and get a clearer next move. No form, no email, and no commitment.'
]) assert.ok(sharedFixture.includes(phrase), `fixture missing approved copy: ${phrase}`);

for (const phrase of [
  'Motion without an accountable next move.',
  'Truth over reassurance, movement over motion.',
  'The right question changes the room before the answer does.',
  'A clear operating picture makes the next conversation more useful.',
  'Name the constraint.',
  'Choose the accountable next move.',
  'Choose the conversation that moves the work.',
  'Success: the next step is ready when you are.',
  'Fallback: if the instrument is unavailable, book a fit call and we will begin with the constraint in front of you.'
]) assert.ok(!sharedFixture.includes(phrase), `fixture retains specimen copy: ${phrase}`);

assert.doesNotMatch(`${sectionCss}\n${instrumentCss}`, /font-family:\s*(?!var\(--font)/);
console.log('Shared section foundation QA passed.');
