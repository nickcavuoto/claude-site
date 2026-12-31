// All client behavior. Pages are real routes and readable without JavaScript;
// this adds the menu, the Business Checkup, the contact lanes and form sending.
import { CHECKUP_SECTIONS, CHECKUP_SEGMENTS, GIFT_NAME, giftText, scoreCheckup, type Answers, type PillarKey } from '../data/checkup';

const $ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];
const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T | null;

let toastTimer: number | undefined;
function toast(message: string) {
  const el = byId('toast');
  const text = byId('toast-msg');
  if (!el || !text) return;
  text.textContent = message;
  el.classList.replace('hidden', 'flex');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.replace('flex', 'hidden'), 3200);
}

const encode = (data: FormData | Record<string, string>) => new URLSearchParams(data as Record<string, string>).toString();
const postForm = (data: FormData | Record<string, string>) =>
  fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: encode(data) })
    .then((r) => r.ok, () => false);

/* ---------- Lead tracking ---------- */
// Netlify injects the tags, so any of them may be missing or blocked.
// Never pass names, emails or answers to them.
type Tags = Partial<Record<'gtag' | 'fbq' | 'lintrk', (...args: unknown[]) => void>>;
const LEADS = {
  checkup: { name: 'Business Checkup', linkedin: 33862193 },
  brain: { name: 'Borrow My Brain', linkedin: 33862201 },
};
const counted = new Set<keyof typeof LEADS>();
function trackLead(kind: keyof typeof LEADS) {
  if (counted.has(kind)) return;
  counted.add(kind);
  const { name, linkedin } = LEADS[kind];
  const w = window as unknown as Tags;
  for (const send of [
    () => w.gtag?.('event', 'generate_lead', { lead_source: name }),
    () => w.fbq?.('track', 'Lead', { content_name: name }),
    () => w.lintrk?.('track', { conversion_id: linkedin }),
  ]) {
    try {
      send();
    } catch {}
  }
}

/* ---------- Overlays (site menu and checkup pop-up) ---------- */
let openOverlay: HTMLElement | null = null;
let returnFocus: HTMLElement | null = null;

function showOverlay(el: HTMLElement) {
  if (openOverlay) hideOverlay(false);
  else returnFocus = document.activeElement as HTMLElement | null;
  openOverlay = el;
  el.classList.replace('hidden', 'flex');
  document.body.style.overflow = 'hidden';
  for (const child of document.body.children) if (child !== el && child.id !== 'toast') (child as HTMLElement).inert = true;
  $<HTMLElement>('button, a, input', el)?.focus();
}

function hideOverlay(restore = true) {
  if (!openOverlay) return;
  openOverlay.classList.replace('flex', 'hidden');
  openOverlay = null;
  document.body.style.overflow = '';
  for (const child of document.body.children) (child as HTMLElement).inert = false;
  if (restore) returnFocus?.focus();
}

const menu = byId('nav-overlay');
$$('[data-menu-open]').forEach((b) => b.addEventListener('click', () => menu && showOverlay(menu)));
$$('[data-menu-close]').forEach((b) => b.addEventListener('click', () => hideOverlay()));
document.addEventListener('keydown', (e) => e.key === 'Escape' && hideOverlay());

/* ---------- Business Checkup ---------- */
const PILLARS: PillarKey[] = ['profit', 'purpose', 'peace'];
const answers: Answers = { profit: [3, 3, 3, 3, 3], purpose: [3, 3, 3, 3, 3], peace: [3, 3, 3, 3, 3] };
const lead = { name: '', email: '', segment: CHECKUP_SEGMENTS[0].id };
let step = 0;
let giftCopy = '';

function paintScores() {
  $$('[data-score]').forEach((b) => {
    const value = answers[b.dataset.pillar as PillarKey][Number(b.dataset.q)];
    b.setAttribute('aria-pressed', String(Number(b.dataset.score) === value));
  });
}

let pageTouched = false;
function paintPageSummary() {
  if (!byId('score-total')) return;
  const { scores, focus } = scoreCheckup(answers);
  PILLARS.forEach((p) => (byId(`score-${p}`)!.textContent = `${scores[p]} / 25`));
  byId('score-total')!.textContent = `${scores.total} / 75`;
  if (!pageTouched) return;
  byId('checkup-diagnosis-title')!.textContent = `Primary Focus Area: ${focus.label} (${focus.value}/25) · Total ${scores.total}/75`;
  byId('checkup-diagnosis-body')!.textContent = focus.message;
}

$$('[data-score]').forEach((b) =>
  b.addEventListener('click', () => {
    answers[b.dataset.pillar as PillarKey][Number(b.dataset.q)] = Number(b.dataset.score);
    pageTouched = true;
    paintScores();
    paintPageSummary();
  }),
);

$('[data-checkup-reset]')?.addEventListener('click', () => {
  PILLARS.forEach((p) => answers[p].fill(3));
  pageTouched = false;
  paintScores();
  paintPageSummary();
  byId('checkup-diagnosis-title')!.textContent = 'Your primary focus area';
  byId('checkup-diagnosis-body')!.textContent = 'Rate the 15 statements above and your primary focus area shows up here.';
  toast('Checkup reset.');
});

const modal = byId('modal-checkup');

function paintStep() {
  if (!modal) return;
  byId('cm-step-intro')!.classList.toggle('hidden', step !== 0);
  byId('cm-step-questions')!.classList.toggle('hidden', step < 1 || step > 3);
  byId('cm-step-results')!.classList.toggle('hidden', step !== 4);
  byId('cm-progress-bar')!.style.width = ['20%', '45%', '70%', '92%', '100%'][step];

  const eyebrow = byId('cm-step-eyebrow')!;
  const heading = byId('cm-step-heading')!;
  if (step === 0) {
    eyebrow.textContent = 'Free 5-Minute Assessment';
    heading.textContent = 'Profit, Purpose & Peace Business Checkup';
  } else if (step <= 3) {
    const section = CHECKUP_SECTIONS[step - 1];
    eyebrow.textContent = `Part ${step} of 3 · ${section.key.toUpperCase()}`;
    heading.textContent = 'Profit, Purpose & Peace Business Checkup';
    byId('cm-part-title')!.textContent = section.label;
    byId('cm-part-sub')!.textContent = section.subtitle;
    $$('[data-part]', modal).forEach((part) => part.classList.toggle('hidden', part.dataset.part !== section.key));
    $('[data-checkup-next] span', modal)!.textContent = step === 3 ? 'See My Score & Get My Gift' : 'Next Section';
  } else {
    eyebrow.textContent = 'Checkup Complete';
    heading.textContent = `Here is where things stand, ${lead.name.split(' ')[0] || 'friend'}.`;
  }
  modal.firstElementChild!.scrollTop = 0;
}

function openCheckup() {
  if (!modal) return;
  step = 0;
  paintStep();
  showOverlay(modal);
  byId<HTMLInputElement>('cm-name')?.focus();
}

$$('[data-open-checkup]').forEach((el) =>
  el.addEventListener('click', (e) => {
    e.preventDefault();
    openCheckup();
  }),
);
$$('[data-checkup-close]').forEach((b) => b.addEventListener('click', () => hideOverlay()));
modal?.addEventListener('click', (e) => e.target === modal && hideOverlay());

$$('[data-segment]').forEach((b) =>
  b.addEventListener('click', () => {
    lead.segment = b.dataset.segment!;
    $$('[data-segment]').forEach((other) => other.setAttribute('aria-pressed', String(other === b)));
  }),
);

byId<HTMLFormElement>('cm-step-intro')?.addEventListener('submit', (e) => {
  e.preventDefault();
  lead.name = byId<HTMLInputElement>('cm-name')!.value.trim();
  lead.email = byId<HTMLInputElement>('cm-email')!.value.trim();
  step = 1;
  paintStep();
});

async function finishCheckup() {
  const { scores, focus } = scoreCheckup(answers);
  step = 4;
  paintStep();
  PILLARS.forEach((p) => (byId(`cm-res-${p}`)!.textContent = `${scores[p]} / 25`));
  byId('cm-res-total')!.textContent = `${scores.total} / 75`;
  byId('cm-res-headline')!.textContent = `${focus.label} (${focus.value}/25) · Overall ${scores.total}/75`;
  byId('cm-res-body')!.textContent = focus.message;

  giftCopy = giftText(lead.name.split(' ')[0], lead.segment, answers);
  byId('cm-gift-preview')!.textContent = giftCopy;

  const title = byId('cm-status-title')!;
  const body = byId('cm-status-body')!;
  title.textContent = 'Saving your answers…';
  body.textContent = '';

  const detail = CHECKUP_SECTIONS.flatMap((s) =>
    s.questions.map((question, i) => ({ pillar: s.key, question, score: answers[s.key as PillarKey][i] })),
  );
  const payload = {
    submittedAt: new Date().toISOString(),
    name: lead.name,
    email: lead.email,
    bestDescribes: lead.segment,
    scores,
    primaryFocus: focus.label,
    giftDelivered: GIFT_NAME,
    answers: detail,
  };

  const [stored, api] = await Promise.all([
    postForm({
      'form-name': 'business-checkup',
      name: lead.name,
      email: lead.email,
      bestDescribes: lead.segment,
      profit: String(scores.profit),
      purpose: String(scores.purpose),
      peace: String(scores.peace),
      total: String(scores.total),
      primaryFocus: focus.label,
      answers: detail.map((a, i) => `${i + 1}. [${a.pillar} ${a.score}/5] ${a.question}`).join('\n'),
    }),
    fetch('/api/checkup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
  ]);

  // Count a lead only when the answers actually reached Nick.
  if (stored || api?.webhook || api?.emailedNick) trackLead('checkup');

  // Only say what actually happened.
  if (api?.emailed) {
    title.textContent = `Saved and emailed to ${lead.email}`;
    body.textContent = 'Your 15 answers are saved for Nick. Your scorecard and free One-Page Plan are in your inbox and below.';
  } else if (stored || api?.webhook || api?.emailedNick) {
    title.textContent = 'Saved. Your scorecard and gift are ready.';
    body.textContent = 'Your 15 answers are saved for Nick. Download your scorecard and free One-Page Plan below so you keep a copy.';
  } else {
    title.textContent = 'Your scorecard and gift are ready.';
    body.textContent = 'We could not send a copy to Nick just now. Download yours below, or email it to nick@nickcavuoto.com.';
  }
}

$('[data-checkup-next]')?.addEventListener('click', () => {
  if (step < 3) {
    step += 1;
    paintStep();
  } else void finishCheckup();
});
$('[data-checkup-back]')?.addEventListener('click', () => {
  step = Math.max(0, step - 1);
  paintStep();
});

$('[data-gift-download]')?.addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([giftCopy], { type: 'text/plain;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: 'Scorecard-and-Owners-One-Page-Plan.txt' });
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});
$('[data-gift-preview]')?.addEventListener('click', () => byId('cm-gift-preview')!.classList.toggle('hidden'));

/* Carry details to the booking form in this tab only (never in the URL). */
function toBooking(extra: Record<string, string>) {
  const { scores } = scoreCheckup(answers);
  const summary = `Profit ${scores.profit}/25, Purpose ${scores.purpose}/25, Peace ${scores.peace}/25 (Total ${scores.total}/75)`;
  try {
    sessionStorage.setItem('nc_prefill', JSON.stringify({ ...extra, scores: summary }));
  } catch {}
  window.location.assign('/contact/?lane=brain');
}
// The button in the pop-up carries name, email and profile; the one on /checkup/ carries scores.
$$('[data-checkup-to-brain]').forEach((b) =>
  b.addEventListener('click', () => toBooking(modal?.contains(b) ? { name: lead.name, email: lead.email, segment: lead.segment } : {})),
);

/* ---------- Contact intake ---------- */
const form = byId<HTMLFormElement>('contact-form');
if (form) {
  const LANES = {
    brain: ['Borrow My Brain', 'Request Borrow My Brain Session ($497)'],
    ongoing: ['Advisory / Intensive / Sprint', 'Send Inquiry Directly to Nick'],
    speaking: ['Speaking & Media', 'Send Speaking / Media Inquiry'],
  } as const;
  type Lane = keyof typeof LANES;
  const field = <T extends HTMLElement = HTMLInputElement>(name: string) => form.elements.namedItem(name) as unknown as T;

  const setLane = (lane: Lane) => {
    $$('.lane-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lane === lane)));
    $$('[data-lanes]', form).forEach((group) => {
      const on = group.dataset.lanes!.split(' ').includes(lane);
      group.classList.toggle('hidden', !on);
      if (group instanceof HTMLFieldSetElement) group.disabled = !on;
      else $$<HTMLInputElement>('input, select', group).forEach((i) => (i.disabled = !on));
    });
    field('lane').value = LANES[lane][0];
    byId('contact-submit-label')!.textContent = LANES[lane][1];
    byId('contact-confirmation')!.classList.add('hidden');
  };

  $$('.lane-btn').forEach((b) => b.addEventListener('click', () => setLane(b.dataset.lane as Lane)));

  const params = new URLSearchParams(window.location.search);
  const lane = params.get('lane');
  setLane(lane && lane in LANES ? (lane as Lane) : 'brain');
  const interest = params.get('interest');
  if (interest === 'advisory') field<HTMLSelectElement>('engagement').value = 'Private 1:1 Advisory';
  if (interest === 'fractional') field<HTMLSelectElement>('engagement').value = 'Fractional Executive';
  const question = params.get('q');
  if (question) field('challenge').value = question.slice(0, 300);

  try {
    const prefill = JSON.parse(sessionStorage.getItem('nc_prefill') || 'null');
    if (prefill) {
      if (prefill.name) field('name').value = prefill.name;
      if (prefill.email) field('email').value = prefill.email;
      const profile = prefill.segment ? `Profile: ${prefill.segment}\n` : '';
      field('checkup').value = `${profile}Checkup: ${prefill.scores}`;
      field('challenge').value = `${profile}My Business Checkup scores: ${prefill.scores}.\nWhat feels heaviest right now: `;
      sessionStorage.removeItem('nc_prefill');
    }
  } catch {}

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = byId<HTMLButtonElement>('contact-submit-btn')!;
    button.disabled = true;
    const ok = await postForm(new FormData(form));
    button.disabled = false;
    const box = byId('contact-confirmation')!;
    box.classList.remove('hidden');
    box.firstElementChild!.textContent = ok ? 'Received.' : 'That did not send.';
    box.lastElementChild!.textContent = ok
      ? 'Your note has been sent to Nick with your details. Expect a personal reply with scheduling and next steps.'
      : 'Please try again, or email nick@nickcavuoto.com.';
    if (ok) {
      const lane = $('.lane-btn[aria-pressed="true"]')!.dataset.lane as Lane;
      if (lane === 'brain') trackLead('brain');
      form.reset();
      setLane(lane);
      box.classList.remove('hidden');
    }
  });
}

$('[data-copy-email]')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('nick@nickcavuoto.com');
    toast('Copied nick@nickcavuoto.com');
  } catch {
    toast('Email: nick@nickcavuoto.com');
  }
});
