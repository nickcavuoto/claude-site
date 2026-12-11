/**
 * Verified case proofs. Private clients are described by industry only.
 * Paychex and public-figure descriptors are intentionally named.
 */
export interface CaseStudy {
  industry: string;
  tag: string;
  title: string;
  metric1Value: string;
  metric2Value: string;
  problem: string;
  constraint: string;
  move: string;
  result: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    industry: 'B2B Digital Infrastructure & Energy',
    tag: 'B2B Revenue Engine Rebuild • 4 Months',
    title: 'Grew From $282K/mo to $1.29M/mo While Cutting Ad Spend 73% & Overhead by $370K',
    metric1Value: '$282K → $1.29M/mo',
    metric2Value: '21x ROAS • -$370K Overhead',
    problem:
      'The company was spending $90,000 a month on ads plus bloated vendor overhead, yet monthly revenue stayed stuck near $282K.',
    constraint:
      'Marketing, RevOps, and sales were disconnected, pouring budget into low-intent traffic without unified pipeline visibility.',
    move: 'Ran Strategic Compression™ to cut ad spend from $90K down to $24K/month, trimmed $370K in annual overhead, rebuilt the offer and CRM pipeline, and aligned GTM execution.',
    result:
      'Scaled from $282K/month to $1.29M/month in 4 months (21x ROAS) and broke four straight company sales records.',
  },
  {
    industry: 'Paychex (Fortune 500 Corporate Turnaround)',
    tag: 'Fortune 500 Enterprise Growth',
    title: 'Broke Three 45-Year Company Records Across a $1.25B Portfolio',
    metric1Value: '+215% Leads YoY',
    metric2Value: '3–4x Sales Goals',
    problem:
      'Inside a $1.25B corporate portfolio, legacy outreach habits and disconnected pipeline stages were slowing qualified demand growth.',
    constraint:
      'Sales and marketing teams needed cleaner demand capture, human-behavior positioning, and unified weekly conversion tracking.',
    move: 'Rebuilt demand generation and commercial follow-up rhythms across the portfolio using fast 90-day operating sprints.',
    result:
      'Broke three 45-year company records, grew qualified leads by 215% year over year, and beat sales goals by 3–4x.',
  },
  {
    industry: 'Pro Sports Performance Practice',
    tag: 'Private 1:1 Advisory • Former NY Yankees Mental Performance Coach',
    title: 'Rebuilt Offer & Sales Engine From $65K to $1.7M in ~18 Months',
    metric1Value: '$65K → $1.7M',
    metric2Value: '$100K 1-Day Deal',
    problem:
      'A former NY Yankees Mental Performance Coach had world-class credentials, but revenue depended too heavily on underpriced 1:1 hours.',
    constraint:
      'Missing category-of-one offer architecture and an executive B2B sales process that matched true market authority.',
    move: 'Redesigned the offer stack, sharpened positioning for corporate and pro buyers, and installed a clean direct-closing system.',
    result:
      'Scaled from $65K to $1.7M in about 18 months, including a $100K deal closed and wired in a single day.',
  },
  {
    industry: 'Creator Media & Entertainment Brand',
    tag: 'Embedded Fractional CRO • #1 Female Content Creator (1B+ Monthly Views)',
    title: 'Led Launch & Revenue Engine to Drive $842K in 30 Days',
    metric1Value: '$842K Revenue',
    metric2Value: '30-Day Launch',
    problem:
      'With over 1 billion monthly views, audience attention was massive, but no senior revenue operator owned the launch and conversion engine.',
    constraint:
      'Needed end-to-end offer sequencing, pricing architecture, and live daily sales execution under tight launch timelines.',
    move: 'Stepped into the seat as embedded Fractional CRO to lead the offer, funnel, RevOps tracking, and 30-day monetization sprint.',
    result: 'Drove $842,000 in verified revenue inside 30 days.',
  },
];
