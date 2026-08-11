import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const homeHtml = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const homeModuleUrl = new URL('../assets/js/constraint-map.js', import.meta.url);
const homeSource = fs.existsSync(homeModuleUrl) ? fs.readFileSync(homeModuleUrl, 'utf8') : '';
const instrumentCss = fs.readFileSync(new URL('../assets/css/instruments.css', import.meta.url), 'utf8');
const dockSource = fs.readFileSync(new URL('../assets/js/conversion-dock.js', import.meta.url), 'utf8');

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
const dockEngineSource = dockSource.match(/\/\* CONVERSION_DOCK_ENGINE_START \*\/([\s\S]*?)\/\* CONVERSION_DOCK_ENGINE_END \*\//)?.[1] || '';
let engineContext = null;
if (engineSource && domSource) {
  engineContext = vm.createContext({});
  vm.runInContext(`${engineSource}\n${domSource}`, engineContext);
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

if (failures.length) {
  console.error(`Core decision journey QA failed (${failures.length} contract${failures.length === 1 ? '' : 's'}).`);
  process.exitCode = 1;
} else {
  console.log('Core decision journey QA passed.');
}
