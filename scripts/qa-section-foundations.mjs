import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const sectionCss = readFileSync(new URL('../assets/css/section-patterns.css', import.meta.url), 'utf8');
const instrumentCss = readFileSync(new URL('../assets/css/instruments.css', import.meta.url), 'utf8');
const fixture = readFileSync(new URL('../design-system/index.html', import.meta.url), 'utf8');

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

assert.doesNotMatch(`${sectionCss}\n${instrumentCss}`, /font-family:\s*(?!var\(--font)/);
console.log('Shared section foundation QA passed.');
