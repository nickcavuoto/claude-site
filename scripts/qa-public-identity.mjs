#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import vm from 'node:vm';

const root = new URL('..', import.meta.url);
const read = (path) => {
  try { return fs.readFileSync(new URL(path, root), 'utf8'); }
  catch { return ''; }
};

const about = read('./about/index.html');
const speaking = read('./speaking/index.html');
const inquiry = read('./speaking-inquiry/index.html');
const studio = read('./second-to-none/index.html');
const insights = read('./insights/index.html');
const media = read('./media-inquiries/index.html');
const talkSource = read('./assets/js/talk-selector.js');
const mediaSource = read('./assets/js/media-angle-builder.js');
const publicFormSource = read('./assets/js/public-form.js');
const stepperSource = read('./assets/js/form-stepper.js');
const instrumentsCss = read('./assets/css/instruments.css');
const formsCss = read('./assets/css/forms.css');
const fixture = read('./design-system/index.html');
const routeGate = read('./scripts/qa-routes.sh');

const tests = [];
function check(name, fn) { tests.push({ name, fn }); }
function count(text, pattern) { return (text.match(pattern) || []).length; }
function plain(value) { return JSON.parse(JSON.stringify(value)); }
function engine(source, start, end, exports) {
  const body = source.match(new RegExp(`/\\* ${start} \\*/([\\s\\S]*?)/\\* ${end} \\*/`))?.[1];
  assert.ok(body, `${start} missing`);
  const context = {};
  vm.runInNewContext(`${body}; this.api = { ${exports.join(', ')} };`, context);
  return context.api;
}

const talkRecords = [
  ['clarity-is-contagious', 'Clarity Is Contagious'],
  ['when-everything-runs-through-you', 'When Everything Runs Through You'],
  ['human-judgment-in-the-age-of-ai', 'Human Judgment in the Age of AI'],
  ['the-business-should-give-something-back', 'The Business Should Give Something Back']
];

check('About is a restrained personal monograph with the complete approved sequence', () => {
  assert.match(about, /data-public-room="about"/);
  for (const hook of ['data-about-seasons', 'data-about-beliefs', 'data-about-decision-anatomy', 'data-about-fit', 'data-about-practice-map']) assert.match(about, new RegExp(hook));
  assert.match(about, /There are moments that divide life into before and after\./);
  assert.doesNotMatch(about, /data-nc-instrument="about|<script[^>]+about[^>]+\.js|<em\b|font-style:\s*italic/i);
});

check('Talk selector pure engine matches only complete safe approved records', () => {
  const { matchTalks } = engine(talkSource, 'TALK_SELECTOR_ENGINE_START', 'TALK_SELECTOR_ENGINE_END', ['matchTalks']);
  const records = [
    { id: 'clarity', title: 'Clarity', audiences: ['leadership'], shifts: ['clarity'], formats: ['keynote'], reason: 'Clear leadership spreads.', href: '/speaking-inquiry/?talk=clarity' },
    { id: 'ai', title: 'AI', audiences: ['technology'], shifts: ['judgment'], formats: ['keynote', 'workshop'], reason: 'Judgment remains the advantage.', href: '/speaking-inquiry/?talk=ai' }
  ];
  const ranked = plain(matchTalks(records, { audience: 'technology', shift: 'judgment', format: 'workshop' }));
  assert.equal(ranked[0].record.id, 'ai');
  assert.equal(ranked[0].score, 3);
  assert.deepEqual(ranked[0].matched, ['audience', 'shift', 'format']);
  assert.deepEqual(plain(matchTalks(records, { audience: '<script>' })), []);
  assert.deepEqual(plain(matchTalks(records, { audience: 'leadership', shift: 'judgment' })), []);
});

check('Speaking keeps all four talks and adds one complete progressive selector', () => {
  assert.equal(count(speaking, /<details class="talk"/g), 4);
  assert.match(speaking, /data-talk-selector/);
  assert.equal(count(speaking, /data-talk-filter="(?:audience|shift|format)"/g), 3);
  assert.match(speaking, /data-talk-status[^>]*aria-live="polite"/);
  assert.match(speaking, /class="[^"]*nc-instrument__fallback/);
  assert.match(speaking, /id="speaking-talk-data"[^>]*type="application\/json"/);
  assert.match(speaking, /src="\/assets\/js\/talk-selector\.js\?v=20260812"/);
  for (const [id, title] of talkRecords) {
    assert.match(speaking, new RegExp(id));
    assert.ok(speaking.includes(title));
  }
});

check('Speaking Inquiry accepts only visible editable allowlisted talk context', () => {
  assert.equal(count(inquiry, /data-step(?:\s|>)/g), 4);
  assert.match(inquiry, /name="talk"[^>]*data-prefill-param="talk"/);
  assert.match(inquiry, /name="format"[^>]*data-prefill-param="format"/);
  assert.match(inquiry, /data-prefill-values="clarity-is-contagious when-everything-runs-through-you human-judgment-in-the-age-of-ai the-business-should-give-something-back"/);
  assert.match(inquiry, /data-prefill-values="keynote workshop executive-session fireside-conversation panel event-host-emcee live-podcast-recording other"/);
  assert.doesNotMatch(inquiry, /data-persist="session"/);
  assert.match(inquiry, /name="topic"/);
});

check('Shared stepper prefill is allowlisted and review uses visible option labels', () => {
  assert.match(stepperSource, /function applyAllowedPrefill\(/);
  assert.match(stepperSource, /(?:querySelectorAll|list)\([^,]*,?\s*'\[data-prefill-param\]'\)/);
  assert.match(stepperSource, /params\.getAll\(key\)/);
  assert.match(stepperSource, /values\.length !== 1/);
  assert.match(stepperSource, /function valueForReview\(/);
  assert.match(stepperSource, /selectedIndex/);
  assert.doesNotMatch(stepperSource, /(?:localStorage|sessionStorage)\.setItem\([^)]*(?:prefill|talk|format)/);
});

check('Simple public form enhancement is native-first resilient and PII-free', () => {
  assert.match(publicFormSource, /form\[data-public-form\]/);
  assert.match(publicFormSource, /new URLSearchParams\(new FormData\(form\)\)\.toString\(\)/);
  assert.match(publicFormSource, /Content-Type': 'application\/x-www-form-urlencoded'/);
  assert.match(publicFormSource, /form\.reportValidity\(\)/);
  assert.match(publicFormSource, /form\.setAttribute\('aria-busy', 'true'\)/);
  assert.match(publicFormSource, /event: 'public_form'/);
  assert.doesNotMatch(publicFormSource, /localStorage|sessionStorage|document\.cookie|innerHTML/);
});

check('Public form runtime preserves failure values and commits one controlled success', async () => {
  function element(attrs = {}) {
    return {
      attrs: new Map(Object.entries(attrs)), hidden: false, disabled: false, textContent: '', listeners: {},
      getAttribute(name) { return this.attrs.has(name) ? this.attrs.get(name) : null; },
      setAttribute(name, value) { this.attrs.set(name, String(value)); },
      addEventListener(name, handler) { this.listeners[name] = handler; },
      focus() { context.document.activeElement = this; }
    };
  }
  const label = element(); label.textContent = 'Join the List';
  const submit = element({ 'data-idle-label': 'Join the List', 'data-busy-label': 'Sending' });
  submit.querySelector = (selector) => selector === '[data-submit-label]' ? label : null;
  const error = element(); error.hidden = true;
  const success = element(); success.hidden = true;
  const identity = element(); identity.value = 'insights-subscribe';
  const form = element({ name: 'insights-subscribe', method: 'POST', 'data-success-target': 'success' });
  form.valid = true; form.reportValidity = () => form.valid;
  form.querySelector = (selector) => ({ '[data-submit]': submit, '[data-error]': error, 'input[name="form-name"]': identity }[selector] || null);
  const events = [];
  let fetchCalls = 0;
  let plan = [Promise.reject(new Error('controlled failure')), Promise.resolve({ ok: true })];
  const context = vm.createContext({
    Promise,
    FormData: class { constructor(value) { this.value = value; } },
    URLSearchParams: class { toString() { return 'form-name=insights-subscribe&email=synthetic%40example.invalid'; } },
    CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init.detail; } },
    location: { pathname: '/insights/' },
    window: {
      fetch() { fetchCalls += 1; return plan.shift(); },
      dispatchEvent(event) { events.push(event); },
      FormData: class {}, URLSearchParams: class {}
    },
    document: {
      readyState: 'complete', activeElement: null,
      querySelectorAll(selector) { return selector === 'form[data-public-form]' ? [form] : []; },
      getElementById(id) { return id === 'success' ? success : null; },
      addEventListener() {}
    }
  });
  vm.runInContext(publicFormSource, context);
  assert.equal(form.getAttribute('data-public-form-ready'), 'true');
  form.valid = false;
  form.listeners.submit({ preventDefault() {} });
  assert.equal(fetchCalls, 0);
  form.valid = true;
  form.listeners.submit({ preventDefault() {} });
  await Promise.resolve(); await Promise.resolve();
  assert.equal(form.hidden, false);
  assert.equal(error.hidden, false);
  assert.equal(context.document.activeElement, error);
  assert.equal(label.textContent, 'Join the List');
  form.listeners.submit({ preventDefault() {} });
  await Promise.resolve(); await Promise.resolve();
  assert.equal(fetchCalls, 2);
  assert.equal(form.hidden, true);
  assert.equal(success.hidden, false);
  assert.equal(context.document.activeElement, success);
  assert.deepEqual(events.map((event) => [event.type, event.detail.state]), [['nc:experience', 'failure'], ['nc:experience', 'success']]);
  assert.deepEqual(Object.keys(events[0].detail).sort(), ['action', 'event', 'mode', 'route', 'state']);
});

check('Second to None is an honest studio with one recoverable subscription path', () => {
  assert.match(studio, /data-public-room="second-to-none"/);
  assert.match(studio, /data-show-question-field/);
  assert.match(studio, /data-show-production-state/);
  assert.match(studio, /name="second-to-none-subscribe"[^>]*data-public-form/);
  assert.match(studio, /src="\/assets\/js\/public-form\.js\?v=20260812"/);
  assert.doesNotMatch(studio, /data-episode-card|data-guest-card|data-transcript/);
  assert.equal(count(studio, /<li[^>]*data-show-question(?:\s|>)/g), 4);
  const approvedStudioImages = {
    './assets/img/s2n-hero-1440.jpg': 'f30b3158b95d5427eb791e971437a96793305dca89970768231555d8072b6d1d',
    './assets/img/s2n-studio-768.jpg': '0fef2be169ca9c10af20a933ee0ecc02eb3645f9df8aef569c379ffb72260a3b',
    './assets/img/podcast-960.jpg': '92724c261b4a193068c0ad74f94a0d6f393d6d34da409001635b11aa48a2363b',
    './assets/img/og-s2n.jpg': '1580f00bea8cc6213ed50be5a24f429d3db30224c654b31394e3f17ca3cfef8c'
  };
  for (const [path, expected] of Object.entries(approvedStudioImages)) {
    assert.equal(crypto.createHash('sha256').update(fs.readFileSync(new URL(path, root))).digest('hex'), expected, `${path} must remain the owner-approved Second to None set`);
  }
});

check('Insights is an honest editorial desk with five convictions and no fake archive', () => {
  assert.match(insights, /data-public-room="insights"/);
  assert.equal(count(insights, /data-editorial-conviction/g), 5);
  assert.match(insights, /data-reading-desk/);
  assert.match(insights, /name="insights-subscribe"[^>]*data-public-form/);
  assert.match(insights, /src="\/assets\/js\/public-form\.js\?v=20260812"/);
  assert.doesNotMatch(insights, /data-article-card|data-read-time|data-topic-filter/);
});

check('Media angle engine assembles only exact approved combinations', () => {
  const { buildMediaBrief } = engine(mediaSource, 'MEDIA_ANGLE_ENGINE_START', 'MEDIA_ANGLE_ENGINE_END', ['buildMediaBrief']);
  const records = [{ id: 'owner-dependence', topic: 'business-ownership', angle: 'Owner dependence and decision bottlenecks' }];
  const brief = plain(buildMediaBrief(records, { topic: 'business-ownership', angle: 'owner-dependence', format: 'podcast', audience: 'business-owners' }));
  assert.equal(brief.text, 'Podcast for business owners and entrepreneurs: Owner dependence and decision bottlenecks');
  assert.equal(buildMediaBrief(records, { topic: '<script>', angle: 'owner-dependence', format: 'podcast', audience: 'business-owners' }), null);
});

check('Media keeps six topics and eleven angles beside one complete builder', () => {
  assert.equal(count(media, /data-media-topic-record/g), 6);
  assert.equal(count(media, /data-media-angle(?:=""|\s|>)/g), 11);
  assert.match(media, /id="angle-builder"[^>]*data-media-angle-builder/);
  for (const hook of ['data-media-topic', 'data-media-angle-select', 'data-media-format', 'data-media-audience', 'data-media-brief', 'data-media-status', 'data-media-copy', 'data-media-use']) assert.match(media, new RegExp(hook));
  assert.match(media, /data-media-status[^>]*aria-live="polite"/);
  assert.match(media, /name="request"[^>]*data-media-request/);
  assert.match(media, /name="media-inquiry"[^>]*data-public-form/);
  assert.match(media, /src="\/assets\/js\/media-angle-builder\.js\?v=20260812"/);
  assert.match(media, /src="\/assets\/js\/public-form\.js\?v=20260812"/);
});

check('All public forms preserve exact native Netlify identity and shared states', () => {
  for (const [html, name] of [[studio, 'second-to-none-subscribe'], [insights, 'insights-subscribe'], [media, 'media-inquiry']]) {
    assert.match(html, new RegExp(`name="${name}"[^>]*method="POST"[^>]*data-netlify="true"`));
    assert.match(html, new RegExp(`name="form-name" value="${name}"`));
    assert.match(html, /data-success-target="[^"]+"/);
    assert.match(html, /data-idle-label="[^"]+"[^>]*data-busy-label="[^"]+"|data-busy-label="[^"]+"[^>]*data-idle-label="[^"]+"/);
    assert.equal(count(html, /fetch\('\/'/g), 0);
  }
});

check('Public instruments and forms expose targets focus selected state and reduced motion', () => {
  assert.match(instrumentsCss, /\[data-talk-selector\]/);
  assert.match(instrumentsCss, /\[data-media-angle-builder\]/);
  assert.match(instrumentsCss, /min-height:\s*44px/);
  assert.match(instrumentsCss, /:focus-visible/);
  assert.match(instrumentsCss, /prefers-reduced-motion:\s*reduce/);
  assert.match(formsCss, /\[data-public-form\]/);
});

check('Design reference contains one static public identity slice without live behavior', () => {
  const slice = fixture.match(/<!-- PUBLIC_IDENTITY_DOCS_START -->([\s\S]*?)<!-- PUBLIC_IDENTITY_DOCS_END -->/)?.[1] || '';
  for (const kind of ['monograph', 'talk-default', 'talk-selected', 'studio-status', 'reading-desk', 'media-incomplete', 'media-complete', 'subscription-failure', 'subscription-success', 'form-prefill']) assert.match(slice, new RegExp(`data-ds-public-kind="${kind}"`));
  assert.doesNotMatch(slice, /<script|data-talk-selector|data-media-angle-builder|data-public-form|aria-live/);
});

check('The full route gate invokes public identity QA exactly once', () => {
  assert.equal(count(routeGate, /node scripts\/qa-public-identity\.mjs/g), 1);
});

let failed = 0;
for (const { name, fn } of tests) {
  try { fn(); console.log(`PASS ${name}`); }
  catch (error) { failed += 1; console.error(`FAIL ${name}: ${error.message}`); }
}
if (failed) {
  console.error(`Public identity contracts: ${tests.length - failed}/${tests.length} pass, ${failed} fail.`);
  process.exit(1);
}
console.log(`Public identity contracts: ${tests.length}/${tests.length} pass.`);
