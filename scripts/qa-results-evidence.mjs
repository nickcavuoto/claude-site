#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('..', import.meta.url);
const read = (path) => {
  try { return fs.readFileSync(new URL(path, root), 'utf8'); }
  catch { return ''; }
};

const resultsHtml = read('./results/index.html');
const explorerSource = read('./assets/js/results-explorer.js');
const routeGate = read('./scripts/qa-routes.sh');

const CASES = [
  { id: 'west-bay-pools', engagement: 'fractional', stage: 'established', outcomes: ['commercial', 'organizational', 'human'], href: '/results/west-bay-pools/' },
  { id: 'bmi-imaging', engagement: 'fractional', stage: 'established', outcomes: ['commercial', 'organizational', 'human'], href: '/results/bmi-imaging/' },
  { id: 'abundant-mines', engagement: 'fractional', stage: 'startup', outcomes: ['commercial', 'organizational', 'human'], href: '/results/abundant-mines/' },
  { id: 'glass-therapy', engagement: 'advisory', stage: 'established', outcomes: ['commercial', 'organizational', 'human'], href: '/results/glass-therapy/' },
  { id: 'honey-rock', engagement: 'advisory', stage: 'established', outcomes: ['commercial', 'organizational', 'human'], href: '/results/honey-rock/' },
  { id: 'lord-studio', engagement: 'advisory', stage: 'established', outcomes: ['commercial', 'organizational', 'human'], href: '/results/lord-studio/' },
  { id: 'paychex', engagement: 'historical', stage: 'enterprise', outcomes: ['commercial', 'organizational'], href: '/results/paychex/' }
];

const FILTERS = [
  ['engagement', 'fractional', 'Fractional executive work'],
  ['engagement', 'advisory', 'Private advisory'],
  ['engagement', 'historical', 'Historical work'],
  ['stage', 'startup', 'Startup'],
  ['stage', 'established', 'Established company'],
  ['stage', 'enterprise', 'Enterprise'],
  ['outcome', 'commercial', 'Commercial'],
  ['outcome', 'organizational', 'Organizational'],
  ['outcome', 'human', 'Human']
];

function normalizeHtmlText(input) {
  const named = {
    amp: '&', apos: "'", quot: '"', nbsp: ' ', rsquo: '’', lsquo: '‘',
    rdquo: '”', ldquo: '“', middot: '·', rarr: '→', ndash: '–'
  };
  return String(input)
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x([0-9a-f]+);|&#([0-9]+);|&([a-z]+);/gi, (match, hex, dec, name) => {
      if (hex) return String.fromCodePoint(Number.parseInt(hex, 16));
      if (dec) return String.fromCodePoint(Number.parseInt(dec, 10));
      const key = name.toLowerCase();
      return Object.prototype.hasOwnProperty.call(named, key) ? named[key] : match;
    })
    .replace(/\s+/g, ' ')
    .trim();
}

function occurrenceCount(haystack, needle) {
  let count = 0;
  let offset = 0;
  while ((offset = haystack.indexOf(needle, offset)) !== -1) {
    count += 1;
    offset += needle.length;
  }
  return count;
}

function attributes(tag) {
  const attrs = {};
  for (const match of tag.matchAll(/([:\w-]+)(?:="([^"]*)")?/g)) {
    attrs[match[1]] = match[2] ?? '';
  }
  return attrs;
}

function recordTags(html = resultsHtml) {
  return [...html.matchAll(/<a\b(?=[^>]*\bdata-case-record="[^"]+")[^>]*>/g)].map((match) => {
    const attrs = attributes(match[0]);
    return {
      'data-case-record': attrs['data-case-record'],
      'data-engagement': attrs['data-engagement'],
      'data-stage': attrs['data-stage'],
      'data-outcomes': attrs['data-outcomes'],
      href: attrs.href
    };
  });
}

function filterTags(html = resultsHtml) {
  return [...html.matchAll(/<button\b(?=[^>]*\bdata-results-filter(?:="[^"]*")?)[^>]*>[\s\S]*?<\/button>/g)].map((match) => ({
    ...attributes(match[0].slice(0, match[0].indexOf('>') + 1)),
    text: normalizeHtmlText(match[0].replace(/<span\b[^>]*class="results-explorer__selected"[^>]*>[\s\S]*?<\/span>/, ''))
  }));
}

function plain(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadEngine() {
  const matches = [...explorerSource.matchAll(/\/\* RESULTS_EXPLORER_ENGINE_START \*\/([\s\S]*?)\/\* RESULTS_EXPLORER_ENGINE_END \*\//g)];
  assert.equal(matches.length, 1, 'expected one Results explorer engine marker pair');
  const context = {};
  vm.runInNewContext(`${matches[0][1]}; this.resultsApi = { filterCases, validateCaseRecords, serializeResultFilters };`, context);
  return context.resultsApi;
}

class FakeElement {
  constructor(attrs = {}, tagName = 'DIV') {
    this.attrs = new Map(Object.entries(attrs));
    this.tagName = tagName;
    this.hidden = false;
    this.textContent = '';
    this.listeners = new Map();
    this.dispatched = [];
    this.parentNode = null;
    this.queryMap = new Map();
  }
  getAttribute(name) { return this.attrs.has(name) ? this.attrs.get(name) : null; }
  hasAttribute(name) { return this.attrs.has(name); }
  setAttribute(name, value) {
    if (this.throwReady && name === 'data-results-enhanced') throw new Error('ready commit failed');
    this.attrs.set(name, String(value));
  }
  removeAttribute(name) { this.attrs.delete(name); }
  addEventListener(type, listener) {
    const list = this.listeners.get(type) || [];
    list.push(listener);
    this.listeners.set(type, list);
  }
  removeEventListener(type, listener) {
    this.listeners.set(type, (this.listeners.get(type) || []).filter((item) => item !== listener));
  }
  dispatchEvent(event) { this.dispatched.push(event); return true; }
  closest() { return null; }
  querySelectorAll(selector) { return this.queryMap.get(selector) || []; }
}

class FakeButton extends FakeElement {
  constructor(attrs) { super(attrs, 'BUTTON'); }
  closest(selector) {
    if (selector.includes('[data-results-filter]') && this.hasAttribute('data-results-filter')) return this;
    if (selector.includes('[data-results-clear]') && this.hasAttribute('data-results-clear')) return this;
    return null;
  }
}

class FakeList extends FakeElement {
  constructor(records) { super({ id: 'results-case-list', 'data-results-list': '' }, 'DIV'); this.records = records; }
  querySelectorAll(selector) { return selector === '[data-case-record]' ? this.records : []; }
}

class FakeRoot extends FakeElement {
  constructor(parts) { super({ 'data-results-explorer': '', 'aria-labelledby': 'results-explorer-title', 'aria-describedby': 'results-explorer-help' }, 'DIV'); this.parts = parts; }
  querySelectorAll(selector) {
    const map = {
      '[data-results-controls]': [this.parts.controls],
      '[data-results-group]': this.parts.groups,
      '[data-results-filter]': this.parts.buttons,
      '[data-results-clear]': this.parts.clears,
      '[data-results-count]': [this.parts.count],
      '[data-results-list]': [this.parts.list],
      '[data-results-empty]': [this.parts.empty],
      '[data-results-status]': [this.parts.status]
    };
    return map[selector] || [];
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  contains(node) { return this.parts.all.has(node); }
  click(target) { for (const listener of this.listeners.get('click') || []) listener({ target }); }
}

class FakeCustomEvent {
  constructor(type, options = {}) { this.type = type; this.detail = options.detail; }
}

function makeRuntime(options = {}) {
  const records = CASES.map((record) => {
    const node = new FakeElement({
      'data-case-record': record.id,
      'data-engagement': record.engagement,
      'data-stage': record.stage,
      'data-outcomes': record.outcomes.join(' '),
      href: record.href
    }, 'A');
    return node;
  });
  if (options.recordId !== undefined) records[0].attrs.set('data-case-record', options.recordId);
  const controls = new FakeElement({ 'data-results-controls': '', 'data-dock-protect': '' }, 'DIV');
  controls.hidden = true;
  const legends = ['Engagement', 'Company stage', 'Outcome'].map((text) => {
    const legend = new FakeElement({}, 'LEGEND');
    legend.textContent = text;
    return legend;
  });
  const groups = ['engagement', 'stage', 'outcome'].map((group, index) => {
    const fieldset = new FakeElement({ 'data-results-group': group }, 'FIELDSET');
    fieldset.queryMap.set(':scope > legend', [legends[index]]);
    return fieldset;
  });
  const buttons = FILTERS.map(([group, value, label]) => {
    const button = new FakeButton({
      type: 'button', 'data-results-filter': '', 'data-filter-group': group,
      'data-filter-value': value, 'aria-pressed': 'false', 'aria-controls': 'results-case-list'
    });
    button.textContent = `${label} ✓`;
    return button;
  });
  const clears = [new FakeButton({ type: 'button', 'data-results-clear': '' }), new FakeButton({ type: 'button', 'data-results-clear': '' })];
  clears[0].textContent = 'Clear all filters';
  clears[1].textContent = 'Show all case records';
  const count = new FakeElement({ 'data-results-count': '' }, 'P'); count.textContent = '7 case records';
  const list = new FakeList(records); list.attrs.set('data-dock-protect', '');
  const empty = new FakeElement({ 'data-results-empty': '' }, 'DIV'); empty.hidden = true;
  const status = new FakeElement({ 'data-results-status': '', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' }, 'DIV');
  const ledger = new FakeElement({ 'data-results-ledger': '', 'data-dock-protect': '' }, 'DIV');
  const title = new FakeElement({ id: 'results-explorer-title' }, 'H2'); title.textContent = 'Every case record.';
  const help = new FakeElement({ id: 'results-explorer-help' }, 'P'); help.textContent = 'Browse the complete library below.';
  const all = new Set([controls, ...groups, ...buttons, ...clears, count, list, empty, status, ...records]);
  const parts = { controls, groups, legends, buttons, clears, count, list, empty, status, ledger, title, help, records, all };
  const rootNode = new FakeRoot(parts);
  rootNode.throwReady = !!options.throwReady;
  for (const node of all) node.parentNode = rootNode;
  for (const legend of legends) legend.parentNode = groups[legends.indexOf(legend)];
  if (typeof options.mutate === 'function') options.mutate({ ...parts, root: rootNode });
  const windowEvents = [];
  const documentEvents = [];
  const windowTarget = { dispatchEvent(event) { windowEvents.push(event); return true; } };
  const documentTarget = {
    querySelectorAll(selector) {
      if (selector === '[data-results-explorer]') return [rootNode];
      if (selector === '[data-dock-protect]') return [controls, list, ledger];
      if (selector.startsWith('#')) return [title, help].filter((node) => `#${node.getAttribute('id')}` === selector);
      return [];
    },
    dispatchEvent(event) { documentEvents.push(event); return true; }
  };
  const context = { window: windowTarget, document: documentTarget, CustomEvent: FakeCustomEvent };
  windowTarget.window = windowTarget;
  windowTarget.document = documentTarget;
  windowTarget.CustomEvent = FakeCustomEvent;
  vm.runInNewContext(explorerSource, context);
  return { ...parts, root: rootNode, context, windowEvents, documentEvents };
}

const normalizedResults = normalizeHtmlText(resultsHtml);
const supportingFingerprints = [
  '$6K → $60K/mo Colby Faisst · Lincoln, NE Commercial The business grew from roughly $6,000 to $60,000 per month over six months. Organizational Nick helped the owner work through hiring, call volume, spending, and the growing pains created by rapid demand. Human The owner began creating intentional family experiences and a new expectation that the business should tangibly benefit the people closest to him.',
  '$65K → $1.7M Lauren Johnson Former NY Yankees mental performance coach, in about 18 months, including a $100K same-day close. Her clients now include Google, the Department of Defense, Johnson & Johnson, and Bank of America.',
  '$20M → $25.9M Six Month Smiles Dental products company, nine months: a new product launched in 64 global markets, lead generation up 11,900%, advertising costs down 60%.',
  '$30K → $300K/mo ScaleX AI · Chad Burmeister Monthly revenue multiplied 10x for the AI sales company, documented on video.',
  '1 property → $20M Mychele Bisson From a single-family home to a $20M portfolio in four years across seven asset classes, generating $120K a month in gross revenue.',
  '$20K → $180K/mo Blue Jay · Leon Leinbach Nine times the monthly revenue, in nine months.',
  '$0 → $1.6M Custom Fat Loss · Dr. Matt Boheen Twelve months from a standing start, with social leads going from zero to 80 a day.',
  '$842K in 30 days Viralish · Adley Kinsman Fractional CRO launch campaign for the company behind 1B+ views a month.',
  '17x marketing ROI ANE Inbound traffic up 16,800%, lead generation up 8,400%, and 300+ new recurring revenue streams at under 6.5% churn.'
];

const areaFingerprints = [
  'Revenue & profit Record months, year-over-year growth, new recurring revenue, better offer economics.',
  'Team & operations Owner leaving delivery, knowledge extracted from the owner’s head, faster implementation.',
  'Leadership & decisions Faster high-stakes decisions, clearer priorities, greater executive alignment.',
  'Life & capacity Family experiences paid in cash, protected time, more presence at home.'
];

const themeFingerprints = [
  'They see what they could not see Every engagement starts with diagnosis, not tactics. It is hard to see the label when you are in the jar, and the visible problem is rarely the whole problem. “Honestly, you’re just finally helping us see the big picture and prioritize the high-value actions and next steps.” Christine, Executive, Abundant Mines',
  'Records stop being spikes One record month is luck. When the system is right, records become a cadence: four consecutive at Abundant Mines, a record streak at Glass Therapy, the biggest year in West Bay’s history, 150% of quota at BMI. “We had never done a $30,000 month before we started, and we just crossed our third month in a row doing over 30.” Colby Faisst, Owner, Sierra Window Cleaning',
  'Speed becomes normal Month-long implementations land in days: an AI sales layer in seven days instead of a month, 40-page RFPs in a week, proposals in three days instead of thirty. “You absolutely crushed getting Charlie implemented at lightning speed... it created a blueprint and a vision of what’s possible.” Beau Turner, CEO, Abundant Mines',
  'The weight comes off The deliverable underneath every system is relief: leadership stops carrying the uncertainty alone and gets to work on higher-order problems. “I’m super pumped, man. To have both of you on my side and behind me is incredibly comforting.” Dave Scribani, CEO, Glass Therapy & Sublimity Advertising',
  'The business survives the owner’s absence Systems are built to outlive any one person: a $2M+ book of business transferred in 48 hours, salesperson-agnostic follow-up, teams running crises, and vacations, without the owner. “Now that that’s a well-oiled machine and Brian’s caught up, we should start tackling the creatives.” Jonathon Dunford, Owner, West Bay Pools',
  'Learning compounds Clients do not just get outcomes, they get the operating knowledge: frameworks that become their own tools, CEOs shipping their own system upgrades. “This is awesome today. Thank you, man... I’m feeling much more confident than the first couple.” Will Whitney, President & CEO, BMI Imaging Systems',
  'Trust goes all the way The relationship outgrows the vendor category: full strategic trust on direction, referrals made unprompted, and prior failed investments reframed as the price of finding the right partner. “I trust your judgment and your honesty. I value that very practical approach from you more than you know.” Jim Detrick, Sr. Account Executive, BMI Imaging Systems',
  'The life gets bigger with the business The point was never just revenue: a two-week family vacation paid in cash, a first vacation since founding, a record year in the same season a first baby arrived. “I’m going out of town July 5th through the 12th for the first time since I’ve started this business.” Trey Pruitt, Founder, Honey Rock Media'
];

const ledgerFingerprints = [
  'Case West Bay Pools Starting state $2.2M Ending state $3.5M Period 90 days after the new team landed; engagement May 2025 – ongoing Engagement Fractional Executive Source Company dashboards and CRM records, shared with permission. Context Team and market context contributed.',
  'Case Abundant Mines Starting state $282K monthly revenue reported Ending state $1.29M monthly revenue across four consecutive company-record months Period 2025 · four months Engagement Fractional CMO Source Company revenue dashboard, shared with permission. Context Reported figures; team, market, and product contributed.',
  'Case Glass Therapy & Sublimity Starting state Entire prior-year Sublimity revenue (1.0x comparison baseline) Ending state 5.1x that entire prior-year revenue Period 2025 – 2026 engagement; six months for the 5.1x comparison Engagement Private 1:1 Advisory Source Client revenue dashboards, shared with permission. Context Periods stated per figure.'
];

const heroFingerprint = 'Results The work should change more than the conversation. It should change the number. The team. The owner’s capacity. The decisions the company can make next. These are named, dated case records, with sources and periods stated. Find the right way to work together Go to the cases';
const featuredFingerprints = [
  'Fractional Executive May 2025 – ongoing West Bay Pools Context & constraint An owner-led pool builder with real demand and deals quietly dying in the CRM: $1.7M of proposal, render, and contract-stage value sitting untouched. What Nick owned Hiring and building the new sales team, then the system around it: CRM discipline, nurture, offer, advertising, and an AI accountability layer grounded in real phone data. Commercial $2.2M became $3.5M in 90 days after the new team landed, the biggest year in company history; 2026 tracking toward the 40–45 pool target. Organizational A sales system the team runs; management sees the pipeline instead of guessing at it. Human $400K owner profit in the record year, in the same season the owner’s first baby arrived. Company dashboards and CRM records, shared with permission; team and market context contributed. ↳ Read the full case',
  'Fractional CMO 2025 · four months Abundant Mines Context & constraint A founder-led startup mid-capital-raise with nine-figure ambition: growth activity everywhere, and no one owning demand. What Nick owned The growth seat: sequencing, CRM and lead qualification, the AI sales layer, demand generation, and hands-on implementation. Commercial Monthly revenue reported at $282K became $1.29M across four consecutive company-record months; $3.18M associated with $144K in ad spend. Organizational Two sales reps broke personal records; the biggest deal in company history closed. Human Leadership’s words: the work took “the weight of uncertainty” off their shoulders. Company revenue dashboard, shared with permission; reported figures; team, market, and product contributed. ↳ Read the full case',
  'Private 1:1 Advisory 2025 – 2026 Glass Therapy & Sublimity Context & constraint A real company with employees and revenue, and every phone call, quote, and crisis still routing through the owner, while his second business sat dormant. What Nick owned Advisory beside the owner: moving phones and hiring off his plate, elevating an operations manager, re-pricing the dormant second business, protecting his Sabbath. Commercial First-half revenue +46% year over year with a $51,384 all-time record June (+141%); Sublimity did 5.1x its entire prior year in six months. Organizational The team handled a truck accident without calling him. Deliberately untested no longer. Human A $5,000 family vacation paid in cash, “and it didn’t feel like losing money.” Client revenue dashboards, shared with permission; periods stated per figure. ↳ Read the full case'
];

const categories = [];
function category(name, run) { categories.push({ name, run }); }

category('Results module is route-scoped and loaded once', () => {
  assert.ok(explorerSource.length > 0, 'results-explorer.js is missing');
  assert.match(explorerSource, /^\(function \(\) \{\n  'use strict';/);
  assert.equal((resultsHtml.match(/\/assets\/js\/results-explorer\.js/g) || []).length, 1);
});

category('Results engine exposes one pure marker contract', () => {
  const api = loadEngine();
  assert.equal(typeof api.filterCases, 'function');
  assert.equal(typeof api.validateCaseRecords, 'function');
  assert.equal(typeof api.serializeResultFilters, 'function');
});

category('Results canonical data is exact in source and DOM identity', () => {
  assert.deepEqual(recordTags(), CASES.map((record) => ({
    'data-case-record': record.id,
    'data-engagement': record.engagement,
    'data-stage': record.stage,
    'data-outcomes': record.outcomes.join(' '),
    href: record.href
  })));
  for (const record of CASES) assert.ok(explorerSource.includes(`id: '${record.id}'`), `missing ${record.id} in module`);
});

category('Results explorer has one labelled semantic fallback root', () => {
  assert.equal((resultsHtml.match(/\bdata-results-explorer(?:="")?/g) || []).length, 1);
  assert.match(resultsHtml, /data-results-explorer[^>]+aria-labelledby="results-explorer-title"[^>]+aria-describedby="results-explorer-help"/);
  assert.match(resultsHtml, /class="[^"]*nc-instrument__fallback[^"]*"/);
});

category('Results controls are hidden and complete before enhancement', () => {
  const controls = resultsHtml.match(/<div\b[^>]*data-results-controls[^>]*>/)?.[0] || '';
  assert.match(controls, /\bhidden\b/);
  assert.equal((resultsHtml.match(/<fieldset\b[^>]*data-results-group=/g) || []).length, 3);
  assert.deepEqual(filterTags().map((tag) => [tag['data-filter-group'], tag['data-filter-value'], tag.text]), FILTERS);
  assert.equal((resultsHtml.match(/<button\b[^>]*data-results-clear/g) || []).length, 2);
});

category('Results records remain seven ordinary canonical anchors', () => {
  const records = recordTags();
  assert.equal(records.length, 7);
  for (const [index, record] of records.entries()) {
    assert.equal(record['data-case-record'], CASES[index].id);
    assert.equal(record.href, CASES[index].href);
  }
  assert.doesNotMatch(resultsHtml, /data-case-record[^>]*>\s*<(?:button|input|select|textarea)\b/);
});

category('Results fallback and every approved evidence fingerprint are complete', () => {
  for (const fingerprint of [heroFingerprint, ...featuredFingerprints, ...supportingFingerprints, ...areaFingerprints, ...themeFingerprints, ...ledgerFingerprints]) {
    assert.equal(occurrenceCount(normalizedResults, normalizeHtmlText(fingerprint)), 1, `fingerprint count mismatch: ${fingerprint.slice(0, 72)}`);
  }
  assert.equal(occurrenceCount(normalizedResults, 'Across every engagement The businesses are different. What clients experience is not.'), 1);
  assert.match(resultsHtml, /data-results-count[^>]*>\s*7 case records\s*</);
  assert.match(resultsHtml, /data-results-empty[^>]*\bhidden\b/);
  assert.equal((resultsHtml.match(/class="results-ledger__cell"/g) || []).length, 21, 'three ledger rows need seven direct one-pair definition groups');
  assert.doesNotMatch(resultsHtml, /class="results-ledger__cell"[^>]*>\s*<div\b/, 'definition groups cannot contain non-definition wrappers');
  for (const row of resultsHtml.match(/<article\b[^>]*class="results-ledger__row"[\s\S]*?<\/article>/g) || []) {
    const groups = row.match(/<div\b[^>]*class="results-ledger__cell"[^>]*>[\s\S]*?<\/div>/g) || [];
    assert.equal(groups.length, 7, 'each ledger row needs seven direct definition groups');
    for (const group of groups) {
      assert.equal((group.match(/<dt\b/g) || []).length, 1, 'each definition group needs one term');
      assert.equal((group.match(/<dd\b/g) || []).length, 1, 'each definition group needs one definition');
      assert.match(group, /^<div\b[^>]*>\s*<dt\b[\s\S]*?<\/dt>\s*<dd\b[\s\S]*?<\/dd>\s*<\/div>$/, 'each definition group must be one dt followed by one dd');
    }
    assert.equal((row.match(/<dt\b/g) || []).length, 7, 'each ledger row needs seven terms');
    assert.equal((row.match(/<dd\b/g) || []).length, 7, 'each ledger row needs seven definitions');
  }
  assert.match(resultsHtml, /id="results-explorer-help">Browse the complete library below\. When enhancement is available, filters can narrow it/);
  const final = resultsHtml.match(/<section\b[^>]*class="[^"]*\bfinal\b[^"]*"[\s\S]*?<\/section>/)?.[0] || '';
  assert.deepEqual([...final.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]), ['/work-with-nick/', '/contact/']);
  assert.doesNotMatch(resultsHtml, /—|&mdash;|&#8212;|<\/?(?:em|i)\b|font-style\s*:\s*italic/i);
});

category('Results validation rejects every malformed record shape', () => {
  const { validateCaseRecords } = loadEngine();
  assert.equal(validateCaseRecords(CASES), true);
  const variants = [
    CASES.slice(0, 6),
    CASES.map((record, index) => index === 1 ? { ...record, id: CASES[0].id } : record),
    CASES.map((record, index) => index === 0 ? { ...record, engagement: 'consulting' } : record),
    [...CASES].reverse(),
    CASES.map((record, index) => index === 0 ? { ...record, href: '/results/wrong/' } : record),
    CASES.map((record, index) => index === 0 ? { ...record, outcomes: ['human', 'commercial', 'organizational'] } : record)
  ];
  for (const variant of variants) assert.equal(validateCaseRecords(variant), false);
});

category('Results single filters return exact stable identities', () => {
  const { filterCases } = loadEngine();
  const expectations = {
    'engagement:fractional': ['west-bay-pools', 'bmi-imaging', 'abundant-mines'],
    'engagement:advisory': ['glass-therapy', 'honey-rock', 'lord-studio'],
    'engagement:historical': ['paychex'],
    'stage:startup': ['abundant-mines'],
    'stage:established': ['west-bay-pools', 'bmi-imaging', 'glass-therapy', 'honey-rock', 'lord-studio'],
    'stage:enterprise': ['paychex'],
    'outcome:commercial': CASES.map(({ id }) => id),
    'outcome:organizational': CASES.map(({ id }) => id),
    'outcome:human': CASES.slice(0, 6).map(({ id }) => id)
  };
  for (const [key, expected] of Object.entries(expectations)) {
    const [group, value] = key.split(':');
    const filters = { engagement: null, stage: null, outcome: null, [group]: value };
    const before = JSON.stringify(CASES);
    const actual = filterCases(CASES, filters);
    assert.deepEqual(plain(actual.map(({ id }) => id)), expected);
    assert.equal(JSON.stringify(CASES), before);
    for (const item of actual) assert.ok(CASES.includes(item));
  }
});

category('Results combined filters use AND and fail closed', () => {
  const { filterCases } = loadEngine();
  const cases = [
    [{ engagement: 'fractional', stage: 'established', outcome: null }, ['west-bay-pools', 'bmi-imaging']],
    [{ engagement: 'advisory', stage: 'established', outcome: 'human' }, ['glass-therapy', 'honey-rock', 'lord-studio']],
    [{ engagement: 'historical', stage: null, outcome: 'human' }, []],
    [{ engagement: null, stage: null, outcome: null }, CASES.map(({ id }) => id)],
    [{ engagement: 'unknown', stage: null, outcome: null }, []]
  ];
  for (const [filters, expected] of cases) assert.deepEqual(plain(filterCases(CASES, filters).map(({ id }) => id)), expected);
  assert.deepEqual(plain(filterCases([{ nope: true }], { engagement: null, stage: null, outcome: null })), []);
});

category('Results serialization is stable and excludes null groups', () => {
  const { serializeResultFilters } = loadEngine();
  assert.equal(serializeResultFilters({ engagement: null, stage: null, outcome: null }), 'all');
  assert.equal(serializeResultFilters({ engagement: 'fractional', stage: 'startup', outcome: 'human' }), 'engagement=fractional&outcome=human&stage=startup');
  assert.equal(serializeResultFilters({ engagement: null, stage: 'enterprise', outcome: 'commercial' }), 'outcome=commercial&stage=enterprise');
  assert.equal(serializeResultFilters({ engagement: 'bad', stage: null, outcome: null }), 'all');
});

category('Results initialization is fail-closed atomic and idempotent', () => {
  const malformed = [
    { recordId: 'West Bay Pools' },
    { mutate: ({ records }) => records[0].attrs.delete('data-case-record') },
    { mutate: ({ records }) => records[0].attrs.set('data-case-record', '') },
    { mutate: ({ records }) => records[0].attrs.set('data-case-record', records[1].getAttribute('data-case-record')) },
    { mutate: ({ records }) => {
      const first = records[0].getAttribute('data-case-record');
      records[0].attrs.set('data-case-record', records[1].getAttribute('data-case-record'));
      records[1].attrs.set('data-case-record', first);
    } },
    { mutate: ({ groups }) => { groups[0].tagName = 'DIV'; } },
    { mutate: ({ legends }) => { legends[0].tagName = 'SPAN'; } },
    { mutate: ({ legends }) => { legends[1].textContent = ''; } },
    { mutate: ({ buttons }) => { buttons[0].tagName = 'A'; } },
    { mutate: ({ buttons }) => { buttons[0].attrs.set('type', 'submit'); } },
    { mutate: ({ buttons }) => { buttons[0].textContent = 'Fractional consulting ✓'; } },
    { mutate: ({ clears }) => { clears[0].attrs.set('type', 'submit'); } },
    { mutate: ({ clears }) => { clears[1].textContent = 'Reset'; } },
    { mutate: ({ status }) => { status.attrs.set('aria-live', 'assertive'); } },
    { mutate: ({ status }) => { status.attrs.delete('aria-atomic'); } },
    { mutate: ({ root }) => { root.attrs.set('aria-labelledby', 'results-explorer-help'); } },
    { mutate: ({ title }) => { title.attrs.set('id', 'results-explorer-help'); } },
    { mutate: ({ help }) => { help.attrs.set('id', 'results-explorer-title'); } }
  ];
  for (const options of malformed) {
    const invalid = makeRuntime(options);
    assert.equal(invalid.controls.hidden, true);
    assert.ok(invalid.records.every((record) => record.hidden === false));
    assert.equal(invalid.root.getAttribute('data-results-enhanced'), null);
    assert.equal(invalid.windowEvents.length, 0);
  }
  const rollback = makeRuntime({ throwReady: true });
  assert.equal(rollback.controls.hidden, true);
  assert.equal(rollback.root.getAttribute('data-results-enhanced'), null);
  assert.equal((rollback.root.listeners.get('click') || []).length, 0);
  assert.ok(rollback.records.every((record) => record.hidden === false));
  const valid = makeRuntime();
  assert.equal(valid.controls.hidden, false);
  assert.equal(valid.root.getAttribute('data-results-enhanced'), 'true');
  assert.equal((valid.root.listeners.get('click') || []).length, 1);
  vm.runInNewContext(explorerSource, valid.context);
  assert.equal((valid.root.listeners.get('click') || []).length, 1);
});

category('Results rendering filters existing anchors and clears in place', () => {
  const runtime = makeRuntime();
  const identities = [...runtime.records];
  runtime.root.click(runtime.buttons.find((button) => button.getAttribute('data-filter-value') === 'fractional'));
  assert.deepEqual(runtime.records.map((record) => record.hidden), [false, false, false, true, true, true, true]);
  assert.equal(runtime.count.textContent, '3 case records');
  assert.equal(runtime.empty.hidden, true);
  runtime.root.click(runtime.buttons.find((button) => button.getAttribute('data-filter-value') === 'enterprise'));
  assert.ok(runtime.records.every((record) => record.hidden));
  assert.equal(runtime.count.textContent, '0 case records');
  assert.equal(runtime.empty.hidden, false);
  runtime.root.click(runtime.clears[1]);
  assert.ok(runtime.records.every((record) => record.hidden === false));
  assert.equal(runtime.count.textContent, '7 case records');
  assert.equal(runtime.empty.hidden, true);
  assert.deepEqual(runtime.records, identities);
  assert.deepEqual(runtime.records.map((record) => record.getAttribute('href')), CASES.map(({ href }) => href));
});

category('Results emits changed-only PII-free events from window', () => {
  const runtime = makeRuntime();
  runtime.root.click(new FakeElement());
  assert.equal(runtime.windowEvents.length, 0);
  const fractional = runtime.buttons.find((button) => button.getAttribute('data-filter-value') === 'fractional');
  const enterprise = runtime.buttons.find((button) => button.getAttribute('data-filter-value') === 'enterprise');
  runtime.root.click(fractional);
  runtime.root.click(enterprise);
  runtime.root.click(runtime.clears[0]);
  runtime.root.click(runtime.clears[0]);
  assert.deepEqual(plain(runtime.windowEvents.map((event) => ({ type: event.type, detail: event.detail }))), [
    { type: 'nc:experience', detail: { event: 'results_filter', route: '/results/', mode: 'results', state: 'matched', action: 'engagement=fractional' } },
    { type: 'nc:experience', detail: { event: 'results_filter', route: '/results/', mode: 'results', state: 'empty', action: 'engagement=fractional&stage=enterprise' } },
    { type: 'nc:experience', detail: { event: 'results_filter', route: '/results/', mode: 'results', state: 'matched', action: 'all' } }
  ]);
  assert.equal(runtime.documentEvents.length, 0);
  assert.equal(runtime.root.dispatched.length, 0);
  assert.ok(runtime.buttons.every((button) => button.dispatched.length === 0));
  assert.deepEqual(Object.keys(runtime.windowEvents[0].detail).sort(), ['action', 'event', 'mode', 'route', 'state']);
});

category('Results module stays synchronous private and navigation-neutral', () => {
  assert.ok(explorerSource.length > 0);
  assert.doesNotMatch(explorerSource, /localStorage|sessionStorage|document\.cookie|URLSearchParams|\blocation\b|\bhistory\b|\bfetch\b|XMLHttpRequest|setTimeout|setInterval|requestAnimationFrame|MutationObserver|IntersectionObserver|ResizeObserver|scrollTo|scrollIntoView|\.focus\s*\(|\.blur\s*\(|preventDefault\s*\(/);
  assert.doesNotMatch(explorerSource, /innerHTML|outerHTML|insertAdjacentHTML|eval\s*\(|new Function/);
});

category('Results controls and feedback expose native accessible semantics', () => {
  const filters = filterTags();
  assert.equal(filters.length, 9);
  assert.ok(filters.every((tag) => tag.type === 'button' && tag['aria-pressed'] === 'false' && tag['aria-controls'] === 'results-case-list'));
  assert.equal((resultsHtml.match(/<div\b[^>]*data-results-status[^>]*role="status"[^>]*aria-live="polite"[^>]*aria-atomic="true"[^>]*>/g) || []).length, 1);
  assert.match(resultsHtml, /\.results-explorer__(?:filter|clear)[^{]*\{[^}]*min-height:\s*44px/s);
  assert.match(resultsHtml, /@media\s*\(max-width:\s*959px\)/);
  assert.match(resultsHtml, /@media\s*\(max-width:\s*679px\)/);
  assert.match(resultsHtml, /@media\s*\(max-width:\s*359px\)/);
  assert.match(resultsHtml, /@media\s*\(max-height:\s*500px\)/);
  assert.equal((resultsHtml.match(/class="fcase__intro"/g) || []).length, 3);
  assert.equal((resultsHtml.match(/class="fcase__body"/g) || []).length, 3);
  assert.match(resultsHtml, /\.fcase\s*\{[^}]*display:\s*grid[^}]*grid-template-columns:\s*repeat\(12,/s);
  assert.match(resultsHtml, /\.fcase__intro\s*\{[^}]*grid-column:\s*span 4/s);
  assert.match(resultsHtml, /\.fcase__body\s*\{[^}]*grid-column:\s*span 8/s);
  assert.match(resultsHtml, /\.results-explorer__layout\s*\{[^}]*grid-template-columns:\s*repeat\(12,/s);
  assert.match(resultsHtml, /\.results-explorer__controls\s*\{[^}]*grid-column:\s*span 4/s);
  assert.match(resultsHtml, /\.results-explorer__content\s*\{[^}]*grid-column:\s*span 8/s);
  assert.match(resultsHtml, /\.results-explorer__record\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1\.15fr\)\s+minmax\(0,\s*\.8fr\)\s+minmax\(0,\s*\.8fr\)\s+minmax\(0,\s*1\.6fr\)/s);
  assert.match(resultsHtml, /\.results-ledger__row dl\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)\s+minmax\(0,\s*\.85fr\)\s+minmax\(0,\s*1\.1fr\)\s+minmax\(0,\s*1\.25fr\)\s+minmax\(0,\s*1\.8fr\)/s);
  assert.match(resultsHtml, /\.results-ledger__cell:nth-child\(4\)\s*\{[^}]*grid-column:\s*4[^}]*grid-row:\s*1/s);
  assert.match(resultsHtml, /\.results-ledger__cell:nth-child\(5\)\s*\{[^}]*grid-column:\s*4[^}]*grid-row:\s*2/s);
  assert.match(resultsHtml, /\.results-ledger__cell:nth-child\(6\)\s*\{[^}]*grid-column:\s*5[^}]*grid-row:\s*1/s);
  assert.match(resultsHtml, /\.results-ledger__cell:nth-child\(7\)\s*\{[^}]*grid-column:\s*5[^}]*grid-row:\s*2/s);
  assert.match(resultsHtml, /\.results-taxonomy\s*\{[^}]*grid-template-columns:\s*repeat\(4,/s);
  assert.match(resultsHtml, /@media\s*\(max-width:\s*959px\)[\s\S]*?\.results-taxonomy\s*\{[^}]*grid-template-columns:\s*repeat\(2,/s);
  assert.match(resultsHtml, /@media\s*\(max-width:\s*679px\)[\s\S]*?\.results-taxonomy\s*\{[^}]*grid-template-columns:\s*1fr/s);
});

category('Results protects exactly three meaningful inner dock zones', () => {
  assert.equal((resultsHtml.match(/\bdata-dock-protect(?:="")?/g) || []).length, 3);
  for (const className of ['results-explorer__controls', 'results-explorer__list', 'results-ledger__body']) {
    assert.match(resultsHtml, new RegExp(`class="[^"]*${className}[^"]*"[^>]*data-dock-protect|data-dock-protect[^>]*class="[^"]*${className}[^"]*"`));
  }
  assert.doesNotMatch(resultsHtml, /<(?:section|main)\b[^>]*data-dock-protect/);
});

category('Results script and full route gate integrate in exact order', () => {
  const scripts = [...resultsHtml.matchAll(/<script\b[^>]*src="([^"]+)"[^>]*defer[^>]*><\/script>/g)].map((match) => match[1]);
  assert.deepEqual(scripts, ['/assets/js/menu.js', '/assets/js/route-context.js', '/assets/js/results-explorer.js', '/assets/js/enhance.js', '/assets/js/conversion-dock.js']);
  assert.equal((routeGate.match(/node scripts\/qa-results-evidence\.mjs \|\| fail=1/g) || []).length, 1);
  const resultAt = routeGate.indexOf('node scripts/qa-results-evidence.mjs || fail=1');
  assert.ok(resultAt > routeGate.indexOf('node scripts/qa-conversion-dock.mjs || fail=1'));
  assert.ok(resultAt < routeGate.indexOf('note "== case-study contract + responsive images =="'));
});

let passed = 0;
const failures = [];
for (const { name, run } of categories) {
  try {
    run();
    passed += 1;
    console.log(`PASS ${name}`);
  } catch (error) {
    failures.push({ name, error });
    console.error(`FAIL ${name}: ${error.message}`);
  }
}

if (failures.length) {
  console.error(`Results evidence contracts: ${passed}/${categories.length} pass; ${failures.length} fail.`);
  process.exit(1);
}

assert.equal(categories.length, 18);
console.log('Results evidence contracts: 18/18 pass.');
