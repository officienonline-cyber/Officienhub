export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQs', href: '#faqs' },
];

export const navCta = {
  label: "Let's Talk",
  href: '#contact',
} as const;

export const heroContent = {
  eyebrow: 'AI-POWERED CONTENT • MARKETING • AUTOMATION',
  headline: 'We Build Brands That Get Noticed. And Grow.',
  subheadline:
    'Officien Hub unites AI-powered production workflows, creative-first strategy and conversion-ready automation to help ambitious local and global businesses stand out and scale.',
  primaryCta: 'Book a Free Strategy Call',
  secondaryCta: 'Explore Our Work',
  trustIndicators: [
    'AI-Powered Workflows',
    'Creative-First Strategy',
    'Growth-Focused Execution',
  ],
} as const;

export const aboutContent = {
  eyebrow: 'About Officien Hub',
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
  eyebrow: 'Start a Project',
  title: "Let's Build Something That Grows.",
  subheadline:
    'Share your goals, timeline and the services you are exploring. We review every inquiry personally and respond within one business day.',
  ctaLabel: 'Submit Your Project',
  successTitle: 'Inquiry Received',
  successMessage:
    "Thank you for reaching out to Officien Hub. We've logged your project details and will get back to you within one business day.",
  errorTitle: 'Unable to Submit Right Now',
  errorMessage:
    "We couldn't complete your submission right now. Please retry below or reach out to us directly.",
} as const;

export const finalCtaContent = {
  title: 'Ready to Take Your Brand to the Next Level?',
  subheadline:
    'Whether you need consistent monthly content, performance ads or an automated lead workflow, let us build a system tailored to your business.',
  primaryCta: 'Start Your Project',
  secondaryCta: 'Talk on WhatsApp',
} as const;

export const footerContent = {
  tagline:
    'AI-powered content, marketing and automation systems built for ambitious businesses in Rajkot, across India and worldwide.',
  quickLinks: [
    { label: 'Home', href: '/#hero' },
    { label: 'About', href: '/#about' },
    { label: 'Services', href: '/#services' },
    { label: 'Our Work', href: '/#work' },
    { label: 'Pricing', href: '/#pricing' },
  ],
  serviceLinks: [
    { label: 'Content Marketing', href: '/#services' },
    { label: 'Social Media', href: '/#services' },
    { label: 'AI Automation', href: '/#services' },
    { label: 'Performance Ads', href: '/#services' },
    { label: 'Web Development', href: '/#services' },
  ],
  copyright: `© ${new Date().getFullYear()} Officien Hub. All rights reserved.`,
} as const;
