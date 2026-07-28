export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  brand: string;
  avatar: string;
  metric: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: "testimonial-1",
    quote: "Officien Hub completely transformed our social presence. Our Instagram engagement jumped 310% in just 45 days, and their UGC ads drive over half our new acquiring customers.",
    author: "Rohan Sharma",
    role: "Founder & CEO",
    brand: "GlowAura Botanicals",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    metric: "+310% Engagement",
  },
  {
    id: "testimonial-2",
    quote: "Working with Officien Hub feels like having an in-house creative agency. They deliver sharp carousel designs and viral Reels on time, every single week without hand-holding.",
    author: "Ananya Iyer",
    role: "Head of Growth",
    brand: "Kuro Skincare",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
    metric: "1.2M Organic Reach",
  },
  {
    id: "testimonial-3",
    quote: "Their Monday-to-Friday structured workflow is a breath of fresh air. We know exactly what's being planned, created, and published. High quality, zero stress.",
    author: "Vikramaditya Mehta",
    role: "Co-Founder",
    brand: "UrbanFit Activewear",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    metric: "4.2x ROAS on UGC",
  },
  {
    id: "testimonial-4",
    quote: "If you're a D2C brand looking for content that actually converts rather than just looking pretty, Officien Hub is the absolute team to partner with.",
    author: "Priya Nair",
    role: "Marketing Lead",
    brand: "NutriPulse Wellness",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    metric: "3x Pipeline Growth",
  },
];
