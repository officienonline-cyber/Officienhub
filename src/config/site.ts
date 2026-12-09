export const siteConfig = {
  name: "Officien Hub",
  wordmark: "OFFICIEN HUB",
  legalName: "Officien Hub",
  location: "Rajkot, Gujarat, India",
  areaServed: ["Rajkot", "Gujarat", "India", "Global"],
  url: import.meta.env.VITE_SITE_URL || "https://officienhub.com",
  email: import.meta.env.VITE_CONTACT_EMAIL || "hello@officienhub.com",
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || "",
  whatsappDefaultMessage:
    "Hi Officien Hub, I'd like to discuss a content, marketing or automation project.",
  socials: {
    instagram: import.meta.env.VITE_INSTAGRAM_URL || "",
    linkedin: import.meta.env.VITE_LINKEDIN_URL || "",
    x: import.meta.env.VITE_X_URL || "",
    youtube: import.meta.env.VITE_YOUTUBE_URL || "",
  },
  analytics: {
    gaId: import.meta.env.VITE_GA_ID || "",
    metaPixelId: import.meta.env.VITE_META_PIXEL_ID || "",
  },
  turnstileSiteKey: import.meta.env.VITE_TURNSTILE_SITE_KEY || "",
  // OWNER CHECK: Confirm GST, ad spend, UGC talent fees, and third-party software exclusions before launch.
  pricingNote:
    "Prices exclude GST, ad spend, UGC talent fees and third-party software unless stated otherwise.",
} as const;
