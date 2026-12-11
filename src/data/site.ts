export const SITE = {
  name: 'Nick Cavuoto',
  legalName: 'CavuotoX, Inc.',
  url: 'https://nickcavuoto.com',
  email: 'nick@nickcavuoto.com',
  phoneDisplay: '(615) 802-4643',
  phoneHref: 'tel:16158024643',
  location: 'Franklin, TN (Greater Nashville Area)',
  locationShort: 'Franklin, TN (Greater Nashville • BNA)',
  airport: 'Nashville, TN (BNA)',
  title: 'Nick Cavuoto | The Fractional CRO Behind 215+ CEOs & Fortune 500 Leaders',
  description:
    'Nick Cavuoto is a Fractional CRO, 4x Founder, and creator of Strategic Compression™ helping $10M–$100M+ and PE-backed teams rebuild stalled revenue engines with deployed AI.',
  ogImage: '/og-home.jpg',
  social: {
    linkedin: 'https://www.linkedin.com/in/nickcavuoto',
    x: 'https://x.com/nickcavuoto',
    instagram: 'https://www.instagram.com/nickcavuoto',
    youtube: 'https://www.youtube.com/@nick.cavuoto',
    facebook: 'https://www.facebook.com/realnickcavuoto',
  },
} as const;

export const NAV = [
  { label: 'Home', href: '/', id: 'home' },
  { label: 'About', href: '/about/', id: 'about' },
  { label: 'Services', href: '/services/', id: 'services' },
  { label: 'Blog', href: '/blog/', id: 'blog' },
  { label: 'Podcast', href: '/secondtonone/', id: 'secondtonone' },
  { label: 'Contact', href: '/contact/', id: 'contact' },
] as const;

export const FOOTER_LEGAL = [
  { label: 'Privacy', href: '/privacy-policy/' },
  { label: 'Terms', href: '/terms/' },
  { label: 'Disclaimer', href: '/disclaimer/' },
  { label: 'Accessibility', href: '/accessibility/' },
] as const;

/** Fortune 500 pedigree + media features. Public brands and media only. */
export const MARQUEE_BRANDS = [
  { name: 'Microsoft', desc: 'Fortune 500 Partner', icon: 'M' },
  { name: 'Google', desc: 'Fortune 500 Partner', icon: 'G' },
  { name: 'TikTok', desc: 'Global Platform Partner', icon: 'T' },
  { name: 'Verizon', desc: 'Fortune 500 Partner', icon: 'V' },
  { name: 'Paychex', desc: '$1.25B Portfolio Records', icon: 'P' },
  { name: 'Cross Country Mortgage', desc: 'America’s #1 Retail Lender', icon: 'C' },
  { name: 'Forbes', desc: 'Featured Media', icon: 'F' },
  { name: 'Entrepreneur', desc: 'Featured Media', icon: 'E' },
  { name: 'ABC', desc: 'Broadcast Feature', icon: 'A' },
  { name: 'NBC', desc: 'Broadcast Feature', icon: 'N' },
  { name: 'Fox', desc: 'Broadcast Feature', icon: 'F' },
  { name: 'Apple TV', desc: 'Streaming Feature', icon: 'A' },
  { name: 'TEDx', desc: 'Editor’s Pick Speaker', icon: 'T' },
] as const;

export const OFFICIAL_BIO =
  'Nick Cavuoto is a fifth-generation founder, CEO of CavuotoX, Inc., and creator of the Strategic Compression™ operating system. He is the fractional executive behind Fortune 500 leaders, PE-backed mid-market teams, award-winning celebrities, and America’s fastest-growing brands. Nick has built 4 companies as CEO and advised more than 215 other CEOs, driving over $600M in verified client revenue across 20+ industries. Featured on Forbes, Entrepreneur, ABC, NBC, Fox, and Apple TV, Nick is a TEDx Editor’s Pick speaker who pairs human behavior psychology with live AI revenue systems.';

/** ⌘K quick-jump items. Blog posts are appended at build time. */
export const CMDK_ITEMS: { label: string; tag: string; href?: string; action?: 'copy-bio' | 'copy-email' }[] = [
  { label: 'Book a 30-Day Strategic Compression™ Diagnostic', tag: 'Start Here', href: '/contact/?topic=diagnostic' },
  { label: 'Go to Homepage', tag: 'Page', href: '/' },
  { label: 'Go to About (Story & 3,800+ Mapped Decisions)', tag: 'Page', href: '/about/' },
  { label: 'Go to Services (30-Day Diagnostic + 3 Engagements)', tag: 'Page', href: '/services/' },
  { label: 'Service 01: Fractional CRO & Revenue Leadership', tag: 'Service', href: '/services/#service-fractional' },
  { label: 'Service 02: Private 1:1 Executive Advisory', tag: 'Service', href: '/services/#service-advisory' },
  { label: 'Service 03: Keynote Speaking & PE Workshops', tag: 'Service', href: '/services/#service-speaking' },
  { label: 'Go to Blog (Notes From Behind Closed Doors)', tag: 'Page', href: '/blog/' },
  { label: 'Go to Podcast: Second to None', tag: 'Podcast', href: '/secondtonone/' },
  { label: 'Go to Contact (Smart Intake & Direct Line)', tag: 'Contact', href: '/contact/' },
  { label: 'Copy Official Speaker Bio', tag: 'Bio', action: 'copy-bio' },
  { label: 'Copy Direct Email (nick@nickcavuoto.com)', tag: 'Email', action: 'copy-email' },
];
