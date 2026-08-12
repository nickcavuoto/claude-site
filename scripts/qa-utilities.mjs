import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = path => fs.readFileSync(new URL(path, root), 'utf8');
const pass = name => console.log(`PASS ${name}`);
let passed = 0;

function check(name, fn) {
  try {
    fn();
    passed += 1;
    pass(name);
  } catch (error) {
    console.error(`FAIL ${name}: ${error.message}`);
    process.exitCode = 1;
  }
}

function normalizedText(source) {
  return source.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function documentText(html) {
  const match = html.match(/<article[^>]*data-legal-document[^>]*>([\s\S]*?)<\/article>/);
  assert.ok(match, 'legal document article missing');
  return normalizedText(match[1]);
}

function ids(html) {
  return Array.from(html.matchAll(/\sid="([^"]+)"/g), match => match[1]);
}

const legalFiles = {
  'privacy-policy/index.html': 'cc2f5188fde31ec51dd3cd2623b4271d49b2f42cff74e651745899c246633470',
  'terms/index.html': '49d7aaf935d7fcfed520a6b9a62815db5140eafe69789d3f0b8b6fd7b4f6b576',
  'disclaimer/index.html': 'a064355be465a17fbac876ae2649789b238822a67e4230127fc7590e7e3e9be1'
};

check('Legal documents use the compact native reading desk', () => {
  for (const file of Object.keys(legalFiles)) {
    const html = read(file);
    assert.match(html, /class="[^"]*nc-utility-mast/);
    assert.match(html, /data-legal-reading-desk/);
    assert.match(html, /<details[^>]*class="[^"]*nc-reading-desk__toc[^"]*"[^>]*open/);
    assert.match(html, /<nav aria-label="Document contents">/);
    assert.match(html, /<article[^>]*data-legal-document/);
  }
});

check('Approved legal copy remains exact', () => {
  for (const [file, expectedHash] of Object.entries(legalFiles)) {
    const hash = crypto.createHash('sha256').update(documentText(read(file))).digest('hex');
    assert.equal(hash, expectedHash, `${file} legal copy changed`);
  }
});

check('Legal section anchors are complete and unique', () => {
  for (const file of Object.keys(legalFiles)) {
    const html = read(file);
    const pageIds = ids(html);
    assert.equal(new Set(pageIds).size, pageIds.length, `${file} has duplicate IDs`);
    const article = html.match(/<article[^>]*data-legal-document[^>]*>([\s\S]*?)<\/article>/)?.[1] || '';
    const headingIds = Array.from(article.matchAll(/<h2 id="([^"]+)"/g), match => match[1]);
    assert.ok(headingIds.length >= 4, `${file} needs anchored sections`);
    for (const id of headingIds) assert.match(html, new RegExp(`href="#${id}"`));
  }
});

check('Legal pages expose related policies outside locked copy', () => {
  for (const file of Object.keys(legalFiles)) {
    const html = read(file);
    const articleEnd = html.indexOf('</article>');
    const related = html.indexOf('class="nc-related-policies"');
    assert.ok(articleEnd > -1 && related > articleEnd, `${file} related links must follow the article`);
    for (const href of ['/privacy-policy/', '/terms/', '/disclaimer/', '/accessibility/']) {
      assert.match(html.slice(related), new RegExp(`href="${href}"`));
    }
  }
});

check('Accessibility preserves copy and exposes barrier reporting', () => {
  const html = read('accessibility/index.html');
  assert.match(html, /data-legal-reading-desk/);
  assert.match(html, /data-barrier-report/);
  assert.match(html, /href="\/contact\/\?intent=general"/);
  assert.match(html, />Report an accessibility barrier</);
  assert.equal(
    crypto.createHash('sha256').update(documentText(html)).digest('hex'),
    '09d700c340b99557237ed9a9edaea2803fb565936b73b8924fd2d46527e11fcd'
  );
});

check('Utility routes are compact, motion-free, and no-dock', () => {
  const routes = ['privacy-policy/index.html', 'terms/index.html', 'disclaimer/index.html', 'accessibility/index.html', '404.html'];
  const context = read('assets/js/route-context.js');
  for (const file of routes) {
    const html = read(file);
    assert.equal((html.match(/\/assets\/css\/utility\.css/g) || []).length, 1, `${file} utility stylesheet count`);
    assert.doesNotMatch(html, /class="[^"]*cine-hero/);
    assert.doesNotMatch(html, /data-reveal/);
    assert.doesNotMatch(html, /<script[^>]+utility/i);
  }
  for (const path of ['/privacy-policy/', '/terms/', '/disclaimer/', '/accessibility/', '/404.html']) {
    const escaped = path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    assert.match(context, new RegExp(`'${escaped}': \\{ family: 'utility', progress: false, dock: null \\}`));
  }
});

check('404 offers exactly four honest recovery paths', () => {
  const html = read('404.html');
  assert.match(html, /data-route-finder="404"/);
  assert.equal((html.match(/data-route-finder-link/g) || []).length, 4);
  const paths = [
    ['/work-with-nick/', 'I need a clearer next move.'],
    ['/results/', 'I want to see evidence.'],
    ['/about/', 'I want to understand Nick.'],
    ['/contact/', 'I need to reach the team.']
  ];
  for (const [href, label] of paths) {
    assert.match(html, new RegExp(`href="${href}"`));
    assert.ok(html.includes(label));
  }
  assert.doesNotMatch(html, /data-search|location\.replace|location\.assign/);
});

check('Utility stylesheet defines responsive accessible primitives', () => {
  const css = read('assets/css/utility.css');
  for (const selector of ['.nc-utility-mast', '.nc-reading-desk', '.nc-reading-desk__toc', '.nc-related-policies', '.nc-barrier-report', '.nc-route-map']) {
    assert.ok(css.includes(selector), `${selector} missing`);
  }
  assert.match(css, /min-height:\s*44px/);
  assert.match(css, /max-width:\s*48rem/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.doesNotMatch(css, /font-family:\s*(?!var\()/);
  const fixture = read('design-system/index.html');
  assert.match(fixture, /\.ds-final-example table\s*\{[^}]*table-layout:\s*fixed/s);
  assert.match(fixture, /\.ds-final-example :is\(th, td\)\s*\{[^}]*overflow-wrap:\s*anywhere/s);
});

check('Design fixture covers every reusable theme', () => {
  const html = read('design-system/index.html');
  for (const theme of ['chapter', 'ledger', 'comparison', 'instrument', 'pause', 'route-map', 'reading-desk', 'sequence']) {
    assert.match(html, new RegExp(`data-fixture-theme="${theme}"`));
  }
});

check('Design fixture covers every shared state', () => {
  const html = read('design-system/index.html');
  for (const state of ['default', 'hover', 'focus', 'selected', 'disabled', 'loading', 'error', 'success']) {
    assert.match(html, new RegExp(`data-fixture-state="${state}"`));
  }
});

check('Design fixture documents every responsive and fallback mode', () => {
  const html = read('design-system/index.html');
  for (const mode of ['wide', 'tablet', 'narrow', 'reduced-motion', 'no-javascript']) {
    assert.match(html, new RegExp(`data-fixture-mode="${mode}"`));
  }
});

check('Design fixture includes source-aware evidence', () => {
  const html = read('design-system/index.html');
  assert.match(html, /data-fixture-evidence/);
  for (const label of ['Unit', 'Baseline', 'Period', 'Source']) assert.match(html, new RegExp(`>${label}<`));
});

check('Design fixture stays isolated and out of search', () => {
  const html = read('design-system/index.html');
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
  assert.match(html, /\/assets\/css\/utility\.css/);
  assert.doesNotMatch(html, /src="\/assets\/js\/(?:menu|reveal|route-context|strategic-lens|conversion-dock)[^"]*"/);
  assert.doesNotMatch(read('sitemap.xml'), /design-system/);
});

check('Route gate invokes utility QA exactly once', () => {
  const gate = read('scripts/qa-routes.sh');
  assert.equal((gate.match(/node scripts\/qa-utilities\.mjs/g) || []).length, 1);
});

if (!process.exitCode) console.log(`Utilities QA passed (${passed} categories).`);
