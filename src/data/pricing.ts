export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  highlighted?: boolean;
  badge?: string;
  features: string[];
  ctaText: string;
  ctaVariant: 'primary' | 'secondary';
}

export const pricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    price: "₹5,000 – ₹8,000",
    period: "/ month",
    description: "Ideal for early-stage brands building a consistent social baseline.",
    features: [
      "12 High-Quality Posts / Month",
      "4 Custom Reels / Shorts",
      "Caption & Targeted Hashtags",
      "Monthly Performance Summary",
    ],
    ctaText: "Get Started",
    ctaVariant: "secondary",
  },
  {
    id: "growth",
    name: "Growth",
    price: "₹10,000 – ₹15,000",
    period: "/ month",
    description: "For growing D2C brands ready to accelerate organic reach & conversions.",
    highlighted: true,
    badge: "Most Popular",
    features: [
      "20 High-Quality Posts / Month",
      "8 Custom Viral Reels & UGC Clips",
      "LinkedIn AI Copy & Repurposing",
      "Active Community & Comment Mgmt",
      "Weekly KPI Reporting & Sync Call",
    ],
    ctaText: "Scale Your Brand",
    ctaVariant: "primary",
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹20,000 – ₹30,000",
    period: "/ month",
    description: "Full-scale dedicated content studio & end-to-end social management.",
    features: [
      "30 High-Quality Posts & Carousels",
      "15 Custom Reels + UGC Creator Network",
      "Dedicated Content Manager & Copywriter",
      "Cross-Platform Repurposing (IG, YT, LI)",
      "Real-time Dashboard & Priority Support",
    ],
    ctaText: "Partner With Us",
    ctaVariant: "secondary",
  },
];
