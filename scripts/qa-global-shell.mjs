import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../assets/js/route-context.js', import.meta.url), 'utf8');
const engine = source.match(/\/\* ROUTE_CONTEXT_ENGINE_START \*\/([\s\S]*?)\/\* ROUTE_CONTEXT_ENGINE_END \*\//)?.[1];
assert.ok(engine, 'route context engine markers missing');

function route(family, progress, dock) {
  return { family, progress, dock };
}

function dock(mode, eyebrow, message, label, href, action) {
  return { mode, eyebrow, message, label, href, action };
}

function plain(value) {
  return value == null ? value : JSON.parse(JSON.stringify(value));
}

const expectedRoutes = {
  '/': route('discovery', true, dock('discovery', 'A clearer next step', 'See which kind of help fits', 'Find your next move', '/work-with-nick/', 'lens')),
  '/about/': route('discovery', true, dock('discovery', 'A clearer next step', 'See which kind of help fits', 'Find your next move', '/work-with-nick/', 'lens')),
  '/work-with-nick/': route('discovery', true, dock('discovery', 'Choose the useful path', 'Four ways to move the right thing', 'Use the Strategic Lens', '/work-with-nick/', 'lens')),
  '/owners-bottleneck-score/': route('discovery', true, dock('owner-dependence', 'Owner dependence', 'See which path fits the constraint', 'Use the Strategic Lens', '/work-with-nick/', 'lens')),
  '/emergency-room/': route('offer', true, dock('emergency', 'The Emergency Room', 'Bring the live problem into the room', 'Book the session', 'https://calendly.com/nickcavuoto/the-emergency-room-60-minute-session', 'link')),
  '/private-advisory/': route('offer', true, dock('advisory', 'Private advisory', 'See whether this partnership fits', 'Start the application', '/private-advisory-application/', 'link')),
  '/fractional-executive/': route('offer', true, dock('fractional', 'Fractional executive', 'Put one executive behind the outcome', 'Start the inquiry', '/fractional-executive-inquiry/', 'link')),
  '/shoulder-to-shoulder/': route('offer', true, dock('shoulder', 'Shoulder to Shoulder', 'Follow the founding path', 'Register your interest', '#founding-interest', 'anchor')),
  '/results/': route('case', true, dock('results', 'Move from evidence to fit', 'Find the relevant way to work together', 'Explore the paths', '/work-with-nick/', 'link')),
  '/results/west-bay-pools/': route('case', true, dock('fractional', 'Relevant service path', 'Explore direct executive ownership', 'Explore Fractional Executive', '/fractional-executive/', 'link')),
  '/results/bmi-imaging/': route('case', true, dock('fractional', 'Relevant service path', 'Explore direct executive ownership', 'Explore Fractional Executive', '/fractional-executive/', 'link')),
  '/results/abundant-mines/': route('case', true, dock('fractional', 'Relevant service path', 'Explore direct executive ownership', 'Explore Fractional Executive', '/fractional-executive/', 'link')),
  '/results/paychex/': route('case', true, dock('fractional', 'Relevant service path', 'Explore direct executive ownership', 'Explore Fractional Executive', '/fractional-executive/', 'link')),
  '/results/glass-therapy/': route('case', true, dock('advisory', 'Relevant service path', 'Explore the private advisory relationship', 'Explore Private Advisory', '/private-advisory/', 'link')),
  '/results/honey-rock/': route('case', true, dock('advisory', 'Relevant service path', 'Explore the private advisory relationship', 'Explore Private Advisory', '/private-advisory/', 'link')),
  '/results/lord-studio/': route('case', true, dock('advisory', 'Relevant service path', 'Explore the private advisory relationship', 'Explore Private Advisory', '/private-advisory/', 'link')),
  '/speaking/': route('public', true, dock('speaking', 'Bring the idea into the room', 'Planning an event?', 'Start a speaking inquiry', '/speaking-inquiry/', 'link')),
  '/second-to-none/': route('public', true, dock('show', 'Second to None', 'Follow the conversations from the beginning', 'Get launch updates', '#follow', 'anchor')),
  '/insights/': route('public', true, dock('insights', 'Ideas worth carrying', 'Get the next essay directly', 'Join the editorial list', '#subscribe', 'anchor')),
  '/media-inquiries/': route('public', true, dock('media', 'Press and media', 'Build an approved angle for the request', 'Build a media angle', '#angle-builder', 'anchor')),
  '/contact/': route('task', false, null),
  '/private-advisory-application/': route('task', false, null),
  '/fractional-executive-inquiry/': route('task', false, null),
  '/speaking-inquiry/': route('task', false, null),
  '/privacy-policy/': route('utility', false, null),
  '/terms/': route('utility', false, null),
  '/disclaimer/': route('utility', false, null),
  '/accessibility/': route('utility', false, null),
  '/404.html': route('utility', false, null),
  '/design-system/': route('utility', false, null)
};

const engineContext = vm.createContext({ URLSearchParams });
vm.runInContext(engine, engineContext);
assert.equal(Object.keys(engineContext.ROUTES).length, 30);
for (const [pathname, expected] of Object.entries(expectedRoutes)) {
  assert.deepEqual(plain(engineContext.resolveRouteContext(pathname)), { route: pathname, ...expected }, pathname);
}
assert.equal(engineContext.resolveRouteContext('/unknown/'), null);

const browserContext = vm.createContext({ window: {}, URLSearchParams });
vm.runInContext(source, browserContext);
const api = browserContext.window.NCRouteContext;
assert.ok(api, 'browser wrapper must publish NCRouteContext on window');
assert.equal(browserContext.NCRouteContext, undefined, 'browser wrapper must not publish a global alias');
assert.equal(Object.isFrozen(api), true, 'public API must be frozen');
assert.deepEqual([...Object.keys(api)].sort(), ['readIntent', 'resolve'], 'public API must expose exactly resolve and readIntent');
assert.equal(typeof api.resolve, 'function');
assert.equal(typeof api.readIntent, 'function');
for (const [pathname, expected] of Object.entries(expectedRoutes)) {
  assert.deepEqual(plain(api.resolve(pathname)), { route: pathname, ...expected }, `browser resolve ${pathname}`);
}
assert.equal(api.resolve('/unknown/'), null);

const mutated = api.resolve('/about/');
mutated.family = 'corrupted';
mutated.dock.action = 'corrupted';
const resolvedAgain = api.resolve('/about/');
assert.notEqual(resolvedAgain, mutated, 'every resolve result must be independent');
assert.notEqual(resolvedAgain.dock, mutated.dock, 'every resolved dock must be independent');
assert.deepEqual(plain(resolvedAgain), { route: '/about/', ...expectedRoutes['/about/'] }, 'mutating one resolve result must not corrupt later results');

const allowedIntents = {
  advisory: ['service', 'advisory'],
  fractional: ['service', 'fractional'],
  emergency: ['service', 'emergency'],
  shoulder: ['service', 'shoulder'],
  speaking: ['contact', 'speaking'],
  media: ['contact', 'media'],
  show: ['contact', 'show'],
  general: ['contact', 'general']
};
for (const [intent, [kind, value]] of Object.entries(allowedIntents)) {
  assert.deepEqual(plain(api.readIntent({ search: `?intent=${intent}`, referrer: '', lensResult: '' })), { kind, value, source: 'query' }, `query intent ${intent}`);
  assert.deepEqual(plain(api.readIntent({ search: '', referrer: '', lensResult: intent })), { kind, value, source: 'lens' }, `lens intent ${intent}`);
}

const referrerIntents = {
  '/private-advisory/': ['service', 'advisory'],
  '/fractional-executive/': ['service', 'fractional'],
  '/emergency-room/': ['service', 'emergency'],
  '/shoulder-to-shoulder/': ['service', 'shoulder'],
  '/speaking/': ['contact', 'speaking'],
  '/media-inquiries/': ['contact', 'media'],
  '/second-to-none/': ['contact', 'show']
};
for (const [pathname, [kind, value]] of Object.entries(referrerIntents)) {
  assert.deepEqual(plain(api.readIntent({ search: '', referrer: `https://nickcavuoto.com${pathname}?source=test#fragment`, lensResult: '' })), { kind, value, source: 'referrer' }, `referrer intent ${pathname}`);
}

assert.deepEqual(
  plain(api.readIntent({ search: '?intent=media', referrer: 'https://nickcavuoto.com/speaking/', lensResult: 'advisory' })),
  { kind: 'contact', value: 'media', source: 'query' },
  'query takes precedence over lens and referrer'
);
assert.deepEqual(
  plain(api.readIntent({ search: '', referrer: 'https://nickcavuoto.com/speaking/', lensResult: 'advisory' })),
  { kind: 'service', value: 'advisory', source: 'lens' },
  'lens takes precedence over referrer'
);
for (const input of [
  { search: '', referrer: '', lensResult: '' },
  { search: '?intent=<script>', referrer: '', lensResult: '' },
  { search: '?intent=unknown', referrer: '', lensResult: 'advisory' },
  { search: '', referrer: 'https://nickcavuoto.com/speaking/', lensResult: 'unknown' },
  { search: '', referrer: 'https://example.com/unknown/', lensResult: '' }
]) assert.equal(api.readIntent(input), null, `invalid route intent ${JSON.stringify(input)}`);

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
  'results/paychex/index.html', 'second-to-none/index.html', 'shoulder-to-shoulder/index.html',
  'speaking/index.html', 'speaking-inquiry/index.html', 'terms/index.html', 'work-with-nick/index.html'
];

assert.equal(productionDocuments.length, 29, 'expected 29 production documents');
for (const relativeFile of productionDocuments) {
  const html = fs.readFileSync(new URL(relativeFile, root), 'utf8');
  assert.equal(
    (html.match(/<script\b[^>]*\bsrc="\/assets\/js\/route-context\.js"[^>]*><\/script>/g) || []).length,
    1,
    `${relativeFile} must load route-context.js exactly once`
  );
  assert.match(
    html,
    /<script\b[^>]*\bsrc="\/assets\/js\/route-context\.js"[^>]*><\/script>\s*<script\b[^>]*\bsrc="\/assets\/js\/enhance\.js"[^>]*><\/script>/,
    `${relativeFile} must load route-context.js immediately before enhance.js`
  );
}

const enhance = fs.readFileSync(new URL('../assets/js/enhance.js', import.meta.url), 'utf8');
for (const token of [
  "closest('[data-nc-quicknav-open]')",
  "new CustomEvent('nc:quicknav-open')",
  "new CustomEvent('nc:quicknav-close')",
  "addEventListener('nc:menu-close'",
  "addEventListener('pagehide'",
  "addEventListener('nc:menu-open', closeK)",
  "addEventListener('nc:lens-open', closeK)"
]) assert.ok(enhance.includes(token), `missing ${token}`);

const quickNavEngine = enhance.match(/\/\* QUICK_NAV_ENGINE_START \*\/([\s\S]*?)\/\* QUICK_NAV_ENGINE_END \*\//)?.[1];
assert.ok(quickNavEngine, 'quick-navigation engine markers missing');

function quickNavNode(options = {}) {
  const attributes = new Map(Object.entries(options.attributes || {}));
  return {
    hidden: Boolean(options.hidden),
    inert: Boolean(options.inert),
    isConnected: options.isConnected !== false,
    parentElement: options.parentElement || null,
    focused: false,
    getAttribute(name) { return attributes.has(name) ? attributes.get(name) : null; },
    hasAttribute(name) { return attributes.has(name); },
    setAttribute(name, value) { attributes.set(name, String(value)); },
    removeAttribute(name) { attributes.delete(name); },
    getClientRects() { return options.rendered === false ? [] : [{}]; },
    focus() { this.focused = true; }
  };
}

const quickNavDocument = { contains: (node) => node && node.isConnected !== false };
const quickNavContext = vm.createContext({ document: quickNavDocument });
vm.runInContext(quickNavEngine, quickNavContext);

const headerMenu = quickNavNode();
const hiddenMenu = quickNavNode({ attributes: { 'aria-hidden': 'true' } });
const hiddenMenuUtility = quickNavNode({ parentElement: hiddenMenu });
assert.equal(quickNavContext.quickNavTargetIsUsable(hiddenMenuUtility), false, 'a target inside aria-hidden content is not a valid return focus target');
assert.equal(quickNavContext.quickNavChooseReturnTarget(headerMenu, hiddenMenuUtility), headerMenu, 'menu-origin quick navigation must return to the visible header Menu control');

const firstFocus = quickNavNode();
const lastFocus = quickNavNode();
const forwardTab = { key: 'Tab', shiftKey: false, prevented: false, preventDefault() { this.prevented = true; } };
assert.equal(quickNavContext.quickNavWrapFocus(forwardTab, [firstFocus, lastFocus], lastFocus), true);
assert.equal(forwardTab.prevented, true);
assert.equal(firstFocus.focused, true, 'Tab from the last quick-navigation control wraps to the first');
const backwardTab = { key: 'Tab', shiftKey: true, prevented: false, preventDefault() { this.prevented = true; } };
assert.equal(quickNavContext.quickNavWrapFocus(backwardTab, [firstFocus, lastFocus], firstFocus), true);
assert.equal(backwardTab.prevented, true);
assert.equal(lastFocus.focused, true, 'Shift+Tab from the first quick-navigation control wraps to the last');

const previouslyActive = quickNavNode();
const previouslyInert = quickNavNode({ inert: true });
const isolationSnapshot = quickNavContext.quickNavSnapshotIsolation([previouslyActive, previouslyInert]);
previouslyActive.inert = true;
previouslyInert.inert = true;
quickNavContext.quickNavRestoreIsolation(isolationSnapshot);
assert.equal(previouslyActive.inert, false, 'quick-navigation close restores a non-inert background sibling');
assert.equal(previouslyInert.inert, true, 'quick-navigation close preserves a previously inert background sibling');
previouslyActive.inert = true;
quickNavContext.quickNavRestoreIsolation(isolationSnapshot, (node) => node === previouslyActive);
assert.equal(previouslyActive.inert, true, 'menu handoff keeps the menu-owned background isolation intact');
const attributeInert = quickNavNode({ attributes: { inert: '' } });
const attributeSnapshot = quickNavContext.quickNavSnapshotIsolation([attributeInert]);
assert.equal(attributeSnapshot[0].inertAttribute, true, 'quick-navigation isolation snapshots an existing inert attribute');
quickNavContext.quickNavRestoreIsolation(attributeSnapshot);
assert.equal(attributeInert.hasAttribute('inert'), true, 'quick-navigation close restores an existing inert attribute');

const transitionMenu = quickNavNode({ attributes: { 'aria-hidden': 'true' } });
const transitionSnapshot = quickNavContext.quickNavSnapshotIsolation([transitionMenu]);
quickNavContext.quickNavSetInert(transitionMenu, true);
transitionMenu.hidden = true;
quickNavContext.quickNavRestoreWithClosedMenuBaseline(transitionSnapshot, transitionMenu);
assert.equal(transitionMenu.hidden, true, 'the menu close timer keeps the menu hidden before quick-navigation release');
assert.equal(transitionMenu.inert, true, 'quick-navigation release must not restore a closed menu to inert=false');
assert.equal(transitionMenu.hasAttribute('inert'), true, 'quick-navigation release must preserve the closed menu inert attribute');
assert.equal(transitionMenu.getAttribute('aria-hidden'), 'true', 'quick-navigation release preserves the closed menu aria-hidden state');

const closeKDefinition = enhance.match(/function closeK\(options\) \{[\s\S]*?\n  \}\n  function requestQuickNav/)?.[0].replace(/\n  function requestQuickNav$/, '');
const overlayBindings = enhance.match(/window\.addEventListener\('nc:menu-open', closeK\);\n  window\.addEventListener\('nc:lens-open', closeK\);/)?.[0];
assert.ok(closeKDefinition && overlayBindings, 'quick-navigation external-overlay lifecycle is missing');
const integrationKbar = {
  attrs: new Map(),
  classList: {
    open: true,
    contains(name) { return name === 'open' && this.open; },
    remove(name) { if (name === 'open') this.open = false; }
  },
  setAttribute(name, value) { this.attrs.set(name, value); }
};
const integrationWindow = {
  listeners: new Map(),
  events: [],
  addEventListener(type, listener) { this.listeners.set(type, listener); },
  dispatchEvent(event) { this.events.push(event.type); const listener = this.listeners.get(event.type); if (listener) listener(event); }
};
const integrationReleases = [];
const integrationContext = vm.createContext({
  kbar: integrationKbar,
  quickNavReleaseBackground: (preserveMenuIsolation) => integrationReleases.push(preserveMenuIsolation),
  quickNavReturnFocus: null,
  quickNavChooseReturnTarget: () => null,
  document: { querySelector: () => null },
  window: integrationWindow,
  CustomEvent: function CustomEvent(type) { this.type = type; }
});
vm.runInContext(`${closeKDefinition}\n${overlayBindings}`, integrationContext);
integrationWindow.dispatchEvent({ type: 'nc:menu-open' });
assert.equal(integrationKbar.classList.open, false, 'the real menu-open listener closes Quick Navigation');
assert.deepEqual(integrationReleases, [true], 'menu-open preserves the Menu owner while releasing Quick Navigation');
assert.equal(integrationKbar.attrs.get('aria-hidden'), 'true', 'menu-open hides the Quick Navigation dialog');
integrationKbar.classList.open = true;
integrationKbar.attrs.delete('aria-hidden');
integrationReleases.length = 0;
integrationWindow.dispatchEvent({ type: 'nc:lens-open' });
assert.equal(integrationKbar.classList.open, false, 'the real lens-open listener closes Quick Navigation');
assert.deepEqual(integrationReleases, [false], 'lens-open releases Quick Navigation before Lens takes ownership');

const minimalHeaderTaskRoutes = new Set([
  'private-advisory-application/index.html',
  'fractional-executive-inquiry/index.html',
  'speaking-inquiry/index.html'
]);
for (const relativeFile of productionDocuments) {
  const html = fs.readFileSync(new URL(relativeFile, root), 'utf8');
  const quickNavTriggers = html.match(/\bdata-nc-quicknav-open\b/g) || [];
  if (minimalHeaderTaskRoutes.has(relativeFile)) {
    assert.equal(quickNavTriggers.length, 0, `${relativeFile} must not expose quick navigation`);
  } else {
    assert.equal(quickNavTriggers.length, 1, `${relativeFile} must expose one quick-navigation control`);
  }
}

console.log('Global shell QA passed.');
