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
  "top > 32 && shouldRevealDock",
  "Date.now() - revealTime > 300",
  "setSuppression('footer', entry.isIntersecting)",
  'var lastDockBounds = null',
  "querySelectorAll('.case-evidence, .case-quote, .case-close, [data-accordion], [data-agents]')",
  'prefers-reduced-motion'
]) assert.ok(source.includes(token), `missing ${token}`);
assert.ok(styles.includes('.sx-dock[hidden]'), 'dock suppression must remove the fixed surface from layout');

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

console.log('Conversion dock route and reveal-policy contract passes.');
