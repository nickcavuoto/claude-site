import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const homeHtml = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const homeModuleUrl = new URL('../assets/js/constraint-map.js', import.meta.url);
const homeSource = fs.existsSync(homeModuleUrl) ? fs.readFileSync(homeModuleUrl, 'utf8') : '';
const instrumentCss = fs.readFileSync(new URL('../assets/css/instruments.css', import.meta.url), 'utf8');
const dockSource = fs.readFileSync(new URL('../assets/js/conversion-dock.js', import.meta.url), 'utf8');
const workHtml = fs.readFileSync(new URL('../work-with-nick/index.html', import.meta.url), 'utf8');
const workModuleUrl = new URL('../assets/js/decision-field.js', import.meta.url);
const workSource = fs.existsSync(workModuleUrl) ? fs.readFileSync(workModuleUrl, 'utf8') : '';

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

const engineSource = homeSource.match(/\/\* HOME_CONSTRAINT_ENGINE_START \*\/([\s\S]*?)\/\* HOME_CONSTRAINT_ENGINE_END \*\//)?.[1] || '';
const domSource = homeSource.match(/\/\* HOME_CONSTRAINT_DOM_START \*\/([\s\S]*?)\/\* HOME_CONSTRAINT_DOM_END \*\//)?.[1] || '';
const workEngineSource = workSource.match(/\/\* WORK_PATH_ENGINE_START \*\/([\s\S]*?)\/\* WORK_PATH_ENGINE_END \*\//)?.[1] || '';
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
  for (const contract of ['nc-route-map', 'nc-comparison', 'nc-ledger', 'nc-pause']) assert.ok(homeHtml.includes(contract), `Home is missing ${contract}`);
  assert.equal((homeHtml.match(/\bdata-sx-lens-open\b/g) || []).length, 2, 'Home must retain its two Strategic Lens entry points');
  assert.equal((homeHtml.match(/src="\/assets\/js\/constraint-map\.js"/g) || []).length, 1, 'Home must load constraint-map.js exactly once');
  const pause = homeHtml.match(/<section\b[^>]*\bclass="[^"]*nc-pause[^"]*"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
  assert.ok(pause, 'Give something back must be the quiet nc-pause section');
  assert.doesNotMatch(pause, /<(?:a|button|input|select|textarea)\b/);
  assert.match(pause, /\bdata-dock-protect\b/, 'the quiet pause must suppress the conversion dock');
  const workComparison = homeHtml.match(/<div\b[^>]*\bclass="[^"]*nc-home-work-comparison[^"]*"[^>]*>/)?.[0] || '';
  assert.match(workComparison, /\bdata-dock-protect\b/, 'the Home work ledger must suppress the conversion dock');
  assert.equal((homeHtml.match(/\bdata-dock-protect\b/g) || []).length, 3, 'Home must protect only the constraint map, work ledger, and quiet pause');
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
  assert.equal((workHtml.match(/src="\/assets\/js\/decision-field\.js"/g) || []).length, 1, 'Work With Nick must load decision-field.js exactly once');
  assert.match(workHtml, /src="\/assets\/js\/decision-field\.js" defer><\/script>\s*<script src="\/assets\/js\/route-context\.js" defer><\/script>\s*<script src="\/assets\/js\/enhance\.js" defer><\/script>/, 'route context and enhance must stay adjacent after the route module');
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

if (failures.length) {
  console.error(`Core decision journey QA failed (${failures.length} contract${failures.length === 1 ? '' : 's'}).`);
  process.exitCode = 1;
} else {
  console.log('Core decision journey QA passed.');
}
