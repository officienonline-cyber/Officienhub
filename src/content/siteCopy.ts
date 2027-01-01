export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Our Work', href: '#work' },
  { label: 'Plans', href: '#pricing' },
  { label: 'FAQs', href: '#faqs' },
];

export const navCta = {
  label: "Let's Talk",
  href: '#contact',
} as const;

export const heroContent = {
  headline: 'We Build Brands That Get Noticed. And Grow.',
  subheadline:
    'Content, marketing and AI systems from one team in Rajkot, for businesses and founders across India and beyond.',
  primaryCta: 'Book a Free Strategy Call',
  secondaryCta: 'Explore Our Work',
} as const;

export const aboutContent = {
  title: 'More Than an Agency. Your Growth Partner.',
  description:
    'Headquartered in Rajkot, Gujarat and working with brands across India and worldwide, Officien Hub bridges creative storytelling and practical technology so growing businesses turn attention into measurable pipeline.',
  pillars: [
    {
      title: 'Strategy',
      description:
        'Clear positioning, channel priorities and funnel planning grounded in your business model and audience—not guesswork.',
    },
    {
      title: 'Creativity',
      description:
        'Sharp short-form video, editorial carousels and UGC-style ad creatives crafted to earn attention and build brand trust.',
    },
    {
      title: 'Technology',
      description:
        'AI-assisted production pipelines, WhatsApp workflows and CRM integrations that keep leads warm and operations lean.',
    },
  ],
} as const;

export const contactContent = {
  title: "Let's Build Something That Grows.",
  subheadline:
    'Share your goals, timeline and the services you are exploring. We review every enquiry personally and respond within one business day.',
  ctaLabel: 'Get a Quote',
  successTitle: 'Enquiry received',
  successMessage:
    "Thank you for reaching out to Officien Hub. We've logged your project details and will get back to you within one business day.",
  errorTitle: 'Unable to Submit Right Now',
  errorMessage:
    "We couldn't complete your submission right now. Please retry below or reach out to us directly.",
} as const;

export const footerContent = {
  tagline:
    'AI-powered content, marketing and automation systems built for ambitious businesses in Rajkot, across India and worldwide.',
  quickLinks: [
    { label: 'Home', href: '/#hero' },
    { label: 'About', href: '/#about' },
    { label: 'Services', href: '/#services' },
    { label: 'Our Work', href: '/#work' },
    { label: 'Plans', href: '/#pricing' },
  ],
  serviceLinks: [
    { label: 'AI Automation', href: '/#services' },
    { label: 'AI Agents', href: '/#services' },
    { label: 'Content Creation', href: '/#services' },
    { label: 'Digital Marketing', href: '/#services' },
    { label: 'YouTube Management', href: '/#services' },
    { label: 'Founder Branding', href: '/#services' },
  ],
  copyright: `© ${new Date().getFullYear()} Officien Hub. All rights reserved.`,
} as const;
