export interface PricingTier {
  id: string;
  name: string;
  price: string;
  cadence?: string;
  description: string;
  badge?: string;
  features: string[];
  ctaLabel: string;
  preselectService: string;
}

export interface AddonPrice {
  service: string;
  startingPrice: string;
  note?: string;
}

export const pricingHeading = {
  eyebrow: 'Transparent Pricing',
  title: 'Plans Built for Every Stage of Growth.',
  description:
    'Start with structured monthly content management or request a custom growth & automation stack.',
} as const;

export const pricingTiers: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '₹7,000',
    cadence: '/ month',
    description:
      'Structured monthly social media management and consistent visual content for growing brands.',
    badge: 'Recommended',
    features: [
      'Monthly content calendar & creative planning',
      '12 custom social media posts & graphics',
      '4 edited short-form Reels / Shorts',
      'Captions, keywords & targeted hashtags',
      'Scheduled publishing & account management',
      'Monthly performance summary report',
    ],
    ctaLabel: 'Choose Starter',
    preselectService: 'Social Media Management',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 'Custom Quote',
    description:
      'Expanded content production, UGC ad creatives and Meta Ads management built to drive qualified demand.',
    features: [
      'Higher-volume posts, carousels & Reels',
      'UGC-style & product ad creative production',
      'Meta Ads strategy, setup & audience targeting',
      'Ongoing creative testing & conversion tracking',
      'Bi-weekly performance review & optimization',
    ],
    ctaLabel: 'Get Growth Plan',
    preselectService: 'Meta Ads',
  },
  {
    id: 'scale',
    name: 'Scale',
    price: 'Custom Quote',
    description:
      'Full-stack creative, founder branding, high-converting web presence and custom AI automation workflows.',
    features: [
      'Multi-platform content & personal branding',
      'AI lead qualification & WhatsApp workflows',
      'CRM integration & automated follow-ups',
      'Conversion-focused landing pages & SEO',
      'Dedicated strategy cadence & custom reporting',
    ],
    ctaLabel: 'Talk to Our Team',
    preselectService: 'AI Automation',
  },
];

export const addonPrices: AddonPrice[] = [
  {
    service: 'Simple social media post',
    startingPrice: '₹300',
    note: 'Single static graphic aligned to your brand style',
  },
  {
    service: 'Premium post',
    startingPrice: '₹500',
    note: 'Custom layout, visual hierarchy & tailored copy',
  },
  {
    service: 'Festival / carousel creative',
    startingPrice: '₹700',
    note: 'Multi-slide carousel or seasonal campaign visual',
  },
  {
    service: '15-sec video editing',
    startingPrice: '₹599',
    note: 'Crisp pacing, captions & sound design for short Reels',
  },
  {
    service: '30-sec video editing',
    startingPrice: '₹999',
    note: 'Hook polish, motion graphics & vertical formatting',
  },
  {
    service: '60-sec video editing',
    startingPrice: '₹1,999',
    note: 'Narrative short-form edit with B-roll & dynamic subtitles',
  },
  {
    service: 'Additional social platform',
    startingPrice: '₹2,000 / month',
    note: 'Cross-channel adaptation & scheduled publishing',
  },
  {
    service: 'Meta Ads management',
    startingPrice: '₹7,000 / month',
    note: 'Campaign setup, targeting & reporting (excl. ad spend)',
  },
];
