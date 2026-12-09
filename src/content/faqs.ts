export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqsHeading = {
  eyebrow: 'FAQs',
  title: "Questions? We've Got Answers.",
  description:
    'Clear answers on how we work, pricing, deliverables and timelines.',
} as const;

export const faqs: FaqItem[] = [
  {
    id: 'who-officien-hub-works-with',
    question: 'What types of businesses does Officien Hub work with?',
    answer:
      'Based in Rajkot, Gujarat, we partner with local businesses, Indian D2C brands, and global founders across retail, jewellery, food & beverage, real estate, education, healthcare, manufacturing, professional services and creator-led brands.',
  },
  {
    id: 'starter-plan-scope',
    question: 'What is included in the ₹7,000/month Starter plan?',
    answer:
      'The Starter plan includes a monthly content calendar, 12 custom social media posts, 4 edited Reels or Shorts, captions and hashtag strategy, scheduled publishing, account management and a monthly performance summary. GST, paid ad spend, UGC talent fees and third-party software are excluded.',
  },
  {
    id: 'custom-growth-scale-quotes',
    question: 'How are Growth and Scale plans priced?',
    answer:
      'Growth and Scale plans are custom-quoted after a discovery call based on your monthly content volume, number of platforms, ad management requirements, website/SEO scope and AI automation complexity.',
  },
  {
    id: 'standalone-addon-services',
    question: 'Can we book individual posts, video edits or add-ons without a full retainer?',
    answer:
      'Yes. You can add standalone deliverables or test our studio with individual items such as simple posts (from ₹300), premium posts (from ₹500), festival/carousel creatives (from ₹700), video editing (from ₹599 for 15s, ₹999 for 30s, ₹1,999 for 60s), additional platforms (₹2,000/month) and Meta Ads management (from ₹7,000/month).',
  },
  {
    id: 'ai-and-human-creative',
    question: 'How do you combine AI workflows with human creativity?',
    answer:
      'We use AI to accelerate research, ideation, scripting drafts, repurposing and automated lead/CRM workflows. Every creative direction, visual design, video edit and campaign decision is led and quality-checked by our human team so your brand never feels generic.',
  },
  {
    id: 'onboarding-and-turnaround',
    question: 'How quickly can we get started and what is the typical turnaround?',
    answer:
      'Onboarding typically takes 3 to 5 business days after your discovery call and brand asset handover. Once aligned on your monthly calendar, content batches are delivered on a structured weekly schedule with clear review windows.',
  },
  {
    id: 'revisions-process',
    question: 'How many rounds of revisions are included?',
    answer:
      'Each deliverable includes two structured rounds of revisions. Because we align on brand guidelines, tone and visual references upfront, most assets are approved smoothly on the first or second pass.',
  },
  {
    id: 'content-and-system-ownership',
    question: 'Who owns the rights to the content and automation workflows created?',
    answer:
      'You retain full ownership of all final approved graphics, edited videos, ad creatives, copy and custom workflows built for your business once corresponding invoices are settled.',
  },
  {
    id: 'meta-ads-spend-and-reporting',
    question: 'Is ad budget included in Meta Ads management?',
    answer:
      'No—your Meta Ads media budget is paid directly to Meta from your own ad account so you keep complete billing transparency. Our management fee starts from ₹7,000/month or is scoped into a custom Growth/Scale plan.',
  },
  {
    id: 'ai-automation-prerequisites',
    question: 'What is needed to set up WhatsApp and CRM AI automation?',
    answer:
      'During discovery, we map your inquiry sources, WhatsApp Business setup and existing CRM or spreadsheet tools. We configure the integration and automated workflows for you, while any third-party platform or API subscriptions remain billed at cost.',
  },
];
