#!/usr/bin/env node

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, '..');
const sourcePath = path.join(root, 'assets/js/enhance.js');
const source = fs.readFileSync(sourcePath, 'utf8');
const engineMatch = source.match(/\/\* STRATEGIC_LENS_ENGINE_START \*\/([\s\S]*?)\/\* STRATEGIC_LENS_ENGINE_END \*\//);

assert.ok(engineMatch, 'Strategic Lens engine markers are missing from assets/js/enhance.js');

for (const token of ["setAttribute('role', 'dialog')", "setAttribute('aria-modal', 'true')", 'data-sx-lens-option', 'data-sx-lens-next', 'lensDialog.scrollTop = 0', 'prefers-reduced-motion']) {
  assert.ok(source.includes(token), `missing ${token}`);
}

class LensCustomEvent {
  constructor(type, init = {}) { this.type = type; this.detail = init.detail; }
}

const context = vm.createContext({ CustomEvent: LensCustomEvent });
vm.runInContext(engineMatch[1], context, { filename: sourcePath });

assert.equal(typeof context.scoreLens, 'function', 'scoreLens must be defined');
assert.equal(typeof context.getLensResult, 'function', 'getLensResult must be defined');
assert.equal(typeof context.dispatchLensResultEvents, 'function', 'dispatchLensResultEvents must be defined');

const cases = [
  [['owner', 'now', 'diagnostic'], 'bottleneck'],
  [['urgent', 'now', 'session'], 'emergency'],
  [['advisor', 'ongoing', 'advisory'], 'advisory'],
  [['execution', 'long', 'embedded'], 'fractional'],
  [['peers', 'ongoing', 'peer'], 'shoulder'],
  [['room', 'event', 'speaking'], 'speaking']
];

for (const [answers, expected] of cases) {
  const result = context.getLensResult(answers);
  assert.ok(result, `missing result for ${answers.join(',')}`);
  assert.equal(result.id, expected, `${answers.join(',')} should recommend ${expected}`);
}

assert.equal(context.scoreLens([null, 'now', 'session']), null, 'incomplete answers must not score');
assert.equal(context.getLensResult(['owner', null, 'diagnostic']), null, 'incomplete answers must not render');

const pressureA = context.scoreLens(['owner', 'ongoing', 'advisory']).scores;
const pressureB = context.scoreLens(['urgent', 'ongoing', 'advisory']).scores;
assert.notDeepEqual(pressureA, pressureB, 'pressure answer must influence scores');

const horizonA = context.scoreLens(['advisor', 'now', 'advisory']).scores;
const horizonB = context.scoreLens(['advisor', 'long', 'advisory']).scores;
assert.notDeepEqual(horizonA, horizonB, 'horizon answer must influence scores');

const supportA = context.scoreLens(['advisor', 'ongoing', 'advisory']).scores;
const supportB = context.scoreLens(['advisor', 'ongoing', 'embedded']).scores;
assert.notDeepEqual(supportA, supportB, 'support answer must influence scores');

const outcomeIds = Object.keys(context.LENS_RESULTS);
assert.deepEqual(outcomeIds.sort(), ['advisory', 'bottleneck', 'emergency', 'fractional', 'shoulder', 'speaking']);

const primaryRoutes = new Set();
for (const outcome of Object.values(context.LENS_RESULTS)) {
  assert.ok(outcome.id && outcome.title && outcome.copy, `${outcome.id || 'unknown'} is incomplete`);
  assert.ok(Array.isArray(outcome.primary) && outcome.primary.length === 2, `${outcome.id} primary action is invalid`);
  assert.ok(Array.isArray(outcome.alternative) && outcome.alternative.length === 2, `${outcome.id} alternative action is invalid`);
  assert.ok(Array.isArray(outcome.supporting) && outcome.supporting.length === 2, `${outcome.id} supporting action is invalid`);
  assert.ok(!primaryRoutes.has(outcome.primary[1]), `${outcome.id} duplicates a primary route`);
  primaryRoutes.add(outcome.primary[1]);

  for (const route of [outcome.primary[1], outcome.alternative[1], outcome.supporting[1]]) {
    assert.ok(route.startsWith('/') && route.endsWith('/'), `${route} must be a canonical internal route`);
    const destination = route === '/' ? path.join(root, 'index.html') : path.join(root, route.slice(1), 'index.html');
    assert.ok(fs.existsSync(destination), `${route} does not resolve to a local page`);
  }
}

const emitted = [];
const target = { dispatchEvent(event) { emitted.push(event); return true; } };
const strategicDetail = {
  pressure: 'Execution or revenue needs an owner',
  horizon: 'The next 12 to 18 months',
  support: 'Embedded executive leadership',
  recommendation: 'fractional',
  ranked: ['fractional', 'advisory', 'emergency', 'bottleneck', 'shoulder', 'speaking']
};
assert.equal(context.dispatchLensResultEvents(target, context.LENS_RESULTS.fractional, strategicDetail), true);
assert.deepEqual(JSON.parse(JSON.stringify(emitted)), [
  { type: 'nc:strategic-lens-result', detail: strategicDetail },
  { type: 'nc:lens-result', detail: { id: 'fractional' } }
], 'a valid rendered recommendation must retain the strategic event and add one non-sensitive result event');
assert.deepEqual(Object.keys(emitted[1].detail), ['id'], 'nc:lens-result must contain only the approved result ID');

for (const result of [null, {}, { id: 'unknown' }, { id: '<script>' }]) {
  assert.equal(context.dispatchLensResultEvents(target, result, strategicDetail), false);
}
assert.equal(emitted.length, 2, 'invalid recommendations must emit nothing');
assert.equal((source.match(/new CustomEvent\('nc:lens-result'/g) || []).length, 1, 'enhance.js must create nc:lens-result in exactly one path');
assert.equal((source.match(/dispatchLensResultEvents\(window, result, \{/g) || []).length, 1, 'the valid Lens render path must invoke the result dispatcher exactly once');
assert.ok(source.includes("new CustomEvent('nc:lens-result', { detail: { id: result.id } })"), 'nc:lens-result must expose only result.id');

console.log('Strategic Lens contract: 6 outcomes verified');
