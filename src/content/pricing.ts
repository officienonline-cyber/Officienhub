export type PlanGroup = 'growth' | 'care';

export interface PricingTier {
  id: string;
  group: PlanGroup;
  name: string;
  description: string;
  badge?: string;
  features: string[];
  ctaLabel: string;
  preselectService: string;
}

export const pricingHeading = {
  title: 'Monthly plans, quoted for your business.',
  description:
    'Start from the plan closest to what you need. Tell us about your business and we send you a custom quote.',
} as const;

export const planGroups: { id: PlanGroup; label: string; description: string }[] = [
  {
    id: 'growth',
    label: 'Growth retainers',
    description: 'Content, marketing and automation delivered every month.',
  },
  {
    id: 'care',
    label: 'Maintenance retainers',
    description: 'Monitoring, updates and fixes for systems that are already live.',
  },
];

export const pricingTiers: PricingTier[] = [
  {
    id: 'starter',
    group: 'growth',
    name: 'Starter',
    description: 'A consistent social presence for a growing local business.',
    features: [
      'Monthly content calendar',
      '12 social media posts',
      '4 edited Reels or Shorts',
      'Captions and scheduled publishing',
      'Monthly performance summary',
    ],
    ctaLabel: 'Get a quote',
    preselectService: 'Social Media Management',
  },
  {
    id: 'growth',
    group: 'growth',
    name: 'Growth',
    description: 'More content, plus ads to bring in enquiries.',
    features: [
      '16 social media posts',
      '8 edited Reels or Shorts',
      'Publishing on two platforms',
      'Meta Ads management',
      'Ad creative testing',
      'Review call every two weeks',
    ],
    ctaLabel: 'Get a quote',
    preselectService: 'Digital Marketing',
  },
  {
    id: 'full',
    group: 'growth',
    name: 'Full Plan',
    description: 'Content, YouTube, founder branding, ads and AI, run by one team.',
    badge: 'Everything included',
    features: [
      'Everything in Growth',
      '4 long-form YouTube videos',
      'Founder personal branding',
      'One AI automation or agent, built and managed',
      'Priority support',
      'Weekly review call',
    ],
    ctaLabel: 'Get a quote',
    preselectService: 'AI Automation',
  },
  {
    id: 'automation-care',
    group: 'care',
    name: 'Automation Care',
    description: 'Keep your WhatsApp and CRM workflows working.',
    features: [
      'Workflow monitoring',
      'Fixes when a connection breaks',
      'Message and rule updates',
      'Monthly activity summary',
    ],
    ctaLabel: 'Get a quote',
    preselectService: 'AI Automation',
  },
  {
    id: 'full-care',
    group: 'care',
    name: 'Full Care',
    description: 'Care for your automations and your AI agent, in one plan.',
    badge: 'Everything included',
    features: [
      'Everything in Automation Care',
      'AI agent review and retraining',
      'Priority support',
      'Monthly improvement call',
    ],
    ctaLabel: 'Get a quote',
    preselectService: 'AI Agents',
  },
];
