import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const advisoryHtml = fs.readFileSync(new URL('../private-advisory/index.html', import.meta.url), 'utf8');
const advisoryModuleUrl = new URL('../assets/js/advisory-constraint-map.js', import.meta.url);
const advisorySource = fs.existsSync(advisoryModuleUrl) ? fs.readFileSync(advisoryModuleUrl, 'utf8') : '';
const instrumentCss = fs.readFileSync(new URL('../assets/css/instruments.css', import.meta.url), 'utf8');
const dockSource = fs.readFileSync(new URL('../assets/js/conversion-dock.js', import.meta.url), 'utf8');
const routeGateSource = fs.readFileSync(new URL('../scripts/qa-routes.sh', import.meta.url), 'utf8');

const approvedPressures = [
  {
    id: 'revenue',
    number: '01',
    name: 'Revenue',
    description: 'Strategy, new and recurring revenue, sales process, pipeline, conversion, partnerships.',
    adjacent: ['profit', 'marketing']
  },
  {
    id: 'profit',
    number: '02',
    name: 'Profit',
    description: 'Pricing, offer economics, margin, cost structure, capacity, resource allocation.',
    adjacent: ['revenue', 'operations']
  },
  {
    id: 'marketing',
    number: '03',
    name: 'Marketing',
    description: 'Positioning, messaging, demand generation, paid media, marketing-to-sales alignment.',
    adjacent: ['revenue', 'ai']
  },
  {
    id: 'people',
    number: '04',
    name: 'People',
    description: 'Hiring, role clarity, team structure, leadership, accountability, delegation.',
    adjacent: ['operations', 'ai']
  },
  {
    id: 'operations',
    number: '05',
    name: 'Operations',
    description: 'Workflow, SOP extraction, project ownership, operating rhythm, removing owner intervention.',
    adjacent: ['profit', 'people']
  },
  {
    id: 'ai',
    number: '06',
    name: 'AI & leverage',
    description: 'Practical AI adoption, automation, workflow redesign, knowledge capture, decision support.',
    adjacent: ['marketing', 'people']
  }
];

const ownerLoadSentences = [
  'You have customers.',
  'Revenue comes in.',
  'You have built something most people never will.',
  'But the company still feels heavier than it should.',
  'Too many decisions run through you.',
  'The team can complete tasks but struggles to own outcomes.',
  'Revenue grows, but profit does not always follow.',
  'Nothing is catastrophically broken.',
  'That is what makes the problem difficult to explain.',
  'The company is successful enough to keep going.',
  'It is not yet strong enough to give you what you thought success would create.'
];

const partnershipSentences = [
  'No generic curriculum.',
  'No module you complete because it worked for someone else.',
  'No advisor standing at a safe distance while you carry the consequences.',
  'This is a private strategic partnership.',
  'We look at the numbers, the offer, sales, marketing, people, leadership, systems, capacity, AI, and execution, and the decisions you keep avoiding.',
  'Then we identify what matters now.',
  'Make the move.',
  'Measure the result.',
  'Adjust.',
  'And solve the next thing affecting everything else.'
];

const methodStatements = [
  'See the whole business.',
  'The real current state, not the polished version.',
  'Find the leverage point.',
  'Choose the priority.',
  'The issue affecting multiple outcomes at once.',
  'Everything cannot matter equally.',
  'Make the move.',
  'Create momentum.',
  'Actions, owners, conversations, numbers, deadlines.',
  'Relief creates space.',
  'Space creates execution.',
  'Transfer capability.',
  'Solve the next constraint.',
  'Strengthen the owner and team so progress continues.',
  'As the business changes, the limiting issue changes.'
];

const approvedTimeline = [
  {
    id: 'days-1-30',
    period: 'Days 1–30',
    focus: 'The truth',
    output: 'Establish the current state, review the numbers, identify the primary constraint, and create immediate priorities.'
  },
  {
    id: 'days-31-60',
    period: 'Days 31–60',
    focus: 'The move',
    output: 'Implement the highest-leverage decision, clarify roles, build the operating rhythm, remove work trapping the owner.'
  },
  {
    id: 'days-61-90',
    period: 'Days 61–90',
    focus: 'The evidence',
    output: 'Measure the result, identify where execution is breaking, adjust the strategy, establish the next constraint.'
  }
];

const approvedOutcomes = {
  commercial: ['More profitable revenue', 'Stronger pricing and offers', 'Margin that survives growth'],
  organizational: ['Faster decisions', 'More capable team members', 'Work leaving the owner’s head', 'A company that keeps moving when the owner steps away'],
  human: ['More time and stability', 'Confidence in the next decision', 'Options for the owner and family']
};

const faqAnswers = [
  ['Is this business coaching?', 'It includes coaching when useful. It also includes direct advice, commercial strategy, operating decisions, and accountability. “Strategic partnership” is the more accurate description.'],
  ['Does Nick do the implementation?', 'Nick provides direct leadership, resources, and selected hands-on support. The owner and team remain responsible for execution unless a separate scope is agreed.'],
  ['Is the Emergency Room required first?', 'Not always. Strong referrals and clearly qualified applicants may apply directly.'],
  ['What does it cost?', 'Terms are presented after qualification, since scope and baseline differ by business.']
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
    .replace(/&rsquo;|&#8217;/g, '\u2019')
    .replace(/&ldquo;|&#8220;/g, '\u201c')
    .replace(/&rdquo;|&#8221;/g, '\u201d')
    .replace(/&ndash;|&#8211;/g, '\u2013')
    .replace(/&hellip;|&#8230;/g, '\u2026')
    .replace(/&middot;|&#183;/g, '\u00b7')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function textOf(fragment) {
  return decodeHtml(fragment.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

function countText(haystack, needle) {
  return haystack.split(needle).length - 1;
}

function paragraphSentenceMultiset(fragment) {
  return [...fragment.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)]
    .flatMap((paragraph) => textOf(paragraph[1]).match(/[^.!?…]+(?:[.!?…]+|$)/g) || [])
    .map((sentence) => sentence.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .sort();
}

function extractSectionByAttribute(html, attribute) {
  const pattern = new RegExp(`<section\\b[^>]*\\b${attribute}(?:=(?:"[^"]*"|'[^']*'))?[^>]*>[\\s\\S]*?<\\/section>`);
  return html.match(pattern)?.[0] || '';
}

function extractDataIsland(html) {
  const match = html.match(/<script\b(?=[^>]*\btype="application\/json")(?=[^>]*\bid="advisory-constraint-data")[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(match, 'Private Advisory must publish the constraint data island');
  return JSON.parse(match[1]);
}

function extractScriptSources(html) {
  return [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)].map((match) => match[1]);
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

function idsIn(html) {
  return [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
}

const advisoryEngineSource = advisorySource.match(/\/\* ADVISORY_CONSTRAINT_ENGINE_START \*\/([\s\S]*?)\/\* ADVISORY_CONSTRAINT_ENGINE_END \*\//)?.[1] || '';
let advisoryEngineContext = null;
if (advisoryEngineSource) {
  advisoryEngineContext = vm.createContext({});
  vm.runInContext(advisoryEngineSource, advisoryEngineContext);
}

check('Private Advisory exposes a defensive non-mutating pressure selector', () => {
  assert.ok(advisorySource, 'assets/js/advisory-constraint-map.js is missing');
  assert.ok(advisoryEngineSource, 'ADVISORY_CONSTRAINT_ENGINE markers are missing');
  assert.equal(typeof advisoryEngineContext?.selectAdvisoryPressure, 'function');
  const records = approvedPressures.map((pressure) => ({ ...pressure, adjacent: [...pressure.adjacent] }));
  const before = JSON.stringify(records);
  assert.deepEqual(plain(advisoryEngineContext.selectAdvisoryPressure(records, 'revenue')), records[0]);
  assert.equal(JSON.stringify(records), before, 'selection must not mutate its records');

  for (const invalid of ['unknown', '<script>', '', null, undefined, 3, 'constructor']) {
    assert.equal(advisoryEngineContext.selectAdvisoryPressure(records, invalid), null);
  }
  assert.equal(advisoryEngineContext.selectAdvisoryPressure(null, 'revenue'), null);
  assert.equal(advisoryEngineContext.selectAdvisoryPressure([{ ...records[0], description: '' }], 'revenue'), null);
  assert.equal(advisoryEngineContext.selectAdvisoryPressure([{ ...records[0], adjacent: [] }], 'revenue'), null);
  assert.equal(advisoryEngineContext.selectAdvisoryPressure([{ ...records[0], adjacent: ['revenue'] }], 'revenue'), null);
  assert.equal(advisoryEngineContext.selectAdvisoryPressure([{ ...records[0], adjacent: ['profit', 'profit'] }], 'revenue'), null);
  assert.equal(advisoryEngineContext.selectAdvisoryPressure([records[0], { ...records[0] }], 'revenue'), null);
});

check('Private Advisory publishes the exact canonical symmetric graph', () => {
  const records = extractDataIsland(advisoryHtml);
  assert.deepEqual(records, approvedPressures);
  assert.deepEqual(records.map((record) => record.id), ['revenue', 'profit', 'marketing', 'people', 'operations', 'ai']);
  for (const record of records) {
    assert.equal(record.adjacent.length, 2, `${record.id} needs exactly two Inspect next paths`);
    assert.equal(new Set(record.adjacent).size, 2, `${record.id} may not repeat an Inspect next path`);
    assert.ok(!record.adjacent.includes(record.id), `${record.id} may not link to itself`);
    for (const neighborId of record.adjacent) {
      const neighbor = records.find((candidate) => candidate.id === neighborId);
      assert.ok(neighbor, `${record.id} names missing pressure ${neighborId}`);
      assert.ok(neighbor.adjacent.includes(record.id), `${record.id} and ${neighborId} must be symmetric`);
    }
  }
});

check('Private Advisory has six author-hidden native controls and one neutral live stage', () => {
  const map = extractSectionByAttribute(advisoryHtml, 'data-advisory-map');
  assert.ok(map, 'data-advisory-map section is missing');
  assert.match(map, /<div\b(?=[^>]*\bdata-advisory-interactive)(?=[^>]*\bhidden(?:\s|>|=""))[^>]*>/, 'enhancement controls and stage must be author-hidden');
  assert.match(map, /<div\b(?=[^>]*\brole="group")(?=[^>]*\baria-labelledby="advisory-map-title")[^>]*>/, 'pressure controls need one named group');

  const buttons = [...map.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].filter((match) => /\bdata-advisory-pressure=/.test(match[1]));
  assert.equal(buttons.length, approvedPressures.length);
  assert.deepEqual(buttons.map((button) => button[1].match(/\bdata-advisory-pressure="([^"]+)"/)?.[1]), approvedPressures.map((pressure) => pressure.id));
  for (const [index, button] of buttons.entries()) {
    const pressure = approvedPressures[index];
    assert.match(button[1], /\btype="button"/);
    assert.match(button[1], /\baria-pressed="false"/);
    assert.match(button[1], /\baria-controls="advisory-detail"/);
    assert.match(button[1], new RegExp(`\\bid="advisory-control-${pressure.id}"`));
    assert.ok(button[1].includes('nc-instrument__option'));
    assert.ok(textOf(button[2]).includes(pressure.number));
    assert.ok(textOf(button[2]).includes(pressure.name));
    assert.match(button[2], /\bdata-advisory-cue\b[^>]*\bhidden\b|\bhidden\b[^>]*\bdata-advisory-cue\b/);
  }
  assert.equal(buttons.filter((button) => /\baria-pressed="true"/.test(button[1])).length, 0, 'no pressure is selected initially');
  assert.match(instrumentCss, /\.nc-instrument__option\s*\{[^}]*min-height:\s*44px/s);
  assert.ok(hasMinimumPixelHeight(advisoryHtml, '.advisory-control', 44), 'route control target must be at least 44px');

  const stage = map.match(/<div\b(?=[^>]*\bdata-advisory-detail)(?=[^>]*\bid="advisory-detail")(?=[^>]*\brole="status")(?=[^>]*\baria-live="polite")(?=[^>]*\baria-atomic="true")(?=[^>]*\bdata-dock-protect)[^>]*>/)?.[0];
  assert.ok(stage, 'map needs one polite atomic, dock-protected detail stage');
  assert.match(map, /data-advisory-detail-title[^>]*>\s*No pressure selected\s*</);
  assert.match(map, /data-advisory-detail-description/);
  assert.equal((map.match(/\bdata-advisory-detail-neighbor=/g) || []).length, 2);
  assert.match(map, /Inspect next/);
});

check('Private Advisory fallback is complete, visible, canonical, and explicit', () => {
  const map = extractSectionByAttribute(advisoryHtml, 'data-advisory-map');
  const fallback = map.match(/<ol\b([^>]*\bdata-advisory-fallback[^>]*)>([\s\S]*?)<\/ol>/);
  assert.ok(fallback, 'complete authored fallback is missing');
  assert.doesNotMatch(fallback[1], /\bhidden\b/);
  const records = [...fallback[2].matchAll(/<li\b[^>]*\bdata-advisory-fallback-record="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)];
  assert.equal(records.length, approvedPressures.length);
  assert.deepEqual(records.map((record) => record[1]), approvedPressures.map((pressure) => pressure.id));
  for (const [index, record] of records.entries()) {
    const pressure = approvedPressures[index];
    assert.equal(textOf(record[2].match(/<[^>]+\bdata-advisory-fallback-name[^>]*>([\s\S]*?)<\//)?.[1] || ''), pressure.name);
    assert.equal(textOf(record[2].match(/<[^>]+\bdata-advisory-fallback-description[^>]*>([\s\S]*?)<\//)?.[1] || ''), pressure.description);
    const neighbors = [...record[2].matchAll(/<[^>]+\bdata-advisory-fallback-neighbor="([^"]+)"[^>]*>([\s\S]*?)<\//g)];
    assert.deepEqual(neighbors.map((neighbor) => neighbor[1]), pressure.adjacent);
    assert.deepEqual(neighbors.map((neighbor) => textOf(neighbor[2])), pressure.adjacent.map((id) => approvedPressures.find((candidate) => candidate.id === id).name));
    assert.equal((record[2].match(/Inspect next/g) || []).length, 1);
  }
  assert.match(advisoryHtml, /\.advisory-interactive\[hidden\]\s*\{[^}]*display:\s*none/s);
  assert.match(advisoryHtml, /\.advisory-fallback\[hidden\]\s*\{[^}]*display:\s*none/s);
});

check('Private Advisory preserves the complete hero, metadata, shell, footer, and exact script order', () => {
  assert.match(advisoryHtml, /<link rel="canonical" href="https:\/\/nickcavuoto\.com\/private-advisory\/">/);
  assert.match(advisoryHtml, /"@type":"Service"/);
  assert.match(advisoryHtml, /src="\/assets\/img\/hero\/private-advisory-1440\.jpg"/);
  assert.match(advisoryHtml, /<h1 class="cine-h1 in-2">You do not need another person <span class="lift">giving you more to do\.<\/span><\/h1>/);
  assert.match(advisoryHtml, /You need someone who can see the whole business, tell you what matters now, and stay close enough to help the decision become real\. Private 1:1 Advisory is Nick&rsquo;s advisory relationship for owners who want clearer priorities, stronger leadership, and profitable momentum, without carrying every important decision alone\./);
  assert.match(advisoryHtml, /href="\/private-advisory-application\/">Apply for Private 1:1 Advisory<\/a>/);
  assert.match(advisoryHtml, /Application first &middot; Terms discussed after qualification &middot; Every application is read personally\. You hear back either way\./);
  assert.match(advisoryHtml, /alt="Nick Cavuoto teaching at a whiteboard during a working session\."/);
  assert.match(advisoryHtml, /<footer class="site-footer" id="contact">/);
  assert.match(advisoryHtml, /See what others miss\. Move what matters\./);

  const scripts = extractScriptSources(advisoryHtml);
  assert.deepEqual(scripts, [
    '/assets/js/menu.js',
    '/assets/js/advisory-constraint-map.js',
    '/assets/js/route-context.js',
    '/assets/js/enhance.js',
    '/assets/js/conversion-dock.js'
  ]);
  assert.equal(new Set(idsIn(advisoryHtml)).size, idsIn(advisoryHtml).length, 'Private Advisory contains duplicate IDs');
});

check('Owner-load ledger preserves every situation sentence exactly once across four approved lenses', () => {
  const section = extractSectionByAttribute(advisoryHtml, 'data-owner-load');
  assert.ok(section, 'owner-load section is missing');
  assert.deepEqual([...section.matchAll(/\bdata-owner-load-lens="([^"]+)"/g)].map((match) => match[1]), ['performance', 'team-ownership', 'profit', 'owner-cost']);
  const text = textOf(section);
  for (const sentence of ownerLoadSentences) assert.equal(countText(text, sentence), 1, `owner-load sentence must appear once: ${sentence}`);
  const narrativeStart = section.search(/<div\b[^>]*\bclass="[^"]*\bowner-load\b[^"]*"[^>]*>/);
  assert.notEqual(narrativeStart, -1, 'owner-load narrative block is missing');
  const narrative = section.slice(narrativeStart);
  assert.deepEqual(
    paragraphSentenceMultiset(narrative),
    [...ownerLoadSentences].sort(),
    'owner-load narrative may contain only the approved source sentences; section and lens labels are structural'
  );
  assert.match(section, /\bnc-ledger\b/);
});

check('Program-versus-partnership contrast is fair, complete, and concluded by the existing quote', () => {
  const section = extractSectionByAttribute(advisoryHtml, 'data-partnership-comparison');
  assert.ok(section, 'partnership comparison is missing');
  assert.deepEqual([...section.matchAll(/\bdata-comparison-dimension="([^"]+)"/g)].map((match) => match[1]), ['curriculum', 'proximity', 'breadth', 'decision-loop', 'responsibility']);
  assert.equal((section.match(/\bdata-comparison-program\b/g) || []).length, 5);
  assert.equal((section.match(/\bdata-comparison-partnership\b/g) || []).length, 5);
  const text = textOf(section);
  for (const sentence of partnershipSentences) assert.equal(countText(text, sentence), 1, `partnership sentence must appear once: ${sentence}`);
  assert.match(text, /The goal is not to give the owner more information\. The goal is to help the business move\./);
  assert.match(section, /<cite>Nick Cavuoto<\/cite>/);
  assert.doesNotMatch(text, /all coaching|coaching never|guarantee|permanent operator/i);
  assert.doesNotMatch(section, /class="[^"]*\bnc-comparison\b/, 'the three-column contrast sheet must not inherit the shared two-column comparison grid');
});

check('Method, timeline, and outcome ledgers preserve every approved statement and distinct composition', () => {
  const method = extractSectionByAttribute(advisoryHtml, 'data-advisory-method');
  assert.deepEqual([...method.matchAll(/\bdata-method-chapter="([^"]+)"/g)].map((match) => match[1]), ['diagnose', 'decide', 'move', 'transfer']);
  const methodText = textOf(method);
  for (const statement of methodStatements) assert.equal(countText(methodText, statement), 1, `method statement must appear once: ${statement}`);

  const timeline = extractSectionByAttribute(advisoryHtml, 'data-advisory-timeline');
  assert.deepEqual([...timeline.matchAll(/\bdata-timeline-period="([^"]+)"/g)].map((match) => match[1]), approvedTimeline.map((period) => period.id));
  for (const period of approvedTimeline) {
    const record = timeline.match(new RegExp(`<[^>]+\\bdata-timeline-period="${period.id}"[^>]*>[\\s\\S]*?<\\/article>`))?.[0] || '';
    assert.match(textOf(record), new RegExp(escapeRegex(period.period)));
    assert.equal(textOf(record.match(/<[^>]+\bdata-timeline-focus[^>]*>([\s\S]*?)<\//)?.[1] || ''), period.focus);
    assert.equal(textOf(record.match(/<[^>]+\bdata-timeline-output[^>]*>([\s\S]*?)<\//)?.[1] || ''), period.output);
  }
  assert.match(textOf(timeline), /A typical sequence, not a guaranteed schedule\. Every business starts from a different baseline\./);

  const outcomes = extractSectionByAttribute(advisoryHtml, 'data-advisory-outcomes');
  assert.deepEqual([...outcomes.matchAll(/\bdata-outcome-layer="([^"]+)"/g)].map((match) => match[1]), ['commercial', 'organizational', 'human']);
  for (const [layer, statements] of Object.entries(approvedOutcomes)) {
    const record = outcomes.match(new RegExp(`<[^>]+\\bdata-outcome-layer="${layer}"[^>]*>[\\s\\S]*?<\\/div>`))?.[0] || '';
    for (const statement of statements) assert.equal(countText(textOf(record), statement), 1);
  }
  assert.match(textOf(outcomes), /The goal is not growth at any cost\. The goal is a stronger business: one that makes more money, keeps more of what it creates, develops better people, and gives something back to the person who built it\./);
  assert.doesNotMatch(advisoryHtml, /data-owner-load[^>]*class="[^"]*area\b|data-advisory-method[^>]*class="[^"]*area\b|data-advisory-timeline[^>]*class="[^"]*area\b/);
});

check('Dense advisory copy surfaces are dock-protected without suppressing section transitions', () => {
  const protectedHeadings = [
    ['data-owner-load', 'Owner load', 'The business is working. It should be working better.', true],
    ['data-partnership-comparison', 'Program versus partnership', 'This is not a coaching program.', false],
    ['data-advisory-method', 'The method', 'Diagnose. Decide. Move. Transfer.', true],
    ['data-advisory-timeline', 'A typical working sequence', 'What the early months tend to look like.', true],
    ['data-advisory-outcomes', 'What success looks like', 'A stronger business, and a stronger position for the person who built it.', true]
  ];
  for (const [attribute, eyebrowText, headingText, hasDimOverhang] of protectedHeadings) {
    const section = extractSectionByAttribute(advisoryHtml, attribute);
    assert.ok(section, 'protected editorial section is missing');
    assert.doesNotMatch(section.match(/^<section\b[^>]*>/)?.[0] || '', /\bdata-dock-protect\b/, 'whole editorial sections must remain dock-eligible at their transitions');
    const sectionHead = section.match(/<div\b[^>]*\bclass="[^"]*\bsection-head\b[^"]*"[^>]*>([\s\S]*?)<\/div>/);
    assert.ok(sectionHead, `${attribute} section head is missing`);
    assert.doesNotMatch(sectionHead[0].match(/^<div\b[^>]*>/)?.[0] || '', /\bdata-dock-protect\b/, 'section-head wrappers must remain unprotected');
    const protectedTextNodes = [...sectionHead[1].matchAll(/<(p|h2)\b(?=[^>]*\bdata-dock-protect\b)[^>]*>([\s\S]*?)<\/\1>/g)];
    assert.equal(protectedTextNodes.length, 2, `${attribute} must protect exactly its visible eyebrow and H2 text nodes`);
    assert.deepEqual(protectedTextNodes.map((node) => node[1]), ['p', 'h2'], `${attribute} must protect the eyebrow and H2 in reading order`);
    assert.deepEqual(protectedTextNodes.map((node) => textOf(node[2])), [eyebrowText, headingText], `${attribute} must protect the exact visible heading text`);
    const protectedDimOverhangs = [...sectionHead[1].matchAll(/<span\b(?=[^>]*\bclass="[^"]*\bdim\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/g)];
    assert.equal(protectedDimOverhangs.length, hasDimOverhang ? 1 : 0, `${attribute} must protect each inline dim span whose glyph box can overhang the H2 box`);
    assert.equal((sectionHead[1].match(/\bdata-dock-protect\b/g) || []).length, hasDimOverhang ? 3 : 2, `${attribute} section head must contain only its two primary heading protections and any required dim overhang protection`);
  }

  const requiredSurfaces = [
    ['owner-load content', /<div\b(?=[^>]*\bclass="[^"]*\bowner-load\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['partnership sheet', /<div\b(?=[^>]*\bclass="[^"]*\bpartnership-sheet\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['partnership quote', /<blockquote\b(?=[^>]*\bclass="[^"]*\bpartnership-quote\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['method movement', /<div\b(?=[^>]*\bclass="[^"]*\bmethod-movement\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['timeline grid', /<div\b(?=[^>]*\bclass="[^"]*\btimeline-grid\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['timeline uncertainty note', /<p\b(?=[^>]*\bclass="[^"]*\btimeline-note\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['outcome ledger', /<div\b(?=[^>]*\bclass="[^"]*\boutcome-ledger\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/],
    ['outcome conclusion', /<p\b(?=[^>]*\bclass="[^"]*\boutcome-conclusion\b[^"]*")(?=[^>]*\bdata-dock-protect\b)[^>]*>/]
  ];
  for (const [label, pattern] of requiredSurfaces) assert.match(advisoryHtml, pattern, `${label} must be protected from dock overlap`);
});

check('Fit and Glass Therapy evidence remain complete, source-aware, and non-causal', () => {
  const section = extractSectionByAttribute(advisoryHtml, 'data-advisory-fit-evidence');
  assert.ok(section, 'fit/evidence section is missing');
  const text = textOf(section);
  assert.match(text, /You are an owner with a real business and revenue, willing to share financial and operational reality, who wants an advisor who will be direct, can act on recommendations, and wants ongoing support rather than another isolated conversation\./);
  assert.match(text, /An owner still searching for a first viable idea, unwilling to share the numbers, wanting Nick to become the permanent operator of every function, or who collects advice without implementation\./);
  assert.match(section, /\bdata-evidence-receipt\b/);
  for (const label of ['Metric', 'Baseline', 'Period', 'Engagement context', 'Contribution context', 'Source']) assert.match(text, new RegExp(escapeRegex(label)));
  for (const value of ['+21% year over year', 'Prior year', 'January–May 2026', 'record April', 'advisory engagement', 'Team and market context contributed', 'Results page']) assert.match(text, new RegExp(escapeRegex(value), 'i'));
  assert.match(section, /href="\/results\/"/);
  assert.match(section, /\bdata-dock-protect\b/);
  assert.doesNotMatch(section, /<(?:svg|canvas)\b|data-chart|axis|scale|sole cause|caused by Nick/i);
});

check('FAQ and quiet close preserve native answers, routes, and dock protection', () => {
  const faq = extractSectionByAttribute(advisoryHtml, 'data-advisory-faq');
  const details = [...faq.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/g)];
  assert.equal(details.length, faqAnswers.length);
  assert.deepEqual(details.map((detail) => textOf(detail[1].match(/<summary[^>]*>([\s\S]*?)<\/summary>/)?.[1] || '')), faqAnswers.map(([question]) => question));
  assert.deepEqual(details.map((detail) => textOf(detail[1].match(/<div\b[^>]*\bclass="[^"]*\ba\b[^"]*"[^>]*>([\s\S]*?)<\/div>/)?.[1] || '')), faqAnswers.map(([, answer]) => answer));

  const final = extractSectionByAttribute(advisoryHtml, 'data-advisory-close');
  assert.match(final, /\bdata-dock-protect\b/);
  assert.match(textOf(final), /You have already proven you can build a business\. Now build one stronger than your ability to rescue it\./);
  assert.match(final, /href="\/private-advisory-application\/"/);
  assert.match(final, /href="\/contact\/"/);
  assert.match(textOf(final), /Every application is read personally\. You hear back either way\./);
});

check('Private Advisory CSS preserves canonical order, state geometry, focus, and reduced motion', () => {
  const groupRule = advisoryHtml.match(/\.advisory-controls\s*\{([^}]*)\}/s)?.[1] || '';
  assert.match(groupRule, /grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.doesNotMatch(groupRule, /grid-template-areas|grid-auto-flow:\s*column|\border\s*:/);
  assert.match(advisoryHtml, /@media \(max-width:\s*700px\)[\s\S]*?\.advisory-controls\s*\{[^}]*grid-template-columns:\s*1fr/s);
  assert.doesNotMatch(advisoryHtml, /\.advisory-control[^}]*\border\s*:/s);
  assert.match(advisoryHtml, /\.advisory-control__cue\[hidden\]\s*\{[^}]*display:\s*none/s);
  assert.match(advisoryHtml, /\.advisory-control__cue\s*\{[^}]*position:\s*absolute/s, 'state cue may not alter control height');
  assert.match(advisoryHtml, /\.advisory-control\.is-selected/);
  assert.match(advisoryHtml, /\.advisory-control\.is-related/);
  assert.match(advisoryHtml, /@media \(max-width:\s*400px\)[\s\S]*?\.advisory-detail\s*\{[^}]*(?:height|min-height):\s*(?:3[8-9]\d|[4-9]\d{2,})px/s, 'narrow detail stage needs a stable footprint');
  assert.match(advisoryHtml, /@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.advisory-control[\s\S]*?transition:\s*none/s);

  const bad43 = advisoryHtml.replace(/(\.advisory-control\s*\{[^}]*min-height:\s*)\d+(?:\.\d+)?px/s, '$1' + '43px');
  const good44 = advisoryHtml.replace(/(\.advisory-control\s*\{[^}]*min-height:\s*)\d+(?:\.\d+)?px/s, '$1' + '44px');
  assert.equal(hasMinimumPixelHeight(bad43, '.advisory-control', 44), false, '43px must fail');
  assert.equal(hasMinimumPixelHeight(good44, '.advisory-control', 44), true, '44px must pass');
});

check('Private Advisory module adds no storage, network, scoring, diagnosis, or unsafe authored DOM', () => {
  assert.doesNotMatch(advisorySource, /\.innerHTML\s*=|insertAdjacentHTML|localStorage|sessionStorage|document\.cookie|fetch\s*\(|XMLHttpRequest|FormData|URLSearchParams|navigator\.sendBeacon/);
  assert.doesNotMatch(advisorySource, /history\.(?:pushState|replaceState)|location\.(?:assign|replace)|scrollIntoView|\.focus\s*\(/);
  assert.doesNotMatch(advisorySource, /Math\.|parseFloat|parseInt|\+\+|--|\+=|-=|\*=|\/=|%=/);
  assert.doesNotMatch(advisorySource, /\b(?:score|scoring|weighted|percentage|personalized diagnosis|engagement scope|result screen|progress state|fake live data)\b|\d+\s*%|\/100/i);
  assert.match(advisorySource, /\.textContent\s*=/);
  assert.match(advisorySource, /new CustomEvent\('nc:experience'/);
  assert.match(dockSource, /'\/private-advisory\/'/);
});

class FakeClassList {
  constructor() { this.values = new Set(); }
  add(...names) { names.forEach((name) => this.values.add(name)); }
  remove(...names) { names.forEach((name) => this.values.delete(name)); }
  toggle(name, force) {
    if (force === undefined) force = !this.values.has(name);
    if (force) this.values.add(name); else this.values.delete(name);
    return force;
  }
  contains(name) { return this.values.has(name); }
}

class FakeElement {
  constructor(attributes = {}, text = '') {
    this.attributes = new Map(Object.entries(attributes).map(([name, value]) => [name, String(value)]));
    this.classList = new FakeClassList();
    this.hidden = false;
    this.textContent = text;
    this.focusCalls = 0;
    this.scrollCalls = 0;
  }
  getAttribute(name) { return this.attributes.get(name) ?? null; }
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  removeAttribute(name) { this.attributes.delete(name); }
  set innerHTML(_value) { throw new Error('advisory module may not construct authored content with innerHTML'); }
  focus() { this.focusCalls += 1; }
  scrollIntoView() { this.scrollCalls += 1; }
}

class FakeAdvisoryButton extends FakeElement {
  constructor(pressure, pressed = false) {
    super({
      id: `advisory-control-${pressure.id}`,
      'data-advisory-pressure': pressure.id,
      'aria-pressed': String(pressed),
      'aria-controls': 'advisory-detail',
      type: 'button'
    }, pressure.name);
    this.cue = new FakeElement({ 'data-advisory-cue': '' });
    this.cue.hidden = true;
  }
  querySelector(selector) { return selector === '[data-advisory-cue]' ? this.cue : null; }
  closest(selector) { return selector === '[data-advisory-pressure]' ? this : null; }
}

class FakeFallbackRecord extends FakeElement {
  constructor(pressure) {
    super({ 'data-advisory-fallback-record': pressure.id });
    this.name = new FakeElement({ 'data-advisory-fallback-name': '' }, pressure.name);
    this.description = new FakeElement({ 'data-advisory-fallback-description': '' }, pressure.description);
    this.neighbors = pressure.adjacent.map((neighborId) => {
      const neighbor = approvedPressures.find((candidate) => candidate.id === neighborId);
      return new FakeElement({ 'data-advisory-fallback-neighbor': neighborId }, neighbor.name);
    });
  }
  querySelector(selector) {
    if (selector === '[data-advisory-fallback-name]') return this.name;
    if (selector === '[data-advisory-fallback-description]') return this.description;
    return null;
  }
  querySelectorAll(selector) { return selector === '[data-advisory-fallback-neighbor]' ? this.neighbors : []; }
}

class FakeAdvisoryStage extends FakeElement {
  constructor() {
    super({ id: 'advisory-detail', 'data-advisory-detail': '', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' });
    this.title = new FakeElement({ 'data-advisory-detail-title': '' }, 'No pressure selected');
    this.description = new FakeElement({ 'data-advisory-detail-description': '' }, 'Choose any area to inspect the authored connections. This does not diagnose your business or define an engagement.');
    this.neighbors = [
      new FakeElement({ 'data-advisory-detail-neighbor': 'first' }, 'Every area remains available.'),
      new FakeElement({ 'data-advisory-detail-neighbor': 'second' }, 'Any of the other areas may matter.')
    ];
  }
  querySelector(selector) {
    if (selector === '[data-advisory-detail-title]') return this.title;
    if (selector === '[data-advisory-detail-description]') return this.description;
    return null;
  }
  querySelectorAll(selector) { return selector === '[data-advisory-detail-neighbor]' ? this.neighbors : []; }
}

class FakeAdvisoryRoot extends FakeElement {
  constructor(options = {}) {
    super({ 'data-advisory-map': '' });
    this.interactive = new FakeElement({ 'data-advisory-interactive': '' });
    this.interactive.hidden = options.interactiveHidden !== false;
    this.fallback = new FakeElement({ 'data-advisory-fallback': '' });
    this.stage = new FakeAdvisoryStage();
    this.buttons = approvedPressures.map((pressure, index) => new FakeAdvisoryButton(pressure, options.selectedIndex === index));
    this.fallbackRecords = approvedPressures.map((pressure) => new FakeFallbackRecord(pressure));
    if (Number.isInteger(options.omitButton)) this.buttons.splice(options.omitButton, 1);
    if (Number.isInteger(options.omitFallback)) this.fallbackRecords.splice(options.omitFallback, 1);
    if (Number.isInteger(options.missingCue)) this.buttons[options.missingCue].cue = null;
    if (options.badFallbackName) this.fallbackRecords[0].name.textContent = 'Changed';
    if (options.badFallbackDescription) this.fallbackRecords[0].description.textContent = 'Changed';
    if (options.badFallbackNeighbor) this.fallbackRecords[0].neighbors[0].textContent = 'Changed';
    if (options.missingStageField === 'description') this.stage.description = null;
    if (options.missingStageField === 'neighbors') this.stage.neighbors.pop();
    this.listeners = new Map();
  }
  querySelector(selector) {
    if (selector === '[data-advisory-interactive]') return this.interactive;
    if (selector === '[data-advisory-fallback]') return this.fallback;
    if (selector === '[data-advisory-detail]') return this.stage;
    return null;
  }
  querySelectorAll(selector) {
    if (selector === '[data-advisory-pressure]') return this.buttons;
    if (selector === '[data-advisory-fallback-record]') return this.fallbackRecords;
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

class FakeCustomEvent {
  constructor(type, options = {}) { this.type = type; this.detail = options.detail; }
}

function runAdvisoryModule(options = {}) {
  const root = options.missingRoot ? null : new FakeAdvisoryRoot(options);
  const events = [];
  const focusAnchor = new FakeElement({ id: 'focus-anchor' });
  const history = {
    length: 5,
    state: { route: 'advisory' },
    calls: 0,
    pushState() { this.calls += 1; },
    replaceState() { this.calls += 1; }
  };
  const window = {
    location: { pathname: '/private-advisory/', href: 'https://nickcavuoto.com/private-advisory/' },
    history,
    scrollX: 9,
    scrollY: 1834,
    dispatchEvent(event) { events.push(event); return true; }
  };
  const raw = options.raw === undefined ? JSON.stringify(approvedPressures) : options.raw;
  const document = {
    activeElement: focusAnchor,
    querySelector(selector) { return selector === '[data-advisory-map]' ? root : null; },
    getElementById(id) { return !options.missingData && id === 'advisory-constraint-data' ? { textContent: raw } : null; }
  };
  const context = vm.createContext({ window, document, CustomEvent: FakeCustomEvent });
  vm.runInContext(advisorySource, context);
  return { context, root, window, document, history, events, focusAnchor };
}

function advisoryState(runtime) {
  return {
    selection: runtime.root.getAttribute('data-advisory-selection'),
    pressed: runtime.root.buttons.map((button) => button.getAttribute('aria-pressed')),
    selected: runtime.root.buttons.filter((button) => button.classList.contains('is-selected')).map((button) => button.getAttribute('data-advisory-pressure')),
    related: runtime.root.buttons.filter((button) => button.classList.contains('is-related')).map((button) => button.getAttribute('data-advisory-pressure')),
    cues: runtime.root.buttons.map((button) => button.cue ? { hidden: button.cue.hidden, text: button.cue.textContent } : null),
    title: runtime.root.stage.title?.textContent,
    description: runtime.root.stage.description?.textContent,
    neighbors: runtime.root.stage.neighbors.map((neighbor) => neighbor.textContent)
  };
}

check('Advisory enhancement swaps atomically and initializes once in a neutral silent state', () => {
  assert.ok(advisorySource, 'Private Advisory module is unavailable');
  const runtime = runAdvisoryModule();
  assert.equal(runtime.root.interactive.hidden, false);
  assert.equal(runtime.root.fallback.hidden, true);
  assert.equal(runtime.root.classList.contains('is-enhanced'), true);
  assert.equal(runtime.root.listeners.get('click')?.length, 1);
  assert.deepEqual(advisoryState(runtime), {
    selection: null,
    pressed: ['false', 'false', 'false', 'false', 'false', 'false'],
    selected: [],
    related: [],
    cues: approvedPressures.map(() => ({ hidden: true, text: '' })),
    title: 'No pressure selected',
    description: 'Choose any area to inspect the authored connections. This does not diagnose your business or define an engagement.',
    neighbors: ['Every area remains available.', 'Any of the other areas may matter.']
  });
  assert.equal(runtime.events.length, 0);

  vm.runInContext(advisorySource, runtime.context);
  assert.equal(runtime.root.listeners.get('click')?.length, 1, 'double load must not duplicate listeners');
});

check('Every explicit advisory selection renders one pressure and exactly two truthful related cues', () => {
  assert.ok(advisorySource, 'Private Advisory module is unavailable');
  const runtime = runAdvisoryModule();
  const before = {
    active: runtime.document.activeElement,
    scrollX: runtime.window.scrollX,
    scrollY: runtime.window.scrollY,
    href: runtime.window.location.href,
    historyLength: runtime.history.length,
    historyState: runtime.history.state
  };

  for (const [index, pressure] of approvedPressures.entries()) {
    runtime.root.click(runtime.root.buttons[index]);
    const state = advisoryState(runtime);
    assert.equal(state.selection, pressure.id);
    assert.deepEqual(state.pressed, approvedPressures.map((_, candidateIndex) => String(index === candidateIndex)));
    assert.deepEqual(state.selected, [pressure.id]);
    assert.deepEqual(state.related, pressure.adjacent);
    assert.equal(state.cues.filter((cue) => cue?.text === 'Selected' && cue.hidden === false).length, 1);
    assert.equal(state.cues.filter((cue) => cue?.text === 'Related' && cue.hidden === false).length, 2);
    assert.equal(state.title, pressure.name);
    assert.equal(state.description, pressure.description);
    assert.deepEqual(state.neighbors, pressure.adjacent.map((id) => approvedPressures.find((candidate) => candidate.id === id).name));
  }

  assert.deepEqual(plain(runtime.events), approvedPressures.map((pressure) => ({
    type: 'nc:experience',
    detail: { event: 'advisory_pressure_select', route: '/private-advisory/', mode: 'advisory', state: 'selected', action: pressure.id }
  })));
  runtime.root.click(runtime.root.buttons[5]);
  runtime.root.click(new FakeAdvisoryButton({ id: 'unknown', name: 'Unknown', adjacent: ['revenue'], description: 'Unknown' }));
  assert.equal(runtime.events.length, approvedPressures.length, 'repeat and invalid selections must remain silent');
  assert.equal(runtime.document.activeElement, before.active);
  assert.equal(runtime.focusAnchor.focusCalls, 0);
  assert.equal(runtime.window.scrollX, before.scrollX);
  assert.equal(runtime.window.scrollY, before.scrollY);
  assert.equal(runtime.window.location.href, before.href);
  assert.equal(runtime.history.length, before.historyLength);
  assert.equal(runtime.history.state, before.historyState);
  assert.equal(runtime.history.calls, 0);
  assert.equal(runtime.root.buttons.reduce((total, button) => total + button.focusCalls + button.scrollCalls, 0), 0);
});

check('Malformed, duplicate, incomplete, and asymmetric advisory maps preserve the complete fallback', () => {
  assert.ok(advisorySource, 'Private Advisory module is unavailable');
  const asymmetric = approvedPressures.map((pressure) => ({ ...pressure, adjacent: [...pressure.adjacent] }));
  asymmetric[0].adjacent = ['profit', 'operations'];
  const duplicate = approvedPressures.map((pressure) => ({ ...pressure, adjacent: [...pressure.adjacent] }));
  duplicate[5] = { ...duplicate[4], adjacent: [...duplicate[4].adjacent] };
  const unknown = approvedPressures.map((pressure) => ({ ...pressure, adjacent: [...pressure.adjacent] }));
  unknown[0].adjacent = ['profit', 'unknown'];
  const selfLinked = approvedPressures.map((pressure) => ({ ...pressure, adjacent: [...pressure.adjacent] }));
  selfLinked[0].adjacent = ['revenue', 'profit'];
  const cases = [
    { missingRoot: true },
    { missingData: true },
    { raw: '{bad-json' },
    { raw: '[]' },
    { raw: JSON.stringify(asymmetric) },
    { raw: JSON.stringify(duplicate) },
    { raw: JSON.stringify(unknown) },
    { raw: JSON.stringify(selfLinked) },
    { raw: JSON.stringify(approvedPressures.map((pressure, index) => index === 0 ? { ...pressure, description: '' } : pressure)) },
    { raw: JSON.stringify(approvedPressures.map((pressure, index) => index === 0 ? { ...pressure, adjacent: [] } : pressure)) },
    { omitButton: 5 },
    { omitFallback: 4 },
    { selectedIndex: 0 },
    { interactiveHidden: false },
    { missingCue: 2 },
    { badFallbackName: true },
    { badFallbackDescription: true },
    { badFallbackNeighbor: true },
    { missingStageField: 'description' },
    { missingStageField: 'neighbors' }
  ];

  for (const options of cases) {
    const runtime = runAdvisoryModule(options);
    if (!runtime.root) {
      assert.equal(runtime.events.length, 0);
      continue;
    }
    assert.equal(runtime.root.interactive.hidden, true, 'failed initialization must leave dead controls hidden');
    assert.equal(runtime.root.fallback.hidden, false, 'failed initialization must preserve authored fallback');
    assert.equal(runtime.root.classList.contains('is-enhanced'), false);
    assert.equal(runtime.root.listeners.size, 0);
    assert.equal(runtime.events.length, 0);
    assert.equal(runtime.root.getAttribute('data-advisory-selection'), null);
  }
});

check('Offer-family gate is invoked exactly once by the full route harness', () => {
  assert.equal((routeGateSource.match(/node scripts\/qa-offers-forms\.mjs \|\| fail=1/g) || []).length, 1);
});

if (failures.length) {
  console.error(`\nOffer and form QA failed (${failures.length}):`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log('Offer and form QA passed.');
