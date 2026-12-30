// POST /api/checkup — forwards the full Business Checkup to Nick's CRM webhook and
// emails Nick and the owner. Each delivery is optional and switched on by env vars:
//   CHECKUP_WEBHOOK_URL  CRM / Notion / Airtable / Zapier webhook
//   RESEND_API_KEY       transactional email through Resend
//   CHECKUP_FROM_EMAIL   sender on a domain verified in Resend
// A copy of every submission is also stored by Netlify Forms (business-checkup).
import { CHECKUP_SECTIONS, CHECKUP_SEGMENTS, GIFT_NAME, answerLines, giftText, scoreCheckup, type Answers, type PillarKey } from '../../src/data/checkup';

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const clean = (v: unknown, max: number) =>
  String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);

export default async (req: Request) => {
  if (req.method !== 'POST') return json(405, { error: 'Method not allowed' });

  let body: any;
  try {
    body = JSON.parse((await req.text()).slice(0, 5000));
  } catch {
    return json(400, { error: 'Invalid JSON' });
  }

  const name = clean(body.name, 80);
  const email = clean(body.email, 160);
  const segment = CHECKUP_SEGMENTS.find((s) => s.id === body.bestDescribes)?.id;
  // The browser sends answers as [{ pillar, question, score }]; scores are recalculated here
  // and question text comes from our own list, never from the request.
  const answers = {} as Answers;
  const validAnswers = (['profit', 'purpose', 'peace'] as const).every((pillar) => {
    const list = Array.isArray(body.answers) ? body.answers.filter((a: any) => a?.pillar === pillar) : [];
    answers[pillar] = list.map((a: any) => a.score);
    return list.length === 5 && answers[pillar].every((n) => Number.isInteger(n) && n >= 1 && n <= 5);
  });
  if (!name || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || !segment || !validAnswers) {
    return json(400, { error: 'Missing or invalid fields' });
  }

  const { scores, focus } = scoreCheckup(answers);
  const record = {
    submittedAt: new Date().toISOString(),
    name,
    email,
    bestDescribes: segment,
    scores,
    primaryFocus: focus.label,
    giftDelivered: GIFT_NAME,
    answers: CHECKUP_SECTIONS.flatMap((sec) =>
      sec.questions.map((question, i) => ({ pillar: sec.key, question, score: answers[sec.key as PillarKey][i] })),
    ),
  };
  const detail = answerLines(answers);

  const result = { webhook: false, emailedNick: false, emailed: false };

  const webhook = process.env.CHECKUP_WEBHOOK_URL;
  if (webhook) {
    result.webhook = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    }).then((r) => r.ok, () => false);
  }

  const key = process.env.RESEND_API_KEY;
  if (key) {
    const from = process.env.CHECKUP_FROM_EMAIL || 'Nick Cavuoto <nick@nickcavuoto.com>';
    const send = (to: string, subject: string, text: string, replyTo: string) =>
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from, to: [to], reply_to: replyTo, subject, text }),
      }).then((r) => r.ok, () => false);

    // Only letters reach the owner's email, so the form can't be used to send custom text.
    const firstName = (name.split(/\s+/)[0].match(/[\p{L}'-]+/u)?.[0] ?? '').slice(0, 30);
    [result.emailedNick, result.emailed] = await Promise.all([
      send(
        'nick@nickcavuoto.com',
        `New Business Checkup: ${name} (${scores.total}/75, focus ${focus.label})`,
        `Name: ${name}\nEmail: ${email}\nProfile: ${segment}\nProfit ${scores.profit}/25 · Purpose ${scores.purpose}/25 · Peace ${scores.peace}/25 · Total ${scores.total}/75\n\n${detail}`,
        email,
      ),
      send(
        email,
        `Your Profit, Purpose & Peace Scorecard + Free Gift (${scores.total}/75)`,
        giftText(firstName, segment, answers),
        'nick@nickcavuoto.com',
      ),
    ]);
  }

  return json(200, result);
};

export const config = {
  path: '/api/checkup',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
