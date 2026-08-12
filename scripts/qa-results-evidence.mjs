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
const caseEvidenceSource = read('./assets/js/case-evidence.js');
const caseStudyCss = read('./assets/css/case-study.css');
const instrumentsCss = read('./assets/css/instruments.css');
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

const CASE_HTML = new Map(CASES.map((record) => [record.id, read(`./results/${record.id}/index.html`)]));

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

function loadCaseEvidenceEngine() {
  const matches = [...caseEvidenceSource.matchAll(/\/\* CASE_EVIDENCE_ENGINE_START \*\/([\s\S]*?)\/\* CASE_EVIDENCE_ENGINE_END \*\//g)];
  assert.equal(matches.length, 1, 'expected one case evidence engine marker pair');
  const context = {};
  vm.runInNewContext(`${matches[0][1]}; this.caseEvidenceApi = { parseEvidenceConfig, selectEvidenceView };`, context);
  return context.caseEvidenceApi;
}

function caseEvidenceConfig(html) {
  const scripts = [...html.matchAll(/<script\b[^>]*class="case-evidence-data"[^>]*type="application\/json"[^>]*data-case-evidence-config[^>]*>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1, 'expected one case evidence config data island');
  return JSON.parse(scripts[0][1]);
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

class EvidenceNode {
  constructor(attrs = {}, tagName = 'DIV') {
    this.attrs = new Map(Object.entries(attrs));
    this.tagName = tagName;
    this.hidden = false;
    this.textContent = '';
    this.listeners = new Map();
    this.queryMap = new Map();
    this.page = null;
  }
  getAttribute(name) { return this.attrs.has(name) ? this.attrs.get(name) : null; }
  hasAttribute(name) { return this.attrs.has(name); }
  setAttribute(name, value) {
    if (this.throwReady && name === 'data-case-evidence-ready') throw new Error('ready commit failed');
    this.attrs.set(name, String(value));
  }
  removeAttribute(name) { this.attrs.delete(name); }
  querySelectorAll(selector) { return this.queryMap.get(selector) || []; }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  addEventListener(type, listener) {
    const listeners = this.listeners.get(type) || [];
    listeners.push(listener);
    this.listeners.set(type, listeners);
  }
  removeEventListener(type, listener) {
    this.listeners.set(type, (this.listeners.get(type) || []).filter((item) => item !== listener));
  }
  closest(selector) {
    if (selector === '.case-page') return this.page;
    if (selector === '[data-evidence-view]' && this.hasAttribute('data-evidence-view')) return this;
    return null;
  }
}

class EvidenceRoot extends EvidenceNode {
  constructor(parts) {
    super({ 'data-case-evidence': '', 'aria-labelledby': 'case-evidence-title-sample' }, 'SECTION');
    this.parts = parts;
  }
  querySelectorAll(selector) {
    const map = {
      'script.case-evidence-data[data-case-evidence-config][type="application/json"]': [this.parts.source],
      '[data-case-evidence-controls]': [this.parts.controls],
      '[data-evidence-view]': this.parts.buttons,
      '[data-case-evidence-stage]': [this.parts.stage],
      '[data-evidence-label]': [this.parts.label],
      '[data-evidence-points]': [this.parts.points],
      '[data-evidence-unit]': [this.parts.unit],
      '[data-evidence-period]': [this.parts.period],
      '[data-evidence-baseline]': [this.parts.baseline],
      '[data-evidence-source]': [this.parts.sourceOutput],
      '[data-evidence-context]': [this.parts.contextOutput],
      '[data-case-evidence-fallback]': [this.parts.fallback],
      '[data-evidence-fallback-view]': this.parts.fallbackViews,
      '[data-case-evidence-status]': [this.parts.status]
    };
    return map[selector] || [];
  }
  contains(node) { return this.parts.all.has(node); }
  click(target) {
    for (const listener of this.listeners.get('click') || []) listener({ target });
  }
}

function sampleEvidenceConfig() {
  return {
    caseId: 'sample',
    views: [
      {
        id: 'revenue', label: 'Revenue record', unit: 'USD annual revenue',
        period: '2024 to 2025', baseline: '$2.2M in 2024', source: 'Company dashboard.',
        context: 'Team and market context contributed.',
        points: [
          { label: '2024', value: 2200000, display: '$2.2M' },
          { label: '2025', value: 3500000, display: '$3.5M' }
        ]
      },
      {
        id: 'capacity', label: 'Capacity record', unit: 'Pools sold or scheduled',
        period: 'Late July 2026', baseline: 'Four pools from the prior full-year count', source: 'CRM records.',
        context: 'Five months remained on the calendar.',
        points: [{ label: 'Current record', value: 31, display: '31 pools' }]
      }
    ]
  };
}

function makeCaseEvidenceRuntime(options = {}) {
  const config = sampleEvidenceConfig();
  if (typeof options.mutateConfig === 'function') options.mutateConfig(config);
  const page = new EvidenceNode({ 'data-case': options.pageCase || 'sample' }, 'MAIN');
  const source = new EvidenceNode({ class: 'case-evidence-data', type: 'application/json', 'data-case-evidence-config': '' }, 'SCRIPT');
  source.textContent = options.badJson ? '{bad json' : JSON.stringify(config);
  const controls = new EvidenceNode({ 'data-case-evidence-controls': '', role: 'group', 'aria-label': 'Choose an evidence view' });
  controls.hidden = true;
  const buttons = (config.views.length > 1 ? config.views : []).map((view, index) => {
    const button = new EvidenceNode({
      type: 'button', 'data-evidence-view': view.id,
      'aria-pressed': index === 0 ? 'true' : 'false',
      'aria-controls': 'case-evidence-readout-sample'
    }, 'BUTTON');
    button.textContent = view.label;
    return button;
  });
  const stage = new EvidenceNode({ id: 'case-evidence-readout-sample', 'data-case-evidence-stage': '', role: 'region', 'aria-labelledby': 'case-evidence-title-sample' });
  stage.hidden = true;
  const label = new EvidenceNode({ 'data-evidence-label': '' }, 'H3');
  const points = new EvidenceNode({ 'data-evidence-points': '' }, 'P');
  const unit = new EvidenceNode({ 'data-evidence-unit': '' }, 'DD');
  const period = new EvidenceNode({ 'data-evidence-period': '' }, 'DD');
  const baseline = new EvidenceNode({ 'data-evidence-baseline': '' }, 'DD');
  const sourceOutput = new EvidenceNode({ 'data-evidence-source': '' }, 'DD');
  const contextOutput = new EvidenceNode({ 'data-evidence-context': '' }, 'DD');
  const fallbackViews = config.views.map((view) => new EvidenceNode({ 'data-evidence-fallback-view': view.id }, 'ARTICLE'));
  const fallback = new EvidenceNode({ 'data-case-evidence-fallback': '', 'data-dock-protect': '' });
  const status = new EvidenceNode({ 'data-case-evidence-status': '', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' });
  const parts = { source, controls, buttons, stage, label, points, unit, period, baseline, sourceOutput, contextOutput, fallbackViews, fallback, status };
  const all = new Set(Object.values(parts).flat());
  parts.all = all;
  const rootNode = new EvidenceRoot(parts);
  rootNode.page = page;
  rootNode.throwReady = !!options.throwReady;
  for (const button of buttons) button.page = page;
  if (typeof options.mutateDom === 'function') options.mutateDom({ ...parts, root: rootNode, page });
  const windowEvents = [];
  const windowTarget = {
    location: { pathname: '/results/sample/' },
    dispatchEvent(event) { windowEvents.push(event); return true; }
  };
  class EvidenceCustomEvent {
    constructor(type, init) { this.type = type; this.detail = init.detail; }
  }
  const documentTarget = { querySelectorAll(selector) { return selector === '[data-case-evidence]' ? [rootNode] : []; } };
  const context = { window: windowTarget, document: documentTarget, CustomEvent: EvidenceCustomEvent };
  windowTarget.window = windowTarget;
  windowTarget.document = documentTarget;
  windowTarget.CustomEvent = EvidenceCustomEvent;
  vm.runInNewContext(caseEvidenceSource, context, { filename: 'assets/js/case-evidence.js' });
  return { ...parts, root: rootNode, page, context, windowEvents };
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
  assert.deepEqual(scripts, ['/assets/js/menu.js?v=20260812', '/assets/js/route-context.js?v=20260812', '/assets/js/results-explorer.js?v=20260812', '/assets/js/enhance.js?v=20260812', '/assets/js/conversion-dock.js?v=20260812']);
  assert.equal((routeGate.match(/node scripts\/qa-results-evidence\.mjs \|\| fail=1/g) || []).length, 1);
  const resultAt = routeGate.indexOf('node scripts/qa-results-evidence.mjs || fail=1');
  assert.ok(resultAt > routeGate.indexOf('node scripts/qa-conversion-dock.mjs || fail=1'));
  assert.ok(resultAt < routeGate.indexOf('note "== case-study contract + responsive images =="'));
});

category('Shared case evidence module exposes one strict pure engine', () => {
  assert.ok(caseEvidenceSource.length > 0, 'case-evidence.js is missing');
  const api = loadCaseEvidenceEngine();
  assert.equal(typeof api.parseEvidenceConfig, 'function');
  assert.equal(typeof api.selectEvidenceView, 'function');
  const config = sampleEvidenceConfig();
  const parsed = api.parseEvidenceConfig(JSON.stringify(config));
  assert.deepEqual(plain(parsed), config);
  assert.equal(api.selectEvidenceView(parsed, 'capacity').source, 'CRM records.');
  assert.equal(api.selectEvidenceView(parsed, 'missing'), null);
});

category('Shared case evidence parser rejects malformed and unsafe complete shapes', () => {
  const { parseEvidenceConfig, selectEvidenceView } = loadCaseEvidenceEngine();
  const invalid = [
    '{bad json',
    'null',
    JSON.stringify({ caseId: 'sample', views: [] }),
    JSON.stringify({ ...sampleEvidenceConfig(), caseId: '<sample>' }),
    JSON.stringify({ ...sampleEvidenceConfig(), views: sampleEvidenceConfig().views.map((view) => ({ ...view, id: 'same' })) }),
    JSON.stringify({ ...sampleEvidenceConfig(), views: sampleEvidenceConfig().views.map((view, index) => index ? view : { ...view, source: '' }) }),
    JSON.stringify({ ...sampleEvidenceConfig(), views: sampleEvidenceConfig().views.map((view, index) => index ? view : { ...view, points: [] }) }),
    JSON.stringify({ ...sampleEvidenceConfig(), views: sampleEvidenceConfig().views.map((view, index) => index ? view : { ...view, points: [{ label: 'Bad', value: null, display: 'Bad' }] }) }),
    JSON.stringify({ ...sampleEvidenceConfig(), views: sampleEvidenceConfig().views.map((view, index) => index ? view : { ...view, points: [{ label: 'Bad', value: 1, display: '' }] }) })
  ];
  for (const raw of invalid) assert.equal(parseEvidenceConfig(raw), null);
  assert.equal(selectEvidenceView({ caseId: 'sample', views: [] }, 'revenue'), null);
  assert.equal(parseEvidenceConfig(JSON.stringify(sampleEvidenceConfig())).views[0].points[0].value, 2200000);
});

category('Every case publishes a valid source-aware evidence config', () => {
  const { parseEvidenceConfig } = loadCaseEvidenceEngine();
  const expectedViews = {
    'west-bay-pools': ['revenue', 'trajectory', 'system', 'agent-day'],
    'bmi-imaging': ['plan-actual', 'quota', 'build-index', 'receipts'],
    'abundant-mines': ['monthly-revenue', 'funnel', 'spend', 'order-size'],
    'glass-therapy': ['yoy', 'cumulative', 'record-month', 'owner-independence'],
    'honey-rock': ['cumulative-sales', 'operating-income', 'savings', 'vacation'],
    'lord-studio': ['positioning'],
    'paychex': ['brand-a', 'brand-b', 'compare']
  };
  for (const record of CASES) {
    const config = caseEvidenceConfig(CASE_HTML.get(record.id));
    assert.deepEqual(config.views.map(({ id }) => id), expectedViews[record.id], `${record.id} evidence views changed`);
    assert.deepEqual(plain(parseEvidenceConfig(JSON.stringify(config))), config, `${record.id} config is invalid`);
    assert.equal(config.caseId, record.id);
    for (const view of config.views) {
      for (const field of ['label', 'unit', 'period', 'baseline', 'source', 'context']) assert.ok(view[field].trim(), `${record.id}/${view.id} missing ${field}`);
      assert.ok(view.points.length > 0, `${record.id}/${view.id} needs evidence points`);
    }
  }
});

category('Every case keeps one complete visible fallback before enhancement', () => {
  for (const record of CASES) {
    const html = CASE_HTML.get(record.id);
    const config = caseEvidenceConfig(html);
    assert.equal((html.match(/class="[^"]*\bcase-evidence-stage\b[^"]*"[^>]*\bdata-case-evidence(?:="")?/g) || []).length, 1, `${record.id} needs one evidence root`);
    assert.equal((html.match(/\bid="evidence"/g) || []).length, 1, `${record.id} needs one canonical evidence anchor`);
    assert.match(html, /<section\b[^>]*\bclass="[^"]*\bcase-evidence-stage\b[^"]*"[^>]*\bid="evidence"[^>]*\bdata-case-evidence(?:="")?/, `${record.id} evidence anchor must belong to the shared stage`);
    assert.equal((html.match(/\bdata-case-evidence-fallback(?:="")?/g) || []).length, 1, `${record.id} needs one fallback`);
    const fallback = html.match(/<div\b[^>]*data-case-evidence-fallback[^>]*>([\s\S]*?)<\/div>\s*<div\b[^>]*data-case-evidence-status/)?.[1] || '';
    assert.doesNotMatch(fallback.slice(0, 220), /\bhidden\b/, `${record.id} fallback must be author-visible`);
    assert.equal((fallback.match(/\bdata-evidence-fallback-view=/g) || []).length, config.views.length, `${record.id} fallback must mirror every view`);
    assert.deepEqual([...fallback.matchAll(/data-evidence-fallback-view="([^"]+)"/g)].map((match) => match[1]), config.views.map(({ id }) => id), `${record.id} fallback order must match config order`);
    for (const view of config.views) {
      const article = fallback.match(new RegExp(`<article\\b[^>]*data-evidence-fallback-view="${view.id}"[^>]*>([\\s\\S]*?)<\\/article>`))?.[1] || '';
      assert.ok(article, `${record.id}/${view.id} fallback is missing`);
      for (const label of ['Unit', 'Period', 'Baseline', 'Source', 'Context']) assert.match(normalizeHtmlText(article), new RegExp(`\\b${label}\\b`));
      for (const point of view.points) assert.ok(normalizeHtmlText(article).includes(normalizeHtmlText(`${point.label} ${point.display}`)), `${record.id}/${view.id} missing ${point.label}`);
    }
    const controls = html.match(/<div\b[^>]*data-case-evidence-controls[^>]*>/)?.[0] || '';
    const stage = html.match(/<div\b[^>]*data-case-evidence-stage[^>]*>/)?.[0] || '';
    assert.match(controls, /\bhidden\b/);
    assert.match(stage, /\bhidden\b/);
    assert.equal((html.match(/<button\b[^>]*data-evidence-view=/g) || []).length, config.views.length > 1 ? config.views.length : 0);
  }
});

category('Shared case evidence initialization is atomic fail-open and idempotent', () => {
  const malformed = [
    { badJson: true },
    { pageCase: 'wrong-case' },
    { mutateConfig: (config) => { config.views[1].id = config.views[0].id; } },
    { mutateDom: ({ buttons }) => { buttons.pop(); } },
    { mutateDom: ({ fallbackViews }) => { fallbackViews.pop(); } },
    { throwReady: true }
  ];
  for (const [index, options] of malformed.entries()) {
    const runtime = makeCaseEvidenceRuntime(options);
    assert.equal(runtime.controls.hidden, true, `malformed ${index} controls`);
    assert.equal(runtime.stage.hidden, true, `malformed ${index} stage`);
    assert.equal(runtime.fallback.hidden, false, `malformed ${index} fallback`);
    assert.equal(runtime.root.getAttribute('data-case-evidence-ready'), null, `malformed ${index} ready`);
    assert.equal((runtime.root.listeners.get('click') || []).length, 0, `malformed ${index} listeners`);
    assert.equal(runtime.windowEvents.length, 0, `malformed ${index} events`);
  }
  const runtime = makeCaseEvidenceRuntime();
  assert.equal(runtime.controls.hidden, false, 'valid controls');
  assert.equal(runtime.stage.hidden, false, 'valid stage');
  assert.equal(runtime.fallback.hidden, true, 'valid fallback');
  assert.equal(runtime.root.getAttribute('data-case-evidence-ready'), 'true');
  assert.equal(runtime.label.textContent, 'Revenue record');
  assert.equal(runtime.points.textContent, '2024: $2.2M · 2025: $3.5M');
  assert.equal(runtime.windowEvents.length, 0, 'initial render must stay silent');
  vm.runInNewContext(caseEvidenceSource, runtime.context);
  assert.equal((runtime.root.listeners.get('click') || []).length, 1);
  const staticRuntime = makeCaseEvidenceRuntime({ mutateConfig: (config) => { config.views = config.views.slice(0, 1); } });
  assert.equal(staticRuntime.controls.hidden, true, 'single-view evidence stays intentionally non-interactive');
  assert.equal(staticRuntime.stage.hidden, false);
  assert.equal(staticRuntime.fallback.hidden, true);
});

category('Shared case evidence selection is changed-only and PII-free', () => {
  const runtime = makeCaseEvidenceRuntime();
  runtime.root.click(runtime.buttons[1]);
  assert.deepEqual(runtime.buttons.map((button) => button.getAttribute('aria-pressed')), ['false', 'true']);
  assert.equal(runtime.label.textContent, 'Capacity record');
  assert.equal(runtime.points.textContent, 'Current record: 31 pools');
  assert.equal(runtime.unit.textContent, 'Pools sold or scheduled');
  assert.equal(runtime.period.textContent, 'Late July 2026');
  assert.equal(runtime.baseline.textContent, 'Four pools from the prior full-year count');
  assert.equal(runtime.sourceOutput.textContent, 'CRM records.');
  assert.equal(runtime.contextOutput.textContent, 'Five months remained on the calendar.');
  assert.equal(runtime.status.textContent, 'Capacity record selected.');
  assert.deepEqual(plain(runtime.windowEvents), [{
    type: 'nc:experience',
    detail: { event: 'case_evidence_view', route: '/results/sample/', mode: 'case', caseId: 'sample', state: 'selected', action: 'capacity' }
  }]);
  runtime.root.click(runtime.buttons[1]);
  runtime.root.click(new EvidenceNode({ 'data-evidence-view': 'outside' }, 'BUTTON'));
  assert.equal(runtime.windowEvents.length, 1);
  assert.deepEqual(Object.keys(runtime.windowEvents[0].detail).sort(), ['action', 'caseId', 'event', 'mode', 'route', 'state']);
});

category('Shared case evidence uses accessible controls and narrow dock protection', () => {
  for (const record of CASES) {
    const html = CASE_HTML.get(record.id);
    assert.doesNotMatch(html, /<\/?sc-for\b/, `${record.id} contains orphaned template markup that can break the rendered container tree`);
    const scripts = [...html.matchAll(/<script\b[^>]*src="([^"]+)"[^>]*defer[^>]*><\/script>/g)].map((match) => match[1]);
    assert.deepEqual(scripts, ['/assets/js/menu.js?v=20260812', '/assets/js/case-widgets.js?v=20260812', '/assets/js/case-evidence.js?v=20260812', '/assets/js/route-context.js?v=20260812', '/assets/js/enhance.js?v=20260812', '/assets/js/conversion-dock.js?v=20260812']);
    assert.match(html, /data-case-evidence-controls[^>]*role="group"[^>]*aria-label="Choose an evidence view"/);
    assert.match(html, /data-case-evidence-stage[^>]*role="region"/);
    assert.match(html, /data-case-evidence-status[^>]*role="status"[^>]*aria-live="polite"[^>]*aria-atomic="true"/);
    assert.doesNotMatch(html, /<section\b[^>]*data-case-evidence[^>]*data-dock-protect|<section\b[^>]*data-dock-protect[^>]*data-case-evidence/);
    for (const className of ['case-evidence-controls', 'case-evidence-stage__readout', 'case-evidence-fallback']) {
      assert.match(html, new RegExp(`class="[^"]*${className}[^"]*"[^>]*data-dock-protect|data-dock-protect[^>]*class="[^"]*${className}[^"]*"`));
    }
    if (record.id === 'lord-studio') {
      assert.match(html, /<section class="case-evidence-stage nc-instrument"[^>]*data-case-evidence-static/, 'the single-record Austin Lord evidence surface must identify its static composition');
      assert.match(html, /This record keeps its unit, period, baseline, source, and context attached to the claim\./);
      assert.doesNotMatch(html, /Choose a view when controls are available/, 'single-record evidence must not instruct visitors to use nonexistent controls');
    } else {
      assert.match(html, /Select an evidence view\. Every record keeps its unit, period, baseline, source, and context attached\./);
    }
  }
  assert.match(instrumentsCss, /\.nc-instrument__option[^}]*min-height:\s*44px/s);
  assert.match(caseStudyCss, /\.case-evidence-stage,\s*\.case-evidence\s*\{[^}]*width:\s*min\(100%,\s*1240px\)[^}]*margin-inline:\s*auto/s, 'case evidence needs a readable shared desktop measure');
  assert.match(caseStudyCss, /\.case-evidence-stage\s*\{[^}]*display:\s*grid[^}]*grid-template-columns:\s*minmax\(0,\s*\.72fr\)\s+minmax\(220px,\s*\.62fr\)\s+minmax\(0,\s*1\.28fr\)/s, 'desktop evidence must use one compact title, controls, and readout grid');
  assert.match(caseStudyCss, /\.case-evidence-stage__header,\s*\.case-evidence-stage__layout\s*\{[^}]*display:\s*contents/s, 'evidence wrappers must participate in the compact desktop grid');
  assert.match(caseStudyCss, /\.case-evidence-stage__readout\s*\{[^}]*grid-column:\s*3[^}]*grid-row:\s*1\s*\/\s*span\s*2/s, 'the readout must align with the title and controls instead of starting beneath them');
  assert.match(caseStudyCss, /\.case-evidence-stage\[data-case-evidence-static\]\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*\.82fr\)\s+minmax\(0,\s*1\.18fr\)/s, 'single-record evidence must use a compact two-column composition');
  assert.match(caseStudyCss, /\.case-evidence-stage\[data-case-evidence-static\]\s+\.case-evidence-stage__header\s*\{[^}]*display:\s*block[^}]*grid-column:\s*1[^}]*grid-row:\s*1/s, 'single-record explanation must remain directly beneath its heading');
  assert.match(caseStudyCss, /@media\s*\(max-width:\s*760px\)[\s\S]*?\.case-evidence-stage\s*\{[^}]*display:\s*block/s, 'mobile evidence must return to a natural content stack');
  assert.match(caseStudyCss, /@media\s*\(max-width:\s*760px\)[\s\S]*?\.case-evidence-stage__header\s*>\s*div,[\s\S]*?\.case-evidence-stage__readout\s*\{[^}]*grid-column:\s*1[^}]*grid-row:\s*auto/s, 'mobile evidence children must clear every desktop grid coordinate');
  assert.match(caseStudyCss, /\.case-evidence-stage \[hidden\]\s*\{[^}]*display:\s*none\s*!important/s, 'enhanced evidence must not reveal hidden fallback or readout surfaces');
  assert.match(`${caseStudyCss}\n${instrumentsCss}`, /prefers-reduced-motion:\s*reduce/);
});

category('Shared case evidence runtime stays synchronous safe and navigation-neutral', () => {
  assert.doesNotMatch(caseEvidenceSource, /localStorage|sessionStorage|document\.cookie|\bfetch\b|XMLHttpRequest|setTimeout|setInterval|requestAnimationFrame|MutationObserver|IntersectionObserver|ResizeObserver|scrollTo|scrollIntoView|\.focus\s*\(|\.blur\s*\(|preventDefault\s*\(/);
  assert.doesNotMatch(caseEvidenceSource, /innerHTML|outerHTML|insertAdjacentHTML|eval\s*\(|new Function/);
  assert.match(caseEvidenceSource, /window\.dispatchEvent\(new CustomEvent\('nc:experience'/);
});

category('West Bay coordinates revenue trajectory system and agent-day evidence', () => {
  const html = CASE_HTML.get('west-bay-pools');
  const config = caseEvidenceConfig(html);
  assert.deepEqual(config.views.map(({ id }) => id), ['revenue', 'trajectory', 'system', 'agent-day']);
  for (const token of ['Revenue operating system', 'data-accordion', 'data-agents']) assert.match(html, new RegExp(token));
});

category('BMI separates plan quota build-index and receipt evidence', () => {
  const html = CASE_HTML.get('bmi-imaging');
  const config = caseEvidenceConfig(html);
  assert.deepEqual(config.views.map(({ id }) => id), ['plan-actual', 'quota', 'build-index', 'receipts']);
  for (const token of ['Plan', 'Actual', 'Quota', 'Month 8 of 12']) assert.match(html, new RegExp(token));
});

category('Abundant Mines connects the truthful four-month trajectory', () => {
  const html = CASE_HTML.get('abundant-mines');
  const config = caseEvidenceConfig(html);
  assert.deepEqual(config.views.map(({ id }) => id), ['monthly-revenue', 'funnel', 'spend', 'order-size']);
  for (const token of ['Four months', 'Team and market context']) assert.match(html, new RegExp(token));
});

category('Glass Therapy connects commercial movement and owner independence', () => {
  const html = CASE_HTML.get('glass-therapy');
  const config = caseEvidenceConfig(html);
  assert.deepEqual(config.views.map(({ id }) => id), ['yoy', 'cumulative', 'record-month', 'owner-independence']);
  for (const token of ['truck', '5.1x', 'Sabbath']) assert.match(html.toLowerCase(), new RegExp(token.toLowerCase()));
});

category('Honey Rock gives commercial and human evidence equal weight', () => {
  const html = CASE_HTML.get('honey-rock');
  const config = caseEvidenceConfig(html);
  assert.deepEqual(config.views.map(({ id }) => id), ['cumulative-sales', 'operating-income', 'savings', 'vacation']);
  for (const token of ['85', 'vacation', 'team']) assert.match(html.toLowerCase(), new RegExp(token));
});

category('Lord Studio stays static while exposing the three-layer receipt', () => {
  const html = CASE_HTML.get('lord-studio');
  for (const token of ['$15K', '$25K', 'Commercial', 'Organizational', 'Human', '12+ years']) assert.ok(html.includes(token));
  assert.doesNotMatch(html, /data-lord-chart-toggle|data-live-dashboard/);
  assert.equal(caseEvidenceConfig(html).views.length, 1);
});

category('Paychex offers separate and combined two-brand records', () => {
  const html = CASE_HTML.get('paychex');
  const config = caseEvidenceConfig(html);
  assert.deepEqual(config.views.map(({ id }) => id), ['brand-a', 'brand-b', 'compare']);
  for (const token of ['$25M', '45-year', 'Brand A', 'Brand B']) assert.ok(html.includes(token));
});

category('Design-system fixture documents every Results evidence state statically', () => {
  const fixture = fs.readFileSync(new URL('../design-system/index.html', import.meta.url), 'utf8');
  assert.equal((fixture.match(/<!-- RESULTS_EVIDENCE_DOCS_START -->/g) || []).length, 1);
  assert.equal((fixture.match(/<!-- RESULTS_EVIDENCE_DOCS_END -->/g) || []).length, 1);
  for (const kind of ['line', 'bar', 'two-point', 'comparison', 'table-fallback', 'selected', 'source-note']) {
    assert.match(fixture, new RegExp(`data-ds-evidence-kind="${kind}"`));
  }
  assert.match(fixture, /<table\b[\s\S]*?<caption>Evidence table fallback<\/caption>/);
  assert.match(fixture, /Unit[\s\S]*Period[\s\S]*Baseline[\s\S]*Source[\s\S]*Context/);
  assert.doesNotMatch(fixture.match(/<!-- RESULTS_EVIDENCE_DOCS_START -->([\s\S]*?)<!-- RESULTS_EVIDENCE_DOCS_END -->/)?.[1] || '', /<script|<button|aria-live=/);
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

assert.equal(categories.length, 34);
console.log('Results evidence contracts: 34/34 pass.');
