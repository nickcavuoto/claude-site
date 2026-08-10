#!/usr/bin/env node

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const cases = [
  { path: 'results/west-bay-pools/index.html', name: 'West Bay', slug: 'west-bay-pools', next: '/results/bmi-imaging/' },
  { path: 'results/bmi-imaging/index.html', name: 'BMI', slug: 'bmi-imaging', previous: '/results/west-bay-pools/', next: '/results/abundant-mines/' },
  { path: 'results/abundant-mines/index.html', name: 'Abundant Mines', slug: 'abundant-mines', previous: '/results/bmi-imaging/', next: '/results/glass-therapy/' },
  { path: 'results/glass-therapy/index.html', name: 'Glass Therapy', slug: 'glass-therapy', previous: '/results/abundant-mines/', next: '/results/honey-rock/' },
  { path: 'results/honey-rock/index.html', name: 'Honey Rock', slug: 'honey-rock', previous: '/results/glass-therapy/', next: '/results/lord-studio/' },
  { path: 'results/lord-studio/index.html', name: 'Lord Studio', slug: 'lord-studio', previous: '/results/honey-rock/', next: '/results/paychex/', editorial: true },
  { path: 'results/paychex/index.html', name: 'Paychex', slug: 'paychex', previous: '/results/lord-studio/', next: '/results/west-bay-pools/' }
];

for (const study of cases) {
  const html = readFileSync(new URL(`../${study.path}`, import.meta.url), 'utf8');

  for (const token of [
    '/assets/css/case-study.css', 'class="case-page"', 'class="case-intro"',
    'class="case-deck"', 'class="case-meta"', 'class="case-stage"',
    'class="case-outcomes"', 'data-dock-trigger', 'class="case-context"',
    'class="case-quote"', 'class="case-next"',
    `data-case="${study.slug}"`, '<picture class="case-picture">', 'class="src-note"', study.next
  ]) assert.ok(html.includes(token), `${study.name} missing ${token}`);
  if (study.editorial) {
    for (const marker of ['Leibovitz', 'Donald Miller', 'The Daily Wire', '12+ years']) {
      assert.ok(html.includes(marker), `${study.name} missing credibility marker ${marker}`);
    }
  } else {
    assert.ok(html.includes('class="case-evidence"'), `${study.name} missing class="case-evidence"`);
  }
  if (study.slug === 'paychex') {
    const deck = html.match(/<p\b[^>]*class="[^"]*\bcase-deck\b[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[1] || '';
    assert.match(deck, /\b28-year-old\b/, 'Paychex deck missing the owner-attested age claim');
  }
  assert.match(html, /class="[^"]*\bcase-chapter\b[^"]*"/, `${study.name} missing case chapter`);
  if (study.previous) assert.ok(html.includes(study.previous), `${study.name} missing previous-case link`);
  assert.doesNotMatch(html, /(?:—|\\u2014|&mdash;|&#8212;)/, `${study.name} contains a forbidden em dash form`);

  const nav = html.match(/<nav\b[^>]*class="[^"]*sx-casenav[^"]*"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(nav, `${study.name} missing case navigation`);
  for (const target of nav.matchAll(/<a\b[^>]*href="#([^"]+)"/g)) {
    assert.match(html, new RegExp(`\\bid="${target[1]}"`), `${study.name} navigation target #${target[1]} is missing`);
  }

  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${study.name} must have exactly one h1`);
  const siteHeader = html.match(/<header\b[^>]*class="[^"]*site-header[^"]*"[^>]*>[\s\S]*?<\/header>/)?.[0] || '';
  assert.ok(!siteHeader.includes('header-cta'), `${study.name} header must not include .header-cta`);
  assert.match(html, /<source\b[^>]*type="image\/avif"[^>]*srcset=/, `${study.name} missing AVIF source set`);
  assert.match(html, /<source\b[^>]*type="image\/webp"[^>]*srcset=/, `${study.name} missing WebP source set`);

  const accordionPanels = [...html.matchAll(/<[^>]*\bdata-acc-panel\b[^>]*>/g)];
  const hasStaticAccordionOverride = html.includes(`<noscript><style>[data-case="${study.slug}"] [data-acc-panel] { max-height: none !important; opacity: 1 !important; }</style></noscript>`);
  for (const [index, panel] of accordionPanels.entries()) {
    assert.ok(
      hasStaticAccordionOverride || !/(?:max-height\s*:\s*0|opacity\s*:\s*0)(?:\s*;|\s*(?=["]))/i.test(panel[0]),
      `${study.name} accordion panel ${index + 1} must be visible in static HTML`
    );
  }
}

console.log('PASS case-study semantic contract: seven migrated cases');
