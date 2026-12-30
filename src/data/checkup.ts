// Single source for the Business Checkup: used by the pages, the browser script,
// and the /api/checkup function, so questions and scoring never drift apart.
export const CHECKUP_SECTIONS = [
  {
    key: 'profit',
    label: 'Part 1 · Profit (Profitable Business)',
    subtitle: 'Margins, pricing, cash flow, sales consistency and personal income.',
    questions: [
      'My personal income and business profit feel worth the effort and risk I carry.',
      'Our pricing reflects the true value we deliver without constant discounting.',
      'We generate consistent, predictable sales opportunities every month.',
      'I have clear visibility into cash flow, margins and where we make or lose money.',
      'I know the exact commercial bottleneck limiting our next stage of revenue.'
    ]
  },
  {
    key: 'purpose',
    label: 'Part 2 · Purpose (Fulfilling Business)',
    subtitle: 'Strengths, team fit, customers, calling and meaningful impact.',
    questions: [
      'I spend most of my week doing work I genuinely enjoy and am uniquely good at.',
      'I enjoy and respect the employees, partners and customers we work with.',
      'Our offers and positioning make me proud of the difference we make for clients.',
      'I feel clear on my personal direction and what I want the next 3 years to look like.',
      'The business aligns with my values instead of pulling me away from them.'
    ]
  },
  {
    key: 'peace',
    label: 'Part 3 · Peace (Sustainable Business)',
    subtitle: 'Systems, delegation, trust, boundaries and peace of mind.',
    questions: [
      'I sleep well at night without constant mental noise about payroll or fires.',
      'My team owns their roles and solves routine problems without coming back to me.',
      'Our core sales and delivery processes are documented and repeatable.',
      'I can take a real week off without the business slowing down or calling me constantly.',
      'I have a trusted advisor or confidant to call when big decisions hit.'
    ]
  }
];

export const CHECKUP_SEGMENTS = [
  { id: 'Emerging Business Owner ($500K to $2M)', title: 'Emerging Business Owner', sub: '$500K to $2M · Growing revenue & clarity' },
  { id: 'Established Business Owner ($2M to $10M+)', title: 'Established Business Owner', sub: '$2M to $10M+ · Scaling team & systems' },
  { id: 'Solo Founder / Expert (Under $500K)', title: 'Solo Founder or Expert', sub: 'Under $500K · Sharpening offers & sales' },
  { id: 'Executive / Operating Partner', title: 'Executive or Partner', sub: 'Leading growth inside an established firm' }
];

export const GIFT_NAME = "The Owner's One-Page Plan & Quarterly Decision Guide";
export const GIFT_PDF = '/downloads/owners-one-page-plan.pdf';

export type PillarKey = 'profit' | 'purpose' | 'peace';
export type Answers = Record<PillarKey, number[]>;

const FOCUS: Record<PillarKey, { label: string; message: string }> = {
  profit: {
    label: 'Profit',
    message: 'Profit is your tightest constraint right now. Before adding more hours or complexity, inspect pricing, offer clarity, sales conversion and margin leaks so the business pays you properly.',
  },
  purpose: {
    label: 'Purpose',
    message: 'Purpose is your lowest score right now. The company may look solid on paper, yet your role, offers or customer mix are draining your energy. Clarifying your strengths and redesigning your seat should come first.',
  },
  peace: {
    label: 'Peace',
    message: 'Peace is where the weight is heaviest right now. Too much depends on your head and your calendar. Installing clear priorities, delegation boundaries and repeatable systems will give you your margin back.',
  },
};

export function scoreCheckup(answers: Answers) {
  const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
  const scores = { profit: sum(answers.profit), purpose: sum(answers.purpose), peace: sum(answers.peace), total: 0 };
  scores.total = scores.profit + scores.purpose + scores.peace;
  const lowest = (['profit', 'purpose', 'peace'] as PillarKey[]).sort((a, b) => scores[a] - scores[b])[0];
  return { scores, focus: { key: lowest, value: scores[lowest], ...FOCUS[lowest] } };
}

export function answerLines(answers: Answers) {
  let n = 0;
  return CHECKUP_SECTIONS.flatMap((sec) =>
    sec.questions.map((q, i) => `${++n}. [${sec.key.toUpperCase()} ${answers[sec.key as PillarKey][i]}/5] ${q}`),
  ).join('\n');
}

export function giftText(firstName: string, segment: string, answers: Answers) {
  const { scores, focus } = scoreCheckup(answers);
  return `Hey ${firstName || 'there'},

Thanks for taking five minutes to run through the Profit, Purpose & Peace Checkup. Here is your snapshot:

  Profile: ${segment}
  Profit:  ${scores.profit} / 25
  Purpose: ${scores.purpose} / 25
  Peace:   ${scores.peace} / 25
  Total:   ${scores.total} / 75

Primary Focus Area: ${focus.label}
${focus.message}

------------------------------------------------------------
YOUR FREE GIFT: THE OWNER'S ONE-PAGE PLAN
------------------------------------------------------------
Take 15 quiet minutes this week and answer these 5 prompts:
1. Personal income target for the next 12 months:
2. Ideal weekly hours (and what currently follows you home):
3. The 1 to 2 things you do best that create the most value:
4. What needs to be delegated or simplified first:
5. Quarterly Decision Rule:
   - Primary 90-Day Objective (${focus.label}):
   - Guardrail #1 (Protect the other two dimensions):
   - Guardrail #2 (Non-negotiable personal boundary):

Printable copy: https://nickcavuoto.com${GIFT_PDF}

------------------------------------------------------------
YOUR 15 RECORDED ANSWERS
------------------------------------------------------------
${answerLines(answers)}

If you want to look at these numbers together and leave with a clear 90-day plan, grab a 60-minute Borrow My Brain ($497) session: https://nickcavuoto.com/contact/?lane=brain

Rooting for you,
Nick Cavuoto
Life & Business Strategist · Franklin, TN`;
}
