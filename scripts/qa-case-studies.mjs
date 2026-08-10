#!/usr/bin/env node

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../results/west-bay-pools/index.html', import.meta.url), 'utf8');

for (const token of [
  '/assets/css/case-study.css', 'class="case-page"', 'class="case-intro"',
  'class="case-deck"', 'class="case-meta"', 'class="case-stage"',
  'class="case-outcomes"', 'data-dock-trigger', 'class="case-context"',
  'class="case-chapter"', 'class="case-evidence"', 'class="case-quote"',
  'class="case-next"', 'data-case="west-bay-pools"', '<picture class="case-picture">'
]) assert.ok(html.includes(token), `West Bay missing ${token}`);

const nav = html.match(/<nav\b[^>]*class="[^"]*sx-casenav[^"]*"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
assert.ok(nav, 'West Bay missing case navigation');
for (const target of nav.matchAll(/<a\b[^>]*href="#([^"]+)"/g)) {
  assert.match(html, new RegExp(`\\bid="${target[1]}"`), `West Bay navigation target #${target[1]} is missing`);
}

assert.equal((html.match(/<h1\b/g) || []).length, 1, 'West Bay must have exactly one h1');
const siteHeader = html.match(/<header\b[^>]*class="[^"]*site-header[^"]*"[^>]*>[\s\S]*?<\/header>/)?.[0] || '';
assert.ok(!siteHeader.includes('header-cta'), 'West Bay header must not include .header-cta');
assert.match(html, /<source\b[^>]*type="image\/avif"[^>]*srcset=/, 'West Bay missing AVIF source set');
assert.match(html, /<source\b[^>]*type="image\/webp"[^>]*srcset=/, 'West Bay missing WebP source set');

const accordionPanels = [...html.matchAll(/<[^>]*\bdata-acc-panel\b[^>]*>/g)];
assert.ok(accordionPanels.length > 0, 'West Bay missing accordion panels');
for (const [index, panel] of accordionPanels.entries()) {
  assert.doesNotMatch(
    panel[0],
    /(?:max-height\s*:\s*0|opacity\s*:\s*0)(?:\s*;|\s*(?=["']))/i,
    `West Bay accordion panel ${index + 1} must be visible in static HTML`
  );
}

console.log('PASS case-study semantic contract: West Bay reference');
