import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const homeHtml = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const homeModuleUrl = new URL('../assets/js/constraint-map.js', import.meta.url);
const homeSource = fs.existsSync(homeModuleUrl) ? fs.readFileSync(homeModuleUrl, 'utf8') : '';
const revealSource = fs.readFileSync(new URL('../assets/js/reveal.js', import.meta.url), 'utf8');
const instrumentCss = fs.readFileSync(new URL('../assets/css/instruments.css', import.meta.url), 'utf8');
const dockSource = fs.readFileSync(new URL('../assets/js/conversion-dock.js', import.meta.url), 'utf8');
const workHtml = fs.readFileSync(new URL('../work-with-nick/index.html', import.meta.url), 'utf8');
const workModuleUrl = new URL('../assets/js/decision-field.js', import.meta.url);
const workSource = fs.existsSync(workModuleUrl) ? fs.readFileSync(workModuleUrl, 'utf8') : '';
const scoreHtml = fs.readFileSync(new URL('../owners-bottleneck-score/index.html', import.meta.url), 'utf8');
const scoreModuleUrl = new URL('../assets/js/operating-map.js', import.meta.url);
const scoreSource = fs.existsSync(scoreModuleUrl) ? fs.readFileSync(scoreModuleUrl, 'utf8') : '';
const contactHtml = fs.readFileSync(new URL('../contact/index.html', import.meta.url), 'utf8');
const contactModuleUrl = new URL('../assets/js/contact-router.js', import.meta.url);
const contactSource = fs.existsSync(contactModuleUrl) ? fs.readFileSync(contactModuleUrl, 'utf8') : '';
const routeContextSource = fs.readFileSync(new URL('../assets/js/route-context.js', import.meta.url), 'utf8');
const fixtureHtml = fs.readFileSync(new URL('../design-system/index.html', import.meta.url), 'utf8');
const routeGateSource = fs.readFileSync(new URL('../scripts/qa-routes.sh', import.meta.url), 'utf8');

const approvedContactRoutes = [
  { id: 'business', label: 'Business and advisory', href: '/work-with-nick/' },
  { id: 'executive', label: 'Fractional executive leadership', href: '/fractional-executive-inquiry/' },
  { id: 'speaking', label: 'Speaking', href: '/speaking-inquiry/' },
  { id: 'media', label: 'Media and interviews', href: '/media-inquiries/' },
  { id: 'show', label: 'Second to None', href: '/second-to-none/' },
  { id: 'general', label: 'General inquiry', href: '#general-inquiry' }
];

const approvedContactIntentRoutes = {
  emergency: 'business',
  advisory: 'business',
  shoulder: 'business',
  fractional: 'executive',
  speaking: 'speaking',
  media: 'media',
  show: 'show',
  general: 'general'
};

const approvedWorkPaths = [
  {
    id: 'emergency',
    number: '01',
    question: 'I have an urgent problem or decision.',
    offer: 'The Emergency Room',
    promise: 'Bring the problem. Leave with the move.',
    situation: 'The issue is live, specific, and one strong conversation can create meaningful movement',
    ownership: 'A focused 60-minute strategy session, direct with Nick',
    horizon: 'One session',
    outcome: 'A clear read on what is actually happening, and the move that changes what happens next',
    orientationHorizon: 'Urgent & defined',
    orientationRelationship: 'Advice beside you',
    href: '/emergency-room/',
    action: 'Enter the Emergency Room'
  },
  {
    id: 'advisory',
    number: '02',
    question: 'I need ongoing help building a stronger, more profitable business.',
    offer: 'Private 1:1 Advisory',
    promise: 'Clear priorities. Better decisions. Profitable momentum.',
    situation: 'The problems are connected, too much still runs through the owner, and you want more than isolated advice',
    ownership: "Nick's private advisory relationship for owners",
    horizon: 'Ongoing',
    outcome: 'Clearer priorities, better decisions, and a strategic partner beside you',
    orientationHorizon: 'Ongoing & connected',
    orientationRelationship: 'Advice beside you',
    href: '/private-advisory/',
    action: 'Explore Private 1:1 Advisory'
  },
  {
    id: 'fractional',
    number: '03',
    question: 'My company needs executive-level leadership.',
    offer: 'Fractional Executive',
    promise: 'Executive clarity. Commercial ownership. Measurable movement.',
    situation: 'The company has meaningful scale and the initiative crosses multiple functions',
    ownership: 'Direct executive leadership for established companies',
    horizon: '12–18 months',
    outcome: 'Commercial ownership of sales and marketing alignment, AI implementation, or a high-value initiative',
    orientationHorizon: '12–18 months',
    orientationRelationship: 'Direct ownership',
    href: '/fractional-executive/',
    action: 'Explore Fractional Executive'
  },
  {
    id: 'shoulder',
    number: '04',
    question: 'I want ongoing perspective, accountability, and community.',
    offer: 'Shoulder to Shoulder',
    promise: 'You may own the business. You do not have to carry it alone.',
    situation: 'You do not want to build in isolation, but are not looking for a full private advisory relationship',
    ownership: 'A private community of owners, currently forming',
    horizon: 'Founding list',
    outcome: 'Honest conversation, strategic support, and relationships with people carrying similar responsibility',
    orientationHorizon: 'Ongoing & connected',
    orientationRelationship: 'Peer room',
    href: '/shoulder-to-shoulder/',
    action: 'Join the founding list'
  }
];

const approvedRecords = [
  {
    id: 'hiring',
    symptom: 'The owner thinks the problem is hiring.',
    relationships: ['The numbers', 'The people', 'The priorities', 'The message', 'The market', 'The decisions nobody has made'],
    leverage: 'Then he finds the leverage point.',
    move: 'The move that changes what happens next.'
  },
  {
    id: 'lead-generation',
    symptom: 'Sales thinks it needs better leads.',
    relationships: ['A lead-generation problem can actually be an offer problem.'],
    leverage: 'Then he finds the leverage point.',
    move: 'The move that changes what happens next.'
  },
  {
    id: 'sales',
    symptom: 'A sales problem.',
    relationships: ['A sales problem can actually be a trust problem.'],
    leverage: 'Then he finds the leverage point.',
    move: 'The move that changes what happens next.'
  },
  {
    id: 'team',
    symptom: 'A team problem.',
    relationships: ['A team problem can actually be an ownership problem.'],
    leverage: 'Then he finds the leverage point.',
    move: 'The move that changes what happens next.'
  },
  {
    id: 'owner-dependence',
    symptom: 'A pool company booked out for the season, and still stuck at $2.2M, with every week feeling heavier than the last.',
    relationships: [
      'Sales, scheduling, and every real decision still routed through one person: the owner.',
      'The constraint was not demand. It was dependence.'
    ],
    leverage: "Move sales out of the owner's head and into a system the team could run without rescue.",
    move: '2025 closed roughly 60% above the prior year, the biggest year in company history.'
  }
];

const approvedOperatingAreas = [
  {
    id: 'direction',
    number: '01',
    name: 'Direction',
    question: 'Does the company know what it is trying to accomplish now, or is everything competing for attention?',
    neighbors: ['demand', 'decisions']
  },
  {
    id: 'demand',
    number: '02',
    name: 'Demand',
    question: 'Does the business have a consistent way to create qualified opportunities, or does revenue reset every month?',
    neighbors: ['direction', 'delivery']
  },
  {
    id: 'decisions',
    number: '03',
    name: 'Decision-Making',
    question: 'Can important decisions happen without the owner becoming the answer to every question?',
    neighbors: ['direction', 'dollars']
  },
  {
    id: 'delivery',
    number: '04',
    name: 'Delivery',
    question: 'Can the team consistently fulfill the promise without constant checking, rescuing, or rework?',
    neighbors: ['demand', 'dependence']
  },
  {
    id: 'dollars',
    number: '05',
    name: 'Dollars',
    question: 'Is growth producing healthy profit, cash, and options, or only more activity and overhead?',
    neighbors: ['decisions', 'dependence']
  },
  {
    id: 'dependence',
    number: '06',
    name: 'Dependence',
    question: 'Can the company keep moving when the owner is unavailable or working at a higher level?',
    neighbors: ['delivery', 'dollars']
  }
];

const failures = [];
function check(name, operation) {
  try {
    operation();
    console.log(`PASS ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
    console.error(`FAIL ${name}: ${error.message}`);
  }
}

async function checkAsync(name, operation) {
  try {
    await operation();
    console.log(`PASS ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
    console.error(`FAIL ${name}: ${error.message}`);
  }
}

function plain(value) {
  return value == null ? value : JSON.parse(JSON.stringify(value));
}

function decodeHtml(value) {
  return value
    .replace(/&rsquo;|&#8217;/g, "'")
    .replace(/&ndash;|&#8211;/g, '\u2013')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function textOf(fragment) {
  return decodeHtml(fragment.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

function extractSectionByAttribute(html, attribute) {
  const pattern = new RegExp(`<section\\b[^>]*\\b${attribute}(?:=(?:"[^"]*"|'[^']*'))?[^>]*>[\\s\\S]*?<\\/section>`);
  return html.match(pattern)?.[0] || '';
}

function extractDataIsland(html) {
  const match = html.match(/<script\b(?=[^>]*\btype="application\/json")(?=[^>]*\bid="home-constraint-data")[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(match, 'Home must publish the constraint JSON island');
  return JSON.parse(match[1]);
}

function extractOperatingDataIsland(html) {
  const match = html.match(/<script\b(?=[^>]*\btype="application\/json")(?=[^>]*\bid="operating-map-data")[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(match, 'Bottleneck route must publish the operating-map JSON island');
  return JSON.parse(match[1]);
}

function extractScriptSources(html) {
  return [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)].map((match) => match[1]);
}

function extractAnchors(html) {
  return [...html.matchAll(/<a\b([^>]*)>/g)].map((match) => {
    const attributes = match[1];
    return {
      attributes,
      href: decodeHtml(attributes.match(/\bhref="([^"]+)"/)?.[1] || '')
    };
  }).filter((anchor) => anchor.href);
}

function idsIn(html) {
  return [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasMinimumPixelHeight(source, selector, minimum = 44) {
  const declarations = source.match(new RegExp(`${escapeRegex(selector)}\\s*\\{([^}]*)\\}`, 's'))?.[1] || '';
  const value = declarations.match(/(?:^|;)\s*min-height\s*:\s*(\d+(?:\.\d+)?)px\s*(?:;|$)/i)?.[1];
  if (value === undefined) return false;
  const pixels = Number(value);
  return Number.isFinite(pixels) && pixels >= minimum;
}

function extractFixtureCoreSection(html) {
  const opening = '<section class="ds-section" aria-label="Core decision journey instruments">';
  const start = html.indexOf(opening);
  if (start === -1) return '';
  const end = html.indexOf('\n  <section class="ds-section"', start + opening.length);
  return html.slice(start, end === -1 ? html.length : end);
}

function extractFixtureCoreExample(section, instrument) {
  const pattern = new RegExp(`<article\\b(?=[^>]*\\bdata-ds-core-instrument="${instrument}")[^>]*>[\\s\\S]*?<\\/article>`);
  return section.match(pattern)?.[0] || '';
}

function extractFixtureCoreStyles(html) {
  return html.match(/\/\* CORE_DECISION_JOURNEY_DOCS_START \*\/([\s\S]*?)\/\* CORE_DECISION_JOURNEY_DOCS_END \*\//)?.[1] || '';
}

const engineSource = homeSource.match(/\/\* HOME_CONSTRAINT_ENGINE_START \*\/([\s\S]*?)\/\* HOME_CONSTRAINT_ENGINE_END \*\//)?.[1] || '';
const domSource = homeSource.match(/\/\* HOME_CONSTRAINT_DOM_START \*\/([\s\S]*?)\/\* HOME_CONSTRAINT_DOM_END \*\//)?.[1] || '';
const workEngineSource = workSource.match(/\/\* WORK_PATH_ENGINE_START \*\/([\s\S]*?)\/\* WORK_PATH_ENGINE_END \*\//)?.[1] || '';
const operatingEngineSource = scoreSource.match(/\/\* OPERATING_MAP_ENGINE_START \*\/([\s\S]*?)\/\* OPERATING_MAP_ENGINE_END \*\//)?.[1] || '';
const contactEngineSource = contactSource.match(/\/\* CONTACT_ROUTER_ENGINE_START \*\/([\s\S]*?)\/\* CONTACT_ROUTER_ENGINE_END \*\//)?.[1] || '';
const dockEngineSource = dockSource.match(/\/\* CONVERSION_DOCK_ENGINE_START \*\/([\s\S]*?)\/\* CONVERSION_DOCK_ENGINE_END \*\//)?.[1] || '';
let engineContext = null;
if (engineSource && domSource) {
  engineContext = vm.createContext({});
  vm.runInContext(`${engineSource}\n${domSource}`, engineContext);
}
let workEngineContext = null;
if (workEngineSource) {
  workEngineContext = vm.createContext({});
  vm.runInContext(workEngineSource, workEngineContext);
}
let operatingEngineContext = null;
if (operatingEngineSource) {
  operatingEngineContext = vm.createContext({});
  vm.runInContext(operatingEngineSource, operatingEngineContext);
}
let contactEngineContext = null;
if (contactEngineSource) {
  contactEngineContext = vm.createContext({});
  vm.runInContext(contactEngineSource, contactEngineContext);
}
let dockContext = null;
if (dockEngineSource) {
  dockContext = vm.createContext({ window: {} });
  vm.runInContext(dockEngineSource, dockContext);
}

check('Home module and executable contracts exist', () => {
  assert.ok(homeSource, 'assets/js/constraint-map.js is missing');
  assert.ok(engineSource, 'HOME_CONSTRAINT_ENGINE markers are missing');
  assert.ok(domSource, 'HOME_CONSTRAINT_DOM markers are missing');
  assert.equal(typeof engineContext?.parseConstraintData, 'function');
  assert.equal(typeof engineContext?.selectConstraint, 'function');
  assert.equal(typeof engineContext?.formatConstraintRelationships, 'function');
  assert.equal(typeof engineContext?.renderConstraintSelection, 'function');
});

check('constraint parser accepts complete safe records and selects by safe ID', () => {
  assert.ok(engineContext, 'Home constraint engine is unavailable');
  const records = engineContext.parseConstraintData(JSON.stringify(approvedRecords));
  assert.deepEqual(plain(records), approvedRecords);
  assert.equal(engineContext.selectConstraint(records, 'owner-dependence').move, approvedRecords[4].move);
  assert.equal(engineContext.selectConstraint(records, 'missing'), null);
  assert.equal(engineContext.selectConstraint(records, '<script>'), null);
  assert.equal(engineContext.selectConstraint(null, 'hiring'), null);
});

check('constraint parser rejects malformed, empty, unsafe, and incomplete data', () => {
  assert.ok(engineContext, 'Home constraint engine is unavailable');
  assert.deepEqual(plain(engineContext.parseConstraintData('{not-json')), []);
  assert.deepEqual(plain(engineContext.parseConstraintData('{}')), []);
  assert.deepEqual(plain(engineContext.parseConstraintData('[]')), []);

  const valid = approvedRecords[0];
  const invalidRecords = [
    { ...valid, id: '<script>' },
    { ...valid, symptom: '   ' },
    { ...valid, relationships: [] },
    { ...valid, relationships: [''] },
    { ...valid, leverage: '' },
    { ...valid, move: '' },
    null
  ];
  assert.deepEqual(plain(engineContext.parseConstraintData(JSON.stringify([valid, ...invalidRecords]))), [valid]);
});

check('relationship formatting adds sentence boundaries without double punctuation', () => {
  assert.ok(engineContext, 'Home constraint engine is unavailable');
  assert.equal(
    engineContext.formatConstraintRelationships(['The numbers', 'Ready?', 'Done!', 'Already.']),
    'The numbers. Ready? Done! Already.'
  );
  assert.equal(
    engineContext.formatConstraintRelationships(approvedRecords[4].relationships),
    'Sales, scheduling, and every real decision still routed through one person: the owner. The constraint was not demand. It was dependence.'
  );
});

check('Home author markup contains the exact approved JSON records', () => {
  assert.deepEqual(extractDataIsland(homeHtml), approvedRecords);
});

check('Home instrument exposes five native options in one named group', () => {
  const map = extractSectionByAttribute(homeHtml, 'data-constraint-map');
  assert.ok(map, 'data-constraint-map section is missing');
  const group = map.match(/<div\b(?=[^>]*\bclass="[^"]*nc-instrument__controls[^"]*")(?=[^>]*(?:\baria-label="[^"]+"|\baria-labelledby="[^"]+"))[^>]*>/)?.[0];
  assert.ok(group, 'constraint options need a named control group');

  const options = [...map.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)]
    .filter((match) => /\bdata-constraint-option=/.test(match[1]));
  assert.equal(options.length, approvedRecords.length);
  assert.deepEqual(options.map((match) => match[1].match(/\bdata-constraint-option="([^"]+)"/)?.[1]), approvedRecords.map((record) => record.id));
  assert.equal(options.filter((match) => /\baria-pressed="true"/.test(match[1])).length, 1, 'exactly one author option must be selected');
  for (const [index, option] of options.entries()) {
    assert.match(option[1], /\btype="button"/);
    assert.match(option[1], /\baria-pressed="(?:true|false)"/);
    assert.equal(textOf(option[2]), approvedRecords[index].symptom);
  }
  assert.match(instrumentCss, /\.nc-instrument__option\s*\{[^}]*min-height:\s*44px/s);
  assert.match(instrumentCss, /\.nc-instrument__option\[aria-pressed="true"\]::before[\s\S]{0,200}content:\s*["']✓["']/);
});

check('Home instrument has a labeled polite stage and an author-visible ordered fallback', () => {
  const map = extractSectionByAttribute(homeHtml, 'data-constraint-map');
  assert.match(map, /<div\b(?=[^>]*\bdata-constraint-interactive)(?=[^>]*\bhidden(?:\s|>|=""))[^>]*>/, 'interactive controls and live stage must be author-hidden');
  const stage = map.match(/<div\b(?=[^>]*\bdata-constraint-stage)(?=[^>]*\brole="status")(?=[^>]*\baria-live="polite")(?=[^>]*\baria-labelledby="[^"]+")[^>]*>/)?.[0];
  assert.ok(stage, 'dynamic constraint stage needs labeled polite status semantics');
  for (const field of ['relationships', 'leverage', 'move']) assert.match(map, new RegExp(`\\bdata-constraint-${field}(?:="")?`));

  const fallbackMatch = map.match(/<ol\b([^>]*\bclass="[^"]*nc-instrument__fallback[^"]*"[^>]*)>([\s\S]*?)<\/ol>/);
  assert.ok(fallbackMatch, 'complete ordered fallback is missing');
  assert.doesNotMatch(fallbackMatch[1], /\bhidden\b|display\s*:\s*none/);
  const fallbackRecords = [...fallbackMatch[2].matchAll(/<li\b[^>]*\bdata-constraint-fallback-record="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)];
  assert.equal(fallbackRecords.length, approvedRecords.length);
  for (const [index, match] of fallbackRecords.entries()) {
    const expected = approvedRecords[index];
    assert.equal(match[1], expected.id);
    const recordText = textOf(match[2]);
    for (const sentence of [expected.symptom, ...expected.relationships, expected.leverage, expected.move]) {
      assert.ok(recordText.includes(sentence), `${expected.id} fallback omits: ${sentence}`);
    }
  }
  assert.match(textOf(fallbackRecords[4][2]), /From a client engagement that began May 2025; team and market context contributed\./);
  assert.match(homeHtml, /\.nc-home-constraint-layout\[hidden\]\s*\{[^}]*display:\s*none/s, 'interactive hidden state needs an authoritative CSS guard');
  assert.match(homeHtml, /\.nc-home-constraint-fallback\[hidden\]\s*\{[^}]*display:\s*none/s, 'fallback hidden state needs an authoritative CSS guard');
});

check('proof rail is a lower-dominance refinement of the existing marquee', () => {
  assert.doesNotMatch(homeHtml, /\.nc-home-proof-rail::before\s*\{/, 'proof rail must not add an accent stripe');
  const trackRule = homeHtml.match(/\.nc-home-proof-rail \.trust-track\s*\{([^}]*)\}/)?.[1] || '';
  const imageRule = homeHtml.match(/\.nc-home-proof-rail \.trust-set img\s*\{([^}]*)\}/)?.[1] || '';
  const duration = Number(trackRule.match(/animation-duration:\s*([\d.]+)s/)?.[1]);
  const opacity = Number(imageRule.match(/opacity:\s*([\d.]+)/)?.[1]);
  assert.ok(duration >= 56, 'Home proof marquee must move more slowly than the base treatment');
  assert.ok(opacity > 0 && opacity <= 0.58, 'Home proof logos must have lower resting dominance');
});

check('Home composition uses the approved section contracts without altering the hero or shell', () => {
  assert.match(homeHtml, /<section class="hero" aria-label="Introduction"/);
  assert.match(homeHtml, /<h1 class="mono-stack in-2" aria-label="See what others miss\.">/);
  assert.match(homeHtml, /src="\/assets\/img\/hero-wide-1600\.jpg"/);
  assert.match(homeHtml, /\.mono-stack \.row\s*\{[^}]*line-height:\s*\.9[2-6]/s, 'mobile hero rows need their own stable line box');
  assert.match(homeHtml, /\.nc-home-gift-center p\s*\{[^}]*font:\s*300[^;}]*var\(--font-sans\)[^}]*text-transform:\s*none/s, 'the central gift statement must use the same approved headline sans as the section heading');
  assert.match(homeHtml, /\.nc-home-route-map\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s, 'desktop audience routes must form a balanced 2 by 2 decision table');
  assert.equal((homeHtml.match(/<article class="route sx-spot">/g) || []).length, 4, 'all four audience routes must use the existing pointer-following signal glow');
  assert.match(homeHtml, /@media\s*\(max-width:\s*37\.5rem\)[\s\S]*?\.route\s*\{[^}]*grid-template-columns:\s*1fr/s, 'mobile audience routes must collapse to one column');
  assert.match(homeHtml, /\.nc-home-scene--conversation \.copy\s*\{[^}]*grid-column:\s*1\s*\/\s*-1[^}]*justify-self:\s*start/s, 'Second to None copy must align beneath the image instead of floating in the right half');
  assert.match(homeHtml, /@media\s*\(max-width:\s*47\.99rem\)[\s\S]*?\.nc-home-scene--conversation \.media\s*\{[^}]*order:\s*0[^}]*\}[\s\S]*?\.nc-home-scene--conversation \.copy\s*\{[^}]*order:\s*1/s, 'Second to None must retain image then copy order on mobile');
  assert.match(homeHtml, /section\[aria-label="Find your path"\],[\s\S]*?\.nc-home-insights\s*\{[^}]*padding-block:\s*var\(--section-y-compact\)/s, 'decision sections need the compact rhythm');
  assert.ok(homeHtml.indexOf('aria-label="Find your path"') < homeHtml.indexOf('aria-label="The differentiator"'), 'the audience router must follow the proof rail before the long diagnostic section');
  assert.equal((homeHtml.match(/\bdata-reveal\b/g) || []).length, 1, 'Home must reserve scroll reveal for the high-value evidence transition');
  assert.equal((homeHtml.match(/\bdata-count="/g) || []).length, 4, 'all four aggregate metrics must retain progressive number motion');
  assert.match(revealSource, /querySelectorAll\('\[data-count\]'\)/);
  assert.match(revealSource, /requestAnimationFrame/);
  assert.match(revealSource, /prefers-reduced-motion:\s*reduce/);
  assert.match(homeHtml, /<div class="trust-set" aria-hidden="true">[\s\S]*?<a\b[^>]*tabindex="-1"/s, 'the duplicated marquee set must stay out of keyboard order');
  for (const contract of ['nc-route-map', 'nc-comparison', 'nc-ledger', 'nc-pause']) assert.ok(homeHtml.includes(contract), `Home is missing ${contract}`);
  assert.equal((homeHtml.match(/\bdata-sx-lens-open\b/g) || []).length, 2, 'Home must retain its two Strategic Lens entry points');
  assert.equal((homeHtml.match(/src="\/assets\/js\/constraint-map\.js\?v=20260812"/g) || []).length, 1, 'Home must load constraint-map.js exactly once');
  const pause = homeHtml.match(/<section\b[^>]*\bclass="[^"]*nc-pause[^"]*"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
  assert.ok(pause, 'Give something back must be the quiet nc-pause section');
  assert.doesNotMatch(pause, /<(?:a|button|input|select|textarea)\b/);
  assert.match(pause, /\bdata-dock-protect\b/, 'the quiet pause must suppress the conversion dock');
  const workComparison = homeHtml.match(/<div\b[^>]*\bclass="[^"]*nc-home-work-comparison[^"]*"[^>]*>/)?.[0] || '';
  assert.match(workComparison, /\bdata-dock-protect\b/, 'the Home work ledger must suppress the conversion dock');
  assert.match(homeHtml, /class="shell hero-inner" data-dock-protect/, 'the meaningful hero content must suppress a returning dock');
  assert.equal((homeHtml.match(/\bdata-dock-protect\b/g) || []).length, 4, 'Home must protect only the hero content, constraint map, work ledger, and quiet pause');
  assert.ok(dockContext, 'conversion dock engine is unavailable to the core integration gate');
  assert.equal(dockContext.dockProtectedContentSelector({ family: 'discovery' }), '[data-dock-protect]');
  assert.equal(dockContext.protectedContentOverlapsDockBounds(
    [{ getBoundingClientRect: () => ({ top: 700, right: 390, bottom: 820, left: 0 }) }],
    { top: 691, right: 372, bottom: 812, left: 26 }
  ), true, 'Home protected-zone geometry must suppress an overlapping dock');
  const ids = [...homeHtml.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'Home contains duplicate IDs');
});

class FakeClassList {
  constructor() { this.values = new Set(); }
  add(value) { this.values.add(value); }
  contains(value) { return this.values.has(value); }
}

class FakeTextField {
  constructor(text = '') {
    this.textContent = text;
    this.hidden = false;
    this.focusCalls = 0;
    this.scrollCalls = 0;
  }
  set innerHTML(_value) { throw new Error('JSON-derived innerHTML is forbidden'); }
  focus() { this.focusCalls += 1; }
  scrollIntoView() { this.scrollCalls += 1; }
}

class FakeButton extends FakeTextField {
  constructor(id, pressed = false) {
    super(id);
    this.attributes = new Map([
      ['data-constraint-option', id],
      ['aria-pressed', String(pressed)]
    ]);
  }
  getAttribute(name) { return this.attributes.get(name) ?? null; }
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  closest(selector) { return selector === '[data-constraint-option]' ? this : null; }
}

class FakeStage {
  constructor() {
    this.relationships = new FakeTextField(approvedRecords[0].relationships.join(' '));
    this.leverage = new FakeTextField(approvedRecords[0].leverage);
    this.move = new FakeTextField(approvedRecords[0].move);
    this.source = new FakeTextField('client source');
    this.source.hidden = true;
  }
  querySelector(selector) {
    return {
      '[data-constraint-relationships]': this.relationships,
      '[data-constraint-leverage]': this.leverage,
      '[data-constraint-move]': this.move,
      '[data-constraint-source]': this.source
    }[selector] || null;
  }
}

class FakeRoot {
  constructor() {
    this.buttons = approvedRecords.map((record, index) => new FakeButton(record.id, index === 0));
    this.stage = new FakeStage();
    this.interactive = new FakeTextField('interactive layout');
    this.interactive.hidden = true;
    this.fallback = new FakeTextField('semantic fallback');
    this.fallback.hidden = false;
    this.listeners = new Map();
    this.classList = new FakeClassList();
  }
  querySelector(selector) {
    if (selector === '[data-constraint-stage]') return this.stage;
    if (selector === '[data-constraint-interactive]') return this.interactive;
    if (selector === '[data-constraint-fallback]') return this.fallback;
    return null;
  }
  querySelectorAll(selector) { return selector === '[data-constraint-option]' ? this.buttons : []; }
  addEventListener(type, listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(listener);
  }
  click(button) {
    for (const listener of this.listeners.get('click') || []) listener({ target: button });
  }
}

class FakeCustomEvent {
  constructor(type, init = {}) { this.type = type; this.detail = init.detail; }
}

function runHomeModule(raw = JSON.stringify(approvedRecords), includeRoot = true, includeData = true) {
  const fakeRoot = includeRoot ? new FakeRoot() : null;
  const events = [];
  const window = {
    location: { pathname: '/' },
    dispatchEvent(event) { events.push(event); return true; }
  };
  const document = {
    querySelector(selector) { return selector === '[data-constraint-map]' ? fakeRoot : null; },
    getElementById(id) { return includeData && id === 'home-constraint-data' ? { textContent: raw } : null; }
  };
  const context = vm.createContext({ window, document, CustomEvent: FakeCustomEvent });
  vm.runInContext(homeSource, context);
  return { context, window, document, root: fakeRoot, events };
}

check('Home module initializes once, renders explicit selections, and emits no initial event', () => {
  assert.ok(homeSource, 'Home constraint module is unavailable');
  const runtime = runHomeModule();
  assert.equal(runtime.events.length, 0, 'initial paint must not emit');
  assert.equal(runtime.root.listeners.get('click')?.length, 1);
  assert.equal(runtime.root.classList.contains('is-enhanced'), true);
  assert.equal(runtime.root.interactive.hidden, false, 'successful validation reveals only the interactive layout');
  assert.equal(runtime.root.fallback.hidden, true, 'successful validation hides the semantic fallback');
  assert.equal(runtime.root.stage.relationships.textContent, 'The numbers. The people. The priorities. The message. The market. The decisions nobody has made.', 'silent initialization formats the author-selected relationship list');

  vm.runInContext(homeSource, runtime.context);
  assert.equal(runtime.root.listeners.get('click')?.length, 1, 'double load must not duplicate listeners');

  runtime.root.click(runtime.root.buttons[2]);
  assert.deepEqual(runtime.root.buttons.map((button) => button.getAttribute('aria-pressed')), ['false', 'false', 'true', 'false', 'false']);
  assert.equal(runtime.root.stage.relationships.textContent, 'A sales problem can actually be a trust problem.');
  assert.equal(runtime.root.stage.leverage.textContent, approvedRecords[2].leverage);
  assert.equal(runtime.root.stage.move.textContent, approvedRecords[2].move);
  assert.deepEqual(plain(runtime.events), [{
    type: 'nc:experience',
    detail: { event: 'constraint_select', route: '/', mode: 'home', state: 'selected', action: 'sales' }
  }]);
  assert.equal(runtime.root.buttons.reduce((total, button) => total + button.focusCalls, 0), 0, 'selection must not move focus');
  assert.equal(runtime.root.buttons.reduce((total, button) => total + button.scrollCalls, 0), 0, 'selection must not scroll');
});

check('repeat selection and unknown IDs do not mutate state or emit duplicate events', () => {
  assert.ok(homeSource, 'Home constraint module is unavailable');
  const runtime = runHomeModule();
  runtime.root.click(runtime.root.buttons[0]);
  assert.equal(runtime.events.length, 0, 'author-selected option is a repeat');
  runtime.root.click(runtime.root.buttons[1]);
  runtime.root.click(runtime.root.buttons[1]);
  runtime.root.click(new FakeButton('unknown'));
  assert.equal(runtime.events.length, 1);
  assert.equal(runtime.events[0].detail.action, 'lead-generation');
  assert.equal(runtime.root.stage.relationships.textContent, 'A lead-generation problem can actually be an offer problem.');
});

check('DOM rendering uses textContent and reveals source qualification only for its client record', () => {
  assert.ok(engineContext, 'Home constraint DOM helper is unavailable');
  const root = new FakeRoot();
  const hostile = {
    id: 'owner-dependence',
    relationships: ['<img src=x onerror=alert(1)>'],
    leverage: '<b>leverage</b>',
    move: '<script>move</script>'
  };
  const changed = engineContext.renderConstraintSelection(root, hostile, root.buttons[4]);
  assert.equal(changed, true);
  assert.equal(root.stage.relationships.textContent, '<img src=x onerror=alert(1)>.');
  assert.equal(root.stage.leverage.textContent, hostile.leverage);
  assert.equal(root.stage.move.textContent, hostile.move);
  assert.equal(root.stage.source.hidden, false);
  engineContext.renderConstraintSelection(root, approvedRecords[2], root.buttons[2]);
  assert.equal(root.stage.source.hidden, true);
});

check('missing, malformed, and empty route data leave the semantic fallback untouched', () => {
  assert.ok(homeSource, 'Home constraint module is unavailable');
  const missingRoute = runHomeModule(JSON.stringify(approvedRecords), false);
  assert.equal(missingRoute.events.length, 0);
  const missingData = runHomeModule(JSON.stringify(approvedRecords), true, false);
  assert.equal(missingData.root.interactive.hidden, true);
  assert.equal(missingData.root.fallback.hidden, false);
  for (const raw of ['{bad-json', '[]', JSON.stringify([{ id: 'unsafe<script>' }])]) {
    const runtime = runHomeModule(raw);
    assert.equal(runtime.root.listeners.size, 0);
    assert.equal(runtime.root.classList.contains('is-enhanced'), false);
    assert.equal(runtime.events.length, 0);
    assert.equal(runtime.root.interactive.hidden, true, 'failed initialization leaves dead controls hidden');
    assert.equal(runtime.root.fallback.hidden, false, 'failed initialization leaves complete fallback visible');
    assert.equal(runtime.root.stage.relationships.textContent, approvedRecords[0].relationships.join(' '));
  }
});

check('Work module and defensive path selector exist', () => {
  assert.ok(workSource, 'assets/js/decision-field.js is missing');
  assert.ok(workEngineSource, 'WORK_PATH_ENGINE markers are missing');
  assert.equal(typeof workEngineContext?.selectWorkPath, 'function');
  const paths = approvedWorkPaths.map(({ id, href }) => ({ id, href }));
  assert.equal(workEngineContext.selectWorkPath(paths, 'fractional').href, '/fractional-executive/');
  for (const invalid of ['unknown', '<script>', '', null, undefined]) {
    assert.equal(workEngineContext.selectWorkPath(paths, invalid), null);
  }
  assert.equal(workEngineContext.selectWorkPath(null, 'emergency'), null);
  assert.equal(workEngineContext.selectWorkPath([null, { id: 'emergency' }], 'emergency').id, 'emergency');
});

check('Work decision field has four equal author-hidden controls in approved source order', () => {
  const field = extractSectionByAttribute(workHtml, 'data-work-field');
  assert.ok(field, 'data-work-field section is missing');
  const controls = field.match(/<div\b(?=[^>]*\bdata-work-controls)(?=[^>]*\bhidden(?:\s|>|=""))(?=[^>]*\bdata-dock-protect)[^>]*>/)?.[0];
  assert.ok(controls, 'enhancement-only path controls must be author-hidden and dock-protected');
  assert.match(field, /<div\b(?=[^>]*\brole="group")(?=[^>]*\baria-labelledby="work-field-title")[^>]*>/, 'path controls need one named native-button group');

  const buttons = [...field.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)]
    .filter((match) => /\bdata-work-path=/.test(match[1]));
  assert.equal(buttons.length, approvedWorkPaths.length);
  assert.deepEqual(buttons.map((match) => match[1].match(/\bdata-work-path="([^"]+)"/)?.[1]), approvedWorkPaths.map((path) => path.id));
  for (const [index, button] of buttons.entries()) {
    assert.match(button[1], /\btype="button"/);
    assert.match(button[1], /\baria-pressed="false"/, 'no path may be selected in author markup');
    assert.match(button[1], new RegExp(`\\baria-controls="work-panel-${approvedWorkPaths[index].id}"`));
    assert.ok(button[1].includes('nc-instrument__option'), 'path buttons must inherit the shared 44px and focus contract');
    assert.ok(textOf(button[2]).includes(approvedWorkPaths[index].offer));
    assert.match(button[2], /\bdata-work-orientation\b/);
    assert.match(button[2], /data-work-orientation-key="horizon"/);
    assert.match(button[2], /data-work-orientation-key="relationship"/);
    assert.ok(textOf(button[2]).includes(`Horizon ${approvedWorkPaths[index].orientationHorizon}`));
    assert.ok(textOf(button[2]).includes(`Relationship ${approvedWorkPaths[index].orientationRelationship}`));
  }
  assert.equal(buttons.filter((button) => /\baria-pressed="true"/.test(button[1])).length, 0, 'initial markup must not imply a flagship');
  assert.match(instrumentCss, /\.nc-instrument__option\s*\{[^}]*min-height:\s*44px/s);
  assert.match(instrumentCss, /\.nc-instrument__option\[aria-pressed="true"\]::before[\s\S]{0,200}content:\s*["']✓["']/);
  assert.match(workHtml, /\.work-path-control\[aria-pressed="true"\]::before\s*\{[^}]*position:\s*absolute[^}]*margin:\s*0/s, 'the visible selected checkmark must not change a path control or page height');
  assert.match(workHtml, /\.work-decision-controls\[hidden\]\s*\{[^}]*display:\s*none/s, 'author-hidden controls need an authoritative CSS guard');
  const pathGroupRule = workHtml.match(/\.work-path-group\s*\{([^}]*)\}/s)?.[1] || '';
  assert.match(pathGroupRule, /grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/, 'wide controls need one flat two-column field');
  assert.doesNotMatch(pathGroupRule, /grid-template-areas|grid-auto-flow:\s*column/, 'visual placement may not contradict DOM and tab order');
  assert.doesNotMatch(workHtml, /class="work-axis-[xy]"|\.work-axis-[xy]\b/, 'misleading outer quadrant axes must be removed at every breakpoint');
});

check('Work dossiers preserve complete approved content, routes, fields, and equal source order', () => {
  const field = extractSectionByAttribute(workHtml, 'data-work-field');
  const dossiers = [...field.matchAll(/<article\b([^>]*\bdata-work-dossier="([^"]+)"[^>]*)>([\s\S]*?)<\/article>/g)];
  assert.equal(dossiers.length, approvedWorkPaths.length);
  assert.deepEqual(dossiers.map((match) => match[2]), approvedWorkPaths.map((path) => path.id));

  for (const [index, dossier] of dossiers.entries()) {
    const expected = approvedWorkPaths[index];
    assert.match(dossier[1], new RegExp(`\\bid="work-dossier-${expected.id}"`));
    assert.doesNotMatch(dossier[1], /\bhidden\b/, `${expected.id} dossier must be author-visible`);
    const detail = dossier[3].match(/<dl\b([^>]*\bdata-work-details[^>]*)>([\s\S]*?)<\/dl>/);
    assert.ok(detail, `${expected.id} needs complete authored details`);
    assert.doesNotMatch(detail[1], /\bhidden\b/, `${expected.id} details must be visible without JavaScript`);
    assert.deepEqual(
      [...dossier[3].matchAll(/\bdata-work-field-name="([^"]+)"/g)].map((match) => match[1]),
      ['situation', 'ownership', 'horizon', 'outcome', 'route']
    );
    assert.deepEqual(
      [...detail[2].matchAll(/\bdata-work-field-name="([^"]+)"/g)].map((match) => match[1]),
      ['situation', 'ownership', 'horizon', 'outcome'],
      `${expected.id} route action must remain reachable when supporting detail is condensed`
    );
    const dossierText = textOf(dossier[3]);
    for (const value of [expected.number, expected.question, expected.offer, expected.promise, expected.situation, expected.ownership, expected.horizon, expected.outcome, expected.action]) {
      assert.ok(dossierText.includes(value), `${expected.id} dossier omits: ${value}`);
    }
    assert.match(dossier[3], new RegExp(`href="${expected.href.replaceAll('/', '\\/')}"`));
    assert.match(dossier[3], /\bdata-work-route-action\b[^>]*\bdata-dock-protect\b|\bdata-dock-protect\b[^>]*\bdata-work-route-action\b/, `${expected.id} route action must protect itself from the dock`);
  }

  const stage = field.match(/<div\b(?=[^>]*\bdata-work-detail-stage)(?=[^>]*\bdata-dock-protect)(?=[^>]*\bhidden(?:\s|>|=""))[^>]*>[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/)?.[0] || '';
  assert.ok(stage, 'enhancement needs one author-hidden, dock-protected shared detail stage');
  assert.match(stage, /data-work-detail-neutral/);
  assert.match(stage, /data-work-detail-panels/);
  assert.match(workHtml, /\.work-detail-stage\[hidden\]\s*\{[^}]*display:\s*none/s, 'the enhancement-only stage needs an authoritative hidden guard');
  assert.match(workHtml, /\.work-detail-panels\s*\{[^}]*display:\s*grid/s, 'detail panels need one shared grid footprint');
  assert.match(workHtml, /\.is-enhanced \.work-detail-panel\[hidden\]\s*\{[^}]*display:\s*block[^}]*visibility:\s*hidden[^}]*pointer-events:\s*none/s, 'inactive panels must be non-visible and non-interactive while contributing to one stable shared footprint');
  assert.doesNotMatch(workHtml, /\.work-dossier\.is-condensed|clip-path:\s*inset|mask-image:/, 'enhancement may not leave masked full-height dossier rows');
  assert.doesNotMatch(textOf(field), /\b(?:flagship|ranking|ranked|fifth offer|your score|\d+\s*%)\b/i);
  assert.match(textOf(field), /Advice beside you/);
  assert.match(textOf(field), /Direct ownership/);
  assert.match(textOf(field), /Urgent & defined/);
  assert.match(textOf(field), /Ongoing & connected/);
  assert.match(workHtml, /@media \(max-width:\s*700px\)[\s\S]*?\.work-path-group\s*\{[^}]*grid-template-columns:\s*1fr[^}]*grid-auto-rows:\s*1fr/s, 'narrow controls must retain DOM order in one column with one intrinsic equal row size');
});

check('Work composition preserves the settled hero, shell, Lens entries, and secondary routes', () => {
  assert.match(workHtml, /<section class="cine-hero" aria-label="Work with Nick">/);
  assert.match(workHtml, /src="\/assets\/img\/hero\/work-with-nick-1440\.jpg"/);
  assert.match(workHtml, /<h1 class="cine-h1 in-2">The right kind of help depends on <span class="lift">the problem you are carrying\.<\/span><\/h1>/);
  assert.match(workHtml, /Nick works in four distinct ways\. Start with the situation, not the title\./);
  assert.match(workHtml, /href="#path-1" class="button button--primary">Start with your situation/);
  assert.match(workHtml, /href="https:\/\/calendly\.com\/nickcavuoto\/15min"[^>]*>Book a 15-minute call<\/a>/);
  assert.equal((workHtml.match(/\bdata-sx-lens-open\b/g) || []).length, 2, 'Work With Nick must retain both Strategic Lens entry points');
  assert.equal((workHtml.match(/src="\/assets\/js\/decision-field\.js\?v=20260812"/g) || []).length, 1, 'Work With Nick must load decision-field.js exactly once');
  assert.match(workHtml, /src="\/assets\/js\/decision-field\.js\?v=20260812" defer><\/script>\s*<script src="\/assets\/js\/route-context\.js\?v=20260812" defer><\/script>\s*<script src="\/assets\/js\/enhance\.js\?v=20260812" defer><\/script>/, 'route context and enhance must stay adjacent after the route module');
  assert.match(workHtml, /\.work-dossier-number\s*\{[^}]*padding-inline-start:\s*clamp\(12px,\s*1\.4vw,\s*18px\)/s, 'Work dossier numbers must clear the selected green rail without moving the row');
  assert.match(workHtml, /data-work-secondary="speaking"/);
  assert.match(workHtml, /data-work-lens-note[^>]*hidden/);
  assert.match(workHtml, /<div class="other"\s+data-dock-protect>/, 'the secondary route ledger must suppress the fixed dock before it can cover a route');
  assert.match(workHtml, /<div class="bridge"\s+data-dock-protect>/, 'the complete duplicate-Lens bridge must suppress the dock');
  assert.match(workHtml, /<section\b(?=[^>]*aria-label="What all four paths share")(?=[^>]*data-dock-protect)[^>]*>/, 'the complete shared-principle reset must suppress the dock');
  assert.match(workHtml, /<section\b(?=[^>]*class="[^"]*\bfinal\b[^"]*")(?=[^>]*data-dock-protect)[^>]*>/, 'the final H2 and actions must share one dock-protected section');
  for (const route of ['/speaking/', '/media-inquiries/', '/second-to-none/', '/contact/', '/owners-bottleneck-score/']) {
    assert.ok(workHtml.includes(`href="${route}"`), `Work With Nick must preserve ${route}`);
  }
  assert.match(workHtml, /<footer class="site-footer" id="contact">/);
  assert.match(workHtml, /See what others miss\. Move what matters\./);
  const ids = [...workHtml.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'Work With Nick contains duplicate IDs');
  assert.doesNotMatch(workSource, /\.innerHTML\s*=/, 'decision field may not construct authored content with innerHTML');
  assert.doesNotMatch(workSource, /scrollIntoView|\.focus\s*\(|history\.(?:pushState|replaceState)|location\.(?:hash|href)\s*=/, 'decision synchronization may not move focus, scroll, or history');
});

class WorkClassList {
  constructor() { this.values = new Set(); }
  add(value) { this.values.add(value); }
  remove(value) { this.values.delete(value); }
  contains(value) { return this.values.has(value); }
  toggle(value, force) {
    const next = force === undefined ? !this.values.has(value) : Boolean(force);
    if (next) this.values.add(value); else this.values.delete(value);
    return next;
  }
}

class FakeWorkElement {
  constructor(attributes = {}) {
    this.attributes = new Map(Object.entries(attributes).map(([name, value]) => [name, String(value)]));
    this.classList = new WorkClassList();
    this.hidden = false;
    this.inert = false;
    this.textContent = '';
    this.children = [];
    this.parentNode = null;
    this.focusCalls = 0;
    this.scrollCalls = 0;
  }
  getAttribute(name) { return this.attributes.get(name) ?? null; }
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  removeAttribute(name) { this.attributes.delete(name); }
  appendChild(child) {
    if (child.parentNode?.children) {
      const index = child.parentNode.children.indexOf(child);
      if (index !== -1) child.parentNode.children.splice(index, 1);
    }
    this.children.push(child);
    child.parentNode = this;
    return child;
  }
  focus() { this.focusCalls += 1; }
  scrollIntoView() { this.scrollCalls += 1; }
}

class FakeWorkButton extends FakeWorkElement {
  constructor(path, pressed = false) {
    super({
      'data-work-path': path.id,
      'aria-pressed': String(pressed),
      'aria-controls': `work-panel-${path.id}`,
      type: 'button'
    });
  }
  closest(selector) { return selector === '[data-work-path]' ? this : null; }
}

class FakeWorkDossier extends FakeWorkElement {
  constructor(path, options = {}) {
    super({ 'data-work-dossier': path.id, id: `work-dossier-${path.id}` });
    this.details = new FakeWorkElement({ 'data-work-details': '' });
    this.panel = new FakeWorkElement({ 'data-work-panel': path.id, id: `work-panel-${path.id}` });
    this.panel.children = [this.details];
    this.details.parentNode = this.panel;
    this.panel.parentNode = this;
    this.children = [this.panel];
    this.offer = new FakeWorkElement({ 'data-work-offer': '' });
    this.offer.textContent = path.offer;
    this.link = new FakeWorkElement({ href: options.href || path.href });
    this.fields = new Map(['situation', 'ownership', 'horizon', 'outcome', 'route'].map((name) => [name, new FakeWorkElement({ 'data-work-field-name': name })]));
  }
  querySelector(selector) {
    if (selector === '[data-work-panel]') return this.panel;
    if (selector === '[data-work-details]') return this.details;
    if (selector === '[data-work-offer]') return this.offer;
    if (selector === 'a[href]') return this.link;
    const field = selector.match(/^\[data-work-field-name="([^"]+)"\]$/)?.[1];
    return field ? this.fields.get(field) || null : null;
  }
}

class FakeWorkStage extends FakeWorkElement {
  constructor() {
    super({ 'data-work-detail-stage': '' });
    this.hidden = true;
    this.panels = new FakeWorkElement({ 'data-work-detail-panels': '' });
    this.neutral = new FakeWorkElement({ 'data-work-detail-neutral': '' });
    this.title = new FakeWorkElement({ 'data-work-detail-title': '' });
    this.title.textContent = 'No path selected';
  }
  querySelector(selector) {
    if (selector === '[data-work-detail-panels]') return this.panels;
    if (selector === '[data-work-detail-neutral]') return this.neutral;
    if (selector === '[data-work-detail-title]') return this.title;
    return null;
  }
}

class FakeSpeakingRow extends FakeWorkElement {
  constructor() {
    super({ 'data-work-secondary': 'speaking' });
    this.note = new FakeWorkElement({ 'data-work-lens-note': '' });
    this.note.hidden = true;
  }
  querySelector(selector) { return selector === '[data-work-lens-note]' ? this.note : null; }
}

class FakeWorkRoot extends FakeWorkElement {
  constructor(options = {}) {
    super({ 'data-work-field': '' });
    this.controls = new FakeWorkElement({ 'data-work-controls': '' });
    this.controls.hidden = options.controlsHidden !== false;
    this.stage = new FakeWorkStage();
    const buttonPaths = (options.buttonOrder || approvedWorkPaths.map((path) => path.id)).map((id) => approvedWorkPaths.find((path) => path.id === id));
    const dossierPaths = (options.dossierOrder || approvedWorkPaths.map((path) => path.id)).map((id) => approvedWorkPaths.find((path) => path.id === id));
    this.buttons = buttonPaths.map((path, index) => new FakeWorkButton(path, options.initialPressed === index));
    this.dossiers = dossierPaths.map((path, index) => new FakeWorkDossier(path, { href: options.invalidHref === index ? '/wrong/' : path.href }));
    if (Number.isInteger(options.omitButton)) this.buttons.splice(options.omitButton, 1);
    if (Number.isInteger(options.omitDossier)) this.dossiers.splice(options.omitDossier, 1);
    if (options.malformedId) this.buttons[0].setAttribute('data-work-path', '<script>');
    if (options.omitField) this.dossiers[0].fields.delete(options.omitField);
    this.listeners = new Map();
  }
  querySelector(selector) {
    if (selector === '[data-work-controls]') return this.controls;
    if (selector === '[data-work-detail-stage]') return this.stage;
    return null;
  }
  querySelectorAll(selector) {
    if (selector === '[data-work-path]') return this.buttons;
    if (selector === '[data-work-dossier]') return this.dossiers;
    return [];
  }
  addEventListener(type, listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(listener);
  }
  click(target) {
    for (const listener of this.listeners.get('click') || []) listener({ target });
  }
}

function runWorkModule(options = {}) {
  const fakeRoot = options.missingRoot ? null : new FakeWorkRoot(options);
  const speaking = options.missingSpeaking ? null : new FakeSpeakingRow();
  const listeners = new Map();
  const events = [];
  const focusAnchor = new FakeWorkElement({ id: 'focus-anchor' });
  const history = {
    length: 7,
    state: { route: 'work' },
    calls: 0,
    pushState() { this.calls += 1; },
    replaceState() { this.calls += 1; }
  };
  const window = {
    location: { pathname: '/work-with-nick/', href: 'https://nickcavuoto.com/work-with-nick/' },
    history,
    scrollX: 9,
    scrollY: 413,
    addEventListener(type, listener) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(listener);
    },
    dispatchEvent(event) { events.push(event); return true; }
  };
  const document = {
    activeElement: focusAnchor,
    querySelector(selector) {
      if (selector === '[data-work-field]') return fakeRoot;
      if (selector === '[data-work-secondary="speaking"]') return speaking;
      return null;
    }
  };
  const context = vm.createContext({ window, document, CustomEvent: FakeCustomEvent });
  vm.runInContext(workSource, context);
  return {
    context,
    window,
    document,
    root: fakeRoot,
    stage: fakeRoot?.stage || null,
    speaking,
    listeners,
    events,
    history,
    focusAnchor,
    lens(id, detail = { id }) {
      for (const listener of listeners.get('nc:lens-result') || []) listener(new FakeCustomEvent('nc:lens-result', { detail }));
    }
  };
}

function selectedWorkState(runtime) {
  const buttonFor = (id) => runtime.root.buttons.find((button) => button.getAttribute('data-work-path') === id);
  const dossierFor = (id) => runtime.root.dossiers.find((dossier) => dossier.getAttribute('data-work-dossier') === id);
  return {
    root: runtime.root.getAttribute('data-work-selection'),
    pressed: approvedWorkPaths.map((path) => buttonFor(path.id)?.getAttribute('aria-pressed')),
    active: approvedWorkPaths.map((path) => dossierFor(path.id)?.classList.contains('is-active')),
    condensed: approvedWorkPaths.map((path) => dossierFor(path.id)?.classList.contains('is-condensed')),
    panelHidden: approvedWorkPaths.map((path) => dossierFor(path.id)?.panel.hidden),
    panelInert: approvedWorkPaths.map((path) => dossierFor(path.id)?.panel.inert),
    panelAriaHidden: approvedWorkPaths.map((path) => dossierFor(path.id)?.panel.getAttribute('aria-hidden')),
    stageHidden: runtime.stage.hidden,
    neutralHidden: runtime.stage.neutral.hidden,
    stageTitle: runtime.stage.title.textContent,
    speaking: runtime.speaking.classList.contains('is-lens-emphasized'),
    speakingNoteHidden: runtime.speaking.note.hidden
  };
}

check('Work module initializes once without choosing a path or emitting an event', () => {
  assert.ok(workSource, 'Work decision module is unavailable');
  const runtime = runWorkModule();
  assert.equal(runtime.root.controls.hidden, false, 'validated native controls should become visible');
  assert.equal(runtime.root.classList.contains('is-enhanced'), true);
  assert.equal(runtime.stage.hidden, false, 'validated shared stage should become visible');
  assert.equal(runtime.root.listeners.get('click')?.length, 1);
  assert.equal(runtime.listeners.get('nc:lens-result')?.length, 1);
  assert.deepEqual(selectedWorkState(runtime), {
    root: null,
    pressed: ['false', 'false', 'false', 'false'],
    active: [false, false, false, false],
    condensed: [false, false, false, false],
    panelHidden: [true, true, true, true],
    panelInert: [true, true, true, true],
    panelAriaHidden: ['true', 'true', 'true', 'true'],
    stageHidden: false,
    neutralHidden: false,
    stageTitle: 'No path selected',
    speaking: false,
    speakingNoteHidden: true
  });
  assert.deepEqual(
    runtime.stage.panels.children.map((panel) => panel.getAttribute('data-work-panel')),
    approvedWorkPaths.map((path) => path.id),
    'complete panels should move into one shared stage in approved source order'
  );
  assert.equal(runtime.events.length, 0, 'initialization must remain analytics-silent');

  vm.runInContext(workSource, runtime.context);
  assert.equal(runtime.root.listeners.get('click')?.length, 1, 'double load must not duplicate click listeners');
  assert.equal(runtime.listeners.get('nc:lens-result')?.length, 1, 'double load must not duplicate Lens listeners');
});

check('explicit Work selection is stable, visible, non-navigating, and emits once per changed path', () => {
  assert.ok(workSource, 'Work decision module is unavailable');
  const runtime = runWorkModule();
  const before = {
    focus: runtime.document.activeElement,
    scrollX: runtime.window.scrollX,
    scrollY: runtime.window.scrollY,
    href: runtime.window.location.href,
    historyLength: runtime.history.length,
    historyState: runtime.history.state
  };

  for (const [index, path] of approvedWorkPaths.entries()) {
    runtime.root.click(runtime.root.buttons[index]);
    assert.equal(runtime.root.getAttribute('data-work-selection'), path.id);
    assert.deepEqual(runtime.root.buttons.map((button) => button.getAttribute('aria-pressed')), approvedWorkPaths.map((_, buttonIndex) => String(buttonIndex === index)));
    assert.deepEqual(runtime.root.dossiers.map((dossier) => dossier.classList.contains('is-active')), approvedWorkPaths.map((_, dossierIndex) => dossierIndex === index));
    assert.deepEqual(runtime.root.dossiers.map((dossier) => dossier.panel.hidden), approvedWorkPaths.map((_, dossierIndex) => dossierIndex !== index), 'exactly one complete panel should be visible');
    assert.deepEqual(runtime.root.dossiers.map((dossier) => dossier.panel.inert), approvedWorkPaths.map((_, dossierIndex) => dossierIndex !== index), 'inactive panels should be non-interactive');
    assert.deepEqual(runtime.root.dossiers.map((dossier) => dossier.panel.getAttribute('aria-hidden')), approvedWorkPaths.map((_, dossierIndex) => dossierIndex === index ? null : 'true'));
    assert.equal(runtime.stage.neutral.hidden, true);
    assert.equal(runtime.stage.title.textContent, path.offer);
    assert.ok(runtime.root.dossiers.every((dossier) => dossier.hidden === false), 'selection may not remove a dossier');
  }

  assert.deepEqual(plain(runtime.events), approvedWorkPaths.map((path) => ({
    type: 'nc:experience',
    detail: { event: 'work_path_select', route: '/work-with-nick/', mode: 'work', state: 'selected', action: path.id }
  })));
  runtime.root.click(runtime.root.buttons[3]);
  runtime.root.click(new FakeWorkButton({ id: 'unknown' }));
  assert.equal(runtime.events.length, approvedWorkPaths.length, 'repeat and unknown selections must not emit');
  assert.equal(runtime.document.activeElement, before.focus);
  assert.equal(runtime.focusAnchor.focusCalls, 0);
  assert.equal(runtime.window.scrollX, before.scrollX);
  assert.equal(runtime.window.scrollY, before.scrollY);
  assert.equal(runtime.window.location.href, before.href);
  assert.equal(runtime.history.length, before.historyLength);
  assert.equal(runtime.history.state, before.historyState);
  assert.equal(runtime.history.calls, 0);
  assert.equal(runtime.root.buttons.reduce((total, button) => total + button.focusCalls + button.scrollCalls, 0), 0);
  assert.equal(runtime.root.dossiers.reduce((total, dossier) => total + dossier.focusCalls + dossier.scrollCalls, 0), 0);
});

check('incomplete or malformed Work markup leaves full dossiers visible and dead controls hidden', () => {
  assert.ok(workSource, 'Work decision module is unavailable');
  const cases = [
    { missingRoot: true },
    { omitButton: 3 },
    { omitDossier: 2 },
    { invalidHref: 1 },
    { initialPressed: 0 },
    { controlsHidden: false },
    { malformedId: true },
    { omitField: 'ownership' },
    { missingSpeaking: true }
  ];
  for (const options of cases) {
    const runtime = runWorkModule(options);
    if (!runtime.root) {
      assert.equal(runtime.events.length, 0);
      continue;
    }
    assert.equal(runtime.root.controls.hidden, options.controlsHidden === false ? false : true);
    assert.equal(runtime.stage.hidden, true, 'failed initialization must leave the enhancement-only stage hidden');
    assert.equal(runtime.root.classList.contains('is-enhanced'), false);
    assert.equal(runtime.root.listeners.size, 0);
    assert.ok(runtime.root.dossiers.every((dossier) => !dossier.panel.hidden && !dossier.panel.inert && !dossier.hidden));
    assert.ok(runtime.root.dossiers.every((dossier) => dossier.panel.parentNode === dossier), 'failed initialization must preserve authored in-dossier panels');
    assert.equal(runtime.events.length, 0);
  }
});

check('Work runtime maps controls and dossiers by approved ID, independent of shared array index', () => {
  assert.ok(workSource, 'Work decision module is unavailable');
  const runtime = runWorkModule({
    buttonOrder: ['shoulder', 'emergency', 'fractional', 'advisory'],
    dossierOrder: ['advisory', 'shoulder', 'emergency', 'fractional']
  });
  assert.equal(runtime.root.classList.contains('is-enhanced'), true);
  assert.deepEqual(
    runtime.stage.panels.children.map((panel) => panel.getAttribute('data-work-panel')),
    approvedWorkPaths.map((path) => path.id),
    'stage order must be defined by approved IDs rather than incidental arrays'
  );
  const fractionalButton = runtime.root.buttons.find((button) => button.getAttribute('data-work-path') === 'fractional');
  runtime.root.click(fractionalButton);
  const state = selectedWorkState(runtime);
  assert.equal(state.root, 'fractional');
  assert.deepEqual(state.pressed, ['false', 'false', 'true', 'false']);
  assert.deepEqual(state.active, [false, false, true, false]);
  assert.deepEqual(state.panelHidden, [true, true, false, true]);
  assert.equal(state.stageTitle, 'Fractional Executive');
  assert.deepEqual(plain(runtime.events), [{
    type: 'nc:experience',
    detail: { event: 'work_path_select', route: '/work-with-nick/', mode: 'work', state: 'selected', action: 'fractional' }
  }]);
});

check('all six Lens outcomes synchronize without analytics, focus, scroll, or history movement', () => {
  assert.ok(workSource, 'Work decision module is unavailable');
  const runtime = runWorkModule();
  const serviceIds = ['emergency', 'advisory', 'fractional', 'shoulder'];
  for (const id of serviceIds) {
    runtime.lens(id);
    assert.equal(runtime.root.getAttribute('data-work-selection'), id);
    assert.equal(runtime.root.buttons.find((button) => button.getAttribute('data-work-path') === id).getAttribute('aria-pressed'), 'true');
    assert.equal(runtime.root.dossiers.filter((dossier) => !dossier.panel.hidden).length, 1, 'Lens service result must reveal exactly one complete panel');
    assert.equal(runtime.stage.neutral.hidden, true);
    assert.equal(runtime.speaking.classList.contains('is-lens-emphasized'), false);
  }
  assert.equal(runtime.events.length, 0, 'Lens synchronization may not emit work_path_select');

  runtime.lens('bottleneck');
  assert.equal(runtime.root.getAttribute('data-work-selection'), null, 'Bottleneck must clear the prior Lens-owned offer without selecting another');
  assert.deepEqual(runtime.root.buttons.map((button) => button.getAttribute('aria-pressed')), ['false', 'false', 'false', 'false']);
  assert.ok(runtime.root.dossiers.every((dossier) => dossier.panel.hidden && dossier.panel.inert && !dossier.classList.contains('is-condensed')));
  assert.equal(runtime.stage.neutral.hidden, false);
  assert.equal(runtime.stage.title.textContent, 'No path selected');

  runtime.lens('speaking');
  assert.equal(runtime.root.getAttribute('data-work-selection'), null, 'Speaking must clear Lens-owned offer emphasis');
  assert.deepEqual(runtime.root.buttons.map((button) => button.getAttribute('aria-pressed')), ['false', 'false', 'false', 'false']);
  assert.ok(runtime.root.dossiers.every((dossier) => dossier.panel.hidden && dossier.panel.inert && !dossier.hidden));
  assert.equal(runtime.stage.neutral.hidden, false);
  assert.equal(runtime.speaking.classList.contains('is-lens-emphasized'), true);
  assert.equal(runtime.speaking.note.hidden, false);

  runtime.root.click(runtime.root.buttons[1]);
  assert.equal(runtime.speaking.classList.contains('is-lens-emphasized'), false, 'explicit path selection clears Speaking emphasis');
  assert.equal(runtime.speaking.note.hidden, true);
  assert.equal(runtime.events.length, 1);

  runtime.lens('speaking');
  assert.equal(runtime.root.getAttribute('data-work-selection'), 'advisory', 'Speaking must preserve a visitor-owned selection');
  assert.equal(runtime.speaking.classList.contains('is-lens-emphasized'), true);
  runtime.root.click(runtime.root.buttons[1]);
  assert.equal(runtime.events.length, 1, 'a repeated explicit selection may clear Speaking emphasis but may not duplicate analytics');
  assert.equal(runtime.speaking.classList.contains('is-lens-emphasized'), false);

  const stable = selectedWorkState(runtime);
  for (const detail of [{ id: 'unknown' }, { id: '<script>' }, {}, null, { id: 42 }]) {
    runtime.lens(undefined, detail);
    assert.deepEqual(selectedWorkState(runtime), stable, 'unknown or malformed Lens detail must be a no-op');
  }
  assert.equal(runtime.events.length, 1);
  assert.equal(runtime.focusAnchor.focusCalls, 0);
  assert.equal(runtime.window.scrollY, 413);
  assert.equal(runtime.history.calls, 0);
});

check('Bottleneck clears only stale Speaking emphasis and never selects an offer', () => {
  assert.ok(workSource, 'Work decision module is unavailable');
  const runtime = runWorkModule();
  runtime.lens('fractional');
  runtime.lens('speaking');
  assert.equal(runtime.root.getAttribute('data-work-selection'), null);
  assert.equal(runtime.speaking.classList.contains('is-lens-emphasized'), true);
  runtime.lens('bottleneck');
  assert.equal(runtime.root.getAttribute('data-work-selection'), null);
  assert.deepEqual(runtime.root.buttons.map((button) => button.getAttribute('aria-pressed')), ['false', 'false', 'false', 'false']);
  assert.equal(runtime.speaking.classList.contains('is-lens-emphasized'), false);
  assert.equal(runtime.speaking.note.hidden, true);
  assert.equal(runtime.events.length, 0);
});

check('a restarted Lens clears stale Lens-owned service emphasis when Bottleneck wins', () => {
  assert.ok(workSource, 'Work decision module is unavailable');
  const runtime = runWorkModule();
  runtime.lens('fractional');
  assert.equal(runtime.root.getAttribute('data-work-selection'), 'fractional');
  runtime.lens('bottleneck');
  assert.equal(runtime.root.getAttribute('data-work-selection'), null);
  assert.deepEqual(runtime.root.buttons.map((button) => button.getAttribute('aria-pressed')), ['false', 'false', 'false', 'false']);
  assert.ok(runtime.root.dossiers.every((dossier) => dossier.panel.hidden && dossier.panel.inert && !dossier.classList.contains('is-condensed')));
  assert.equal(runtime.stage.neutral.hidden, false);
  assert.equal(runtime.events.length, 0);
});

check('Bottleneck preserves an explicit visitor-owned path while clearing secondary emphasis', () => {
  assert.ok(workSource, 'Work decision module is unavailable');
  const runtime = runWorkModule();
  runtime.root.click(runtime.root.buttons[0]);
  runtime.lens('speaking');
  assert.equal(runtime.root.getAttribute('data-work-selection'), 'emergency');
  assert.equal(runtime.speaking.classList.contains('is-lens-emphasized'), true);
  runtime.lens('bottleneck');
  assert.equal(runtime.root.getAttribute('data-work-selection'), 'emergency');
  assert.equal(runtime.root.buttons[0].getAttribute('aria-pressed'), 'true');
  assert.equal(runtime.speaking.classList.contains('is-lens-emphasized'), false);
  assert.equal(runtime.events.length, 1);
});

check('a matching Lens result does not take ownership from an explicit visitor selection', () => {
  assert.ok(workSource, 'Work decision module is unavailable');
  const runtime = runWorkModule();
  runtime.root.click(runtime.root.buttons[1]);
  runtime.lens('advisory');
  runtime.lens('speaking');
  assert.equal(runtime.root.getAttribute('data-work-selection'), 'advisory');
  assert.equal(runtime.root.buttons[1].getAttribute('aria-pressed'), 'true');
  assert.equal(runtime.speaking.classList.contains('is-lens-emphasized'), true);
  assert.equal(runtime.events.length, 1, 'Lens synchronization must remain analytics-silent');
});

check('Bottleneck module exposes a defensive operating-area selector and exact truthful graph', () => {
  assert.ok(scoreSource, 'assets/js/operating-map.js is missing');
  assert.ok(operatingEngineSource, 'OPERATING_MAP_ENGINE markers are missing');
  assert.equal(typeof operatingEngineContext?.getOperatingArea, 'function');
  const areas = approvedOperatingAreas.map(({ id, neighbors }) => ({ id, neighbors }));
  assert.deepEqual(plain(operatingEngineContext.getOperatingArea(areas, 'direction')), areas[0]);
  assert.equal(operatingEngineContext.getOperatingArea(areas, 'dependence').neighbors[0], 'delivery');
  for (const invalid of ['unknown', '<script>', '', null, undefined, 3]) {
    assert.equal(operatingEngineContext.getOperatingArea(areas, invalid), null);
  }
  assert.equal(operatingEngineContext.getOperatingArea(null, 'direction'), null);
  assert.equal(operatingEngineContext.getOperatingArea([null, { id: 'direction' }], 'direction').id, 'direction');

  const records = extractOperatingDataIsland(scoreHtml);
  assert.deepEqual(records, approvedOperatingAreas);
  assert.deepEqual(records.map((area) => area.id), ['direction', 'demand', 'decisions', 'delivery', 'dollars', 'dependence']);
  for (const area of records) {
    assert.equal(area.neighbors.length, 2, `${area.id} must have exactly two neighbors`);
    for (const neighborId of area.neighbors) {
      const neighbor = records.find((candidate) => candidate.id === neighborId);
      assert.ok(neighbor, `${area.id} names unknown neighbor ${neighborId}`);
      assert.ok(neighbor.neighbors.includes(area.id), `${area.id} and ${neighborId} must be symmetric`);
    }
  }
});

check('Bottleneck map has six author-hidden native controls and one stable neutral detail stage', () => {
  const map = extractSectionByAttribute(scoreHtml, 'data-operating-map');
  assert.ok(map, 'data-operating-map section is missing');
  assert.match(map, /<div\b(?=[^>]*\bdata-operating-interactive)(?=[^>]*\bhidden(?:\s|>|=""))[^>]*>/, 'enhancement controls and stage must be author-hidden');
  assert.match(map, /<div\b(?=[^>]*\brole="group")(?=[^>]*\baria-labelledby="operating-map-title")[^>]*>/, 'operating controls need one named group');

  const buttons = [...map.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)]
    .filter((match) => /\bdata-operating-area=/.test(match[1]));
  assert.equal(buttons.length, approvedOperatingAreas.length);
  assert.deepEqual(buttons.map((match) => match[1].match(/\bdata-operating-area="([^"]+)"/)?.[1]), approvedOperatingAreas.map((area) => area.id));
  for (const [index, button] of buttons.entries()) {
    const expected = approvedOperatingAreas[index];
    assert.match(button[1], /\btype="button"/);
    assert.match(button[1], /\baria-pressed="false"/, 'no operating area may be author-selected');
    assert.match(button[1], /\baria-controls="operating-detail"/);
    assert.match(button[1], new RegExp(`\\bid="operating-control-${expected.id}"`));
    assert.ok(button[1].includes('nc-instrument__option'), 'operating controls must inherit the shared target and focus contract');
    assert.ok(textOf(button[2]).includes(expected.number));
    assert.ok(textOf(button[2]).includes(expected.name));
    assert.match(button[2], /\bdata-operating-cue\b[^>]*\bhidden\b|\bhidden\b[^>]*\bdata-operating-cue\b/);
  }
  assert.equal(buttons.filter((button) => /\baria-pressed="true"/.test(button[1])).length, 0);
  assert.match(instrumentCss, /\.nc-instrument__option\s*\{[^}]*min-height:\s*44px/s);
  assert.match(scoreHtml, /\.obs-operating-control\s*\{[^}]*min-height:\s*(?:[5-9]\d|\d{3,})px/s, 'route controls need a clear 44px-plus local target');
  assert.match(scoreHtml, /\.obs-operating-control__cue\[hidden\]\s*\{[^}]*display:\s*none/s, 'state cues need an authoritative hidden guard');
  assert.match(scoreHtml, /\.obs-operating-control__cue\s*\{[^}]*position:\s*absolute[^}]*bottom:\s*[^;]+[^}]*right:\s*[^;]+/s, 'visible selected and related cues must not change a control, map, or page height');
  assert.match(scoreHtml, /\.obs-operating-control\[aria-pressed="true"\]::before\s*\{[^}]*content:\s*none/s, 'the shared selected pseudo-element must not enter the operating-control grid flow');
  assert.match(scoreHtml, /\.obs-operating-interactive\[hidden\]\s*\{[^}]*display:\s*none/s, 'enhancement layout needs an authoritative hidden guard');

  const stages = [...map.matchAll(/<div\b(?=[^>]*\bdata-operating-detail)(?=[^>]*\bid="operating-detail")(?=[^>]*\brole="status")(?=[^>]*\baria-live="polite")(?=[^>]*\bdata-dock-protect)[^>]*>/g)];
  assert.equal(stages.length, 1, 'operating map needs one labeled, dock-protected detail stage');
  assert.match(map, /data-operating-detail-title/);
  assert.match(map, /data-operating-detail-question/);
  assert.equal((map.match(/\bdata-operating-detail-neighbor=/g) || []).length, 2);
  assert.match(scoreHtml, /\.obs-operating-detail\s*\{[^}]*min-height:\s*[^;]+/s, 'the shared detail stage needs a stable minimum footprint');
});

check('Bottleneck fallback is complete, canonical, visible, and relationship-explicit', () => {
  const map = extractSectionByAttribute(scoreHtml, 'data-operating-map');
  const fallback = map.match(/<ol\b([^>]*\bdata-operating-fallback[^>]*)>([\s\S]*?)<\/ol>/);
  assert.ok(fallback, 'complete operating-map fallback is missing');
  assert.doesNotMatch(fallback[1], /\bhidden\b|display\s*:\s*none/);
  const records = [...fallback[2].matchAll(/<li\b[^>]*\bdata-operating-fallback-record="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)];
  assert.equal(records.length, approvedOperatingAreas.length);
  assert.deepEqual(records.map((record) => record[1]), approvedOperatingAreas.map((area) => area.id));
  for (const [index, record] of records.entries()) {
    const expected = approvedOperatingAreas[index];
    const recordText = textOf(record[2]);
    assert.ok(recordText.includes(expected.number));
    assert.ok(recordText.includes(expected.name));
    assert.ok(recordText.includes(expected.question));
    assert.equal((record[2].match(/\bdata-operating-fallback-neighbor=/g) || []).length, 2);
    for (const neighborId of expected.neighbors) {
      const neighborName = approvedOperatingAreas.find((area) => area.id === neighborId).name;
      assert.ok(recordText.includes(`Inspect next ${neighborName}`), `${expected.id} fallback omits neutral neighbor ${neighborName}`);
    }
  }
  assert.match(scoreHtml, /\.obs-operating-fallback\[hidden\]\s*\{[^}]*display:\s*none/s, 'successful enhancement needs an authoritative fallback hidden guard');
});

check('Bottleneck recomposition preserves exact hero, narrative, fit, reassurance, routes, shell, and script order', () => {
  assert.match(scoreHtml, /<section class="cine-hero" style="--mast-size: clamp\(26px, 5\.6vw, 82px\);">/);
  assert.match(scoreHtml, /src="\/assets\/img\/hero\/bottleneck-1440\.jpg"/);
  assert.match(scoreHtml, /<div class="cine-mast in-1" aria-hidden="true">Bottleneck Score<\/div>/);
  assert.match(scoreHtml, /<h1 class="cine-h1 in-2">Your business is growing\. <span class="lift">Why does it still feel like everything depends on you\?<\/span><\/h1>/);
  assert.match(scoreHtml, /The Owner&rsquo;s Bottleneck Score is the six-area framework Nick uses to identify where a company is getting stuck, how much still runs through the owner, and what deserves attention first\./);
  assert.match(scoreHtml, /href="https:\/\/calendly\.com\/nickcavuoto\/15min"[^>]*>Talk through your bottleneck/);
  assert.match(scoreHtml, /href="\/work-with-nick\/"[^>]*>See the ways to work with Nick<\/a>/);

  const narrative = extractSectionByAttribute(scoreHtml, 'data-constraint-narrative');
  const expectedParagraphs = [
    'Most business owners can name ten things that need attention: more leads, better employees, stronger systems, higher prices, more consistent sales, clearer priorities. The problem is not knowing improvements are possible. The problem is knowing which issue is actually creating the drag, and which problems are merely symptoms.',
    'The business may not be broken. It may be bottlenecked. A bottleneck is the point where the flow of the business slows down. Sometimes it is demand. Sometimes it is the offer, sales process, team, delivery, leadership, or economics. And sometimes the bottleneck is not a department at all. It is the number of decisions, relationships, and responsibilities still concentrated in the owner.',
    "You answer the questions. You solve the unusual problems. You hold the relationships. The company can only move as quickly as you can think, decide, respond, and intervene. That does not mean you failed. It usually means the business grew faster than the way responsibility was distributed. The Owner's Bottleneck Score helps you separate the noise from the constraint."
  ];
  assert.deepEqual(
    [...narrative.matchAll(/<p\b[^>]*\bdata-constraint-step-copy[^>]*>([\s\S]*?)<\/p>/g)].map((match) => textOf(match[1])),
    expectedParagraphs,
    'constraint narrative must preserve all three substantive paragraphs in sequence'
  );
  assert.deepEqual([...narrative.matchAll(/\bdata-constraint-step="([^"]+)"/g)].map((match) => match[1]), ['symptoms', 'flow', 'responsibility']);

  const fit = extractSectionByAttribute(scoreHtml, 'data-fit-ledger');
  const expectedFit = [
    'You have customers and real revenue.',
    'You are carrying more responsibility than the team realizes.',
    'You have hired people, but important work still comes back to you.',
    'You have too many priorities and no confidence about which one should win.',
    'You are tired of solving the symptom and watching the problem return.'
  ];
  assert.deepEqual([...fit.matchAll(/\bdata-fit-group="([^"]+)"/g)].map((match) => match[1]), ['business-state', 'owner-load', 'recurring-symptom']);
  assert.deepEqual([...fit.matchAll(/<li\b[^>]*\bdata-fit-statement[^>]*>([\s\S]*?)<\/li>/g)].map((match) => textOf(match[1])), expectedFit);

  const honest = extractSectionByAttribute(scoreHtml, 'data-honest-frame');
  assert.match(honest, /\bclass="[^"]*\bnc-pause\b[^"]*"/);
  assert.match(honest, /\bdata-dock-protect\b/);
  assert.match(honest, /Capable owners become bottlenecks for understandable reasons\. You care about the result\. You know more than anyone else\. You built the relationships\. Stepping in works, until the business learns to wait for you\. The Bottleneck Score is designed to show where responsibility, knowledge, or decision-making needs to become stronger around you\./);
  assert.match(honest, /&ldquo;Being essential helped you build the business\. Remaining essential to everything may be keeping it from becoming stronger\.&rdquo;/);
  assert.doesNotMatch(honest, /<(?:a|button|input|select|textarea)\b/);

  const main = scoreHtml.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0] || '';
  const lens = extractSectionByAttribute(scoreHtml, 'data-bottleneck-lens');
  assert.match(lens, /\bdata-dock-protect\b/);
  assert.match(lens, /<a\b(?=[^>]*\bhref="\/work-with-nick\/")(?=[^>]*\bdata-sx-lens-open)[^>]*>/);
  assert.equal((main.match(/\bdata-sx-lens-open\b/g) || []).length, 1, 'the body needs exactly one Strategic Lens opener');
  assert.equal((scoreHtml.match(/\bdata-sx-lens-open\b/g) || []).length, 2, 'menu and body Lens entries must both remain');

  const final = scoreHtml.match(/<section\b(?=[^>]*\bclass="[^"]*\bfinal\b[^"]*")(?=[^>]*\bdata-dock-protect)[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
  assert.ok(final, 'final heading and actions must share one protected section');
  assert.match(final, /Stop guessing at which problem <span class="dim">to fix first\.<\/span>/);
  assert.match(final, /href="https:\/\/calendly\.com\/nickcavuoto\/15min"/);
  assert.match(final, /href="\/about\/"/);
  assert.match(scoreHtml, /<footer class="site-footer" id="contact">/);
  assert.match(scoreHtml, /See what others miss\. Move what matters\./);
  assert.equal((scoreHtml.match(/src="\/assets\/js\/operating-map\.js\?v=20260812"/g) || []).length, 1);
  assert.match(scoreHtml, /src="\/assets\/js\/operating-map\.js\?v=20260812" defer><\/script>\s*<script src="\/assets\/js\/route-context\.js\?v=20260812" defer><\/script>\s*<script src="\/assets\/js\/enhance\.js\?v=20260812" defer><\/script>/, 'route context and enhance must stay adjacent after the route module');
  const ids = [...scoreHtml.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'Bottleneck route contains duplicate IDs');
});

check('Bottleneck map stays canonical at both layouts and adds no assessment machinery', () => {
  const groupRule = scoreHtml.match(/\.obs-operating-group\s*\{([^}]*)\}/s)?.[1] || '';
  assert.match(groupRule, /grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/, 'wide map must follow canonical two-column source order');
  assert.doesNotMatch(groupRule, /grid-template-areas|grid-auto-flow:\s*column|\border\s*:/, 'wide visual placement may not contradict DOM order');
  assert.match(scoreHtml, /@media \(max-width:\s*700px\)[\s\S]*?\.obs-operating-group\s*\{[^}]*grid-template-columns:\s*1fr/s, 'narrow map must retain canonical source order in one column');
  assert.match(scoreHtml, /@media \(max-width:\s*360px\)[\s\S]*?\.obs-operating-detail\s*\{[^}]*height:\s*(?:4[3-9]\d|[5-9]\d{2,})px/s, '320px detail content needs one fixed footprint large enough for every approved question');
  assert.doesNotMatch(scoreHtml, /\.obs-operating-control[^}]*\border\s*:/s, 'operating controls may not use CSS order overrides');
  assert.match(scoreHtml, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.obs-operating-control[\s\S]*?transition:\s*none/s, 'operating map needs a complete local reduced-motion branch');
  assert.doesNotMatch(scoreSource, /\.innerHTML\s*=|insertAdjacentHTML|localStorage|sessionStorage|history\.(?:pushState|replaceState)|scrollIntoView|\.focus\s*\(/, 'operating module must use safe, non-navigating DOM state only');
  assert.doesNotMatch(scoreSource, /\b(?:score|scoring|weighted?|percentage|completion|result|diagnosis|personal(?:ized)?)\b|\d+\s*%|\/100/i, 'operating module may not implement assessment or result machinery');
  assert.doesNotMatch(scoreSource, /Math\.|parseFloat|parseInt|\+\+|--|\+=|-=|\*=|\/=|%=/, 'operating module may not calculate a score or progress value');
  assert.match(scoreSource, /new CustomEvent\('nc:experience'/);
  const mainText = textOf(scoreHtml.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0] || '');
  assert.doesNotMatch(mainText, /\byour score\b|\bcalculate\b|\bassessment result\b|\d+\s*\/\s*100|\d+\s*%|\bnumeric grade\b|\bresult screen\b|\bpersonalized diagnosis\b/i);
});

class FakeOperatingElement {
  constructor(attributes = {}, text = '') {
    this.attributes = new Map(Object.entries(attributes).map(([name, value]) => [name, String(value)]));
    this.classList = new WorkClassList();
    this.hidden = false;
    this.textContent = text;
    this.focusCalls = 0;
    this.scrollCalls = 0;
  }
  getAttribute(name) { return this.attributes.get(name) ?? null; }
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  removeAttribute(name) { this.attributes.delete(name); }
  set innerHTML(_value) { throw new Error('operating map may not construct authored content with innerHTML'); }
  focus() { this.focusCalls += 1; }
  scrollIntoView() { this.scrollCalls += 1; }
}

class FakeOperatingButton extends FakeOperatingElement {
  constructor(area, pressed = false) {
    super({
      id: `operating-control-${area.id}`,
      'data-operating-area': area.id,
      'aria-pressed': String(pressed),
      'aria-controls': 'operating-detail',
      type: 'button'
    }, area.name);
    this.cue = new FakeOperatingElement({ 'data-operating-cue': '' });
    this.cue.hidden = true;
  }
  querySelector(selector) { return selector === '[data-operating-cue]' ? this.cue : null; }
  closest(selector) { return selector === '[data-operating-area]' ? this : null; }
}

class FakeOperatingFallbackRecord extends FakeOperatingElement {
  constructor(area) {
    super({ 'data-operating-fallback-record': area.id });
    this.name = new FakeOperatingElement({ 'data-operating-fallback-name': '' }, area.name);
    this.question = new FakeOperatingElement({ 'data-operating-fallback-question': '' }, area.question);
    this.neighbors = area.neighbors.map((neighborId) => {
      const neighbor = approvedOperatingAreas.find((candidate) => candidate.id === neighborId);
      return new FakeOperatingElement({ 'data-operating-fallback-neighbor': neighborId }, neighbor.name);
    });
  }
  querySelector(selector) {
    if (selector === '[data-operating-fallback-name]') return this.name;
    if (selector === '[data-operating-fallback-question]') return this.question;
    return null;
  }
  querySelectorAll(selector) { return selector === '[data-operating-fallback-neighbor]' ? this.neighbors : []; }
}

class FakeOperatingStage extends FakeOperatingElement {
  constructor() {
    super({ id: 'operating-detail', 'data-operating-detail': '' });
    this.title = new FakeOperatingElement({ 'data-operating-detail-title': '' }, 'No area selected');
    this.question = new FakeOperatingElement({ 'data-operating-detail-question': '' }, 'Choose any area to inspect its core question. A selection is not a diagnosis.');
    this.neighbors = [
      new FakeOperatingElement({ 'data-operating-detail-neighbor': 'first' }, 'Every area remains available.'),
      new FakeOperatingElement({ 'data-operating-detail-neighbor': 'second' }, 'Relationships are orientation prompts.')
    ];
  }
  querySelector(selector) {
    if (selector === '[data-operating-detail-title]') return this.title;
    if (selector === '[data-operating-detail-question]') return this.question;
    return null;
  }
  querySelectorAll(selector) { return selector === '[data-operating-detail-neighbor]' ? this.neighbors : []; }
}

class FakeOperatingRoot extends FakeOperatingElement {
  constructor(options = {}) {
    super({ 'data-operating-map': '' });
    this.interactive = new FakeOperatingElement({ 'data-operating-interactive': '' });
    this.interactive.hidden = options.interactiveHidden !== false;
    this.fallback = new FakeOperatingElement({ 'data-operating-fallback': '' });
    this.fallback.hidden = false;
    this.stage = new FakeOperatingStage();
    this.buttons = approvedOperatingAreas.map((area, index) => new FakeOperatingButton(area, options.selectedIndex === index));
    this.fallbackRecords = approvedOperatingAreas.map((area) => new FakeOperatingFallbackRecord(area));
    if (Number.isInteger(options.omitButton)) this.buttons.splice(options.omitButton, 1);
    if (Number.isInteger(options.omitFallback)) this.fallbackRecords.splice(options.omitFallback, 1);
    if (Number.isInteger(options.missingCue)) this.buttons[options.missingCue].cue = null;
    if (options.missingStageField === 'question') this.stage.question = null;
    if (options.missingStageField === 'neighbors') this.stage.neighbors.pop();
    this.listeners = new Map();
  }
  querySelector(selector) {
    if (selector === '[data-operating-interactive]') return this.interactive;
    if (selector === '[data-operating-fallback]') return this.fallback;
    if (selector === '[data-operating-detail]') return this.stage;
    return null;
  }
  querySelectorAll(selector) {
    if (selector === '[data-operating-area]') return this.buttons;
    if (selector === '[data-operating-fallback-record]') return this.fallbackRecords;
    return [];
  }
  addEventListener(type, listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(listener);
  }
  click(target) {
    for (const listener of this.listeners.get('click') || []) listener({ target });
  }
}

function runOperatingModule(options = {}) {
  const fakeRoot = options.missingRoot ? null : new FakeOperatingRoot(options);
  const events = [];
  const focusAnchor = new FakeOperatingElement({ id: 'focus-anchor' });
  const history = {
    length: 4,
    state: { route: 'bottleneck' },
    calls: 0,
    pushState() { this.calls += 1; },
    replaceState() { this.calls += 1; }
  };
  const window = {
    location: { pathname: '/owners-bottleneck-score/', href: 'https://nickcavuoto.com/owners-bottleneck-score/' },
    history,
    scrollX: 11,
    scrollY: 907,
    dispatchEvent(event) { events.push(event); return true; }
  };
  const raw = options.raw === undefined ? JSON.stringify(approvedOperatingAreas) : options.raw;
  const document = {
    activeElement: focusAnchor,
    querySelector(selector) { return selector === '[data-operating-map]' ? fakeRoot : null; },
    getElementById(id) { return !options.missingData && id === 'operating-map-data' ? { textContent: raw } : null; }
  };
  const context = vm.createContext({ window, document, CustomEvent: FakeCustomEvent });
  vm.runInContext(scoreSource, context);
  return { context, window, document, root: fakeRoot, events, history, focusAnchor };
}

function operatingState(runtime) {
  return {
    selection: runtime.root.getAttribute('data-operating-selection'),
    pressed: runtime.root.buttons.map((button) => button.getAttribute('aria-pressed')),
    selected: runtime.root.buttons.filter((button) => button.classList.contains('is-selected')).map((button) => button.getAttribute('data-operating-area')),
    related: runtime.root.buttons.filter((button) => button.classList.contains('is-related')).map((button) => button.getAttribute('data-operating-area')),
    cues: runtime.root.buttons.map((button) => button.cue ? { hidden: button.cue.hidden, text: button.cue.textContent } : null),
    title: runtime.root.stage.title?.textContent,
    question: runtime.root.stage.question?.textContent,
    neighbors: runtime.root.stage.neighbors.map((neighbor) => neighbor.textContent)
  };
}

check('Bottleneck module swaps enhancement atomically and initializes once without a selection or event', () => {
  assert.ok(scoreSource, 'Bottleneck operating module is unavailable');
  const runtime = runOperatingModule();
  assert.equal(runtime.root.interactive.hidden, false, 'validated enhancement must become visible');
  assert.equal(runtime.root.fallback.hidden, true, 'validated enhancement must hide only the duplicate fallback');
  assert.equal(runtime.root.classList.contains('is-enhanced'), true);
  assert.equal(runtime.root.listeners.get('click')?.length, 1);
  assert.deepEqual(operatingState(runtime), {
    selection: null,
    pressed: ['false', 'false', 'false', 'false', 'false', 'false'],
    selected: [],
    related: [],
    cues: approvedOperatingAreas.map(() => ({ hidden: true, text: '' })),
    title: 'No area selected',
    question: 'Choose any area to inspect its core question. A selection is not a diagnosis.',
    neighbors: ['Every area remains available.', 'Relationships are orientation prompts.']
  });
  assert.equal(runtime.events.length, 0, 'initialization must remain analytics-silent');

  vm.runInContext(scoreSource, runtime.context);
  assert.equal(runtime.root.listeners.get('click')?.length, 1, 'double load must not duplicate listeners');
});

check('every explicit operating-area selection renders one detail and exactly two truthful related cues', () => {
  assert.ok(scoreSource, 'Bottleneck operating module is unavailable');
  const runtime = runOperatingModule();
  const before = {
    focus: runtime.document.activeElement,
    scrollX: runtime.window.scrollX,
    scrollY: runtime.window.scrollY,
    href: runtime.window.location.href,
    historyLength: runtime.history.length,
    historyState: runtime.history.state
  };

  for (const [index, area] of approvedOperatingAreas.entries()) {
    runtime.root.click(runtime.root.buttons[index]);
    const state = operatingState(runtime);
    assert.equal(state.selection, area.id);
    assert.deepEqual(state.pressed, approvedOperatingAreas.map((_, buttonIndex) => String(buttonIndex === index)));
    assert.deepEqual(state.selected, [area.id]);
    assert.deepEqual(state.related, area.neighbors);
    assert.equal(state.cues.filter((cue) => cue?.text === 'Selected' && cue.hidden === false).length, 1);
    assert.equal(state.cues.filter((cue) => cue?.text === 'Related' && cue.hidden === false).length, 2);
    assert.equal(state.title, area.name);
    assert.equal(state.question, area.question);
    assert.deepEqual(state.neighbors, area.neighbors.map((neighborId) => approvedOperatingAreas.find((candidate) => candidate.id === neighborId).name));
  }

  assert.deepEqual(plain(runtime.events), approvedOperatingAreas.map((area) => ({
    type: 'nc:experience',
    detail: { event: 'operating_area_select', route: '/owners-bottleneck-score/', mode: 'bottleneck', state: 'selected', action: area.id }
  })));
  runtime.root.click(runtime.root.buttons[5]);
  runtime.root.click(new FakeOperatingButton({ id: 'unknown', name: 'Unknown' }));
  assert.equal(runtime.events.length, approvedOperatingAreas.length, 'repeat and invalid selections must stay silent');
  assert.equal(runtime.document.activeElement, before.focus);
  assert.equal(runtime.focusAnchor.focusCalls, 0);
  assert.equal(runtime.window.scrollX, before.scrollX);
  assert.equal(runtime.window.scrollY, before.scrollY);
  assert.equal(runtime.window.location.href, before.href);
  assert.equal(runtime.history.length, before.historyLength);
  assert.equal(runtime.history.state, before.historyState);
  assert.equal(runtime.history.calls, 0);
  assert.equal(runtime.root.buttons.reduce((total, button) => total + button.focusCalls + button.scrollCalls, 0), 0);
});

check('malformed, incomplete, and asymmetric operating maps preserve the complete fallback', () => {
  assert.ok(scoreSource, 'Bottleneck operating module is unavailable');
  const asymmetric = approvedOperatingAreas.map((area) => ({ ...area, neighbors: [...area.neighbors] }));
  asymmetric[0].neighbors = ['demand', 'delivery'];
  const cases = [
    { missingRoot: true },
    { missingData: true },
    { raw: '{bad-json' },
    { raw: '[]' },
    { raw: JSON.stringify(asymmetric) },
    { omitButton: 5 },
    { omitFallback: 4 },
    { selectedIndex: 0 },
    { missingCue: 2 },
    { missingStageField: 'question' },
    { missingStageField: 'neighbors' }
  ];
  for (const options of cases) {
    const runtime = runOperatingModule(options);
    if (!runtime.root) {
      assert.equal(runtime.events.length, 0);
      continue;
    }
    assert.equal(runtime.root.interactive.hidden, true, 'failed initialization must leave dead controls hidden');
    assert.equal(runtime.root.fallback.hidden, false, 'failed initialization must preserve the complete semantic fallback');
    assert.equal(runtime.root.classList.contains('is-enhanced'), false);
    assert.equal(runtime.root.listeners.size, 0);
    assert.equal(runtime.events.length, 0);
    assert.equal(runtime.root.getAttribute('data-operating-selection'), null);
  }
});

check('Contact module exposes a defensive route selector and exact intent mapper', () => {
  assert.ok(contactSource, 'assets/js/contact-router.js is missing');
  assert.ok(contactEngineSource, 'CONTACT_ROUTER_ENGINE markers are missing');
  assert.equal(typeof contactEngineContext?.selectContactRoute, 'function');
  assert.equal(typeof contactEngineContext?.mapContactIntent, 'function');
  assert.equal(contactEngineContext.selectContactRoute(approvedContactRoutes, 'business').href, '/work-with-nick/');
  assert.equal(contactEngineContext.selectContactRoute(approvedContactRoutes, 'general').href, '#general-inquiry');
  for (const invalid of ['unknown', '<script>', '', null, undefined, 'constructor']) {
    assert.equal(contactEngineContext.selectContactRoute(approvedContactRoutes, invalid), null);
    assert.equal(contactEngineContext.mapContactIntent(invalid), null);
  }
  assert.equal(contactEngineContext.selectContactRoute(null, 'business'), null);
  assert.equal(contactEngineContext.selectContactRoute([null, { id: 'business', href: '/work-with-nick/' }], 'business').href, '/work-with-nick/');
  for (const [intent, routeId] of Object.entries(approvedContactIntentRoutes)) {
    assert.equal(contactEngineContext.mapContactIntent(intent), routeId, `${intent} must map to ${routeId}`);
  }
  assert.equal(contactEngineContext.mapContactIntent('bottleneck'), null);
});

check('Contact switchboard publishes six equal canonical normal anchors', () => {
  const router = extractSectionByAttribute(contactHtml, 'data-contact-router');
  assert.ok(router, 'Contact route switchboard is missing');
  const anchors = [...router.matchAll(/<a\b([^>]*\bdata-contact-route="([^"]+)"[^>]*)>([\s\S]*?)<\/a>/g)];
  assert.equal(anchors.length, approvedContactRoutes.length);
  assert.deepEqual(anchors.map((match) => match[2]), approvedContactRoutes.map((route) => route.id));
  for (const [index, anchor] of anchors.entries()) {
    const expected = approvedContactRoutes[index];
    assert.match(anchor[1], new RegExp(`\\bhref="${expected.href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`));
    assert.ok(textOf(anchor[3]).includes(expected.label), `${expected.id} route must expose its canonical label`);
    assert.match(anchor[3], /\bdata-contact-suggestion\b[^>]*\bhidden\b|\bhidden\b[^>]*\bdata-contact-suggestion\b/);
    assert.match(anchor[3], /\bdata-contact-choice\b[^>]*\bhidden\b|\bhidden\b[^>]*\bdata-contact-choice\b/);
  }
  assert.match(contactHtml, /\.contact-route\s*\{[^}]*min-height:\s*(?:[4-9]\d|\d{3,})px/s, 'route anchors need at least 44px targets');
  assert.match(contactHtml, /\.contact-route-grid\s*\{[^}]*grid-auto-rows:\s*1fr/s, 'all six route choices need equal grid tracks');
  assert.match(contactHtml, /@media \(max-width:\s*700px\)[\s\S]*?\.contact-route-grid\s*\{[^}]*grid-template-columns:\s*1fr/s, 'narrow routes must retain canonical source order in one column');
  assert.doesNotMatch(contactHtml, /\.contact-route(?:-grid)?[^}]*\border\s*:/s, 'route CSS may not contradict canonical DOM order');
});

check('Contact preserves the complete four-link known-path ledger', () => {
  const router = extractSectionByAttribute(contactHtml, 'data-contact-router');
  const ledger = router.match(/<div\b[^>]*\bdata-contact-known-paths[^>]*>([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>/)?.[1] || '';
  assert.ok(ledger, 'known-path ledger is missing');
  const expected = [
    ['/emergency-room/', 'Emergency Room'],
    ['/private-advisory/', 'Private 1:1 Advisory'],
    ['/shoulder-to-shoulder/', 'Shoulder to Shoulder'],
    ['/owners-bottleneck-score/', 'Bottleneck framework']
  ];
  for (const [href, label] of expected) {
    assert.equal((ledger.match(new RegExp(`href="${href.replaceAll('/', '\\/')}"`, 'g')) || []).length, 1, `${label} must appear exactly once in the known-path ledger`);
    assert.ok(textOf(ledger).includes(label), `${label} ledger label is missing`);
  }
});

check('Contact keeps a complete author-visible native General inquiry fallback', () => {
  const general = extractSectionByAttribute(contactHtml, 'data-general-inquiry');
  assert.ok(general, 'General inquiry section is missing');
  assert.match(general, /\bid="general-inquiry"/);
  assert.doesNotMatch(general.match(/<section\b[^>]*>/)?.[0] || '', /\bhidden\b/, 'General inquiry must be author-visible');
  assert.match(general, /<h2\b(?=[^>]*\bid="general-inquiry-title")(?=[^>]*\btabindex="-1")[^>]*>I have a general inquiry\.<\/h2>/);
  assert.match(general, /<form\b(?=[^>]*\bname="contact")(?=[^>]*\bmethod="POST")(?=[^>]*\bdata-netlify="true")(?=[^>]*\bnetlify-honeypot="bot-field")(?=[^>]*\baria-busy="false")[^>]*>/);
  assert.match(general, /<input type="hidden" name="form-name" value="contact">/);
  assert.match(general, /name="bot-field"/);
  for (const field of ['name', 'email', 'company', 'message']) assert.match(general, new RegExp(`\\bname="${field}"`));
  assert.match(general, /Your message did not send\. Your entries are still here\. Please try again\./);
  assert.match(general, /Your message has been received and will be routed to the right person\./);
  assert.match(general, /data-success[^>]*\bhidden\b[^>]*\btabindex="-1"|data-success[^>]*\btabindex="-1"[^>]*\bhidden\b/);
  assert.match(general, />Send the message<\/button>/);
  assert.match(contactHtml, /data-contact-route="general"[^>]*href="#general-inquiry"[^>]*aria-expanded="true"|data-contact-route="general"[^>]*aria-expanded="true"[^>]*href="#general-inquiry"/);
  assert.match(contactHtml, /\.contact-general\[hidden\]\s*\{[^}]*display:\s*none/s, 'enhanced disclosure needs an authoritative hidden guard');
});

check('Contact preserves hero, location, shell, script adjacency, and no-dock policy', () => {
  assert.match(contactHtml, /<title>Contact Nick Cavuoto&rsquo;s Team \| Route Your Message<\/title>/);
  assert.match(contactHtml, /<section class="cine-hero" aria-label="Contact">/);
  assert.match(contactHtml, /src="\/assets\/img\/hero\/contact2-1440\.jpg"/);
  assert.match(contactHtml, /<div class="cine-mast in-1" aria-hidden="true">Contact<\/div>/);
  assert.match(contactHtml, /<h1 class="cine-h1 in-2">Let&rsquo;s get your message <span class="lift">to the right place\.<\/span><\/h1>/);
  assert.match(contactHtml, /Nick works with business owners, executive teams, event organizers, media, podcast guests, and selected partners\. Choose the path that best matches why you are reaching out\./);
  assert.match(contactHtml, /href="#paths" class="button button--primary">Choose your path/);
  assert.match(contactHtml, /src="\/assets\/img\/hero\/contact2-card-768\.jpg"/);
  assert.equal((contactHtml.match(/<h1\b/g) || []).length, 1);
  assert.match(contactHtml, /Nick is based in the Nashville \/ Franklin, Tennessee area and works with clients, companies, media, and events across the United States and selected international locations\./);
  assert.match(contactHtml, /<footer class="site-footer" id="contact">/);
  assert.match(contactHtml, /See what others miss\. Move what matters\./);
  assert.equal((contactHtml.match(/src="\/assets\/js\/contact-router\.js\?v=20260812"/g) || []).length, 1, 'Contact must load contact-router.js exactly once');
  assert.match(contactHtml, /src="\/assets\/js\/route-context\.js\?v=20260812" defer><\/script>\s*<script src="\/assets\/js\/enhance\.js\?v=20260812" defer><\/script>\s*<script src="\/assets\/js\/conversion-dock\.js\?v=20260812" defer><\/script>\s*<script src="\/assets\/js\/contact-router\.js\?v=20260812" defer><\/script>/, 'Contact router must follow the required global chain');
  assert.doesNotMatch(contactHtml, /<script>(?:(?!<\/script>)[\s\S])*form\.addEventListener\('submit'/, 'duplicate inline form enhancement must be removed');
  assert.doesNotMatch(contactHtml, /\bdata-dock-protect\b|\bdata-sx-dock\b/, 'Contact is a no-dock route and must not add dock workarounds');
  assert.equal(dockContext.resolveDockConfig('/contact/'), null, 'Contact route must remain ineligible for the adaptive dock');
  const ids = [...contactHtml.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'Contact contains duplicate IDs');
  assert.match(contactHtml, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.contact-route[\s\S]*?transition:\s*none/s, 'Contact needs a local reduced-motion branch');
  assert.doesNotMatch(contactSource, /\.innerHTML\s*=|insertAdjacentHTML|localStorage|sessionStorage|history\.(?:pushState|replaceState)|location\.(?:assign|replace)|\.submit\s*\(/, 'Contact module must use safe DOM state without persistence, redirects, or auto-submit');
});

class FakeContactElement {
  constructor(attributes = {}) {
    this.attributes = new Map(Object.entries(attributes).map(([name, value]) => [name, String(value)]));
    this.classList = new WorkClassList();
    this.hidden = false;
    this.disabled = false;
    this.textContent = '';
    this.value = '';
    this.focusCalls = 0;
    this.ownerDocument = null;
  }
  get id() { return this.getAttribute('id') || ''; }
  getAttribute(name) { return this.attributes.get(name) ?? null; }
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  removeAttribute(name) { this.attributes.delete(name); }
  hasAttribute(name) { return this.attributes.has(name); }
  focus() {
    this.focusCalls += 1;
    if (this.ownerDocument) this.ownerDocument.activeElement = this;
  }
  closest() { return null; }
}

class FakeContactAnchor extends FakeContactElement {
  constructor(route, options = {}) {
    super({
      href: options.href || route.href,
      'data-contact-route': options.id || route.id,
      'aria-expanded': route.id === 'general' ? 'true' : undefined
    });
    if (this.getAttribute('aria-expanded') === 'undefined') this.removeAttribute('aria-expanded');
    this.suggestion = options.missingSuggestion ? null : new FakeContactElement({
      id: `contact-suggestion-${route.id}`,
      'data-contact-suggestion': ''
    });
    this.choice = options.missingChoice ? null : new FakeContactElement({
      id: `contact-choice-${route.id}`,
      'data-contact-choice': ''
    });
    if (this.suggestion) this.suggestion.hidden = true;
    if (this.choice) this.choice.hidden = true;
  }
  querySelector(selector) {
    if (selector === '[data-contact-suggestion]') return this.suggestion;
    if (selector === '[data-contact-choice]') return this.choice;
    return null;
  }
  closest(selector) { return selector === '[data-contact-route]' ? this : null; }
}

class FakeContactRoot extends FakeContactElement {
  constructor(options = {}) {
    super({ 'data-contact-router': '' });
    this.anchors = approvedContactRoutes.map((route, index) => new FakeContactAnchor(route, {
      href: options.wrongHref === index ? '/wrong/' : route.href,
      id: options.malformedRoute === index ? '<script>' : route.id,
      missingSuggestion: options.missingSuggestion === index,
      missingChoice: options.missingChoice === index
    }));
    if (Number.isInteger(options.omitRoute)) this.anchors.splice(options.omitRoute, 1);
    this.listeners = new Map();
  }
  querySelectorAll(selector) { return selector === '[data-contact-route]' ? this.anchors : []; }
  addEventListener(type, listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(listener);
  }
  click(target) {
    const event = {
      target,
      defaultPrevented: false,
      preventDefault() { this.defaultPrevented = true; }
    };
    for (const listener of this.listeners.get('click') || []) listener(event);
    return event;
  }
}

class FakeContactForm extends FakeContactElement {
  constructor(options = {}) {
    super({
      name: 'contact',
      method: 'POST',
      'data-netlify': 'true',
      'netlify-honeypot': 'bot-field',
      'aria-busy': 'false'
    });
    this.valid = options.valid !== false;
    this.listeners = new Map();
    this.fields = new Map([
      ['form-name', new FakeContactElement({ name: 'form-name' })],
      ['bot-field', new FakeContactElement({ name: 'bot-field' })],
      ['name', new FakeContactElement({ name: 'name' })],
      ['email', new FakeContactElement({ name: 'email' })],
      ['company', new FakeContactElement({ name: 'company' })],
      ['message', new FakeContactElement({ name: 'message' })]
    ]);
    this.fields.get('form-name').value = 'contact';
    this.error = options.missingError ? null : new FakeContactElement({ 'data-error': '', tabindex: '-1', role: 'alert' });
    this.button = options.missingButton ? null : new FakeContactElement({ 'data-submit': '', type: 'submit' });
    if (this.button) this.button.textContent = 'Send the message';
    if (options.missingField) this.fields.delete(options.missingField);
    if (this.error) this.error.hidden = true;
  }
  querySelector(selector) {
    if (selector === '[data-error]') return this.error;
    if (selector === '[data-submit]') return this.button;
    const named = selector.match(/^(?:input|textarea)?\[name="([^"]+)"\]$/)?.[1];
    return named ? this.fields.get(named) || null : null;
  }
  addEventListener(type, listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(listener);
  }
  checkValidity() { return this.valid; }
  submitEvent() {
    const event = {
      defaultPrevented: false,
      preventDefault() { this.defaultPrevented = true; }
    };
    for (const listener of this.listeners.get('submit') || []) listener(event);
    return event;
  }
}

class FakeContactGeneral extends FakeContactElement {
  constructor(options = {}) {
    super({ id: 'general-inquiry', 'data-general-inquiry': '' });
    this.heading = options.missingHeading ? null : new FakeContactElement({ id: 'general-inquiry-title', tabindex: '-1' });
    this.form = options.missingForm ? null : new FakeContactForm(options);
  }
  querySelector(selector) {
    if (selector === '#general-inquiry-title') return this.heading;
    if (selector === 'form[name="contact"]') return this.form;
    return null;
  }
}

class FakeContactFormData {
  constructor(form) {
    this.entries = [...form.fields.entries()].map(([name, field]) => [name, field.value]);
  }
  [Symbol.iterator]() { return this.entries[Symbol.iterator](); }
}

function runContactModule(options = {}) {
  const root = options.missingRoot ? null : new FakeContactRoot(options);
  const general = options.missingGeneral ? null : new FakeContactGeneral(options);
  const status = options.missingStatus ? null : new FakeContactElement({ 'data-success': '', tabindex: '-1', role: 'status' });
  if (status) status.hidden = true;
  const focusAnchor = new FakeContactElement({ id: 'focus-anchor' });
  const events = [];
  const fetchCalls = [];
  const fetchQueue = [...(options.fetchQueue || [])];
  const listeners = new Map();
  const history = {
    length: 8,
    state: { route: 'contact' },
    calls: 0,
    pushState() { this.calls += 1; },
    replaceState() { this.calls += 1; }
  };
  const location = {
    pathname: '/contact/',
    search: options.search || '',
    hash: options.hash || '',
    href: `https://nickcavuoto.com/contact/${options.search || ''}${options.hash || ''}`
  };
  const document = {
    referrer: options.referrer || '',
    activeElement: focusAnchor,
    querySelector(selector) {
      if (selector === '[data-contact-router]') return root;
      if (selector === '[data-general-inquiry]') return general;
      if (selector === '[data-success]') return status;
      return null;
    },
    getElementById(id) {
      if (id === 'general-inquiry') return general;
      if (id === 'general-inquiry-title') return general?.heading || null;
      return null;
    }
  };
  const attachDocument = (element) => { if (element) element.ownerDocument = document; };
  attachDocument(focusAnchor);
  attachDocument(root);
  for (const anchor of root?.anchors || []) {
    attachDocument(anchor);
    attachDocument(anchor.suggestion);
    attachDocument(anchor.choice);
  }
  attachDocument(general);
  attachDocument(general?.heading);
  attachDocument(general?.form);
  attachDocument(general?.form?.error);
  attachDocument(general?.form?.button);
  for (const field of general?.form?.fields.values() || []) attachDocument(field);
  attachDocument(status);

  function fetchMock(url, init) {
    fetchCalls.push({ url, init });
    const response = fetchQueue.length ? fetchQueue.shift() : Promise.resolve({ ok: true, status: 200 });
    return typeof response === 'function' ? response(url, init) : response;
  }
  const window = {
    location,
    history,
    scrollX: 13,
    scrollY: 521,
    fetch: fetchMock,
    addEventListener(type, listener) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(listener);
    },
    dispatchEvent(event) { events.push(event); return true; }
  };
  const context = vm.createContext({
    window,
    document,
    CustomEvent: FakeCustomEvent,
    URLSearchParams,
    FormData: FakeContactFormData,
    fetch: fetchMock
  });
  if (!options.missingDependency) vm.runInContext(routeContextSource, context);
  vm.runInContext(contactSource, context);
  return {
    context,
    window,
    document,
    root,
    general,
    form: general?.form || null,
    status,
    events,
    listeners,
    history,
    focusAnchor,
    fetchCalls,
    anchor(id) { return root?.anchors.find((anchor) => anchor.getAttribute('data-contact-route') === id) || null; },
    lens(id, detail = { id }) {
      for (const listener of listeners.get('nc:lens-result') || []) listener(new FakeCustomEvent('nc:lens-result', { detail }));
    }
  };
}

function contactSuggestionState(runtime) {
  return approvedContactRoutes.map((route) => {
    const anchor = runtime.anchor(route.id);
    return {
      id: route.id,
      suggested: anchor?.classList.contains('is-suggested') || false,
      selected: anchor?.classList.contains('is-selected') || false,
      suggestionHidden: anchor?.suggestion?.hidden,
      suggestion: anchor?.suggestion?.textContent,
      choiceHidden: anchor?.choice?.hidden,
      choice: anchor?.choice?.textContent,
      describedBy: anchor?.getAttribute('aria-describedby')
    };
  });
}

function contactAnalytics(runtime) {
  return runtime.events.filter((event) => event.type === 'nc:experience');
}

check('Contact initializes atomically, hides only the validated fallback, and remains idempotent', () => {
  assert.ok(contactSource, 'Contact route module is unavailable');
  const runtime = runContactModule();
  assert.equal(runtime.root.classList.contains('is-enhanced'), true);
  assert.equal(runtime.root.getAttribute('data-contact-router-ready'), 'true');
  assert.equal(runtime.general.hidden, true, 'direct enhanced Contact should hide General until explicit activation');
  assert.equal(runtime.anchor('general').getAttribute('aria-expanded'), 'false');
  assert.equal(runtime.root.listeners.get('click')?.length, 1);
  assert.equal(runtime.form.listeners.get('submit')?.length, 1);
  assert.equal(runtime.listeners.get('nc:lens-result')?.length, 1);
  assert.equal(contactSuggestionState(runtime).filter((route) => route.suggested).length, 0);
  assert.equal(contactSuggestionState(runtime).filter((route) => route.selected).length, 0);
  assert.equal(contactAnalytics(runtime).length, 0);

  vm.runInContext(contactSource, runtime.context);
  assert.equal(runtime.root.listeners.get('click')?.length, 1, 'double load must not duplicate route handlers');
  assert.equal(runtime.form.listeners.get('submit')?.length, 1, 'double load must not duplicate submit handlers');
  assert.equal(runtime.listeners.get('nc:lens-result')?.length, 1, 'double load must not duplicate Lens handlers');

  const hashRuntime = runContactModule({ hash: '#general-inquiry' });
  assert.equal(hashRuntime.root.classList.contains('is-enhanced'), true);
  assert.equal(hashRuntime.general.hidden, false, 'native General hash load must stay visible after enhancement');
  assert.equal(hashRuntime.anchor('general').getAttribute('aria-expanded'), 'true');
  assert.equal(hashRuntime.general.heading.focusCalls, 0, 'hash initialization must not steal focus');
  assert.equal(contactAnalytics(hashRuntime).length, 0);
});

check('Contact query and referrer context maps through the frozen RouteContext without activation', () => {
  assert.ok(contactSource, 'Contact route module is unavailable');
  const queryCases = [
    ['emergency', 'business'], ['advisory', 'business'], ['shoulder', 'business'],
    ['fractional', 'executive'], ['speaking', 'speaking'], ['media', 'media'],
    ['show', 'show'], ['general', 'general']
  ];
  const referrerCases = [
    ['/emergency-room/', 'business'], ['/private-advisory/', 'business'],
    ['/shoulder-to-shoulder/', 'business'], ['/fractional-executive/', 'executive'],
    ['/speaking/', 'speaking'], ['/media-inquiries/', 'media'], ['/second-to-none/', 'show']
  ];
  for (const [intent, routeId] of queryCases) {
    const runtime = runContactModule({ search: `?intent=${intent}` });
    const suggested = contactSuggestionState(runtime).filter((route) => route.suggested);
    assert.deepEqual(suggested.map((route) => route.id), [routeId]);
    assert.equal(runtime.anchor(routeId).suggestion.textContent, 'Suggested route · Suggested from this link');
    assert.equal(runtime.anchor(routeId).suggestion.hidden, false);
    assert.ok(runtime.anchor(routeId).getAttribute('aria-describedby').split(/\s+/).includes(`contact-suggestion-${routeId}`));
    assert.equal(runtime.general.hidden, true, `${intent} context may not reveal General`);
    assert.equal(runtime.document.activeElement, runtime.focusAnchor);
    assert.equal(runtime.window.scrollY, 521);
    assert.equal(runtime.history.calls, 0);
    assert.equal(contactAnalytics(runtime).length, 0);
  }
  for (const [path, routeId] of referrerCases) {
    const runtime = runContactModule({ referrer: `https://www.nickcavuoto.com${path}` });
    const suggested = contactSuggestionState(runtime).filter((route) => route.suggested);
    assert.deepEqual(suggested.map((route) => route.id), [routeId]);
    assert.equal(runtime.anchor(routeId).suggestion.textContent, 'Suggested route · Suggested from the page you came from');
    assert.equal(runtime.general.hidden, true);
    assert.equal(runtime.document.activeElement, runtime.focusAnchor);
    assert.equal(contactAnalytics(runtime).length, 0);
  }
  const precedence = runContactModule({ search: '?intent=media', referrer: 'https://nickcavuoto.com/speaking/' });
  assert.deepEqual(contactSuggestionState(precedence).filter((route) => route.suggested).map((route) => route.id), ['media']);
});

check('Contact ignores invalid, inherited, untrusted, bottleneck, and Work referrer context', () => {
  assert.ok(contactSource, 'Contact route module is unavailable');
  const cases = [
    { search: '?intent=unknown' },
    { search: '?intent=constructor' },
    { search: '?intent=bottleneck' },
    { search: '?intent=%3Cscript%3E' },
    { referrer: 'https://attacker.example/speaking/' },
    { referrer: 'https://nickcavuoto.example/media-inquiries/' },
    { referrer: 'https://nickcavuoto.com/work-with-nick/' },
    { search: '?intent=unknown', referrer: 'https://nickcavuoto.com/speaking/' }
  ];
  for (const options of cases) {
    const runtime = runContactModule(options);
    assert.equal(contactSuggestionState(runtime).filter((route) => route.suggested).length, 0);
    assert.equal(runtime.general.hidden, true);
    assert.equal(runtime.document.activeElement, runtime.focusAnchor);
    assert.equal(runtime.history.calls, 0);
    assert.equal(contactAnalytics(runtime).length, 0);
  }
});

check('valid live Lens context replaces one suggestion silently while invalid input is a no-op', () => {
  assert.ok(contactSource, 'Contact route module is unavailable');
  const runtime = runContactModule({ search: '?intent=speaking' });
  assert.deepEqual(contactSuggestionState(runtime).filter((route) => route.suggested).map((route) => route.id), ['speaking']);
  runtime.lens('media');
  assert.deepEqual(contactSuggestionState(runtime).filter((route) => route.suggested).map((route) => route.id), ['media']);
  assert.equal(runtime.anchor('speaking').suggestion.hidden, true);
  assert.equal(runtime.anchor('speaking').suggestion.textContent, '');
  assert.equal(runtime.anchor('speaking').getAttribute('aria-describedby'), null);
  assert.equal(runtime.anchor('media').suggestion.textContent, 'Suggested route · Suggested by the Strategic Lens');
  const beforeInvalid = contactSuggestionState(runtime);
  runtime.lens('constructor');
  runtime.lens('bottleneck');
  runtime.lens(undefined, {});
  assert.deepEqual(contactSuggestionState(runtime), beforeInvalid, 'invalid Lens detail must preserve the valid suggestion');
  runtime.lens('general');
  assert.deepEqual(contactSuggestionState(runtime).filter((route) => route.suggested).map((route) => route.id), ['general']);
  assert.equal(runtime.general.hidden, true, 'Lens may suggest General but never reveal it');
  assert.equal(runtime.document.activeElement, runtime.focusAnchor);
  assert.equal(runtime.window.scrollY, 521);
  assert.equal(runtime.history.calls, 0);
  assert.equal(contactAnalytics(runtime).length, 0);
});

check('all six explicit Contact choices have distinct state, normal navigation, and exact changed-only events', () => {
  assert.ok(contactSource, 'Contact route module is unavailable');
  const runtime = runContactModule({ search: '?intent=media' });
  const before = {
    href: runtime.window.location.href,
    historyLength: runtime.history.length,
    historyState: runtime.history.state,
    scrollX: runtime.window.scrollX,
    scrollY: runtime.window.scrollY
  };
  for (const route of approvedContactRoutes.slice(0, 5)) {
    const click = runtime.root.click(runtime.anchor(route.id));
    assert.equal(click.defaultPrevented, false, `${route.id} must retain normal anchor navigation`);
    assert.deepEqual(contactSuggestionState(runtime).filter((state) => state.selected).map((state) => state.id), [route.id]);
    assert.equal(runtime.anchor(route.id).choice.hidden, false);
    assert.equal(runtime.anchor(route.id).choice.textContent, 'Selected route');
    assert.ok(runtime.anchor(route.id).getAttribute('aria-describedby').split(/\s+/).includes(`contact-choice-${route.id}`));
  }
  assert.equal(runtime.anchor('media').classList.contains('is-suggested'), true, 'suggestion ownership must stay distinct from explicit selection');
  assert.deepEqual(plain(contactAnalytics(runtime)), approvedContactRoutes.slice(0, 5).map((route) => ({
    type: 'nc:experience',
    detail: { event: 'contact_route_select', route: '/contact/', mode: 'contact', state: 'selected', action: route.id }
  })));

  const generalClick = runtime.root.click(runtime.anchor('general'));
  assert.equal(generalClick.defaultPrevented, true);
  assert.equal(runtime.general.hidden, false);
  assert.equal(runtime.anchor('general').getAttribute('aria-expanded'), 'true');
  assert.equal(runtime.document.activeElement, runtime.general.heading);
  assert.equal(runtime.general.heading.focusCalls, 1);
  assert.equal(runtime.window.location.href, before.href);
  assert.equal(runtime.history.length, before.historyLength);
  assert.equal(runtime.history.state, before.historyState);
  assert.equal(runtime.history.calls, 0);
  assert.equal(runtime.window.scrollX, before.scrollX);
  assert.equal(runtime.window.scrollY, before.scrollY);
  assert.equal(contactAnalytics(runtime).length, 6);
  assert.deepEqual(plain(contactAnalytics(runtime)[5]), {
    type: 'nc:experience',
    detail: { event: 'contact_route_select', route: '/contact/', mode: 'contact', state: 'selected', action: 'general' }
  });

  const repeat = runtime.root.click(runtime.anchor('general'));
  assert.equal(repeat.defaultPrevented, true);
  assert.equal(runtime.general.heading.focusCalls, 1, 'repeat General activation should not duplicate focus movement');
  assert.equal(contactAnalytics(runtime).length, 6, 'repeat General activation must remain analytics-silent');
  assert.equal(JSON.stringify(plain(contactAnalytics(runtime))).includes('Ada'), false, 'route events may not contain form values');
});

check('missing dependency or malformed Contact markup preserves the visible native fallback', () => {
  assert.ok(contactSource, 'Contact route module is unavailable');
  const cases = [
    { missingRoot: true },
    { missingDependency: true },
    { omitRoute: 5 },
    { wrongHref: 2 },
    { malformedRoute: 0 },
    { missingSuggestion: 4 },
    { missingChoice: 1 },
    { missingGeneral: true },
    { missingHeading: true },
    { missingForm: true },
    { missingError: true },
    { missingButton: true },
    { missingStatus: true },
    { missingField: 'email' }
  ];
  for (const options of cases) {
    const runtime = runContactModule(options);
    if (runtime.root) {
      assert.equal(runtime.root.classList.contains('is-enhanced'), false);
      assert.equal(runtime.root.getAttribute('data-contact-router-ready'), null);
      assert.equal(runtime.root.listeners.size, 0);
      const generalAnchor = runtime.anchor('general');
      if (generalAnchor) assert.equal(generalAnchor.getAttribute('aria-expanded'), 'true');
    }
    if (runtime.general) assert.equal(runtime.general.hidden, false, 'failed setup must preserve author-visible General');
    if (runtime.form) assert.equal(runtime.form.listeners.size, 0, 'failed setup must preserve native submission');
    assert.equal(runtime.listeners.size, 0);
    assert.equal(runtime.fetchCalls.length, 0);
    assert.equal(contactAnalytics(runtime).length, 0);
  }
});

await checkAsync('Contact form preserves native invalid behavior and prevents duplicate busy requests', async () => {
  assert.ok(contactSource, 'Contact route module is unavailable');
  const pending = {};
  pending.promise = new Promise((resolve, reject) => { pending.resolve = resolve; pending.reject = reject; });
  const runtime = runContactModule({ valid: false, fetchQueue: [pending.promise] });
  const invalid = runtime.form.submitEvent();
  assert.equal(invalid.defaultPrevented, false, 'invalid form must remain with native constraint handling');
  assert.equal(runtime.fetchCalls.length, 0);
  assert.equal(runtime.form.getAttribute('aria-busy'), 'false');
  assert.equal(runtime.form.button.disabled, false);

  runtime.form.valid = true;
  const first = runtime.form.submitEvent();
  assert.equal(first.defaultPrevented, true);
  assert.equal(runtime.fetchCalls.length, 1);
  assert.equal(runtime.form.getAttribute('aria-busy'), 'true');
  assert.equal(runtime.form.button.disabled, true);
  assert.equal(runtime.form.button.textContent, 'Sending…');
  const duplicate = runtime.form.submitEvent();
  assert.equal(duplicate.defaultPrevented, true);
  assert.equal(runtime.fetchCalls.length, 1, 'busy duplicate must not issue a second request');
  pending.resolve({ ok: true, status: 200 });
  await new Promise((resolve) => setImmediate(resolve));
});

await checkAsync('Contact form encodes safely, preserves entries on failure, and supports a successful retry', async () => {
  assert.ok(contactSource, 'Contact route module is unavailable');
  const failure = {};
  failure.promise = new Promise((resolve, reject) => { failure.resolve = resolve; failure.reject = reject; });
  const success = {};
  success.promise = new Promise((resolve, reject) => { success.resolve = resolve; success.reject = reject; });
  const runtime = runContactModule({ fetchQueue: [failure.promise, success.promise] });
  const values = {
    'form-name': 'contact',
    'bot-field': '',
    name: 'Ada Lovelace',
    email: 'ada+owner@example.com',
    company: 'Analytical & Co.',
    message: 'Route this: growth + clarity?'
  };
  for (const [name, value] of Object.entries(values)) runtime.form.fields.get(name).value = value;

  const submit = runtime.form.submitEvent();
  assert.equal(submit.defaultPrevented, true);
  assert.equal(runtime.fetchCalls.length, 1);
  assert.equal(runtime.fetchCalls[0].url, '/');
  assert.deepEqual(plain(runtime.fetchCalls[0].init), {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'form-name=contact&bot-field=&name=Ada+Lovelace&email=ada%2Bowner%40example.com&company=Analytical+%26+Co.&message=Route+this%3A+growth+%2B+clarity%3F'
  });
  failure.resolve({ ok: false, status: 500 });
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(Object.fromEntries([...runtime.form.fields].map(([name, field]) => [name, field.value])), values);
  assert.equal(runtime.form.hidden, false);
  assert.equal(runtime.form.getAttribute('aria-busy'), 'false');
  assert.equal(runtime.form.button.disabled, false);
  assert.equal(runtime.form.button.textContent, 'Send the message');
  assert.equal(runtime.form.error.hidden, false);
  assert.equal(runtime.document.activeElement, runtime.form.error);
  assert.equal(runtime.form.error.focusCalls, 1);
  assert.equal(runtime.status.hidden, true);
  assert.equal(contactAnalytics(runtime).length, 0);

  const retry = runtime.form.submitEvent();
  assert.equal(retry.defaultPrevented, true);
  assert.equal(runtime.fetchCalls.length, 2);
  assert.equal(runtime.form.error.hidden, true, 'retry must clear the stale failure alert');
  success.resolve({ ok: true, status: 200 });
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(runtime.form.hidden, true);
  assert.equal(runtime.form.getAttribute('aria-busy'), 'false');
  assert.equal(runtime.status.hidden, false);
  assert.equal(runtime.status.getAttribute('tabindex'), '-1');
  assert.equal(runtime.document.activeElement, runtime.status);
  assert.equal(runtime.status.focusCalls, 1);
  assert.equal(contactAnalytics(runtime).length, 0, 'form lifecycle must not emit experience events');
});

const coreRouteManifests = [
  {
    name: 'Home',
    pathname: '/',
    html: homeHtml,
    moduleSource: homeSource,
    modulePath: '/assets/js/constraint-map.js?v=20260812',
    rootToken: 'data-constraint-map',
    fallbackToken: 'data-constraint-fallback-record=',
    fallbackCount: 5,
    nativePattern: /<button\b[^>]*\btype="button"[^>]*\bdata-constraint-option=/,
    targetSelector: '.nc-instrument__option',
    reducedPattern: /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.nc-instrument \*/,
    eventName: 'constraint_select',
    scripts: ['/assets/js/menu.js?v=20260812', '/assets/js/constraint-map.js?v=20260812', '/assets/js/route-context.js?v=20260812', '/assets/js/enhance.js?v=20260812', '/assets/js/conversion-dock.js?v=20260812', '/assets/js/reveal.js?v=20260812']
  },
  {
    name: 'Work With Nick',
    pathname: '/work-with-nick/',
    html: workHtml,
    moduleSource: workSource,
    modulePath: '/assets/js/decision-field.js?v=20260812',
    rootToken: 'data-work-field',
    fallbackToken: 'data-work-dossier=',
    fallbackCount: 4,
    nativePattern: /<button\b[^>]*\btype="button"[^>]*\bdata-work-path=/,
    targetSelector: '.work-path-control',
    reducedPattern: /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.work-path-control[\s\S]*?transition:\s*none/s,
    eventName: 'work_path_select',
    scripts: ['/assets/js/menu.js?v=20260812', '/assets/js/decision-field.js?v=20260812', '/assets/js/route-context.js?v=20260812', '/assets/js/enhance.js?v=20260812', '/assets/js/conversion-dock.js?v=20260812']
  },
  {
    name: "Owner's Bottleneck",
    pathname: '/owners-bottleneck-score/',
    html: scoreHtml,
    moduleSource: scoreSource,
    modulePath: '/assets/js/operating-map.js?v=20260812',
    rootToken: 'data-operating-map',
    fallbackToken: 'data-operating-fallback-record=',
    fallbackCount: 6,
    nativePattern: /<button\b[^>]*\btype="button"[^>]*\bdata-operating-area=/,
    targetSelector: '.obs-operating-control',
    reducedPattern: /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.obs-operating-control[\s\S]*?transition:\s*none/s,
    eventName: 'operating_area_select',
    scripts: ['/assets/js/menu.js?v=20260812', '/assets/js/reveal.js?v=20260812', '/assets/js/operating-map.js?v=20260812', '/assets/js/route-context.js?v=20260812', '/assets/js/enhance.js?v=20260812', '/assets/js/conversion-dock.js?v=20260812']
  },
  {
    name: 'Contact',
    pathname: '/contact/',
    html: contactHtml,
    moduleSource: contactSource,
    modulePath: '/assets/js/contact-router.js?v=20260812',
    rootToken: 'data-contact-router',
    fallbackToken: 'data-general-inquiry',
    fallbackCount: 1,
    nativePattern: /<a\b[^>]*\bdata-contact-route="business"[^>]*\bhref="\/work-with-nick\/"/,
    targetSelector: '.contact-route',
    reducedPattern: /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.contact-route[\s\S]*?transition:\s*none/s,
    eventName: 'contact_route_select',
    scripts: ['/assets/js/menu.js?v=20260812', '/assets/js/route-context.js?v=20260812', '/assets/js/enhance.js?v=20260812', '/assets/js/conversion-dock.js?v=20260812', '/assets/js/contact-router.js?v=20260812']
  }
];

check('Core route target gates reject 43px and accept 44px at the boundary', () => {
  const actual = coreRouteManifests.map((contract) => {
    const source = contract.name === 'Home' ? instrumentCss : contract.html;
    const declaration = new RegExp(`(${escapeRegex(contract.targetSelector)}\\s*\\{[^}]*?\\bmin-height\\s*:\\s*)\\d+(?:\\.\\d+)?px`, 's');
    assert.match(source, declaration, `${contract.name} boundary probe needs its target declaration`);
    const mutate = (pixels) => source.replace(declaration, (_match, prefix) => `${prefix}${pixels}px`);
    return {
      name: contract.name,
      rejects43: !hasMinimumPixelHeight(mutate(43), contract.targetSelector),
      accepts44: hasMinimumPixelHeight(mutate(44), contract.targetSelector)
    };
  });
  assert.deepEqual(actual, [
    { name: 'Home', rejects43: true, accepts44: true },
    { name: 'Work With Nick', rejects43: true, accepts44: true },
    { name: "Owner's Bottleneck", rejects43: true, accepts44: true },
    { name: 'Contact', rejects43: true, accepts44: true }
  ]);
});

check('Core route manifest joins the exact four roots, modules, fallbacks, scripts, targets, motion branches, and events', () => {
  assert.equal(coreRouteManifests.length, 4);
  for (const contract of coreRouteManifests) {
    assert.equal((contract.html.match(new RegExp(`\\b${contract.rootToken}(?=\\s|=|>)`, 'g')) || []).length, 1, `${contract.name} must expose exactly one route root`);
    assert.equal((contract.html.match(new RegExp(contract.fallbackToken, 'g')) || []).length, contract.fallbackCount, `${contract.name} author fallback is incomplete`);
    assert.equal((contract.html.match(new RegExp(`src="${escapeRegex(contract.modulePath)}"`, 'g')) || []).length, 1, `${contract.name} must load its route module once`);
    assert.deepEqual(extractScriptSources(contract.html), contract.scripts, `${contract.name} script count or order drifted`);
    assert.equal((contract.html.match(/<h1\b/g) || []).length, 1, `${contract.name} must retain exactly one H1`);
    const ids = idsIn(contract.html);
    assert.equal(new Set(ids).size, ids.length, `${contract.name} contains duplicate IDs`);
    assert.match(contract.html, contract.nativePattern, `${contract.name} needs its native authored controls or links`);
    assert.equal(hasMinimumPixelHeight(contract.name === 'Home' ? instrumentCss : contract.html, contract.targetSelector), true, `${contract.name} needs at least 44px target geometry`);
    assert.match(contract.name === 'Home' ? instrumentCss : contract.html, contract.reducedPattern, `${contract.name} needs its reduced-motion contract`);
    assert.ok(contract.moduleSource.includes(`event: '${contract.eventName}'`), `${contract.name} experience event name drifted`);
    assert.match(contract.moduleSource, /new CustomEvent\('nc:experience'/, `${contract.name} must emit through nc:experience`);
    assert.doesNotMatch(contract.moduleSource, /\.innerHTML\s*=|insertAdjacentHTML/, `${contract.name} may not construct authored content as HTML`);
  }
});

check('every internal Core route anchor resolves to a repository document and owning fragment', () => {
  for (const contract of coreRouteManifests) {
    for (const anchor of extractAnchors(contract.html)) {
      if (anchor.href.startsWith('#')) {
        assert.ok(idsIn(contract.html).includes(anchor.href.slice(1)), `${contract.name} fragment ${anchor.href} is missing`);
        continue;
      }
      const destination = new URL(anchor.href, `https://nickcavuoto.com${contract.pathname}`);
      const isInternal = destination.protocol === 'https:' && ['nickcavuoto.com', 'www.nickcavuoto.com'].includes(destination.hostname);
      if (!isInternal) {
        if (/\btarget="_blank"/.test(anchor.attributes)) {
          assert.match(anchor.attributes, /\brel="[^"]*\bnoopener\b[^"]*"/, `${contract.name} new-tab destination must protect its opener`);
        }
        continue;
      }
      const routePath = decodeURIComponent(destination.pathname);
      const relativePath = routePath.endsWith('/') ? `.${routePath}index.html` : `.${routePath}`;
      const destinationUrl = new URL(relativePath, root);
      assert.equal(fs.existsSync(destinationUrl), true, `${contract.name} destination ${destination.pathname} is absent from the repository`);
      if (destination.hash) {
        const destinationHtml = fs.readFileSync(destinationUrl, 'utf8');
        assert.ok(idsIn(destinationHtml).includes(decodeURIComponent(destination.hash.slice(1))), `${contract.name} destination ${destination.pathname}${destination.hash} has no owning fragment`);
      }
    }
  }
});

check('the cross-route journey retains Lens continuity, no-score truthfulness, Contact no-dock policy, and one gate', () => {
  assert.equal((homeHtml.match(/\bdata-sx-lens-open\b/g) || []).length, 2, 'Home must retain both Lens entries');
  assert.equal((workHtml.match(/\bdata-sx-lens-open\b/g) || []).length, 2, 'Work must retain both Lens entries');
  assert.equal((scoreHtml.match(/\bdata-sx-lens-open\b/g) || []).length, 2, 'Bottleneck must retain menu and body Lens entries');
  assert.doesNotMatch(scoreSource, /localStorage|sessionStorage|\b(?:score|scoring|percentage|completion|result|diagnosis)\b|\d+\s*%|\/100/i, 'Bottleneck may not become an assessment or persistence surface');
  assert.doesNotMatch(contactHtml, /\bdata-dock-protect\b|\bdata-sx-dock\b/, 'Contact must remain a permanent no-dock route');
  assert.equal(dockContext.resolveDockConfig('/contact/'), null, 'conversion-dock source of truth must keep Contact ineligible');
  assert.equal((routeGateSource.match(/node\s+scripts\/qa-core-journey\.mjs/g) || []).length, 1, 'qa-routes.sh must invoke the Core gate exactly once');
});

check('the design-system fixture adds exactly one Core section and four composed examples', () => {
  const opening = '<section class="ds-section" aria-label="Core decision journey instruments">';
  assert.equal((fixtureHtml.match(new RegExp(opening, 'g')) || []).length, 1, 'Core fixture section is missing or duplicated');
  const section = extractFixtureCoreSection(fixtureHtml);
  assert.deepEqual(
    [...section.matchAll(/\bdata-ds-core-instrument="([^"]+)"/g)].map((match) => match[1]),
    ['recognition', 'orientation', 'diagnosis', 'routing']
  );
  assert.equal((section.match(/<article\b/g) || []).length, 4, 'Core fixture needs exactly four clearly labeled examples');
  for (const instrument of ['recognition', 'orientation', 'diagnosis', 'routing']) {
    const example = extractFixtureCoreExample(section, instrument);
    assert.ok(example, `${instrument} fixture example is missing`);
    const headingId = example.match(/<h3\b[^>]*\bid="([^"]+)"/)?.[1];
    assert.ok(headingId && example.match(/<article\b[^>]*\baria-labelledby="([^"]+)"/)?.[1] === headingId, `${instrument} needs an authored label`);
  }
  assert.equal((fixtureHtml.match(/data-nc-instrument="talk-selector"/g) || []).length, 1, 'generic Instrument states must remain intact');
});

check('Core fixture examples preserve approved copy, canonical order, truthful states, and real routes', () => {
  const section = extractFixtureCoreSection(fixtureHtml);
  assert.ok(section, 'Core fixture section is missing');
  const recognition = extractFixtureCoreExample(section, 'recognition');
  assert.match(recognition, /<button\b(?=[^>]*\btype="button")(?=[^>]*\bdata-ds-core-option="hiring")(?=[^>]*\baria-pressed="true")[^>]*>/);
  for (const copy of [approvedRecords[0].symptom, ...approvedRecords[0].relationships, approvedRecords[0].leverage, approvedRecords[0].move, 'Relationships', 'Leverage', 'Move', 'Authored fallback']) {
    assert.ok(textOf(recognition).includes(copy), `recognition example omits ${copy}`);
  }

  const orientation = extractFixtureCoreExample(section, 'orientation');
  const orientationOptions = [...orientation.matchAll(/<button\b([^>]*\bdata-ds-core-option="([^"]+)"[^>]*)>([\s\S]*?)<\/button>/g)];
  assert.deepEqual(orientationOptions.map((option) => option[2]), ['emergency', 'advisory', 'fractional', 'shoulder']);
  assert.deepEqual(orientationOptions.map((option) => textOf(option[3]).replace(/\s+(?:Selected|Available)$/, '')), ['Emergency', 'Advisory', 'Fractional', 'Shoulder']);
  assert.equal(orientationOptions.filter((option) => /\baria-pressed="true"/.test(option[1])).length, 1);
  assert.ok(textOf(orientation).includes('No path selected'));
  assert.ok(textOf(orientation).includes('Choose a path above to bring its complete Situation, Ownership, Horizon, and Outcome into focus. Every route remains available in the summaries.'));
  assert.ok(textOf(orientation).includes('The Emergency Room'));
  assert.ok(textOf(orientation).includes('Bring the problem. Leave with the move.'));
  assert.match(textOf(orientation), /Neutral[\s\S]*Selected/);

  const diagnosis = extractFixtureCoreExample(section, 'diagnosis');
  const diagnosisOptions = [...diagnosis.matchAll(/<button\b([^>]*\bdata-ds-core-option="([^"]+)"[^>]*)>([\s\S]*?)<\/button>/g)];
  assert.deepEqual(diagnosisOptions.map((option) => option[2]), approvedOperatingAreas.map((area) => area.id));
  assert.deepEqual(diagnosisOptions.map((option) => textOf(option[3]).replace(/\s+(?:Selected|Related|Available)$/, '')), approvedOperatingAreas.map((area) => area.name));
  assert.deepEqual(diagnosisOptions.filter((option) => /data-ds-core-state="selected"/.test(option[1])).map((option) => option[2]), ['direction']);
  assert.deepEqual(diagnosisOptions.filter((option) => /data-ds-core-state="related"/.test(option[1])).map((option) => option[2]), ['demand', 'decisions']);
  assert.ok(textOf(diagnosis).includes(approvedOperatingAreas[0].question));
  assert.doesNotMatch(textOf(diagnosis), /\b(?:score|result|progress|diagnosis|percentage)\b|\d+\s*%|\/100/i);

  const routing = extractFixtureCoreExample(section, 'routing');
  const routingAnchors = [...routing.matchAll(/<a\b([^>]*\bdata-ds-core-route="([^"]+)"[^>]*)>([\s\S]*?)<\/a>/g)];
  assert.deepEqual(routingAnchors.map((anchor) => anchor[2]), approvedContactRoutes.map((route) => route.id));
  assert.deepEqual(routingAnchors.map((anchor) => textOf(anchor[3]).replace(/\s+(?:Suggested route|Selected route|Available)$/, '')), approvedContactRoutes.map((route) => route.label));
  assert.deepEqual(routingAnchors.map((anchor) => anchor[1].match(/\bhref="([^"]+)"/)?.[1]), ['/work-with-nick/', '/fractional-executive-inquiry/', '/speaking-inquiry/', '/media-inquiries/', '/second-to-none/', '/contact/#general-inquiry']);
  assert.equal((textOf(routing).match(/Suggested route/g) || []).length, 1);
  assert.deepEqual(routingAnchors.filter((anchor) => /data-ds-core-state="suggested"/.test(anchor[1])).map((anchor) => anchor[2]), ['business']);
  assert.deepEqual(routingAnchors.filter((anchor) => /data-ds-core-state="selected"/.test(anchor[1])).map((anchor) => anchor[2]), ['general']);

  for (const button of section.match(/<button\b[^>]*>/g) || []) assert.match(button, /\btype="button"/);
});

check('Core fixture remains noindex, script-free, runtime-hook-free, local, tokenized, and ID-unique', () => {
  const section = extractFixtureCoreSection(fixtureHtml);
  const styles = extractFixtureCoreStyles(fixtureHtml);
  assert.ok(section, 'Core fixture section is missing');
  assert.ok(styles, 'fixture-local Core styles are missing');
  assert.match(fixtureHtml, /<meta name="robots" content="noindex, nofollow">/);
  assert.equal((fixtureHtml.match(/<script\b/g) || []).length, 0, 'design-system fixture must remain script-free');
  assert.deepEqual([...fixtureHtml.matchAll(/<link\b(?=[^>]*\brel="stylesheet")(?=[^>]*\bhref="([^"]+)")[^>]*>/g)].map((match) => match[1]), ['/assets/css/fonts.css?v=20260812', '/assets/css/foundations.css?v=20260812', '/assets/css/section-patterns.css?v=20260812', '/assets/css/instruments.css?v=20260812', '/assets/css/utility.css?v=20260812']);
  const dataNames = [...section.matchAll(/\b(data-[a-z0-9-]+)(?:=|\s|>)/g)].map((match) => match[1]);
  assert.ok(dataNames.length > 0 && dataNames.every((name) => name.startsWith('data-ds-')), 'Core examples may use only data-ds-* documentation hooks');
  assert.doesNotMatch(section, /data-(?:constraint|work|operating|contact|sx|dock|menu|quick-nav)-|innerHTML|<script\b/i);
  assert.doesNotMatch(styles, /position\s*:\s*(?:fixed|sticky)|\bz-index\s*:|backdrop-filter|\btransition(?:-[a-z]+)?\s*:|\banimation(?:-[a-z]+)?\s*:|@keyframes|#[0-9a-f]{3,8}|(?:^|[;{])\s*width\s*:\s*\d+(?:\.\d+)?px/im);
  assert.doesNotMatch(section, /#[0-9a-f]{3,8}|\bautoplay\b/i);
  assert.match(styles, /\.ds-core-choice[\s\S]*?min-height:\s*44px/);
  assert.match(styles, /\.ds-core-route[\s\S]*?min-height:\s*44px/);
  assert.match(styles, /data-ds-core-state="selected"[^}]*border-width:\s*2px/s);
  assert.match(styles, /data-ds-core-state="related"[^}]*border-style:\s*dashed/s);
  assert.match(styles, /data-ds-core-state="suggested"[^}]*border-top-width:\s*3px/s);
  const fixtureIds = idsIn(fixtureHtml);
  assert.equal(new Set(fixtureIds).size, fixtureIds.length, 'design-system fixture contains duplicate IDs');
});

check('Core fixture layout uses intrinsic grids and narrow single-column fallbacks without overflow-prone widths', () => {
  const section = extractFixtureCoreSection(fixtureHtml);
  const styles = extractFixtureCoreStyles(fixtureHtml);
  assert.ok(section && styles, 'Core fixture section and local styles are required');
  assert.match(styles, /\.ds-core-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
  assert.match(styles, /@media \(max-width:\s*48rem\)[\s\S]*?\.ds-core-grid\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/s);
  assert.match(styles, /@media \(max-width:\s*30rem\)[\s\S]*?\.ds-core-options\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/s);
  assert.match(styles, /\.ds-core-example\s*\{[^}]*min-width:\s*0/s);
  assert.match(styles, /\.ds-core-(?:choice|route)[^}]*overflow-wrap:\s*anywhere/s);
  assert.doesNotMatch(styles, /(?:^|[;{])\s*(?:min-)?width\s*:\s*\d+(?:\.\d+)?px|white-space\s*:\s*nowrap/im);
});

if (failures.length) {
  console.error(`Core decision journey QA failed (${failures.length} contract${failures.length === 1 ? '' : 's'}).`);
  process.exitCode = 1;
} else {
  console.log('Core decision journey QA passed.');
}
