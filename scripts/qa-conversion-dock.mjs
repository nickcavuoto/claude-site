import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);

function collectHtml(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === '.git' || entry.name === 'node_modules') return [];
    const path = new URL(`${entry.name}${entry.isDirectory() ? '/' : ''}`, directory);
    return entry.isDirectory() ? collectHtml(path) : entry.name.endsWith('.html') ? [path] : [];
  });
}

const enhancedDocuments = collectHtml(root)
  .filter((file) => fs.readFileSync(file, 'utf8').includes('/assets/js/enhance.js'));

assert.equal(enhancedDocuments.length, 29, 'expected 29 enhanced production documents');
for (const file of enhancedDocuments) {
  const html = fs.readFileSync(file, 'utf8');
  const relativeFile = file.pathname.replace(root.pathname, '');

  assert.ok(html.includes('/assets/js/conversion-dock.js'), `${relativeFile} missing dock script`);
  assert.ok(!html.includes('header-cta'), `${relativeFile} retains header CTA markup or orphaned CSS`);
  assert.ok(!html.includes('data-sx-dock'), `${relativeFile} must not include static dock markup`);
  if (!html.includes('class="mini-header"')) {
    assert.equal((html.match(/<header class="site-header">/g) || []).length, 1, `${relativeFile} must contain exactly one site header`);
  }
}

const source = fs.readFileSync(new URL('../assets/js/conversion-dock.js', import.meta.url), 'utf8');
const styles = fs.readFileSync(new URL('../assets/css/enhance.css', import.meta.url), 'utf8');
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
  "querySelectorAll('.case-evidence, .case-quote, .case-close, [data-accordion], [data-agents]')",
  'prefers-reduced-motion'
]) assert.ok(source.includes(token), `missing ${token}`);
assert.ok(source.includes("window.setTimeout(function () { compactDock('timer'); }, 6000)"), 'dock must retain its six-second timer');
assert.ok(styles.includes('.sx-dock[hidden]'), 'dock suppression must remove the fixed surface from layout');
const actionTarget = Number(styles.match(/\.sx-dock-action\s*\{[^}]*min-height:\s*(\d+)px/s)?.[1]);
const dismissTarget = styles.match(/\.sx-dock-dismiss\s*\{[^}]*min-width:\s*(\d+)px;[^}]*height:\s*(\d+)px/s)?.slice(1).map(Number);
assert.ok(actionTarget >= 44, 'dock action must have at least a 44px target');
assert.ok(dismissTarget && dismissTarget.every((size) => size >= 44), 'dock dismiss must have at least a 44px target');
assert.match(styles, /\.sx-dock\.is-compact\s+\.sx-dock-copy\s*\{\s*display:\s*none/s, 'compact dock must hide expanded copy');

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
  ['/accessibility/', null],
  ['/privacy-policy/', null],
  ['/terms/', null],
  ['/disclaimer/', null],
  ['/media-inquiries/', null],
  ['/speaking-inquiry/', null],
  ['/fractional-executive-inquiry/', null],
  ['/private-advisory-application/', null],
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

const lifecycle = context.createDockLifecycleState();
context.updateDockLifecycle(lifecycle, 'reveal');
assert.equal(context.isDockRenderable(lifecycle), true, 'revealed dock renders');
context.updateDockLifecycle(lifecycle, 'suppress', { reason: 'menu', value: true });
context.updateDockLifecycle(lifecycle, 'suppress', { reason: 'lens', value: true });
context.updateDockLifecycle(lifecycle, 'suppress', { reason: 'menu', value: false });
assert.equal(context.isDockRenderable(lifecycle), false, 'closing menu retains Lens suppression');
context.updateDockLifecycle(lifecycle, 'suppress', { reason: 'lens', value: false });
assert.equal(context.isDockRenderable(lifecycle), true, 'closing final overlay restores dock');
context.updateDockLifecycle(lifecycle, 'suppress', { reason: 'footer', value: true });
assert.equal(context.isDockRenderable(lifecycle), false, 'footer suppresses dock');
context.updateDockLifecycle(lifecycle, 'suppress', { reason: 'footer', value: false });
assert.equal(context.isDockRenderable(lifecycle), true, 'leaving footer restores dock');
context.updateDockLifecycle(lifecycle, 'suppress', { reason: 'content', value: true });
assert.equal(context.isDockRenderable(lifecycle), false, 'protected content suppresses dock');
context.updateDockLifecycle(lifecycle, 'suppress', { reason: 'content', value: false });
assert.equal(context.isDockRenderable(lifecycle), true, 'leaving protected content restores dock');
context.updateDockLifecycle(lifecycle, 'compact', { reason: 'timer' });
assert.equal(lifecycle.compact, true, 'timer compacts a visible dock');
context.updateDockLifecycle(lifecycle, 'dismiss');
assert.equal(context.isDockRenderable(lifecycle), false, 'dismissal hides dock');
context.updateDockLifecycle(lifecycle, 'reveal');
assert.equal(context.isDockRenderable(lifecycle), false, 'dismissed dock cannot reveal again');

const scrollPolicy = context.createScrollCompactionState();
context.beginDockScrollGesture(scrollPolicy);
context.noteDockReveal(scrollPolicy, 100);
assert.equal(context.noteDockScroll(scrollPolicy, 180), false, 'revealing gesture cannot compact');
assert.equal(context.noteDockScroll(scrollPolicy, 340), false, 'long inertial revealing gesture cannot compact');
assert.equal(context.armDockScrollCompaction(scrollPolicy), false, 'active revealing gesture cannot arm compaction');
context.endDockScrollGesture(scrollPolicy);
assert.equal(context.armDockScrollCompaction(scrollPolicy), true, 'idle after reveal arms a later gesture');
context.beginDockScrollGesture(scrollPolicy);
assert.equal(context.noteDockScroll(scrollPolicy, 360), false, 'subsequent gesture remains below threshold');
assert.equal(context.noteDockScroll(scrollPolicy, 378), true, 'subsequent meaningful gesture compacts');
context.endDockScrollGesture(scrollPolicy);
assert.equal(context.armDockScrollCompaction(scrollPolicy), true, 'later idle resets the anchor for another gesture');
assert.equal(context.noteDockScroll(scrollPolicy, 500), false, 'scroll without a user gesture does not compact');

const initialBounds = context.dockBoundsForViewport({ width: 354, height: 121 }, { width: 390, height: 844 });
assert.deepEqual(
  JSON.parse(JSON.stringify(initialBounds)),
  { top: 709, right: 376, bottom: 830, left: 22, width: 354, height: 121 },
  'portrait bounds anchor to current viewport'
);
const resizedBounds = context.dockBoundsForViewport({ width: 354, height: 121 }, { width: 844, height: 390 });
assert.deepEqual(
  JSON.parse(JSON.stringify(resizedBounds)),
  { top: 251, right: 826, bottom: 372, left: 472, width: 354, height: 121 },
  'hidden bounds re-anchor after orientation change'
);
const narrowerBounds = context.dockBoundsForViewport({ width: 354, height: 121 }, { width: 320, height: 700 });
assert.equal(narrowerBounds.width, 292, 'hidden bounds clamp to a narrower viewport');
assert.equal(narrowerBounds.bottom, 686, 'hidden bounds follow mobile chrome height changes');

console.log('Conversion dock route, lifecycle, geometry, and gesture contracts pass.');
