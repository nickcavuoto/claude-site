export type IntakeTopic = 'diagnostic' | 'advisory' | 'speaking';

export const INTAKE_TOPICS: {
  key: IntakeTopic;
  label: string;
  title: string;
  sub: string;
}[] = [
  {
    key: 'diagnostic',
    label: '30-Day Strategic Compression™ Diagnostic / Fractional CRO',
    title: '30-Day Diagnostic',
    sub: '/ Fractional CRO',
  },
  {
    key: 'advisory',
    label: 'Private 1:1 Executive Advisory',
    title: 'Private 1:1 Advisory',
    sub: 'Founders & Public Figures',
  },
  {
    key: 'speaking',
    label: 'Keynote Speaking / Executive Workshop',
    title: 'Keynote Speaking',
    sub: '/ Executive Workshop',
  },
];

export const REVENUE_OPTIONS = [
  '$10M–$25M (25–100 staff)',
  '$25M–$50M (50–250 staff)',
  '$50M–$100M+ (200–1,000 staff)',
  '$3M–$10M (Fast-Growing Team)',
];

export const OWNERSHIP_OPTIONS = [
  'Founder / Privately Owned',
  'PE-Backed Portfolio Company',
  'VC / Investor-Backed',
  'PE Operating Partner / Board Member',
];

export const AUDIENCE_OPTIONS = [
  'Conference (200–2,000+ Attendees)',
  'PE Summit / Portfolio CEO Retreat',
  'Corporate Leadership Kickoff',
  'Mastermind / Executive Workshop (under 100)',
];

export const BUDGET_OPTIONS = [
  '$15K–$25K',
  '$25K–$40K',
  '$40K+',
  'Custom Workshop / Multi-Event',
];
