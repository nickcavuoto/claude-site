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
