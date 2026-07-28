export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
}

export const servicesData: Service[] = [
  {
    id: "content-creation",
    number: "01",
    title: "Social Media Content Creation",
    description: "High-performing visual posts, viral Reels, and high-converting graphic carousels tailored to your brand identity.",
    iconName: "Video",
  },
  {
    id: "ugc-brands",
    number: "02",
    title: "UGC for Brands & Ecommerce",
    description: "Authentic, relatable User-Generated Content created by real creators to build trust and scale ad conversions.",
    iconName: "Users",
    badge: "High ROI",
  },
  {
    id: "ai-copywriting",
    number: "03",
    title: "AI Copywriting (LinkedIn)",
    description: "Thought-leadership content, founder stories, and conversion-focused copy engineered for high organic reach.",
    iconName: "Sparkles",
  },
  {
    id: "content-repurposing",
    number: "04",
    title: "Content Repurposing",
    description: "Turn long-form YouTube videos, podcasts, and blogs into dozens of bite-sized Instagram Reels and Shorts.",
    iconName: "Repeat",
  },
  {
    id: "social-management",
    number: "05",
    title: "Social Media Management",
    description: "End-to-end publishing, content calendar planning, active community engagement, and weekly performance reporting.",
    iconName: "BarChart3",
  },
  {
    id: "caption-hashtag",
    number: "06",
    title: "Caption & Hashtag Research",
    description: "Data-driven SEO captions, targeted hashtag strategies, and strategic call-to-actions that drive profile actions.",
    iconName: "Hash",
  },
];
