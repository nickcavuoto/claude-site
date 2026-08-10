import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../assets/js/route-context.js', import.meta.url), 'utf8');
const engine = source.match(/\/\* ROUTE_CONTEXT_ENGINE_START \*\/([\s\S]*?)\/\* ROUTE_CONTEXT_ENGINE_END \*\//)?.[1];
assert.ok(engine, 'route context engine markers missing');
const context = vm.createContext({ URLSearchParams });
vm.runInContext(engine, context);

assert.equal(Object.keys(context.ROUTES).length, 30);
assert.equal(context.resolveRouteContext('/about/').dock.action, 'lens');
assert.equal(context.resolveRouteContext('/private-advisory/').dock.href, '/private-advisory-application/');
assert.equal(context.resolveRouteContext('/results/west-bay-pools/').dock.href, '/fractional-executive/');
assert.equal(context.resolveRouteContext('/results/glass-therapy/').dock.href, '/private-advisory/');
assert.equal(context.resolveRouteContext('/speaking/').dock.href, '/speaking-inquiry/');
assert.equal(context.resolveRouteContext('/media-inquiries/').dock.href, '#angle-builder');
assert.equal(context.resolveRouteContext('/contact/').dock, null);
assert.equal(context.resolveRouteContext('/unknown/'), null);
assert.deepEqual(
  { ...context.readRouteIntent({ search: '?intent=speaking', referrer: '', lensResult: '' }) },
  { kind: 'contact', value: 'speaking', source: 'query' }
);
assert.deepEqual(
  { ...context.readRouteIntent({ search: '', referrer: 'https://nickcavuoto.com/media-inquiries/', lensResult: '' }) },
  { kind: 'contact', value: 'media', source: 'referrer' }
);
assert.equal(context.readRouteIntent({ search: '?intent=<script>', referrer: '', lensResult: '' }), null);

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
