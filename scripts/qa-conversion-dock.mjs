import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../assets/js/conversion-dock.js', import.meta.url), 'utf8');
const engine = source.match(/\/\* CONVERSION_DOCK_ENGINE_START \*\/([\s\S]*?)\/\* CONVERSION_DOCK_ENGINE_END \*\//)?.[1];

assert.ok(engine, 'conversion dock engine markers must be present');

for (const token of [
  'data-sx-dock', 'data-sx-dock-dismiss', 'data-sx-dock-action',
  "sessionStorage.setItem('ncDockDismissed', '1')",
  "new CustomEvent('nc:lens-request-open'",
  "new CustomEvent('nc:experience'",
  "addEventListener('nc:menu-open'",
  "addEventListener('nc:lens-open'",
  "querySelector('.site-footer')",
  'prefers-reduced-motion'
]) assert.ok(source.includes(token), `missing ${token}`);

const context = vm.createContext({});
vm.runInContext(engine, context);

const routeCases = [
  ['/', 'discovery'],
  ['/about/', 'discovery'],
  ['/results/', 'discovery'],
  ['/results/west-bay-pools/', 'case'],
  ['/results/paychex/', 'case'],
  ['/fractional-executive/', 'offer'],
  ['/owners-bottleneck-score/', 'offer'],
  ['/contact/', null],
  ['/privacy-policy/', null],
  ['/fractional-executive-inquiry/', null],
  ['/unknown-route/', null]
];

for (const [route, mode] of routeCases) {
  assert.equal(context.resolveDockConfig(route)?.mode ?? null, mode, route);
}

assert.equal(context.shouldRevealDock(
  context.resolveDockConfig('/results/west-bay-pools/'),
  { progress: 0.1, markerReached: false }
), false);
assert.equal(context.shouldRevealDock(
  context.resolveDockConfig('/results/west-bay-pools/'),
  { progress: 0.1, markerReached: true }
), true);
assert.equal(context.shouldRevealDock(
  context.resolveDockConfig('/fractional-executive/'),
  { progress: 0.24, markerReached: false }
), true);

console.log('Conversion dock route and reveal-policy contract passes.');
