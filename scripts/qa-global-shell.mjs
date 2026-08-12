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
  '/media-inquiries/': route('public', true, dock('media', 'Press and media', 'Build an approved angle for the request', 'Submit a Media Inquiry', '#media-form', 'anchor')),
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
  assert.deepEqual(plain(api.readIntent({ search: '', referrer: `https://www.nickcavuoto.com${pathname}`, lensResult: '' })), { kind, value, source: 'referrer' }, `www referrer intent ${pathname}`);
  assert.deepEqual(plain(api.readIntent({ search: '', referrer: pathname, lensResult: '' })), { kind, value, source: 'referrer' }, `relative referrer intent ${pathname}`);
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

for (const inheritedKey of ['constructor', 'toString', '__proto__']) {
  assert.equal(api.readIntent({ search: `?intent=${inheritedKey}` }), null, `query rejects inherited key ${inheritedKey}`);
  assert.equal(api.readIntent({ lensResult: inheritedKey }), null, `Lens intent rejects inherited key ${inheritedKey}`);
}
for (const externalReferrer of [
  'https://example.com/speaking/',
  'https://nickcavuoto.com.example/media-inquiries/',
  'https://example.com/private-advisory/'
]) assert.equal(api.readIntent({ referrer: externalReferrer }), null, `external same-path referrer is not trusted: ${externalReferrer}`);

const root = new URL('../', import.meta.url);
const netlifyConfig = fs.readFileSync(new URL('netlify.toml', root), 'utf8');
const mutableAssetsHeaders = netlifyConfig.match(/\[\[headers\]\]\s*\n\s*for\s*=\s*"\/assets\/\*"([\s\S]*?)(?=\n\[\[headers\]\]|$)/)?.[1] || '';
const fontAssetHeaders = netlifyConfig.match(/\[\[headers\]\]\s*\n\s*for\s*=\s*"\/assets\/fonts\/\*"([\s\S]*?)(?=\n\[\[headers\]\]|$)/)?.[1] || '';
assert.match(mutableAssetsHeaders, /Cache-Control\s*=\s*"public,max-age=0,must-revalidate"/, 'mutable asset URLs must revalidate after a release');
assert.doesNotMatch(mutableAssetsHeaders, /immutable/, 'mutable asset URLs must not be cached as immutable');
assert.match(fontAssetHeaders, /Cache-Control\s*=\s*"public,\s*max-age=31536000,\s*immutable"/, 'version-stable font files retain immutable caching');
assert.ok(netlifyConfig.indexOf('for = "/assets/fonts/*"') > netlifyConfig.indexOf('for = "/assets/*"'), 'the specific font rule must follow the general asset rule');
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
const launchAssetVersion = '20260812';
const versionedAsset = (pathname) => `${pathname}?v=${launchAssetVersion}`;

assert.equal(productionDocuments.length, 29, 'expected 29 production documents');
for (const relativeFile of productionDocuments) {
  const html = fs.readFileSync(new URL(relativeFile, root), 'utf8');
  const mutableAssetReferences = [...html.matchAll(/(?:href|src)="(\/assets\/(?:css|js)\/[^"?]+\.(?:css|js)(?:\?[^"#]+)?)"/g)].map((match) => match[1]);
  assert.ok(mutableAssetReferences.length > 0, `${relativeFile} must load local CSS or JavaScript`);
  for (const assetReference of mutableAssetReferences) {
    assert.match(assetReference, new RegExp(`\\?v=${launchAssetVersion}$`), `${relativeFile} must bypass the prelaunch immutable cache for ${assetReference}`);
  }
  const stylesheets = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map((match) => match[1]);
  for (const stylesheet of ['/assets/css/section-patterns.css', '/assets/css/instruments.css']) {
    assert.equal(stylesheets.filter((href) => href === versionedAsset(stylesheet)).length, 1, `${relativeFile} must load ${stylesheet} exactly once`);
  }
  const foundationsIndex = stylesheets.indexOf(versionedAsset('/assets/css/foundations.css'));
  const sectionPatternsIndex = stylesheets.indexOf(versionedAsset('/assets/css/section-patterns.css'));
  const instrumentsIndex = stylesheets.indexOf(versionedAsset('/assets/css/instruments.css'));
  assert.ok(foundationsIndex >= 0 && foundationsIndex < sectionPatternsIndex, `${relativeFile} section patterns must follow foundations`);
  assert.equal(instrumentsIndex, sectionPatternsIndex + 1, `${relativeFile} instruments must immediately follow section patterns`);
  assert.equal(sectionPatternsIndex, foundationsIndex + 1, `${relativeFile} shared section styles must precede route and inline layers`);
  const instrumentsSourceIndex = html.indexOf(`<link rel="stylesheet" href="${versionedAsset('/assets/css/instruments.css')}">`);
  const firstInlineStyleIndex = html.indexOf('<style');
  assert.ok(firstInlineStyleIndex < 0 || instrumentsSourceIndex < firstInlineStyleIndex, `${relativeFile} shared section styles must precede inline route layers`);
  assert.equal(
    (html.match(/<script\b[^>]*\bsrc="\/assets\/js\/route-context\.js\?v=20260812"[^>]*><\/script>/g) || []).length,
    1,
    `${relativeFile} must load route-context.js exactly once`
  );
  const routeContextChain = relativeFile === 'results/index.html'
    ? /<script\b[^>]*\bsrc="\/assets\/js\/route-context\.js\?v=20260812"[^>]*><\/script>\s*<script\b[^>]*\bsrc="\/assets\/js\/results-explorer\.js\?v=20260812"[^>]*><\/script>\s*<script\b[^>]*\bsrc="\/assets\/js\/enhance\.js\?v=20260812"[^>]*><\/script>/
    : /<script\b[^>]*\bsrc="\/assets\/js\/route-context\.js\?v=20260812"[^>]*><\/script>\s*<script\b[^>]*\bsrc="\/assets\/js\/enhance\.js\?v=20260812"[^>]*><\/script>/;
  assert.match(
    html,
    routeContextChain,
    `${relativeFile} must load its approved route-context and enhance script chain`
  );
}

const footerLinks = [
  ['/work-with-nick/', 'Work With Nick'], ['/results/', 'Results'], ['/about/', 'About'],
  ['/speaking/', 'Speaking'], ['/second-to-none/', 'Second to None'], ['/insights/', 'Insights'],
  ['/contact/', 'Contact'], ['/media-inquiries/', 'Media Inquiries'],
  ['https://www.linkedin.com/in/nickcavuoto', 'LinkedIn'], ['https://x.com/nickcavuoto', 'X'],
  ['/privacy-policy/', 'Privacy'], ['/terms/', 'Terms'], ['/disclaimer/', 'Disclaimer'], ['/accessibility/', 'Accessibility']
];

for (const relativeFile of productionDocuments) {
  const html = fs.readFileSync(new URL(relativeFile, root), 'utf8');
  const footers = html.match(/<footer\b[\s\S]*?<\/footer>/gi) || [];
  assert.equal(footers.length, 1, `${relativeFile} must have exactly one semantic footer`);
  assert.doesNotMatch(html, /mini-footer/i, `${relativeFile} must not retain mini-footer markup or rules`);

  const footer = footers[0];
  assert.match(footer, /^<footer\b[^>]*\bclass=(['"])\1?/, `${relativeFile} footer needs a class attribute`);
  assert.match(footer, /^<footer\b[^>]*\bclass=(['"])[^'"]*\bsite-footer\b[^'"]*\1/, `${relativeFile} must use .site-footer`);
  assert.match(footer, /<div class="foot-identity">\s*<div class="foot-k">Nick Cavuoto<\/div>/, `${relativeFile} footer identity is incomplete`);
  assert.match(footer, /4x Founder &amp; CEO\. Strategic Business Advisor\. Fractional Executive\. TEDx Speaker\. Host of Second to None\./, `${relativeFile} footer identity copy changed`);

  for (const label of ['Start here', 'Public work', 'Connect']) {
    assert.match(footer, new RegExp(`<nav\\b[^>]*\\baria-label="${label}"[^>]*>\\s*<div class="foot-k">${label}<\\/div>`), `${relativeFile} footer missing ${label} landmark`);
  }
  assert.match(footer, /<nav\b[^>]*\baria-label="Legal"[^>]*>/, `${relativeFile} footer missing Legal landmark`);
  assert.ok(footer.includes('CAVUOTO'), `${relativeFile} footer missing CAVUOTO masthead`);
  assert.match(footer, /<div class="foot-mast" aria-hidden="true">CAVUOTO<\/div>/, `${relativeFile} footer masthead must be decorative`);

  for (const [href, text] of footerLinks) {
    const escapedHref = href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const escapedText = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    assert.match(footer, new RegExp(`<a href="${escapedHref}" class="foot-link">${escapedText}<\\/a>|<a href="${escapedHref}">${escapedText}<\\/a>`), `${relativeFile} footer missing ${text} link`);
  }

  assert.doesNotMatch(footer, /Book a call|Book a 15-minute call|Calendly/i, `${relativeFile} footer retains a generic booking CTA`);
  assert.doesNotMatch(footer, /\sstyle\s*=/i, `${relativeFile} footer retains inline legacy styling`);
  const order = ['Start here', 'Public work', 'Connect', 'aria-label="Legal"', 'foot-mast'];
  const positions = order.map((token) => footer.indexOf(token));
  assert.ok(positions.every((position) => position >= 0) && positions.every((position, index) => index === 0 || position > positions[index - 1]), `${relativeFile} footer groups must remain in approved order`);
}

const footerCss = fs.readFileSync(new URL('../assets/css/enhance.css', import.meta.url), 'utf8');
for (const token of [
  '.site-footer > .shell', '.site-footer .foot-grid', '.site-footer .foot-identity', '.site-footer .foot-col',
  '.site-footer .foot-link:focus-visible', '@media (hover: none), (pointer: coarse)',
  'min-height: 44px', '@media (max-width: 48rem)'
]) assert.ok(footerCss.includes(token), `footer CSS missing ${token}`);

const enhance = fs.readFileSync(new URL('../assets/js/enhance.js', import.meta.url), 'utf8');
assert.match(enhance, /routeContext[\s\S]*?progress[\s\S]*?createElement\('div'\)/, 'progress creation must follow route-context eligibility');

const progressBootstrap = enhance.match(/\(function \(\) \{[\s\S]*?\n  \/\/ ---- command palette ----/)?.[0]
  .replace(/\n  \/\/ ---- command palette ----$/, '\n})();');
assert.ok(progressBootstrap, 'progress bootstrap is missing');

function runProgressBootstrap(pathname, options = {}) {
  const created = [];
  const listeners = new Map();
  const headerClasses = { scrolled: null, toggle(name, value) { if (name === 'sx-scrolled') this.scrolled = value; } };
  const document = {
    body: { appendChild(element) { created.push(element); } },
    documentElement: { scrollHeight: 2000, clientHeight: 1000, scrollTop: 250 },
    createElement(tagName) {
      const attributes = new Map();
      return {
        tagName,
        className: '',
        style: {},
        setAttribute(name, value) { attributes.set(name, String(value)); },
        getAttribute(name) { return attributes.get(name) || null; }
      };
    },
    querySelector(selector) { return selector === '.site-header' ? { classList: headerClasses } : null; }
  };
  const window = {
    location: { pathname },
    matchMedia() { return { matches: false }; },
    addEventListener(type, listener) { listeners.set(type, listener); }
  };
  if (!options.withoutRouteContext) window.NCRouteContext = { resolve(resolvedPath) { return api.resolve(resolvedPath); } };
  vm.runInContext(progressBootstrap, vm.createContext({ window, document, nav: null, requestAnimationFrame(callback) { callback(); } }));
  listeners.get('scroll')();
  return { created, headerClasses };
}

for (const [pathname, context] of Object.entries(expectedRoutes)) {
  const result = runProgressBootstrap(pathname);
  const progress = context.progress;
  assert.equal(result.created.length, progress ? 1 : 0, `${pathname} must create ${progress ? 'one' : 'zero'} progress hairline`);
  if (progress) {
    assert.equal(result.created[0].className, 'sx-progress', `${pathname} progress hairline class`);
    assert.equal(result.created[0].getAttribute('aria-hidden'), 'true', `${pathname} progress hairline is decorative`);
    assert.equal(result.created[0].style.transform, 'scaleX(0.25)', `${pathname} scroll progress paints from the real scroll listener`);
  }
  assert.equal(result.headerClasses.scrolled, true, `${pathname} scroll painting remains header-safe`);
}
assert.equal(runProgressBootstrap('/unknown/').created.length, 0, 'unknown routes must not create a progress hairline');
const noContextProgress = runProgressBootstrap('/', { withoutRouteContext: true });
assert.equal(noContextProgress.created.length, 0, 'missing route context must not create a progress hairline');
assert.equal(noContextProgress.headerClasses.scrolled, true, 'missing route context must keep real scroll header painting safe');

const fixture = fs.readFileSync(new URL('../design-system/index.html', import.meta.url), 'utf8');
assert.match(fixture, /<meta name="robots" content="noindex, nofollow">/, 'fixture must remain noindex, nofollow');
assert.deepEqual(
  [...fixture.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map((match) => match[1]),
  ['/assets/css/fonts.css', '/assets/css/foundations.css', '/assets/css/section-patterns.css', '/assets/css/instruments.css', '/assets/css/utility.css'].map(versionedAsset),
  'fixture must load only its safe static stylesheets'
);
assert.equal((fixture.match(/<script\b/gi) || []).length, 0, 'fixture must not load or run behavior scripts');
for (const forbiddenScript of ['conversion-dock.js', 'cine-hero.js', 'enhance.js', 'menu.js', 'enhance.css']) {
  assert.equal(fixture.includes(forbiddenScript), false, `fixture must not load ${forbiddenScript}`);
}
assert.doesNotMatch(fixture, /cine-hero\.css/i, 'fixture must not load cinematic CSS');
assert.doesNotMatch(fixture, /\.sx-lens|@keyframes|animation\s*:/i, 'fixture must not contain cinematic animation CSS');
assert.doesNotMatch(fixture, /\bsx-/i, 'fixture must not reuse runtime enhancement hooks');
assert.doesNotMatch(fixture, /position\s*:\s*(?:fixed|sticky)|backdrop-filter|z-index\s*:/i, 'fixture-local shell samples must remain in flow');
assert.doesNotMatch(fixture, /transition\s*:/i, 'fixture-local shell samples must not animate');
for (const selector of ['.global-shell-doc .ds-shell-menu', '.global-shell-doc .ds-shell-dock', '.global-shell-doc .ds-shell-progress', '.global-shell-doc .ds-shell-footer']) {
  assert.ok(fixture.includes(selector), `fixture-local shell CSS missing ${selector}`);
}
assert.doesNotMatch(fixture, /\bdata-(?:sx-dock|sx-lens|nc-quicknav-open|menu-toggle)\b/i, 'fixture examples must not create global behavior');
assert.doesNotMatch(fixture, /<button\b(?![^>]*\btype=)/i, 'fixture controls must declare a safe button type');
for (const state of ['Menu', 'is-expanded', 'is-compact', 'Start here', 'Public work', 'Connect', 'Progress eligible', 'Progress not eligible', 'Quick Navigation', 'Strategic Lens']) {
  assert.ok(fixture.includes(state), `fixture must document ${state}`);
}
assert.doesNotMatch(fixture, /specimen|lorem ipsum|book a (?:call|consultation|meeting)/i, 'fixture must not introduce filler or a generic booking CTA');

for (const token of [
  "closest('[data-nc-quicknav-open]')",
  "new CustomEvent('nc:quicknav-open')",
  "new CustomEvent('nc:quicknav-close')",
  "addEventListener('nc:menu-closed'",
  "addEventListener('pagehide'",
  "addEventListener('nc:menu-request-open'",
  "addEventListener('nc:menu-open', closeK)",
  "addEventListener('nc:lens-open', closeK)",
  "new CustomEvent('nc:quicknav-request-open')",
  'aria-autocomplete="list"',
  'aria-activedescendant',
  'role="listbox"',
  'role="option"',
  'aria-selected',
  "scrollIntoView({ block: 'nearest' })"
]) assert.ok(enhance.includes(token), `missing ${token}`);

const menuSource = fs.readFileSync(new URL('../assets/js/menu.js', import.meta.url), 'utf8');
assert.match(menuSource, /dispatchEvent\(new CustomEvent\('nc:menu-request-open'\)\)[\s\S]{0,400}isOpen = true[\s\S]{0,500}background\(\)\.forEach/, 'Menu must synchronously request competing overlays to close before it owns isolation');
assert.match(menuSource, /enforceClosed\(mm\)[\s\S]{0,300}new CustomEvent\('nc:menu-closed'/, 'Menu must announce closure only after hidden and inert state is committed');

const conversionDockSource = fs.readFileSync(new URL('../assets/js/conversion-dock.js', import.meta.url), 'utf8');
const conversionDockEngine = conversionDockSource.match(/\/\* CONVERSION_DOCK_ENGINE_START \*\/([\s\S]*?)\/\* CONVERSION_DOCK_ENGINE_END \*\//)?.[1];
assert.ok(conversionDockEngine, 'conversion-dock engine markers missing');

const requestQuickNavDefinition = enhance.match(/function requestQuickNav\(trigger\) \{[\s\S]*?\n  \}\n  document\.addEventListener\('click'/)?.[0]
  .replace(/\n  document\.addEventListener\('click'$/, '');
const requestLensDefinition = enhance.match(/function requestLens\(opener\) \{[\s\S]*?\n  \}\n\n  function onLensClick/)?.[0]
  .replace(/\n\n  function onLensClick$/, '');
const menuHandoffEngine = enhance.match(/\/\* MENU_OVERLAY_HANDOFF_ENGINE_START \*\/([\s\S]*?)\/\* MENU_OVERLAY_HANDOFF_ENGINE_END \*\//)?.[1] || '';
const handoffQuickNavEngine = enhance.match(/\/\* QUICK_NAV_ENGINE_START \*\/([\s\S]*?)\/\* QUICK_NAV_ENGINE_END \*\//)?.[1] || '';
assert.ok(requestQuickNavDefinition && requestLensDefinition, 'production Menu handoff request functions are missing');

function createFakeClock() {
  let now = 0;
  let nextId = 1;
  const tasks = new Map();
  return {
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
    }
  };
}

function createEventHub() {
  const listeners = new Map();
  return {
    addEventListener(type, listener, options) {
      const entries = listeners.get(type) || [];
      entries.push({ listener, once: Boolean(options && options.once) });
      listeners.set(type, entries);
    },
    removeEventListener(type, listener) {
      listeners.set(type, (listeners.get(type) || []).filter((entry) => entry.listener !== listener));
    },
    dispatchEvent(event) {
      event.target ||= this;
      const entries = [...(listeners.get(event.type) || [])];
      for (const entry of entries) {
        entry.listener.call(this, event);
        if (entry.once) this.removeEventListener(event.type, entry.listener);
      }
      return !event.defaultPrevented;
    },
    listenerCount(type) { return (listeners.get(type) || []).length; }
  };
}

function createHandoffNode(options = {}) {
  const attributes = new Map(Object.entries(options.attributes || {}));
  return {
    hidden: Boolean(options.hidden),
    inert: Boolean(options.inert),
    style: {},
    focused: false,
    offsetHeight: 1,
    parentElement: options.parentElement || null,
    getAttribute(name) { return attributes.has(name) ? attributes.get(name) : null; },
    hasAttribute(name) { return attributes.has(name); },
    setAttribute(name, value) { attributes.set(name, String(value)); },
    removeAttribute(name) { attributes.delete(name); },
    closest(selector) {
      if (attributes.has('data-menu-toggle') && selector.includes('[data-menu-toggle]')) return this;
      if (attributes.has('data-menu-close') && selector.includes('[data-menu-close]')) return this;
      return this.parentElement?.closest ? this.parentElement.closest(selector) : null;
    },
    getClientRects() { return [{}]; },
    contains(node) { return node === this || node?.parentElement === this; },
    focus() { this.focused = true; }
  };
}

function runProductionMenuHandoff(target, options = {}) {
  const clock = createFakeClock();
  const windowHub = createEventHub();
  const documentHub = createEventHub();
  const menu = createHandoffNode({ hidden: true, inert: true, attributes: { inert: '', 'aria-hidden': 'true' } });
  const toggle = createHandoffNode({ attributes: { 'data-menu-toggle': '', 'aria-expanded': 'false' } });
  const close = createHandoffNode({ parentElement: menu, attributes: { 'data-menu-close': '' } });
  const trigger = createHandoffNode({ parentElement: menu });
  const background = [createHandoffNode(), createHandoffNode(), createHandoffNode(), createHandoffNode()];
  menu.querySelector = (selector) => selector === '[data-menu-close]' ? close : null;
  menu.querySelectorAll = () => [close];

  const document = Object.assign(documentHub, {
    readyState: 'complete',
    body: { style: {} },
    documentElement: { scrollTop: 0 },
    activeElement: toggle,
    getElementById(id) { return id === 'nc-menu' ? menu : null; },
    querySelector(selector) {
      if (selector === '[data-menu-toggle]') return toggle;
      if (selector === '[data-menu-toggle][aria-expanded="true"]') return toggle.getAttribute('aria-expanded') === 'true' ? toggle : null;
      if (selector === '[data-menu-close]') return close;
      return null;
    },
    querySelectorAll(selector) {
      if (selector === '[data-menu-toggle]') return [toggle];
      if (selector === 'header, main, footer, .skip-link') return background;
      return [];
    },
    contains(node) { return Boolean(node); }
  });
  toggle.click = () => document.dispatchEvent({ type: 'click', target: toggle, preventDefault() {} });
  close.click = () => document.dispatchEvent({ type: 'click', target: close, preventDefault() {} });

  class FakeEvent {
    constructor(type, init = {}) {
      this.type = type;
      this.detail = init.detail;
      this.cancelable = Boolean(init.cancelable);
      this.defaultPrevented = false;
    }
    preventDefault() { if (this.cancelable) this.defaultPrevented = true; }
  }

  const window = Object.assign(windowHub, {
    scrollY: 0,
    matchMedia() { return { matches: Boolean(options.reducedMotion) }; },
    setTimeout: clock.setTimeout,
    clearTimeout: clock.clearTimeout,
    scrollTo() {}
  });
  const runtime = vm.createContext({
    window,
    document,
    CustomEvent: FakeEvent,
    MutationObserver: class { observe() {} disconnect() {} },
    setTimeout: clock.setTimeout,
    clearTimeout: clock.clearTimeout,
    console
  });
  vm.runInContext(menuSource, runtime);
  vm.runInContext(conversionDockEngine, runtime);

  const dockState = runtime.createDockLifecycleState();
  runtime.updateDockLifecycle(dockState, 'reveal');
  runtime.registerDockOverlaySuppression(window, (reason, value) => {
    runtime.updateDockLifecycle(dockState, 'suppress', { reason, value });
  });

  runtime.quickNavOpens = 0;
  runtime.lensOpens = 0;
  runtime.openK = () => {
    runtime.quickNavOpens += 1;
    window.dispatchEvent(new FakeEvent('nc:quicknav-open'));
  };
  runtime.openLens = () => {
    runtime.lensOpens += 1;
    window.dispatchEvent(new FakeEvent('nc:lens-open'));
  };
  const targetScopeEngine = target === 'quicknav' ? handoffQuickNavEngine : '';
  vm.runInContext(`${targetScopeEngine}\n${menuHandoffEngine}\nvar menuOverlayHandoff = typeof createMenuOverlayHandoff === 'function' ? createMenuOverlayHandoff(window, document) : null;\n${requestQuickNavDefinition}\n${requestLensDefinition}`, runtime);

  function request() {
    if (target === 'quicknav') runtime.requestQuickNav(trigger);
    else {
      window.dispatchEvent(new FakeEvent('nc:lens-request-open', { cancelable: true, detail: { returnFocus: trigger } }));
      runtime.requestLens(trigger);
    }
  }
  function targetSuppressed() { return dockState.suppression[target]; }
  function openCount() { return target === 'quicknav' ? runtime.quickNavOpens : runtime.lensOpens; }

  toggle.click();
  request();
  if (options.repeat) request();
  if (options.prematureClosed) {
    window.dispatchEvent(new FakeEvent('nc:menu-closed', { detail: { generation: 999 } }));
    const beforeCommittedState = {
      opens: openCount(),
      pendingClosedListeners: window.listenerCount('nc:menu-closed'),
      targetSuppressed: targetSuppressed(),
      menuHidden: menu.hidden,
      menuInert: menu.inert
    };
    clock.advance(options.reducedMotion ? 0 : 160);
    return {
      beforeCommittedState,
      afterRealCommit: { opens: openCount(), pendingClosedListeners: window.listenerCount('nc:menu-closed') }
    };
  }
  if (options.pagehide) {
    window.dispatchEvent(new FakeEvent('pagehide'));
    clock.advance(options.reducedMotion ? 0 : 160);
    return {
      afterPagehide: {
        opens: openCount(),
        pendingClosedListeners: window.listenerCount('nc:menu-closed'),
        targetSuppressed: targetSuppressed()
      }
    };
  }
  if (options.normal) {
    clock.advance(options.reducedMotion ? 0 : 160);
    const committed = {
      opens: openCount(),
      menuSuppressed: dockState.suppression.menu,
      targetSuppressed: targetSuppressed(),
      menuHidden: menu.hidden,
      menuInert: menu.inert
    };
    window.dispatchEvent(new FakeEvent(target === 'quicknav' ? 'nc:quicknav-close' : 'nc:lens-close'));
    return { committed, renderableAfterTargetClose: runtime.isDockRenderable(dockState) };
  }
  if (options.repeat) {
    const beforeCommit = {
      opens: openCount(),
      pendingClosedListeners: window.listenerCount('nc:menu-closed'),
      targetSuppressed: targetSuppressed()
    };
    clock.advance(options.reducedMotion ? 0 : 160);
    return {
      beforeCommit,
      afterCommit: {
        opens: openCount(),
        pendingClosedListeners: window.listenerCount('nc:menu-closed'),
        targetSuppressed: targetSuppressed()
      }
    };
  }

  clock.advance(80);
  toggle.click();
  const afterReopen = {
    opens: openCount(),
    pendingClosedListeners: window.listenerCount('nc:menu-closed'),
    targetSuppressed: targetSuppressed(),
    menuSuppressed: dockState.suppression.menu,
    menuExpanded: toggle.getAttribute('aria-expanded')
  };
  clock.advance(200);
  toggle.click();
  clock.advance(options.reducedMotion ? 0 : 160);
  return {
    afterReopen,
    afterLaterClose: {
      opens: openCount(),
      pendingClosedListeners: window.listenerCount('nc:menu-closed'),
      targetSuppressed: targetSuppressed(),
      menuSuppressed: dockState.suppression.menu,
      dockRenderable: runtime.isDockRenderable(dockState)
    }
  };
}

const cancelledHandoffs = ['quicknav', 'lens'].map((target) => [target, runProductionMenuHandoff(target)]);
assert.deepEqual(Object.fromEntries(cancelledHandoffs), Object.fromEntries(['quicknav', 'lens'].map((target) => [target, {
    afterReopen: {
      opens: 0,
      pendingClosedListeners: 1,
      targetSuppressed: false,
      menuSuppressed: true,
      menuExpanded: 'true'
    },
    afterLaterClose: {
      opens: 0,
      pendingClosedListeners: 1,
      targetSuppressed: false,
      menuSuppressed: false,
      dockRenderable: true
    }
  }])), 'Quick Navigation and Lens Menu handoffs must cancel when Menu reopening interrupts its close');

for (const target of ['quicknav', 'lens']) {
  const normal = runProductionMenuHandoff(target, { normal: true });
  assert.deepEqual(normal, {
    committed: { opens: 1, menuSuppressed: false, targetSuppressed: true, menuHidden: true, menuInert: true },
    renderableAfterTargetClose: true
  }, `${target} normal Menu handoff must commit exactly once`);
  const reduced = runProductionMenuHandoff(target, { normal: true, reducedMotion: true });
  assert.deepEqual(reduced, normal, `${target} reduced-motion Menu handoff must commit immediately with the same ownership`);
  assert.deepEqual(runProductionMenuHandoff(target, { repeat: true }), {
    beforeCommit: { opens: 0, pendingClosedListeners: 2, targetSuppressed: true },
    afterCommit: { opens: 1, pendingClosedListeners: 1, targetSuppressed: true }
  }, `${target} repeated rapid requests must retain only the current handoff`);
  assert.deepEqual(runProductionMenuHandoff(target, { pagehide: true }), {
    afterPagehide: { opens: 0, pendingClosedListeners: 1, targetSuppressed: false }
  }, `${target} pending Menu handoff must cancel on pagehide`);
  assert.deepEqual(runProductionMenuHandoff(target, { prematureClosed: true }), {
    beforeCommittedState: { opens: 0, pendingClosedListeners: 1, targetSuppressed: false, menuHidden: false, menuInert: false },
    afterRealCommit: { opens: 0, pendingClosedListeners: 1 }
  }, `${target} handoff must reject a menu-closed signal before hidden and inert state commits`);
}

const quickNavEngine = enhance.match(/\/\* QUICK_NAV_ENGINE_START \*\/([\s\S]*?)\/\* QUICK_NAV_ENGINE_END \*\//)?.[1];
assert.ok(quickNavEngine, 'quick-navigation engine markers missing');

function quickNavNode(options = {}) {
  const attributes = new Map(Object.entries(options.attributes || {}));
  return {
    hidden: Boolean(options.hidden),
    inert: Boolean(options.inert),
    nodeType: 1,
    isConnected: options.isConnected !== false,
    parentElement: options.parentElement || null,
    focused: false,
    getAttribute(name) { return attributes.has(name) ? attributes.get(name) : null; },
    hasAttribute(name) { return attributes.has(name); },
    setAttribute(name, value) { attributes.set(name, String(value)); },
    removeAttribute(name) { attributes.delete(name); },
    matches(selector) { return options.matches ? options.matches(selector) : false; },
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
assert.equal(quickNavContext.quickNavOptionId(['Results', '/results/']), 'sx-kbar-option-results', 'Quick Navigation option IDs are stable by destination');
assert.deepEqual(
  plain(quickNavContext.quickNavSelectionState([['Home', '/'], ['Results', '/results/']], 1)),
  { index: 1, activeId: 'sx-kbar-option-results', announcement: '2 pages. Results selected.' },
  'Quick Navigation exposes one active option and a restrained live status'
);
assert.deepEqual(
  plain(quickNavContext.quickNavSelectionState([], 4)),
  { index: 0, activeId: '', announcement: 'No matching pages.' },
  'Quick Navigation clears active descendant for an empty result set'
);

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

const openMenuOwner = quickNavNode();
assert.equal(quickNavContext.quickNavPreserveMenuOwner(openMenuOwner, openMenuOwner), true, 'an open Menu remains interactive during the Quick Navigation handoff');

const closeKDefinition = enhance.match(/function closeK\(options\) \{[\s\S]*?\n  \}\n  function requestQuickNav/)?.[0].replace(/\n  function requestQuickNav$/, '');
const releaseDefinition = enhance.match(/function quickNavReleaseBackground\(preserveMenuIsolation\) \{[\s\S]*?\n  \}\n  function buildKbar/)?.[0].replace(/\n  function buildKbar$/, '');
const overlayBindings = enhance.match(/window\.addEventListener\('nc:menu-open', closeK\);\n  window\.addEventListener\('nc:lens-open', closeK\);/)?.[0];
const lensIsolationDefinition = enhance.match(/function isolateLensBackground\(\) \{[\s\S]*?\n  \}\n\n  function restoreLensBackground/)?.[0].replace(/\n\n  function restoreLensBackground$/, '');
assert.ok(closeKDefinition && releaseDefinition && overlayBindings && lensIsolationDefinition, 'quick-navigation external-overlay lifecycle is missing');

function integratedQuickNavRuntime() {
  const header = quickNavNode({ matches: (selector) => selector.includes('header') });
  const main = quickNavNode({ matches: (selector) => selector.includes('main') });
  const footer = quickNavNode({ matches: (selector) => selector.includes('footer') });
  const skip = quickNavNode({ matches: (selector) => selector.includes('.skip-link') });
  const menu = quickNavNode({ hidden: true, inert: true, attributes: { inert: '', 'aria-hidden': 'true' } });
  const unrelatedInert = quickNavNode({ inert: true, attributes: { inert: '' } });
  const unrelatedPlain = quickNavNode();
  const kbar = quickNavNode();
  kbar.classList = { open: true, contains(name) { return name === 'open' && this.open; }, remove(name) { if (name === 'open') this.open = false; } };
  const kinput = quickNavNode();
  const lensDialog = quickNavNode();
  const listeners = new Map();
  const window = {
    addEventListener(type, listener) { listeners.set(type, listener); },
    dispatchEvent(event) { const listener = listeners.get(event.type); if (listener) listener(event); }
  };
  const document = {
    body: { children: [header, main, footer, skip, menu, unrelatedInert, unrelatedPlain, kbar, lensDialog] },
    contains: (node) => Boolean(node && node.isConnected !== false),
    getElementById: (id) => id === 'nc-menu' ? menu : null,
    querySelector: () => null
  };
  const context = vm.createContext({
    document,
    window,
    kbar,
    kinput,
    lensDialog,
    lensState: { isolated: [] },
    quickNavReturnFocus: null,
    quickNavIsolated: [],
    quickNavIsolationObserver: null,
    CustomEvent: function CustomEvent(type) { this.type = type; }
  });
  vm.runInContext(`${quickNavEngine}\n${releaseDefinition}\n${closeKDefinition}\n${overlayBindings}\n${lensIsolationDefinition}`, context);
  return { context, window, header, main, footer, skip, menu, unrelatedInert, unrelatedPlain, kbar, lensDialog };
}

const menuRuntime = integratedQuickNavRuntime();
menuRuntime.context.quickNavIsolated = menuRuntime.context.quickNavSnapshotIsolation([
  menuRuntime.header, menuRuntime.main, menuRuntime.footer, menuRuntime.skip,
  menuRuntime.menu, menuRuntime.unrelatedInert, menuRuntime.unrelatedPlain
]);
[
  menuRuntime.header, menuRuntime.main, menuRuntime.footer, menuRuntime.skip,
  menuRuntime.menu, menuRuntime.unrelatedInert, menuRuntime.unrelatedPlain
].forEach((node) => menuRuntime.context.quickNavSetInert(node, true));
menuRuntime.menu.hidden = false;
menuRuntime.context.quickNavSetInert(menuRuntime.menu, false);
menuRuntime.menu.removeAttribute('aria-hidden');
menuRuntime.window.dispatchEvent({ type: 'nc:menu-open' });
assert.equal(menuRuntime.kbar.classList.open, false, 'the real menu-open listener closes Quick Navigation');
assert.equal(menuRuntime.menu.hidden, false, 'the real release path keeps the opened Menu visible');
assert.equal(menuRuntime.menu.inert, false, 'the real release path keeps the opened Menu interactive');
assert.equal(menuRuntime.menu.hasAttribute('aria-hidden'), false, 'the real release path does not restore aria-hidden on an opened Menu');
for (const node of [menuRuntime.header, menuRuntime.main, menuRuntime.footer, menuRuntime.skip]) assert.equal(node.inert, true, 'Menu-owned background isolation remains active');
assert.equal(menuRuntime.unrelatedInert.inert, true, 'an unrelated previously inert sibling is not weakened');
assert.equal(menuRuntime.unrelatedPlain.inert, false, 'an unrelated previously active sibling is restored after Quick Navigation releases');

const lensRuntime = integratedQuickNavRuntime();
lensRuntime.context.quickNavIsolated = lensRuntime.context.quickNavSnapshotIsolation([
  lensRuntime.header, lensRuntime.main, lensRuntime.footer, lensRuntime.skip,
  lensRuntime.menu, lensRuntime.unrelatedInert, lensRuntime.unrelatedPlain
]);
[
  lensRuntime.header, lensRuntime.main, lensRuntime.footer, lensRuntime.skip,
  lensRuntime.menu, lensRuntime.unrelatedInert, lensRuntime.unrelatedPlain
].forEach((node) => lensRuntime.context.quickNavSetInert(node, true));
lensRuntime.window.dispatchEvent({ type: 'nc:lens-open' });
assert.equal(lensRuntime.kbar.classList.open, false, 'the real lens-open listener closes Quick Navigation');
assert.equal(lensRuntime.header.inert, false, 'Quick Navigation releases background isolation before Lens takes ownership');
assert.equal(lensRuntime.menu.inert, true, 'the closed menu baseline remains inert before Lens isolation');
lensRuntime.context.isolateLensBackground();
assert.equal(lensRuntime.header.inert, true, 'the actual Lens isolation function takes ownership after Quick Navigation releases');
assert.equal(lensRuntime.lensDialog.inert, false, 'Lens remains the only interactive overlay after handoff');

const minimalHeaderTaskRoutes = new Set([
  'private-advisory-application/index.html',
  'fractional-executive-inquiry/index.html',
  'speaking-inquiry/index.html'
]);
const approvedBodyLensRoutes = new Set([
  'index.html',
  'work-with-nick/index.html',
  'owners-bottleneck-score/index.html'
]);
for (const relativeFile of productionDocuments) {
  const html = fs.readFileSync(new URL(relativeFile, root), 'utf8');
  const quickNavTriggers = html.match(/\bdata-nc-quicknav-open\b/g) || [];
  const lensTriggers = html.match(/\bdata-sx-lens-open\b/g) || [];
  if (minimalHeaderTaskRoutes.has(relativeFile)) {
    assert.equal(quickNavTriggers.length, 0, `${relativeFile} must not expose quick navigation`);
    assert.equal(lensTriggers.length, 0, `${relativeFile} must not add a full-menu Lens utility`);
  } else {
    assert.equal(quickNavTriggers.length, 1, `${relativeFile} must expose one quick-navigation control`);
    assert.equal(lensTriggers.length, approvedBodyLensRoutes.has(relativeFile) ? 2 : 1, `${relativeFile} must expose one full-menu Lens utility plus any approved body trigger`);
    assert.match(html, /<a href="\/work-with-nick\/" class="nc-menu-utility" data-sx-lens-open>\s*<span>See which kind of help fits<\/span><span>Strategic Lens<\/span>\s*<\/a>/, `${relativeFile} must provide the purpose-labeled Lens fallback anchor`);
    assert.match(html, /<button type="button" class="nc-menu-utility" data-nc-quicknav-open hidden>/, `${relativeFile} Quick Navigation must be hidden without enhancement`);
    assert.match(html, /data-sx-lens-open>[\s\S]{0,320}data-nc-quicknav-open hidden>[\s\S]{0,400}class="menu-social"/, `${relativeFile} menu utilities must remain before social destinations`);
  }
}

assert.doesNotMatch(enhance, /\.menu-utility\b/, 'the unnamespaced menu utility class must not return');
assert.match(footerCss, /\.nc-menu-utility\[hidden\]\s*\{[^}]*display:\s*none/s, 'author-hidden Quick Navigation must remain hidden without JavaScript');
assert.match(enhance, /querySelectorAll\('\[data-nc-quicknav-open\]\'\)[\s\S]{0,180}removeAttribute\('hidden'\)/, 'Quick Navigation is revealed only after production handlers bind');

console.log('Global shell QA passed.');
