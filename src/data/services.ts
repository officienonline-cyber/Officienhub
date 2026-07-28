export interface ServiceDetail {
  deliverables: string[];
  process: string[];
  benefits: string[];
  idealFor: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  details: ServiceDetail;
}

export const servicesData: Service[] = [
  {
    id: "content-creation",
    number: "01",
    title: "Social Media Content Creation",
    description: "High-performing visual posts, viral Reels, and high-converting graphic carousels tailored to your brand identity.",
    iconName: "Video",
    details: {
      deliverables: [
        "12–20 Custom Graphic Carousels & Static Posts per month",
        "4–8 High-FPS Edited Reels / Shorts with scroll-stopping hooks",
        "Bespoke brand visual templates & Figma design files",
        "Color palette & typography alignment for D2C aesthetics",
      ],
      process: [
        "Brand Vibe Alignment & Visual Moodboard sign-off",
        "Scriptwriting, hook testing, and multi-slide design drafting",
        "2 rounds of review followed by final asset export in 4K/HD",
      ],
      benefits: [
        "Consistent premium brand image across Instagram & LinkedIn",
        "3x to 5x higher organic engagement compared to standard posts",
        "100% full commercial rights ownership of all design files",
      ],
      idealFor: "E-commerce & D2C brands looking for a clean, cohesive visual grid.",
    },
  },
  {
    id: "ugc-brands",
    number: "02",
    title: "UGC for Brands & Ecommerce",
    description: "Authentic, relatable User-Generated Content created by real creators to build trust and scale ad conversions.",
    iconName: "Users",
    badge: "High ROI",
    details: {
      deliverables: [
        "Vetted creator matching based on your product category",
        "Raw unboxing, product reaction, and problem-solution video clips",
        "High-converting ad script formulas (Hook -> Problem -> Proof -> CTA)",
        "Fully licensed video ads formatted for Meta Ads & TikTok",
      ],
      process: [
        "Product seeding & creator brief distribution",
        "Creator footage filming & raw asset collection",
        "Dynamic video editing, captions, motion graphics, and sound design",
      ],
      benefits: [
        "Authentic social proof that cold audiences instantly trust",
        "Up to 4.2x higher Return on Ad Spend (ROAS) on paid channels",
        "Zero hassle creator outreach or licensing negotiations",
      ],
      idealFor: "Skincare, fashion, health, and consumer tech brands running Meta Ads.",
    },
  },
  {
    id: "ai-copywriting",
    number: "03",
    title: "AI Copywriting (LinkedIn)",
    description: "Thought-leadership content, founder stories, and conversion-focused copy engineered for high organic reach.",
    iconName: "Sparkles",
    details: {
      deliverables: [
        "Weekly LinkedIn posts & thought-leadership articles",
        "Founder personal brand story positioning",
        "Data-backed viral hooks and formatting engineered for dwell time",
        "Call-to-Action strategy driving website visits and inbound leads",
      ],
      process: [
        "15-minute weekly interview or async voice note recap",
        "AI-assisted structuring & human copywriting polish",
        "Scheduled publishing during peak engagement hours",
      ],
      benefits: [
        "Establishes founders as industry authorities on LinkedIn",
        "Generates organic B2B partnerships and investor interest",
        "Scales profile impressions without spending hours writing",
      ],
      idealFor: "D2C founders, agency owners, and executive leaders.",
    },
  },
  {
    id: "content-repurposing",
    number: "04",
    title: "Content Repurposing",
    description: "Turn long-form YouTube videos, podcasts, and blogs into dozens of bite-sized Instagram Reels and Shorts.",
    iconName: "Repeat",
    details: {
      deliverables: [
        "10+ Short-form vertical video clips from 1 long-form video",
        "Dynamic animated captions, emojis, and sound effects",
        "Multi-platform optimization (Reels, Shorts, TikTok)",
        "Key takeaway graphic carousels extracted from long-form copy",
      ],
      process: [
        "Timestamping high-retention moments from your source video",
        "Vertical 9:16 re-framing & fast-paced motion editing",
        "Caption generation & final multi-channel scheduling",
      ],
      benefits: [
        "10x your content output without creating new assets from scratch",
        "Dominates multiple video platforms effortlessly",
        "Drives cross-platform audience migration back to your main channel",
      ],
      idealFor: "Podcasters, YouTubers, webinars, and long-form video creators.",
    },
  },
  {
    id: "social-management",
    number: "05",
    title: "Social Media Management",
    description: "End-to-end publishing, content calendar planning, active community engagement, and weekly performance reporting.",
    iconName: "BarChart3",
    details: {
      deliverables: [
        "Full content calendar management in Notion / Later",
        "Daily scheduled publishing & caption uploading",
        "Active community outreach & comment replies",
        "Weekly analytics dashboard & KPI strategy call",
      ],
      process: [
        "Calendar sign-off every Monday morning",
        "Daily posting and proactive comment & DM nurturing",
        "Friday performance review and trend adaptation",
      ],
      benefits: [
        "Completely removes social media operations from your workload",
        "Nurtures followers into loyal repeat buyers through active community care",
        "Clear metric visibility on reach, saves, shares, and website clicks",
      ],
      idealFor: "Busy D2C founders wanting hands-free social channel growth.",
    },
  },
  {
    id: "caption-hashtag",
    number: "06",
    title: "Caption & Hashtag Research",
    description: "Data-driven SEO captions, targeted hashtag strategies, and strategic call-to-actions that drive profile actions.",
    iconName: "Hash",
    details: {
      deliverables: [
        "Search-optimized Instagram captions with keyword integration",
        "Niche hashtag clusters tailored to your account reach tier",
        "High-converting micro-copy & Call to Action (CTA) triggers",
        "SEO keyword strategy for Instagram Search discovery",
      ],
      process: [
        "Competitor SEO audit and niche hashtag volume analysis",
        "Custom hashtag set creation (Low, Medium, High competition)",
        "Caption template integration for instant posting",
      ],
      benefits: [
        "Improves discoverability on Instagram Explore & Search",
        "Increases profile conversion rates from visitor to follower",
        "Ensures every post includes a clear action-driving closing statement",
      ],
      idealFor: "Brands wanting to maximize organic search discoverability.",
    },
  },
];
