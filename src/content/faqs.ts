export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqsHeading = {
  title: 'Questions before you start.',
  description: 'How we work, how quotes work and what you get.',
} as const;

export const faqs: FaqItem[] = [
  {
    id: 'services-offered',
    question: 'What does Officien Hub do?',
    answer:
      'We offer seven services: AI Automation, AI Agents, Content Creation, Digital Marketing, YouTube Management, Founder Personal Branding and Social Media Management. You can book one or combine several in a monthly plan.',
  },
  {
    id: 'who-officien-hub-works-with',
    question: 'What types of businesses do you work with?',
    answer:
      'We are based in Rajkot, Gujarat, and work with local businesses, Indian D2C brands and founders around the world. That includes retail, jewellery, food and beverage, real estate, education, healthcare, manufacturing, professional services and creators.',
  },
  {
    id: 'custom-quotes',
    question: 'How do I get a price?',
    answer:
      'Send the form with the services you need and a few details about your business. We review it personally and reply within one business day with the next step and a quote for your scope.',
  },
  {
    id: 'plan-differences',
    question: 'What is the difference between Starter, Growth and the Full Plan?',
    answer:
      'Starter covers a monthly content calendar, 12 social media posts, 4 edited Reels or Shorts, captions, scheduled publishing and a monthly summary. Growth moves up to 16 posts and 8 Reels or Shorts across two platforms, and adds Meta Ads management, ad creative testing and a review call every two weeks. The Full Plan includes everything in Growth, plus 4 long-form YouTube videos, founder personal branding, one AI automation or agent, priority support and a weekly review call.',
  },
  {
    id: 'maintenance-plans',
    question: 'What do the maintenance plans cover?',
    answer:
      'They keep systems that are already live in working order. Automation Care covers workflow monitoring, fixes when a connection breaks, message and rule updates, and a monthly activity summary. Full Care adds AI agent review and retraining, priority support and a monthly improvement call.',
  },
  {
    id: 'standalone-addon-services',
    question: 'Can I book a single post or video without a monthly plan?',
    answer:
      'Yes. We take on single posts, carousels, festival creatives and video edits. Tell us what you need in the form and we will quote for that piece of work.',
  },
  {
    id: 'ai-agents',
    question: 'What is an AI agent, and how is it different from automation?',
    answer:
      'An automation follows set steps, such as saving an enquiry to your CRM and sending a WhatsApp follow-up. An AI agent holds a conversation: it answers questions from your own business information, takes bookings and hands over to your team when a person is needed.',
  },
  {
    id: 'ai-automation-prerequisites',
    question: 'What do you need from me to set up WhatsApp and CRM automation?',
    answer:
      'On the discovery call we map where your enquiries come from, your WhatsApp Business setup, and the CRM or spreadsheets you already use. We then build and connect the workflows for you. Any third-party platform or API subscriptions are billed at cost.',
  },
  {
    id: 'youtube-management',
    question: 'How does YouTube management work?',
    answer:
      'You record, and we run the channel around your recordings. That means topic research, scripts, long-form and Shorts editing, thumbnails, titles, descriptions, publishing and channel reporting. The Full Plan includes 4 long-form videos a month.',
  },
  {
    id: 'ai-and-human-creative',
    question: 'Will my content look AI-generated?',
    answer:
      'We use AI to speed up research, first drafts, repurposing and lead follow-up. People lead every creative direction, design, video edit and campaign decision, and check the work before it reaches you.',
  },
  {
    id: 'onboarding-and-turnaround',
    question: 'How quickly can we start?',
    answer:
      'Onboarding usually takes 3 to 5 business days after your discovery call and the handover of your brand files. Once the monthly calendar is agreed, content arrives on a weekly schedule with set review windows.',
  },
  {
    id: 'revisions-process',
    question: 'How many rounds of revisions are included?',
    answer:
      'Each deliverable includes two structured rounds of revisions. We agree on brand guidelines, tone and visual references first, so changes stay focused.',
  },
  {
    id: 'content-and-system-ownership',
    question: 'Who owns the content and automations you make?',
    answer:
      'You do. All final approved graphics, videos, ad creatives, copy and custom workflows built for your business are yours once the invoices for them are settled.',
  },
  {
    id: 'meta-ads-spend-and-reporting',
    question: 'Is ad budget included in Meta Ads management?',
    answer:
      'No. You pay your ad budget directly to Meta from your own ad account, so the billing stays visible to you. Our management fee is quoted separately, and ads management is part of the Growth and Full Plans.',
  },
];
