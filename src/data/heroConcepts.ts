/**
 * All 20 hero headline concepts from the Athos Dark design round.
 *
 * `lead` renders bright white (#FFFFFF); `proof` renders muted Athos gray (#8E8E93).
 * Concept #4 ("Best Overall") is the live production hero. The others are kept
 * here for A/B tests or future swaps: change PRODUCTION_HERO_ID to swap.
 * Note: no concept references a client-count cap. Keep it that way.
 */
export type HeroStyle =
  | 'Direct Fractional CRO (Seat Ownership)'
  | 'Problem-First ("Pain Pays")'
  | 'System & AI-Forward (Strategic Compression™)'
  | 'Category-of-One & Prestige (Warm-Intro Closer)'
  | 'Ultra-Short & Editorial (Big Typography)';

export interface HeroConcept {
  id: number;
  style: HeroStyle;
  lead: string;
  proof: string;
  /** Gemini's three top picks, for reference. */
  pick?: 'Best Overall' | 'Best for Mid-Market / PE Conversion' | 'Best Punchy Editorial Hook';
}

export const HERO_CONCEPTS: HeroConcept[] = [
  // Style 1: Direct Fractional CRO (Seat Ownership)
  { id: 1, style: 'Direct Fractional CRO (Seat Ownership)', lead: 'I step in as your Fractional CRO', proof: 'to rebuild the revenue engine and lead your team.' },
  { id: 2, style: 'Direct Fractional CRO (Seat Ownership)', lead: 'Your Fractional CRO for stalled growth,', proof: 'trusted by Fortune 500 leaders, PE teams, and 215+ CEOs.' },
  { id: 3, style: 'Direct Fractional CRO (Seat Ownership)', lead: 'Put a 4x Founder in the revenue seat', proof: 'and turn stalled growth into a system that runs.' },
  { id: 4, style: 'Direct Fractional CRO (Seat Ownership)', lead: 'The Fractional CRO behind 215+ CEOs,', proof: 'Fortune 500 leaders, and America’s fastest-growing brands.', pick: 'Best Overall' },

  // Style 2: Problem-First ("Pain Pays")
  { id: 5, style: 'Problem-First ("Pain Pays")', lead: 'Your success outgrew your systems.', proof: 'I rebuild your revenue engine so it runs without you.', pick: 'Best Punchy Editorial Hook' },
  { id: 6, style: 'Problem-First ("Pain Pays")', lead: 'Stop patching a broken revenue engine.', proof: 'I diagnose the real problem and rebuild it in weeks.' },
  { id: 7, style: 'Problem-First ("Pain Pays")', lead: 'When growth stalls, advice isn’t enough.', proof: 'I step in, fix the engine, and own the outcome.' },
  { id: 8, style: 'Problem-First ("Pain Pays")', lead: 'I fix the revenue problem', proof: 'founders are still carrying on their own shoulders.' },

  // Style 3: System & AI-Forward (Strategic Compression™)
  { id: 9, style: 'System & AI-Forward (Strategic Compression™)', lead: 'AI-powered revenue engines, rebuilt in weeks', proof: 'using my Strategic Compression™ system.' },
  { id: 10, style: 'System & AI-Forward (Strategic Compression™)', lead: 'I pair Fractional CRO leadership with live AI systems', proof: 'that fix stalled growth fast.', pick: 'Best for Mid-Market / PE Conversion' },
  { id: 11, style: 'System & AI-Forward (Strategic Compression™)', lead: 'Strategic Compression™ for stalled teams:', proof: 'real revenue leadership and deployed AI that drives growth.' },
  { id: 12, style: 'System & AI-Forward (Strategic Compression™)', lead: 'Strategy is cheap. Systems scale.', proof: 'I step in as Fractional CRO and build your AI revenue engine.' },

  // Style 4: Category-of-One & Prestige (Warm-Intro Closer)
  { id: 13, style: 'Category-of-One & Prestige (Warm-Intro Closer)', lead: 'The fractional executive behind Fortune 500 leaders, award-winning celebrities,', proof: 'and $600M+ in client growth.' },
  { id: 14, style: 'Category-of-One & Prestige (Warm-Intro Closer)', lead: 'Built 4 companies. Advised 215+ CEOs.', proof: 'Now I rebuild revenue engines for mid-market and PE teams.' },
  { id: 15, style: 'Category-of-One & Prestige (Warm-Intro Closer)', lead: '$600M+ in verified client revenue,', proof: 'built behind closed doors with Fortune 500 leaders and 215+ CEOs.' },
  { id: 16, style: 'Category-of-One & Prestige (Warm-Intro Closer)', lead: 'The executive behind the leaders you know—', proof: 'rebuilding revenue engines across 20+ industries.' },

  // Style 5: Ultra-Short & Editorial (Big Typography)
  { id: 17, style: 'Ultra-Short & Editorial (Big Typography)', lead: 'I rebuild broken revenue engines', proof: 'for mid-market and PE-backed teams.' },
  { id: 18, style: 'Ultra-Short & Editorial (Big Typography)', lead: 'Fix the engine.', proof: 'Not the symptoms.' },
  { id: 19, style: 'Ultra-Short & Editorial (Big Typography)', lead: 'Fractional CRO. Deployed AI.', proof: 'Real revenue.' },
  { id: 20, style: 'Ultra-Short & Editorial (Big Typography)', lead: 'See the real problem first.', proof: 'Rebuild the engine fast.' },
];

export const PRODUCTION_HERO_ID = 4;

/** Supporting hero copy that ships with the production concept. */
export const PRODUCTION_HERO = {
  eyebrow: 'Fractional CRO',
  eyebrowAccent: 'Strategic Compression™',
  locationPill: 'Franklin, TN (Greater Nashville Area)',
  subheadline:
    'For $10M–$100M+ and PE-backed teams with stalled growth or an empty leadership seat. I pair 3,800+ mapped CEO decisions with deployed AI tools to rebuild your pipeline in weeks, not years.',
  primaryCta: { label: 'Book a 30-Day Diagnostic', href: '/contact/?topic=diagnostic' },
  secondaryCta: { label: 'See How We Work', href: '/services/' },
  portraitBadge: 'Selective Partnerships',
  portraitCaption: { name: 'Nick Cavuoto', role: '4x Founder • Creator of Strategic Compression™', stat: '3,800+ Decisions' },
  proofStrip: [
    { text: '$600M+ Verified Client Revenue', tone: 'strong' },
    { text: '215+ CEOs Advised', tone: 'normal' },
    { text: '3,800+ Mapped Decisions (Strategic Compression™)', tone: 'accent' },
    { text: '4x Founder & CEO', tone: 'normal' },
  ],
} as const;

export const productionConcept = (): HeroConcept =>
  HERO_CONCEPTS.find((c) => c.id === PRODUCTION_HERO_ID) ?? HERO_CONCEPTS[3]!;
