#!/usr/bin/env node

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const enhanceSource = readFileSync(new URL('../assets/js/enhance.js', import.meta.url), 'utf8');
const widgetSource = readFileSync(new URL('../assets/js/case-widgets.js', import.meta.url), 'utf8');
let evidenceSource = '';
try { evidenceSource = readFileSync(new URL('../assets/js/case-evidence.js', import.meta.url), 'utf8'); } catch {}
const caseStudyCss = readFileSync(new URL('../assets/css/case-study.css', import.meta.url), 'utf8');
const enhanceCss = readFileSync(new URL('../assets/css/enhance.css', import.meta.url), 'utf8');
const combinedSource = `${enhanceSource}\n${widgetSource}\n${evidenceSource}\n${caseStudyCss}`;

for (const token of [
  "event: 'case_chapter'", "event: 'case_evidence'",
  "setAttribute('aria-current', 'location')",
  "scrollIntoView({ block: 'nearest', inline: 'center'",
  "setAttribute('aria-selected'",
  "setAttribute('aria-controls'",
  "event: 'case_evidence_view'"
]) assert.ok(combinedSource.includes(token), `missing ${token}`);

class FakeElement {
  constructor(attributes = {}) {
    this.attributes = new Map(Object.entries(attributes));
    this.style = {};
    this.listeners = new Map();
    this.one = new Map();
    this.many = new Map();
    this.classList = { add() {} };
    this.hidden = false;
    this.id = '';
    this.parentElement = null;
    this.scrollHeight = 120;
    this.textContent = '';
  }

  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  getAttribute(name) { return this.attributes.get(name) ?? null; }
  removeAttribute(name) { this.attributes.delete(name); }
  querySelector(selector) { return this.one.get(selector) ?? null; }
  querySelectorAll(selector) { return this.many.get(selector) ?? []; }
  addEventListener(type, listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(listener);
  }
  focus() { this.focused = true; }
}

function activate(element, type, key = '') {
  let prevented = false;
  for (const listener of element.listeners.get(type) ?? []) {
    listener({ key, preventDefault() { prevented = true; } });
  }
  return prevented;
}

function makeAccordionRow(expanded) {
  const button = new FakeElement({ 'aria-expanded': expanded ? 'true' : 'false' });
  const panel = new FakeElement();
  const row = new FakeElement();
  row.one.set('button', button);
  row.one.set('[data-acc-panel]', panel);
  row.one.set('[data-acc-num]', new FakeElement());
  row.one.set('[data-acc-chev]', new FakeElement());
  return { row, button, panel };
}

function runWidgetRuntimeContract() {
  const accordionRows = [makeAccordionRow(true), makeAccordionRow(false)];
  const accordion = new FakeElement();
  accordion.many.set('[data-acc-row]', accordionRows.map(({ row }) => row));

  const agentData = [
    { time: '7:00', kind: 'Daily', name: 'Guardian', desc: 'Checks drip stages', receipt: 'Clear pipeline' },
    { time: '8:00', kind: 'Daily', name: 'Brief', desc: 'Builds the day', receipt: 'Clear plan' }
  ];
  const agentScript = new FakeElement();
  agentScript.textContent = JSON.stringify(agentData);
  const tabRow = new FakeElement();
  const tabs = agentData.map(() => {
    const tab = new FakeElement();
    tab.parentElement = tabRow;
    tab.one.set('[data-ag-dot]', new FakeElement());
    return tab;
  });
  const agentPanel = new FakeElement();
  const agentDetails = new FakeElement();
  agentDetails.parentElement = agentPanel;
  const agentName = new FakeElement();
  agentName.parentElement = agentDetails;
  const agentOutput = {
    '[data-ag-time]': new FakeElement(),
    '[data-ag-kind]': new FakeElement(),
    '[data-ag-name]': agentName,
    '[data-ag-desc]': new FakeElement(),
    '[data-ag-receipt]': new FakeElement(),
    '[data-ag-prev]': new FakeElement(),
    '[data-ag-next]': new FakeElement()
  };
  const agents = new FakeElement();
  agents.many.set('[data-ag-tab]', tabs);
  for (const [selector, element] of Object.entries(agentOutput)) agents.one.set(selector, element);

  const casePage = new FakeElement({ 'data-case': 'runtime-case' });
  const document = {
    fonts: null,
    getElementById(id) { return id === 'cw-agents' ? agentScript : null; },
    querySelector(selector) {
      if (selector === '[data-accordion]') return accordion;
      if (selector === '[data-agents]') return agents;
      if (selector === '.case-page') return casePage;
      return null;
    },
    querySelectorAll() { return []; }
  };
  const events = [];
  const windowListeners = new Map();
  const animationFrames = new Map();
  let nextAnimationFrame = 1;
  const window = {
    location: { pathname: '/results/runtime-case/' },
    addEventListener(type, listener) { windowListeners.set(type, listener); },
    requestAnimationFrame(listener) {
      const id = nextAnimationFrame++;
      animationFrames.set(id, listener);
      return id;
    },
    cancelAnimationFrame(id) { animationFrames.delete(id); },
    dispatchEvent(event) { events.push(event); }
  };
  class CustomEvent {
    constructor(type, init) { this.type = type; this.detail = init.detail; }
  }

  vm.runInNewContext(widgetSource, { window, document, CustomEvent }, { filename: 'assets/js/case-widgets.js' });

  const openRows = () => accordionRows
    .map(({ button }, index) => button.getAttribute('aria-expanded') === 'true' ? index : -1)
    .filter(index => index !== -1);
  const semanticallyHidden = panel => panel.hidden || panel.getAttribute('aria-hidden') === 'true';
  assert.deepEqual(openRows(), [0], 'accordion initializes with exactly one open row');
  activate(accordionRows[0].button, 'click');
  assert.deepEqual(openRows(), [0], 'activating the open accordion row keeps it open');
  assert.equal(events.length, 0, 'activating the open accordion row emits no open event');
  assert.equal(semanticallyHidden(accordionRows[0].panel), false, 'open accordion panel remains exposed');
  assert.equal(semanticallyHidden(accordionRows[1].panel), true, 'closed accordion panel is hidden from accessibility APIs');
  activate(accordionRows[1].button, 'click');
  assert.deepEqual(openRows(), [1], 'activating another accordion row keeps exactly one open');
  assert.equal(semanticallyHidden(accordionRows[0].panel), true, 'previous accordion panel becomes hidden');
  assert.equal(semanticallyHidden(accordionRows[1].panel), false, 'new accordion panel becomes exposed');
  assert.equal(events[0]?.detail.action, 'accordion_open', 'opening another row emits one evidence event');
  assert.equal(events[0]?.detail.state, 'open', 'accordion evidence event carries coherent component state');
  assert.deepEqual(Object.keys(events[0].detail).sort(), ['action', 'caseId', 'event', 'mode', 'route', 'state'], 'case evidence event exposes the complete local schema');
  assert.equal(events[0]?.detail.mode, 'case', 'case evidence event identifies case mode');
  for (const listener of accordionRows[1].panel.listeners.get('transitionend') ?? []) listener({ propertyName: 'max-height' });
  assert.equal(accordionRows[1].panel.style.maxHeight, 'none', 'settled open accordion removes its fixed cap');
  accordionRows[1].panel.scrollHeight = 240;
  windowListeners.get('resize')();
  assert.equal(accordionRows[1].panel.style.maxHeight, 'none', 'settled open accordion remains naturally sized after responsive reflow');
  activate(accordionRows[0].button, 'click');
  assert.equal(accordionRows[1].panel.style.maxHeight, '240px', 'settled panel restores a numeric cap before the collapse frame');
  assert.equal(semanticallyHidden(accordionRows[1].panel), true, 'collapsed panel retains semantic hidden state');
  activate(accordionRows[1].button, 'click');
  for (const [id, listener] of [...animationFrames]) {
    animationFrames.delete(id);
    listener();
  }
  assert.equal(accordionRows[1].button.getAttribute('aria-expanded'), 'true', 'rapidly reopened panel remains the one open row');
  assert.equal(semanticallyHidden(accordionRows[1].panel), false, 'rapidly reopened panel remains semantically exposed');
  assert.notEqual(accordionRows[1].panel.style.maxHeight, '0px', 'stale collapse frame cannot close a reopened panel');
  for (const { button, panel } of accordionRows) {
    assert.ok(panel.id, 'accordion panel receives an ID');
    assert.equal(button.getAttribute('aria-controls'), panel.id, 'accordion control references its panel ID');
  }

  assert.equal(agentPanel.getAttribute('role'), 'tabpanel', 'agent output uses tabpanel semantics');
  assert.ok(agentPanel.id, 'agent tabpanel receives a stable ID');
  for (const tab of tabs) assert.equal(tab.getAttribute('aria-controls'), agentPanel.id, 'agent tab references shared output');
  assert.equal(agentPanel.getAttribute('aria-labelledby'), tabs[1].id, 'agent panel is labelled by the selected tab');
  activate(tabs[0], 'click');
  assert.equal(agentPanel.getAttribute('aria-labelledby'), tabs[0].id, 'click selection updates the tabpanel label');
  assert.equal(tabs[0].getAttribute('aria-selected'), 'true', 'clicked agent tab becomes selected');
  assert.equal(events.at(-1)?.detail.state, 'selected', 'agent evidence event carries selected state');
  assert.equal(activate(tabs[0], 'keydown', 'End'), true, 'agent keyboard navigation prevents page scrolling');
  assert.equal(agentPanel.getAttribute('aria-labelledby'), tabs[1].id, 'keyboard selection updates the tabpanel label');
}

runWidgetRuntimeContract();

assert.match(caseStudyCss, /\[data-ag-tab\][\s\S]{0,160}min-width:\s*44px/, 'agent tabs need a 44px minimum width');
assert.match(caseStudyCss, /\.sx-casenav a[\s\S]{0,160}min-height:\s*44px/, 'chapter links need a 44px minimum height');
assert.match(enhanceCss, /\.sx-casenav\s*\{[^}]*top:\s*var\(--case-header-h, var\(--header-h\)\)[^}]*z-index:\s*var\(--layer-sticky\)/s, 'chapter row must stick below the measured fixed global header');
assert.match(caseStudyCss, /\.case-page \[id\]\s*\{[^}]*scroll-margin-top:\s*calc\(var\(--case-header-h\)\s*\+\s*var\(--case-nav-h\)\s*\+\s*1rem\)/s, 'every case hash target must clear the combined header and chapter row');
assert.match(enhanceSource, /state:\s*'current'/, 'chapter events need coherent current state');
const chapterEvent = enhanceSource.match(/event:\s*'case_chapter'[\s\S]{0,360}?action:\s*current\.a\.getAttribute\('href'\)\.slice\(1\)/)?.[0] || '';
for (const field of ['event:', 'route:', 'mode:', 'caseId:', 'state:', 'action:']) {
  assert.ok(chapterEvent.includes(field), `case chapter event missing ${field}`);
}
assert.match(chapterEvent, /mode:\s*'case'/, 'case chapter event identifies case mode');
assert.match(enhanceSource, /--case-nav-h/, 'scrollspy must measure the rendered chapter row');
assert.match(enhanceSource, /--case-header-h/, 'sticky layering must measure the rendered global header');

for (const token of [
  "setAttribute('role', 'tab')", "setAttribute('tabindex'",
  "e.key === 'ArrowLeft'", "e.key === 'ArrowRight'",
  "e.key === 'Home'", "e.key === 'End'",
  "'quote_previous'", "'quote_next'", "'accordion_open'", "'agent_select'",
  "setAttribute('aria-live', 'polite')", 'case-quote-output', ':focus-visible',
  'min-width: 44px', 'min-height: 44px', 'prefers-reduced-motion: reduce'
]) assert.ok(combinedSource.includes(token), `missing ${token}`);

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const cases = [
  { path: 'results/west-bay-pools/index.html', name: 'West Bay', slug: 'west-bay-pools', next: '/results/bmi-imaging/', fallback: '/assets/jonathon-dunford.png' },
  { path: 'results/bmi-imaging/index.html', name: 'BMI', slug: 'bmi-imaging', previous: '/results/west-bay-pools/', next: '/results/abundant-mines/', fallback: '/assets/bmi-imaging.png' },
  { path: 'results/abundant-mines/index.html', name: 'Abundant Mines', slug: 'abundant-mines', previous: '/results/bmi-imaging/', next: '/results/glass-therapy/', fallback: '/assets/abundant-mines.png' },
  { path: 'results/glass-therapy/index.html', name: 'Glass Therapy', slug: 'glass-therapy', previous: '/results/abundant-mines/', next: '/results/honey-rock/', fallback: '/assets/dave-scribani.jpg' },
  { path: 'results/honey-rock/index.html', name: 'Honey Rock', slug: 'honey-rock', previous: '/results/glass-therapy/', next: '/results/lord-studio/', fallback: '/assets/trey-honeyrock.png' },
  { path: 'results/lord-studio/index.html', name: 'Lord Studio', slug: 'lord-studio', previous: '/results/honey-rock/', next: '/results/paychex/', fallback: '/assets/austin-lord.png', editorial: true },
  { path: 'results/paychex/index.html', name: 'Paychex', slug: 'paychex', previous: '/results/lord-studio/', next: '/results/west-bay-pools/', fallback: '/assets/paychex.png' }
];

for (const study of cases) {
  const html = readFileSync(new URL(`../${study.path}`, import.meta.url), 'utf8');

  for (const token of [
    '/assets/css/case-study.css?v=20260812', 'class="case-page"', 'class="case-intro"',
    'class="case-deck"', 'class="case-meta"', 'class="case-stage"',
    'class="case-outcomes"', 'data-dock-trigger', 'class="case-context"',
    'class="case-quote"', 'class="case-next"',
    `data-case="${study.slug}"`, '<picture class="case-picture">', 'class="src-note"', study.next,
    'class="case-evidence-stage nc-instrument"', 'data-case-evidence',
    'class="case-evidence-fallback nc-instrument__fallback"', '/assets/js/case-evidence.js?v=20260812'
  ]) assert.ok(html.includes(token), `${study.name} missing ${token}`);
  if (study.editorial) {
    for (const marker of ['Leibovitz', 'Donald Miller', 'The Daily Wire', '12+ years']) {
      assert.ok(html.includes(marker), `${study.name} missing credibility marker ${marker}`);
    }
  } else {
    assert.ok(html.includes('class="case-evidence"'), `${study.name} missing class="case-evidence"`);
  }
  if (study.slug === 'paychex') {
    const deck = html.match(/<p\b[^>]*class="[^"]*\bcase-deck\b[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[1] || '';
    assert.match(deck, /\b28-year-old\b/, 'Paychex deck missing the owner-attested age claim');
  }
  assert.match(html, /class="[^"]*\bcase-chapter\b[^"]*"/, `${study.name} missing case chapter`);
  const close = html.match(/<section\b[^>]*class="[^"]*\bcase-close\b[^"]*"[^>]*>([\s\S]*?)<\/section>/)?.[1] || '';
  const previousHrefs = [...close.matchAll(/<a\b[^>]*class="[^"]*\btertiary\b[^"]*"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
    .filter((match) => /Previous case:/.test(match[2]))
    .map((match) => match[1]);
  assert.deepEqual(previousHrefs, study.previous ? [study.previous] : [], `${study.name} must have the exact closing previous href`);
  assert.deepEqual([...close.matchAll(/<a\b[^>]*class="[^"]*\bcase-next\b[^"]*"[^>]*href="([^"]+)"/g)].map((match) => match[1]), [study.next], `${study.name} must have the exact closing next href`);
  assert.doesNotMatch(html, /(?:—|\\u2014|&mdash;|&#8212;)/, `${study.name} contains a forbidden em dash form`);

  const nav = html.match(/<nav\b[^>]*class="[^"]*sx-casenav[^"]*"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(nav, `${study.name} missing case navigation`);
  for (const target of nav.matchAll(/<a\b[^>]*href="#([^"]+)"/g)) {
    assert.match(html, new RegExp(`\\bid="${target[1]}"`), `${study.name} navigation target #${target[1]} is missing`);
  }

  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${study.name} must have exactly one h1`);
  const siteHeader = html.match(/<header\b[^>]*class="[^"]*site-header[^"]*"[^>]*>[\s\S]*?<\/header>/)?.[0] || '';
  assert.ok(!siteHeader.includes('header-cta'), `${study.name} header must not include .header-cta`);
  const picture = html.match(/<picture\b[^>]*class="[^"]*\bcase-picture\b[^"]*"[^>]*>([\s\S]*?)<\/picture>/)?.[1] || '';
  assert.match(picture, new RegExp(`<source\\b[^>]*type="image/avif"[^>]*srcset="/assets/img/cases/${study.slug}-480\\.avif 480w, /assets/img/cases/${study.slug}-960\\.avif 960w"`), `${study.name} missing exact AVIF source set`);
  assert.match(picture, new RegExp(`<source\\b[^>]*type="image/webp"[^>]*srcset="/assets/img/cases/${study.slug}-480\\.webp 480w, /assets/img/cases/${study.slug}-960\\.webp 960w"`), `${study.name} missing exact WebP source set`);
  assert.match(picture, new RegExp(`<img\\b[^>]*src="${escapeRegExp(study.fallback)}"`), `${study.name} missing exact image fallback`);

  const accordionPanels = [...html.matchAll(/<[^>]*\bdata-acc-panel\b[^>]*>/g)];
  const hasStaticAccordionOverride = html.includes(`<noscript><style>[data-case="${study.slug}"] [data-acc-panel] { max-height: none !important; opacity: 1 !important; }</style></noscript>`);
  for (const [index, panel] of accordionPanels.entries()) {
    assert.ok(
      hasStaticAccordionOverride || !/(?:max-height\s*:\s*0|opacity\s*:\s*0)(?:\s*;|\s*(?=["]))/i.test(panel[0]),
      `${study.name} accordion panel ${index + 1} must be visible in static HTML`
    );
  }

  for (const control of html.matchAll(/<button\b[^>]*\bdata-cq-(?:prev|next)\b[^>]*>/g)) {
    assert.match(control[0], /\baria-label="[^"]+"/, `${study.name} quote control missing accessible name`);
  }

  const agentTabs = [...html.matchAll(/<button\b[^>]*\bdata-ag-tab\b[^>]*>/g)];
  if (agentTabs.length) {
    assert.ok(widgetSource.includes("setAttribute('role', 'tab')"), `${study.name} agent tabs missing runtime tab role`);
    assert.equal((html.match(/\bdata-ag-tab\b/g) || []).length, agentTabs.length, `${study.name} agent tab markup is malformed`);
  }

  if (accordionPanels.length) {
    assert.ok(widgetSource.includes("setAttribute('aria-controls'"), `${study.name} accordion buttons missing runtime panel references`);
    assert.match(widgetSource, /panel\.id\s*=\s*panelId/, `${study.name} accordion panels missing runtime IDs`);
  }
}

console.log('PASS case-study semantic contract: seven migrated cases');
