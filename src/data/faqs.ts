export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqsData: FAQItem[] = [
  {
    id: "turnaround",
    question: "What is your typical turn-around time for content delivery?",
    answer: "We work on a structured weekly production cycle. Content plans are delivered every Monday for approval, assets are produced Tue–Wed, and posts are scheduled 3–5 days prior to launch.",
  },
  {
    id: "revisions",
    question: "How many rounds of revisions are included?",
    answer: "Each piece of content includes 2 rounds of feedback and revisions. We align on visual moodboards and brand guidelines beforehand to minimize changes.",
  },
  {
    id: "content-ownership",
    question: "Who owns the rights to the content created?",
    answer: "You do. 100% of all graphics, video files, raw UGC footage, and written copy belong strictly to your brand upon final delivery.",
  },
  {
    id: "contract-length",
    question: "Is there a long-term contract or lock-in period?",
    answer: "No long-term lock-in. We operate on month-to-month retainers. You can scale your tier up, down, or pause with a simple 14-day notice.",
  },
  {
    id: "ugc-sourcing",
    question: "How do you handle User-Generated Content (UGC) sourcing?",
    answer: "We have an vetted network of creators across fashion, beauty, tech, and lifestyle niches. We manage creator outreach, product seeding, scripting, and licensing on your behalf.",
  },
  {
    id: "tools-used",
    question: "What tools and software does Officien Hub use?",
    answer: "We utilize Claude & AI copy suites for narrative structuring, Adobe Premiere Pro & After Effects for video editing, Figma for carousel layout design, and Notion/Later for content scheduling.",
  },
  {
    id: "industries",
    question: "What industries and brand niches do you specialize in?",
    answer: "We specialize in Direct-to-Consumer (D2C) ecommerce, beauty & skincare, apparel, consumer electronics, health & wellness, and founder-led personal brands.",
  },
];
