import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const productionDocuments = [
  'index.html', '404.html', 'about/index.html', 'accessibility/index.html',
  'contact/index.html', 'disclaimer/index.html', 'emergency-room/index.html',
  'fractional-executive/index.html', 'fractional-executive-inquiry/index.html',
  'insights/index.html', 'media-inquiries/index.html', 'owners-bottleneck-score/index.html',
  'privacy-policy/index.html', 'private-advisory/index.html',
  'private-advisory-application/index.html', 'results/index.html',
  'results/west-bay-pools/index.html', 'results/bmi-imaging/index.html',
  'results/abundant-mines/index.html', 'results/glass-therapy/index.html',
  'results/honey-rock/index.html', 'results/lord-studio/index.html',
  'results/paychex/index.html', 'second-to-none/index.html',
  'shoulder-to-shoulder/index.html', 'speaking/index.html',
  'speaking-inquiry/index.html', 'terms/index.html', 'work-with-nick/index.html'
];
const enhancedDocuments = productionDocuments.map((file) => new URL(file, root));

assert.equal(enhancedDocuments.length, 29, 'expected 29 enhanced production documents');
for (const file of enhancedDocuments) {
  const html = fs.readFileSync(file, 'utf8');
  const relativeFile = file.pathname.replace(root.pathname, '');

  assert.equal((html.match(/<script\b[^>]*\bsrc="\/assets\/js\/conversion-dock\.js\?v=20260812"[^>]*><\/script>/g) || []).length, 1, `${relativeFile} must load conversion-dock.js exactly once`);
  assert.match(html, /<script\b[^>]*\bsrc="\/assets\/js\/enhance\.js\?v=20260812"[^>]*><\/script>\s*<script\b[^>]*\bsrc="\/assets\/js\/conversion-dock\.js\?v=20260812"[^>]*><\/script>/, `${relativeFile} must load conversion-dock.js immediately after enhance.js`);
  assert.ok(!html.includes('header-cta'), `${relativeFile} retains header CTA markup or orphaned CSS`);
  assert.ok(!html.includes('data-sx-dock'), `${relativeFile} must not include static dock markup`);
  if (!html.includes('class="mini-header"')) {
    assert.equal((html.match(/<header class="site-header">/g) || []).length, 1, `${relativeFile} must contain exactly one site header`);
  }
}

const source = fs.readFileSync(new URL('../assets/js/conversion-dock.js', import.meta.url), 'utf8');
const routeContextSource = fs.readFileSync(new URL('../assets/js/route-context.js', import.meta.url), 'utf8');
const styles = fs.readFileSync(new URL('../assets/css/enhance.css', import.meta.url), 'utf8');
const engine = source.match(/\/\* CONVERSION_DOCK_ENGINE_START \*\/([\s\S]*?)\/\* CONVERSION_DOCK_ENGINE_END \*\//)?.[1];
const routeContextEngine = routeContextSource.match(/\/\* ROUTE_CONTEXT_ENGINE_START \*\/([\s\S]*?)\/\* ROUTE_CONTEXT_ENGINE_END \*\//)?.[1];

assert.ok(engine, 'conversion dock engine markers must be present');
assert.ok(routeContextEngine, 'route context engine markers must be present');

for (const token of [
  'data-sx-dock', 'data-sx-dock-dismiss', 'data-sx-dock-action',
  "sessionStorage.setItem('ncDockDismissed', '1')",
  "new CustomEvent('nc:lens-request-open'",
  "new CustomEvent('nc:experience'",
  'registerDockOverlaySuppression',
  "'nc:menu-request-open'",
  "'nc:menu-closed'",
  "'nc:lens-request-open'",
  "'nc:quicknav-request-open'",
  "'nc:quicknav-close'",
  "document.addEventListener('visibilitychange'",
  'scheduleDockRevealCheck',
  'syncFooterSuppression',
  "querySelector('.site-footer')",
  'dockProtectedContentSelector',
  'protectedContentOverlapsDockBounds',
  'prefers-reduced-motion'
]) assert.ok(source.includes(token), `missing ${token}`);
assert.doesNotMatch(styles, /\.sx-lens-launch(?:-label)?\b/, 'retired Strategic Lens launcher CSS must not return');
assert.doesNotMatch(source, /sx-lens-launch(?:-label)?/, 'retired Strategic Lens launcher DOM must not return');
assert.doesNotMatch(source, /DOCK_CONFIGS|DISCOVERY_ROUTES|OFFER_ROUTES|CASE_ROUTES/, 'dock must not duplicate route-context configuration');
assert.match(source, /action\s*=\s*document\.createElement\('a'\);\s*action\.href\s*=\s*config\.href/s, 'discovery action must remain a real fallback anchor');
assert.match(source, /if \(config\.action === 'lens'\)[\s\S]{0,320}else if \(isExternalDockDestination\(config\.href\)\) \{\s*action\.target = '_blank';\s*action\.rel = 'noopener';/s, 'only external dock destinations may receive new-tab attributes');
assert.match(source, /action\.setAttribute\('aria-haspopup', 'dialog'\)[\s\S]{0,180}action\.setAttribute\('aria-controls', lensController\.id\)/, 'available Lens controller must expose dialog trigger semantics');
assert.match(source, /if \(requestStrategicLens\(window, action\)\) event\.preventDefault\(\)/, 'fallback navigation may only be prevented after controller acknowledgement');
assert.doesNotMatch(source, /dock-action', 'calendly'/, 'internal dock actions must not be reported as Calendly');
assert.equal((source.match(/document\.addEventListener\('focusin'/g) || []).length, 1, 'dock focus protection must use one capture listener');
assert.match(source, /document\.addEventListener\('focusout'[\s\S]{0,260}requestAnimationFrame[\s\S]{0,260}document\.activeElement/s, 'focusout must reconcile protected focus on the next frame');
assert.match(source, /registerDockGeometryRefresh\(window, window\.location\.pathname, function \(\) \{\s*syncFooterSuppression\(\);\s*syncGeometricContentSuppression\(\);\s*\}\);/s, 'Results experience events must synchronously refresh the production footer and protected-content geometry');
assert.match(source, /contentReleaseTimer/, 'protected-content release needs a stable idle timer');
assert.match(source, /window\.setTimeout\([\s\S]{0,420}protectedContentOverlapsDock\(\)[\s\S]{0,420}setDockContentSuppression\(contentSuppression, 'geometry', false\)[\s\S]{0,120},\s*3\d\d\)/s, 'dock must wait for a safe settled gap before returning');
assert.match(source, /state:\s*dockComponentState\(dockState\)/, 'dock measurement events must include component state');
assert.ok(styles.includes('.sx-dock[hidden]'), 'dock suppression must remove the fixed surface from layout');
assert.match(styles, /\.sx-dock\.is-compact\[hidden\][^{]*\{[^}]*display:\s*none/s, 'compact hidden dock must authoritatively resolve to display none');
const actionTarget = Number(styles.match(/\.sx-dock-action\s*\{[^}]*min-height:\s*(\d+)px/s)?.[1]);
const dismissTarget = styles.match(/\.sx-dock-dismiss\s*\{[^}]*min-width:\s*(\d+)px;[^}]*height:\s*(\d+)px/s)?.slice(1).map(Number);
assert.ok(actionTarget >= 44, 'dock action must have at least a 44px target');
assert.ok(dismissTarget && dismissTarget.every((size) => size >= 44), 'dock dismiss must have at least a 44px target');
assert.match(styles, /\.sx-dock\.is-compact\s+\.sx-dock-copy\s*\{\s*display:\s*none/s, 'compact dock must hide expanded copy');

class FakeCustomEvent {
  constructor(type, init = {}) {
    this.type = type;
    this.cancelable = Boolean(init.cancelable);
    this.detail = init.detail;
    this.defaultPrevented = false;
  }
  preventDefault() { if (this.cancelable) this.defaultPrevented = true; }
}
const routeContext = vm.createContext({ window: {}, URLSearchParams });
vm.runInContext(routeContextEngine, routeContext);
const context = vm.createContext({
  CustomEvent: FakeCustomEvent,
  window: { NCRouteContext: { resolve: routeContext.resolveRouteContext } }
});
vm.runInContext(engine, context);

const bodyOrder = [{ id: 'skip' }, { id: 'header' }, { id: 'main' }, { id: 'footer' }];
const fakeMain = bodyOrder[2];
const fakeBody = {
  insertBefore(node, reference) { bodyOrder.splice(bodyOrder.indexOf(reference), 0, node); },
  appendChild(node) { bodyOrder.push(node); }
};
const fakeDocument = {
  body: fakeBody,
  querySelector(selector) {
    if (selector === 'main') return fakeMain;
    if (selector === '#main-content') return fakeMain;
    return null;
  }
};
const fakeDock = { id: 'dock' };
context.insertDockInReadingOrder(fakeDock, fakeDocument);
assert.deepEqual(bodyOrder.map((node) => node.id), ['skip', 'header', 'dock', 'main', 'footer'], 'dock must enter the ordinary sequence before main content and footer');
assert.equal(context.dockDismissFocusTarget(fakeDocument), fakeMain, 'dismissal hands focus to stable main content');

const presentation = context.createDockPresentationState();
const suppressedFirst = context.createDockLifecycleState();
const suppressedReadability = context.createDockReadabilityState(true);
context.updateDockLifecycle(suppressedFirst, 'suppress', { reason: 'content', value: true });
context.updateDockLifecycle(suppressedFirst, 'reveal');
assert.equal(context.noteDockPresentation(suppressedFirst, presentation), false, 'suppressed reveal is not an impression');
assert.equal(context.isDockReadable(suppressedFirst, suppressedReadability), false, 'suppressed reveal is not readable');
context.updateDockLifecycle(suppressedFirst, 'suppress', { reason: 'content', value: false });
assert.equal(context.noteDockPresentation(suppressedFirst, presentation), true, 'first renderable state emits the one visible impression');
assert.equal(suppressedFirst.compact, false, 'first renderable state remains expanded');
assert.equal(context.noteDockPresentation(suppressedFirst, presentation), false, 'visible impression is one-shot');
context.updateDockLifecycle(suppressedFirst, 'suppress', { reason: 'footer', value: true });
context.updateDockLifecycle(suppressedFirst, 'suppress', { reason: 'footer', value: false });
assert.equal(context.noteDockPresentation(suppressedFirst, presentation), false, 'BFCache-like restoration cannot duplicate the visible impression');

const handledRequestEvents = [];
const handled = context.requestStrategicLens({
  dispatchEvent(event) {
    handledRequestEvents.push(event);
    event.preventDefault();
    return false;
  }
}, { id: 'action' });
assert.equal(handled, true, 'cancelled Lens request acknowledges that the controller handled navigation');
assert.equal(handledRequestEvents[0].cancelable, true, 'Lens request must be cancelable');
assert.equal(context.requestStrategicLens({ dispatchEvent: () => true }, { id: 'action' }), false, 'missing Lens controller leaves fallback navigation unhandled');

const footerJumpLifecycle = context.createDockLifecycleState();
const footerJumpPresentation = context.createDockPresentationState();
const caseConfig = context.resolveDockConfig('/results/west-bay-pools/');
let footerJumpImpressions = 0;
context.reconcileDockFooter(footerJumpLifecycle, { top: 5000, bottom: 5300 }, 844);
assert.equal(context.shouldRevealDockNow(caseConfig, footerJumpLifecycle, { top: 0, progress: 0 }, context.dockRevealThreshold('/results/west-bay-pools/')), false, 'top position remains unrevealed before the direct footer jump');
assert.equal(context.noteDockPresentation(footerJumpLifecycle, footerJumpPresentation), false, 'top position does not spend the impression');
context.reconcileDockFooter(footerJumpLifecycle, { top: 720, bottom: 980 }, 844);
assert.equal(footerJumpLifecycle.suppression.footer, true, 'direct footer jump synchronously suppresses before observer delivery');
assert.equal(context.shouldRevealDockNow(caseConfig, footerJumpLifecycle, { top: 5000, progress: 0.9 }, context.dockRevealThreshold('/results/west-bay-pools/')), false, 'footer-first jump cannot enter the reveal path');
assert.equal(context.noteDockPresentation(footerJumpLifecycle, footerJumpPresentation), false, 'footer-first jump cannot spend the impression');
context.reconcileDockFooter(footerJumpLifecycle, { top: 1100, bottom: 1400 }, 844);
assert.equal(footerJumpLifecycle.suppression.footer, false, 'safe content synchronously clears footer suppression');
if (context.shouldRevealDockNow(caseConfig, footerJumpLifecycle, { top: 3200, progress: 0.4 }, context.dockRevealThreshold('/results/west-bay-pools/'))) {
  context.updateDockLifecycle(footerJumpLifecycle, 'reveal');
  if (context.noteDockPresentation(footerJumpLifecycle, footerJumpPresentation)) footerJumpImpressions += 1;
}
assert.equal(context.dockComponentState(footerJumpLifecycle), 'expanded', 'first safe presentation after footer jump is expanded');
assert.equal(footerJumpImpressions, 1, 'first safe presentation emits one impression');
assert.equal(context.noteDockPresentation(footerJumpLifecycle, footerJumpPresentation), false, 'later reconciliation cannot duplicate the impression');

const expected = [
  ['/', 'lens', '/work-with-nick/'],
  ['/about/', 'lens', '/work-with-nick/'],
  ['/work-with-nick/', 'lens', '/work-with-nick/'],
  ['/owners-bottleneck-score/', 'lens', '/work-with-nick/'],
  ['/emergency-room/', 'link', 'https://calendly.com/nickcavuoto/the-emergency-room-60-minute-session'],
  ['/private-advisory/', 'link', '/private-advisory-application/'],
  ['/fractional-executive/', 'link', '/fractional-executive-inquiry/'],
  ['/shoulder-to-shoulder/', 'anchor', '#founding-interest'],
  ['/results/', 'link', '/work-with-nick/'],
  ['/results/west-bay-pools/', 'link', '/fractional-executive/'],
  ['/results/bmi-imaging/', 'link', '/fractional-executive/'],
  ['/results/abundant-mines/', 'link', '/fractional-executive/'],
  ['/results/paychex/', 'link', '/fractional-executive/'],
  ['/results/glass-therapy/', 'link', '/private-advisory/'],
  ['/results/honey-rock/', 'link', '/private-advisory/'],
  ['/results/lord-studio/', 'link', '/private-advisory/'],
  ['/speaking/', 'link', '/speaking-inquiry/'],
  ['/second-to-none/', 'anchor', '#follow'],
  ['/insights/', 'anchor', '#subscribe'],
  ['/media-inquiries/', 'anchor', '#media-form'],
  ['/contact/', null, null],
  ['/private-advisory-application/', null, null],
  ['/fractional-executive-inquiry/', null, null],
  ['/speaking-inquiry/', null, null],
  ['/privacy-policy/', null, null],
  ['/terms/', null, null],
  ['/disclaimer/', null, null],
  ['/accessibility/', null, null],
  ['/404.html', null, null],
  ['/design-system/', null, null]
];

for (const [route, action, href] of expected) {
  const config = context.resolveDockConfig(route);
  assert.equal(config?.action ?? null, action, `${route} action`);
  assert.equal(config?.href ?? null, href, `${route} href`);
}

assert.equal(context.isExternalDockDestination('https://calendly.com/nickcavuoto/the-emergency-room-60-minute-session'), true, 'external http destinations open separately');
assert.equal(context.isExternalDockDestination('/private-advisory-application/'), false, 'internal routes stay in the current tab');
assert.equal(context.isExternalDockDestination('#founding-interest'), false, 'anchor routes stay in the current tab');
assert.equal(context.isExternalDockDestination('/work-with-nick/'), false, 'Lens fallbacks stay in the current tab');

const anchorDocuments = new Map([
  ['/shoulder-to-shoulder/', 'shoulder-to-shoulder/index.html'],
  ['/second-to-none/', 'second-to-none/index.html'],
  ['/insights/', 'insights/index.html'],
  ['/media-inquiries/', 'media-inquiries/index.html']
]);
for (const [route, relativeFile] of anchorDocuments) {
  const config = context.resolveDockConfig(route);
  const html = fs.readFileSync(new URL(relativeFile, root), 'utf8');
  const anchorId = config.href.slice(1);
  assert.match(html, new RegExp(`\\bid=["']${anchorId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`), `${route} dock anchor must exist in its owning document`);
  let scrolled = null;
  const target = { scrollIntoView(options) { scrolled = options; } };
  const location = { hash: '' };
  const activated = context.activateDockAnchor(config, { getElementById(id) { return id === anchorId ? target : null; } }, location);
  assert.equal(activated, true, `${route} dock anchor must activate through the production helper`);
  assert.equal(location.hash, config.href, `${route} activation must update the fragment`);
  assert.deepEqual(JSON.parse(JSON.stringify(scrolled)), { block: 'start' }, `${route} activation must move the owning section into view`);
}

const contentSuppression = context.createDockContentSuppressionState();
assert.equal(context.setDockContentSuppression(contentSuppression, 'geometry', true), true, 'geometric overlap suppresses the dock');
assert.equal(context.setDockContentSuppression(contentSuppression, 'focus', true), true, 'protected focus composes with overlap suppression');
assert.equal(context.setDockContentSuppression(contentSuppression, 'focus', false), true, 'leaving protected focus cannot clear active overlap suppression');
assert.equal(context.setDockContentSuppression(contentSuppression, 'geometry', false), false, 'clearing the final suppression source restores the dock');
assert.equal(context.isDockFocusProtectedTarget({ closest: (selector) => selector === 'form, [data-dock-protect]' ? {} : null }), true, 'form and protected-content focus suppresses the dock');
assert.equal(context.isDockFocusProtectedTarget({ closest: () => null }), false, 'ordinary focus leaves dock visibility to geometry');

const homeProtectedSelector = context.dockProtectedContentSelector(context.resolveDockRouteContext('/'));
assert.equal(homeProtectedSelector, '[data-dock-protect]', 'eligible non-case routes suppress geometry only for explicit protected zones');
const caseProtectedSelector = context.dockProtectedContentSelector(context.resolveDockRouteContext('/results/west-bay-pools/'));
for (const selector of ['[data-dock-protect]', '.case-evidence', '.case-quote', '.case-close', '[data-accordion]', '[data-agents]']) {
  assert.ok(caseProtectedSelector.split(', ').includes(selector), `case geometry retains ${selector}`);
}
const dockBounds = { top: 691, right: 372, bottom: 812, left: 26 };
assert.equal(context.protectedContentOverlapsDockBounds([
  { getBoundingClientRect: () => ({ top: 700, right: 390, bottom: 820, left: 0 }) }
], dockBounds), true, 'an explicit protected zone overlapping the dock suppresses it');
assert.equal(context.protectedContentOverlapsDockBounds([
  { getBoundingClientRect: () => ({ top: 400, right: 390, bottom: 650, left: 0 }) },
  { getBoundingClientRect: () => ({ top: 700, right: 20, bottom: 820, left: 0 }) }
], dockBounds), false, 'zones above or horizontally outside the dock do not suppress it');
assert.equal(context.protectedContentOverlapsDockBounds([], dockBounds), false, 'routes without protected zones remain unaffected');

const resultsRefreshListeners = new Map();
const resultsRefreshTarget = {
  addEventListener(type, listener) { resultsRefreshListeners.set(type, listener); },
  dispatchEvent(event) { resultsRefreshListeners.get(event.type)?.(event); }
};
let resultsGeometryRefreshes = 0;
context.registerDockGeometryRefresh(resultsRefreshTarget, '/results/', () => {
  resultsGeometryRefreshes += 1;
});
resultsRefreshTarget.dispatchEvent({
  type: 'nc:experience',
  detail: { event: 'dock-reveal', route: '/results/', mode: 'results', state: 'expanded', action: '' }
});
assert.equal(resultsGeometryRefreshes, 0, 'dock-originated experience events cannot recurse into geometry refresh');
resultsRefreshTarget.dispatchEvent({
  type: 'nc:experience',
  detail: { event: 'results_filter', route: '/about/', mode: 'results', state: 'matched', action: 'all' }
});
assert.equal(resultsGeometryRefreshes, 0, 'a mismatched route cannot refresh Results geometry');
resultsRefreshTarget.dispatchEvent({
  type: 'nc:experience',
  detail: { event: 'results_filter', route: '/results/', mode: 'results', state: 'matched', action: 'all' }
});
assert.equal(resultsGeometryRefreshes, 1, 'a committed Results filter change refreshes dock geometry synchronously');

const nonResultsRefreshTarget = {
  addEventListener(type, listener) { resultsRefreshListeners.set(`other:${type}`, listener); }
};
context.registerDockGeometryRefresh(nonResultsRefreshTarget, '/private-advisory/', () => {
  resultsGeometryRefreshes += 1;
});
assert.equal(resultsRefreshListeners.has('other:nc:experience'), false, 'routes without dynamic Results geometry do not register the refresh listener');

const revealThresholds = [
  ['/', 0.30], ['/about/', 0.30], ['/results/', 0.30], ['/insights/', 0.30], ['/speaking/', 0.30], ['/second-to-none/', 0.30], ['/media-inquiries/', 0.30],
  ['/work-with-nick/', 0.24], ['/owners-bottleneck-score/', 0.24], ['/emergency-room/', 0.24], ['/private-advisory/', 0.24], ['/fractional-executive/', 0.24], ['/shoulder-to-shoulder/', 0.24],
  ['/results/west-bay-pools/', 0.28], ['/results/bmi-imaging/', 0.28], ['/results/abundant-mines/', 0.28], ['/results/paychex/', 0.28], ['/results/glass-therapy/', 0.28], ['/results/honey-rock/', 0.28], ['/results/lord-studio/', 0.28]
];

for (const [route, threshold] of revealThresholds) {
  const config = context.resolveDockConfig(route);
  assert.equal(context.dockRevealThreshold(route), threshold, `${route} retains its presentation threshold`);
  assert.equal(context.shouldRevealDock(config, { progress: threshold - 0.01, markerReached: false }, threshold), false, `${route} does not reveal before its threshold`);
  assert.equal(context.shouldRevealDock(config, { progress: threshold, markerReached: false }, threshold), true, `${route} reveals at its threshold`);
}

for (const route of [
  '/results/west-bay-pools/', '/results/bmi-imaging/', '/results/abundant-mines/', '/results/paychex/',
  '/results/glass-therapy/', '/results/honey-rock/', '/results/lord-studio/'
]) {
  assert.equal(context.isCaseDockRoute(context.resolveDockRouteContext(route)), true, `${route} enables geometric protected-content suppression`);
}
for (const route of ['/', '/work-with-nick/', '/emergency-room/', '/private-advisory/', '/speaking/', '/media-inquiries/', '/contact/']) {
  assert.equal(context.isCaseDockRoute(context.resolveDockRouteContext(route)), false, `${route} does not enable case-only geometric suppression`);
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
  { progress: 0.24, markerReached: false },
  context.dockRevealThreshold('/fractional-executive/')
), true);

const lifecycle = context.createDockLifecycleState();
assert.equal(context.dockComponentState(lifecycle), 'hidden', 'initial dock event state is hidden');
context.updateDockLifecycle(lifecycle, 'reveal');
assert.equal(context.isDockRenderable(lifecycle), true, 'revealed dock renders');
assert.equal(context.dockComponentState(lifecycle), 'expanded', 'revealed dock event state is expanded');
context.updateDockLifecycle(lifecycle, 'suppress', { reason: 'menu', value: true });
assert.equal(context.dockComponentState(lifecycle), 'suppressed', 'suppressed dock event state is explicit');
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
assert.equal(context.dockComponentState(lifecycle), 'compact', 'compacted dock event state is explicit');
context.updateDockLifecycle(lifecycle, 'dismiss');
assert.equal(context.isDockRenderable(lifecycle), false, 'dismissal hides dock');
assert.equal(context.dockComponentState(lifecycle), 'dismissed', 'dismissed dock event state is explicit');
context.updateDockLifecycle(lifecycle, 'reveal');
assert.equal(context.isDockRenderable(lifecycle), false, 'dismissed dock cannot reveal again');

const compactLifecycle = context.createDockLifecycleState();
context.updateDockLifecycle(compactLifecycle, 'reveal');
context.updateDockLifecycle(compactLifecycle, 'compact');
for (const reason of ['menu', 'lens', 'quicknav', 'footer', 'content']) {
  context.updateDockLifecycle(compactLifecycle, 'suppress', { reason, value: true });
  assert.equal(context.isDockRenderable(compactLifecycle), false, `compact dock must suppress for ${reason}`);
  context.updateDockLifecycle(compactLifecycle, 'suppress', { reason, value: false });
  assert.equal(context.isDockRenderable(compactLifecycle), true, `compact dock must restore after ${reason}`);
}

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
assert.equal(context.isInteractiveInputTarget({ closest: () => ({}) }), true, 'interactive controls are recognized as click origins');
assert.equal(context.isInteractiveInputTarget({ closest: () => null }), false, 'page surfaces remain eligible direct-scroll origins');
assert.equal(context.isInteractiveInputTarget({ isContentEditable: true, closest: () => null }), true, 'editable surfaces are interactive origins');

const interactiveTarget = { closest: () => ({}) };
const pageTarget = { closest: () => null, tagName: 'DIV' };
const activationPolicy = context.createScrollCompactionState();
context.noteDockReveal(activationPolicy, 100);
context.endDockScrollGesture(activationPolicy);
context.armDockScrollCompaction(activationPolicy);
context.beginDockScrollGesture(activationPolicy);
context.noteDockScroll(activationPolicy, 120);
assert.equal(
  context.beginDockKeyboardIntent(activationPolicy, { key: ' ', target: interactiveTarget }),
  'activation',
  'Space on a button is activation rather than page-scroll intent'
);
assert.equal(context.noteDockScroll(activationPolicy, 180), false, 'Space activation cancels the prior scroll candidate');
assert.equal(
  context.beginDockKeyboardIntent(activationPolicy, { key: 'Enter', target: interactiveTarget }),
  'activation',
  'Enter on a link is activation rather than page-scroll intent'
);
context.endDockKeyboardIntent(activationPolicy, { key: ' ', target: interactiveTarget });
assert.equal(context.armDockScrollCompaction(activationPolicy), true, 'activation completion permits a fresh idle boundary');
assert.equal(
  context.beginDockKeyboardIntent(activationPolicy, { key: 'PageDown', target: pageTarget }),
  'scroll',
  'page-scroll keys on document content retain keyboard scroll intent'
);
assert.equal(context.noteDockScroll(activationPolicy, 220), true, 'a later keyboard page-scroll gesture can compact');
context.endDockKeyboardIntent(activationPolicy, { key: 'PageDown', target: pageTarget });

const tapPolicy = context.createScrollCompactionState();
context.noteDockReveal(tapPolicy, 100);
context.endDockScrollGesture(tapPolicy);
context.armDockScrollCompaction(tapPolicy);
context.beginDockScrollGesture(tapPolicy);
context.noteDockScroll(tapPolicy, 120);
context.endDockScrollGesture(tapPolicy);
const tapIntent = context.createDockDirectIntentState();
assert.equal(
  context.beginDockDirectIntent(tapIntent, tapPolicy, { type: 'pointer', interactive: true, x: 8, y: 8 }),
  true,
  'an interactive pointer start begins a tap-versus-drag candidate'
);
assert.equal(context.endDockDirectIntent(tapIntent, tapPolicy), 'activation', 'a pointer tap remains activation');
assert.equal(context.noteDockScroll(tapPolicy, 180), false, 'an immediate menu tap cannot inherit the preceding gesture');

const touchTapPolicy = context.createScrollCompactionState();
context.noteDockReveal(touchTapPolicy, 100);
context.endDockScrollGesture(touchTapPolicy);
context.armDockScrollCompaction(touchTapPolicy);
const touchTapIntent = context.createDockDirectIntentState();
context.beginDockDirectIntent(touchTapIntent, touchTapPolicy, { type: 'touch', interactive: true, x: 14, y: 18 });
assert.equal(context.moveDockDirectIntent(touchTapIntent, touchTapPolicy, 20, 23), false, 'small touch movement stays a tap');
assert.equal(context.endDockDirectIntent(touchTapIntent, touchTapPolicy), 'activation', 'interactive touch tap does not become scroll intent');

const dragPolicy = context.createScrollCompactionState();
context.noteDockReveal(dragPolicy, 100);
context.endDockScrollGesture(dragPolicy);
context.armDockScrollCompaction(dragPolicy);
const dragIntent = context.createDockDirectIntentState();
context.beginDockDirectIntent(dragIntent, dragPolicy, { type: 'pointer', interactive: true, x: 20, y: 20 });
assert.equal(context.moveDockDirectIntent(dragIntent, dragPolicy, 23, 25), false, 'interactive pointer movement below threshold remains activation');
assert.equal(context.moveDockDirectIntent(dragIntent, dragPolicy, 20, 48), true, 'interactive pointer drag crosses into scroll intent');
assert.equal(context.noteDockScroll(dragPolicy, 140), true, 'confirmed drag from an interactive origin can compact');
assert.equal(context.endDockDirectIntent(dragIntent, dragPolicy), 'scroll', 'confirmed interactive drag ends as scroll intent');

const ordinaryDirectPolicy = context.createScrollCompactionState();
context.noteDockReveal(ordinaryDirectPolicy, 100);
context.endDockScrollGesture(ordinaryDirectPolicy);
context.armDockScrollCompaction(ordinaryDirectPolicy);
const ordinaryIntent = context.createDockDirectIntentState();
context.beginDockDirectIntent(ordinaryIntent, ordinaryDirectPolicy, { type: 'touch', interactive: false, x: 40, y: 60 });
assert.equal(context.noteDockScroll(ordinaryDirectPolicy, 138), true, 'ordinary later direct-scroll gesture compacts');
assert.equal(context.endDockDirectIntent(ordinaryIntent, ordinaryDirectPolicy), 'scroll', 'noninteractive direct input remains scroll intent');
const clearedDirectIntent = context.createDockDirectIntentState();
const clearedDirectPolicy = context.createScrollCompactionState();
clearedDirectPolicy.armed = true;
context.beginDockDirectIntent(clearedDirectIntent, clearedDirectPolicy, { type: 'touch', interactive: false, x: 2, y: 3 });
context.resetDockDirectIntent(clearedDirectIntent);
context.cancelDockScrollCandidate(clearedDirectPolicy);
assert.equal(clearedDirectIntent.active, false, 'page lifecycle cleanup clears active direct input');
assert.equal(clearedDirectPolicy.armed, false, 'page lifecycle cleanup cannot retain a stale compaction candidate');

const portraitInsets = context.resolveDockGeometry(
  { width: '26px', borderRightWidth: '18px', height: '32px' },
  { maxWidth: '346px' }
);
assert.deepEqual(
  JSON.parse(JSON.stringify(portraitInsets)),
  { left: 26, right: 18, bottom: 32, maxWidth: 346 },
  'resolved production CSS geometry retains independent side and bottom values'
);
const initialBounds = context.dockBoundsForViewport(
  { width: 354, height: 121 },
  { width: 390, height: 844 },
  portraitInsets
);
assert.deepEqual(
  JSON.parse(JSON.stringify(initialBounds)),
  { top: 691, right: 372, bottom: 812, left: 26, width: 346, height: 121 },
  'portrait bounds honor independently resolved safe-area offsets'
);
const landscapeInsets = context.resolveDockGeometry(
  { width: '34px', borderRightWidth: '20px', height: '28px' },
  { maxWidth: '790px' }
);
const resizedBounds = context.dockBoundsForViewport(
  { width: 354, height: 121 },
  { width: 844, height: 390 },
  landscapeInsets
);
assert.deepEqual(
  JSON.parse(JSON.stringify(resizedBounds)),
  { top: 241, right: 824, bottom: 362, left: 470, width: 354, height: 121 },
  'hidden bounds re-anchor with newly resolved orientation safe areas'
);
const narrowInsets = context.resolveDockGeometry(
  { width: '22px', borderRightWidth: '30px', height: '46px' },
  { maxWidth: '268px' }
);
const narrowerBounds = context.dockBoundsForViewport(
  { width: 354, height: 121 },
  { width: 320, height: 700 },
  narrowInsets
);
assert.equal(narrowerBounds.width, 268, 'hidden bounds clamp between independently resolved side insets');
assert.equal(narrowerBounds.left, 22, 'hidden bounds retain the resolved left safe area');
assert.equal(narrowerBounds.bottom, 654, 'hidden bounds follow the resolved mobile chrome bottom inset');

function createFakeClock() {
  let now = 0;
  let nextId = 1;
  const tasks = new Map();
  return {
    now: () => now,
    setTimeout(callback, delay) {
      const id = nextId++;
      tasks.set(id, { callback, due: now + delay });
      return id;
    },
    clearTimeout(id) { tasks.delete(id); },
    advance(milliseconds) {
      const destination = now + milliseconds;
      while (true) {
        const due = [...tasks.entries()]
          .filter(([, task]) => task.due <= destination)
          .sort((a, b) => a[1].due - b[1].due)[0];
        if (!due) break;
        now = due[1].due;
        tasks.delete(due[0]);
        due[1].callback();
      }
      now = destination;
    },
    pending: () => tasks.size
  };
}

const timerLifecycle = context.createDockLifecycleState();
const timerReadability = context.createDockReadabilityState(true);
context.updateDockLifecycle(timerLifecycle, 'reveal');
const timerClock = createFakeClock();
let timerCompactions = 0;
const visibleTimer = context.createDockCompactionTimer({
  now: timerClock.now,
  setTimeout: timerClock.setTimeout,
  clearTimeout: timerClock.clearTimeout
}, () => { timerCompactions += 1; });
context.startDockTimerForLifecycle(visibleTimer, timerLifecycle, timerReadability);
timerClock.advance(2500);
context.updateDockLifecycle(timerLifecycle, 'suppress', { reason: 'menu', value: true });
context.syncDockTimerForLifecycle(visibleTimer, timerLifecycle, timerReadability);
timerClock.advance(10000);
assert.equal(timerCompactions, 0, 'suppressed time must not count toward the readable six seconds');
assert.equal(visibleTimer.remaining(), 3500, 'timer retains only unread visible time');
context.updateDockLifecycle(timerLifecycle, 'suppress', { reason: 'lens', value: true });
context.updateDockLifecycle(timerLifecycle, 'suppress', { reason: 'menu', value: false });
context.syncDockTimerForLifecycle(visibleTimer, timerLifecycle, timerReadability);
timerClock.advance(5000);
assert.equal(timerCompactions, 0, 'nested Lens suppression keeps the paused timer stopped');
context.updateDockLifecycle(timerLifecycle, 'suppress', { reason: 'lens', value: false });
context.syncDockTimerForLifecycle(visibleTimer, timerLifecycle, timerReadability);
timerClock.advance(3499);
assert.equal(timerCompactions, 0, 'restored timer waits for its full readable remainder');
timerClock.advance(1);
assert.equal(timerCompactions, 1, 'restored timer compacts after six readable seconds total');

const registeredClock = createFakeClock();
let registeredCompactions = 0;
const registeredLifecycle = context.createDockLifecycleState();
const registeredReadability = context.createDockReadabilityState(true);
context.updateDockLifecycle(registeredLifecycle, 'reveal');
const registeredTimer = context.createDockCompactionTimer({
  now: registeredClock.now,
  setTimeout: registeredClock.setTimeout,
  clearTimeout: registeredClock.clearTimeout
}, () => { registeredCompactions += 1; });
const registeredListeners = new Map();
const registeredTarget = {
  addEventListener(type, listener) { registeredListeners.set(type, listener); },
  dispatchEvent(event) { registeredListeners.get(event.type)?.(event); }
};
context.registerDockOverlaySuppression(registeredTarget, (reason, value) => {
  context.updateDockLifecycle(registeredLifecycle, 'suppress', { reason, value });
  context.syncDockTimerForLifecycle(registeredTimer, registeredLifecycle, registeredReadability);
});
context.startDockTimerForLifecycle(registeredTimer, registeredLifecycle, registeredReadability);
registeredClock.advance(2100);
registeredTarget.dispatchEvent({ type: 'nc:menu-request-open' });
registeredTarget.dispatchEvent({ type: 'nc:menu-open' });
registeredTarget.dispatchEvent({ type: 'nc:quicknav-request-open' });
registeredTarget.dispatchEvent({ type: 'nc:menu-close' });
assert.equal(registeredLifecycle.suppression.menu, true, 'early menu-close cannot release dock suppression during the transition');
assert.equal(registeredLifecycle.suppression.quicknav, true, 'Quick Navigation owns suppression before Menu releases it');
registeredTarget.dispatchEvent({ type: 'nc:menu-closed' });
assert.equal(registeredLifecycle.suppression.menu, false, 'committed menu closure releases only Menu ownership');
assert.equal(context.isDockRenderable(registeredLifecycle), false, 'Menu to Quick Navigation handoff has no renderable gap');
registeredTarget.dispatchEvent({ type: 'nc:quicknav-open' });
registeredClock.advance(9000);
assert.equal(registeredCompactions, 0, 'the registered Quick Navigation listeners pause readable time');
assert.equal(registeredTimer.remaining(), 3900, 'Quick Navigation preserves the exact readable remainder');
registeredTarget.dispatchEvent({ type: 'nc:quicknav-close' });
registeredClock.advance(3899);
assert.equal(registeredCompactions, 0, 'production listener resume waits for the full remainder');
registeredClock.advance(1);
assert.equal(registeredCompactions, 1, 'production listeners compact after exactly six readable seconds');

const lensHandoffLifecycle = context.createDockLifecycleState();
context.updateDockLifecycle(lensHandoffLifecycle, 'reveal');
const lensHandoffListeners = new Map();
const lensHandoffTarget = {
  addEventListener(type, listener) { lensHandoffListeners.set(type, listener); },
  dispatchEvent(event) { lensHandoffListeners.get(event.type)?.(event); }
};
context.registerDockOverlaySuppression(lensHandoffTarget, (reason, value) => {
  context.updateDockLifecycle(lensHandoffLifecycle, 'suppress', { reason, value });
});
lensHandoffTarget.dispatchEvent({ type: 'nc:menu-request-open' });
lensHandoffTarget.dispatchEvent({ type: 'nc:menu-open' });
lensHandoffTarget.dispatchEvent({ type: 'nc:lens-request-open' });
lensHandoffTarget.dispatchEvent({ type: 'nc:menu-close' });
lensHandoffTarget.dispatchEvent({ type: 'nc:menu-closed' });
assert.equal(lensHandoffLifecycle.suppression.lens, true, 'Lens request owns suppression before Menu releases it');
assert.equal(context.isDockRenderable(lensHandoffLifecycle), false, 'Menu to Lens handoff has no renderable gap');
lensHandoffTarget.dispatchEvent({ type: 'nc:lens-open' });
lensHandoffTarget.dispatchEvent({ type: 'nc:lens-close' });
assert.equal(context.isDockRenderable(lensHandoffLifecycle), true, 'closing Lens restores an otherwise eligible dock');

const initiallySuppressedClock = createFakeClock();
let initiallySuppressedCompactions = 0;
const initiallySuppressedLifecycle = context.createDockLifecycleState();
const initiallySuppressedReadability = context.createDockReadabilityState(true);
context.updateDockLifecycle(initiallySuppressedLifecycle, 'suppress', { reason: 'menu', value: true });
context.updateDockLifecycle(initiallySuppressedLifecycle, 'reveal');
const initiallySuppressedTimer = context.createDockCompactionTimer({
  now: initiallySuppressedClock.now,
  setTimeout: initiallySuppressedClock.setTimeout,
  clearTimeout: initiallySuppressedClock.clearTimeout
}, () => { initiallySuppressedCompactions += 1; });
context.startDockTimerForLifecycle(initiallySuppressedTimer, initiallySuppressedLifecycle, initiallySuppressedReadability);
initiallySuppressedClock.advance(10000);
assert.equal(initiallySuppressedCompactions, 0, 'a dock revealed under suppression starts paused');
context.updateDockLifecycle(initiallySuppressedLifecycle, 'suppress', { reason: 'menu', value: false });
context.syncDockTimerForLifecycle(initiallySuppressedTimer, initiallySuppressedLifecycle, initiallySuppressedReadability);
initiallySuppressedClock.advance(5999);
assert.equal(initiallySuppressedCompactions, 0, 'initial suppression preserves the full readable duration');
initiallySuppressedClock.advance(1);
assert.equal(initiallySuppressedCompactions, 1, 'initially suppressed timer completes after six restored seconds');

const dismissClock = createFakeClock();
let dismissedCompactions = 0;
const dismissTimer = context.createDockCompactionTimer({
  now: dismissClock.now,
  setTimeout: dismissClock.setTimeout,
  clearTimeout: dismissClock.clearTimeout
}, () => { dismissedCompactions += 1; });
dismissTimer.start();
dismissClock.advance(1800);
dismissTimer.cancel();
dismissClock.advance(10000);
dismissTimer.resume();
dismissClock.advance(10000);
assert.equal(dismissedCompactions, 0, 'dismissal permanently cancels pending and paused timing');
assert.equal(dismissClock.pending(), 0, 'dismissal leaves no scheduled timer');

const cacheClock = createFakeClock();
let cacheCompactions = 0;
const cacheLifecycle = context.createDockLifecycleState();
const cacheReadability = context.createDockReadabilityState(true);
context.updateDockLifecycle(cacheLifecycle, 'reveal');
const cacheTimer = context.createDockCompactionTimer({
  now: cacheClock.now,
  setTimeout: cacheClock.setTimeout,
  clearTimeout: cacheClock.clearTimeout
}, () => { cacheCompactions += 1; });
cacheTimer.start();
cacheClock.advance(1500);
context.handleDockPageLifecycle(cacheTimer, cacheLifecycle, cacheReadability, 'pagehide', true);
cacheClock.advance(6000);
assert.equal(cacheCompactions, 0, 'persisted pagehide pauses readable timing');
context.handleDockPageLifecycle(cacheTimer, cacheLifecycle, cacheReadability, 'pageshow', true);
cacheClock.advance(1500);
context.handleDockPageLifecycle(cacheTimer, cacheLifecycle, cacheReadability, 'pagehide', true);
cacheClock.advance(6000);
context.handleDockPageLifecycle(cacheTimer, cacheLifecycle, cacheReadability, 'pageshow', true);
cacheClock.advance(2999);
assert.equal(cacheCompactions, 0, 'repeated BFCache cycles resume from the saved readable remainder');
cacheClock.advance(1);
assert.equal(cacheCompactions, 1, 'BFCache-restored timer completes once');

const unloadClock = createFakeClock();
let unloadCompactions = 0;
const unloadTimer = context.createDockCompactionTimer({
  now: unloadClock.now,
  setTimeout: unloadClock.setTimeout,
  clearTimeout: unloadClock.clearTimeout
}, () => { unloadCompactions += 1; });
unloadTimer.start();
context.handleDockPageLifecycle(unloadTimer, cacheLifecycle, cacheReadability, 'pagehide', false);
context.handleDockPageLifecycle(unloadTimer, cacheLifecycle, cacheReadability, 'pageshow', true);
unloadClock.advance(10000);
assert.equal(unloadCompactions, 0, 'non-persisted unload cancellation cannot be revived');

const visibilityClock = createFakeClock();
let visibilityCompactions = 0;
const visibilityLifecycle = context.createDockLifecycleState();
const visibilityReadability = context.createDockReadabilityState(true);
context.updateDockLifecycle(visibilityLifecycle, 'reveal');
const visibilityTimer = context.createDockCompactionTimer({
  now: visibilityClock.now,
  setTimeout: visibilityClock.setTimeout,
  clearTimeout: visibilityClock.clearTimeout
}, () => { visibilityCompactions += 1; });
context.startDockTimerForLifecycle(visibilityTimer, visibilityLifecycle, visibilityReadability);
visibilityClock.advance(2100);
context.updateDockDocumentVisibility(visibilityReadability, true);
context.syncDockTimerForLifecycle(visibilityTimer, visibilityLifecycle, visibilityReadability);
visibilityClock.advance(12000);
assert.equal(visibilityCompactions, 0, 'background time does not count toward six readable seconds');
assert.equal(visibilityTimer.remaining(), 3900, 'visibility pause retains the exact visible remainder');
context.updateDockDocumentVisibility(visibilityReadability, false);
context.syncDockTimerForLifecycle(visibilityTimer, visibilityLifecycle, visibilityReadability);
visibilityClock.advance(3899);
assert.equal(visibilityCompactions, 0, 'foreground timing waits for the complete visible remainder');
visibilityClock.advance(1);
assert.equal(visibilityCompactions, 1, 'foreground timing resumes once and completes');

const nestedVisibilityClock = createFakeClock();
let nestedVisibilityCompactions = 0;
const nestedVisibilityLifecycle = context.createDockLifecycleState();
const nestedVisibilityReadability = context.createDockReadabilityState(true);
context.updateDockLifecycle(nestedVisibilityLifecycle, 'reveal');
const nestedVisibilityTimer = context.createDockCompactionTimer({
  now: nestedVisibilityClock.now,
  setTimeout: nestedVisibilityClock.setTimeout,
  clearTimeout: nestedVisibilityClock.clearTimeout
}, () => { nestedVisibilityCompactions += 1; });
context.startDockTimerForLifecycle(nestedVisibilityTimer, nestedVisibilityLifecycle, nestedVisibilityReadability);
nestedVisibilityClock.advance(1000);
context.updateDockDocumentVisibility(nestedVisibilityReadability, true);
context.syncDockTimerForLifecycle(nestedVisibilityTimer, nestedVisibilityLifecycle, nestedVisibilityReadability);
context.updateDockLifecycle(nestedVisibilityLifecycle, 'suppress', { reason: 'menu', value: true });
context.syncDockTimerForLifecycle(nestedVisibilityTimer, nestedVisibilityLifecycle, nestedVisibilityReadability);
nestedVisibilityClock.advance(5000);
context.updateDockDocumentVisibility(nestedVisibilityReadability, false);
context.syncDockTimerForLifecycle(nestedVisibilityTimer, nestedVisibilityLifecycle, nestedVisibilityReadability);
nestedVisibilityClock.advance(5000);
assert.equal(nestedVisibilityCompactions, 0, 'visibility restoration cannot resume beneath menu suppression');
context.handleDockPageLifecycle(nestedVisibilityTimer, nestedVisibilityLifecycle, nestedVisibilityReadability, 'pagehide', true);
context.updateDockLifecycle(nestedVisibilityLifecycle, 'suppress', { reason: 'menu', value: false });
context.syncDockTimerForLifecycle(nestedVisibilityTimer, nestedVisibilityLifecycle, nestedVisibilityReadability);
nestedVisibilityClock.advance(5000);
assert.equal(nestedVisibilityCompactions, 0, 'suppression restoration cannot resume while page is in BFCache');
context.handleDockPageLifecycle(nestedVisibilityTimer, nestedVisibilityLifecycle, nestedVisibilityReadability, 'pageshow', true);
nestedVisibilityClock.advance(4999);
assert.equal(nestedVisibilityCompactions, 0, 'nested visibility, suppression, and BFCache preserve one exact remainder');
nestedVisibilityClock.advance(1);
assert.equal(nestedVisibilityCompactions, 1, 'nested readable state resumes exactly once');

console.log('Conversion dock route, lifecycle, timer, geometry, and gesture contracts pass.');
