import { siteConfig } from "../config/site";

const CONSENT_STORAGE_KEY = "officien_analytics_consent";

type GtagFn = (...args: unknown[]) => void;
type FbqFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
    fbq?: FbqFn;
    _fbq?: FbqFn;
  }
}

let scriptsLoaded = false;

/** Return true only when the visitor has explicitly accepted analytics cookies. */
export function hasConsent(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) === "accepted";
  } catch {
    return false;
  }
}

/** Return true if the user has already made any consent choice (accepted or declined). */
export function hasConsentChoice(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return val === "accepted" || val === "declined";
  } catch {
    return false;
  }
}

/** Persist the user's analytics consent choice and initialize scripts if accepted. */
export function setConsent(accepted: boolean): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      accepted ? "accepted" : "declined"
    );
  } catch {
    // Ignore storage errors
  }

  if (accepted) {
    initAnalyticsIfConsented();
  }
}

function loadGoogleAnalytics(gaId: string): void {
  if (document.querySelector(`script[data-ga-id="${gaId}"]`)) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", gaId, { anonymize_ip: true });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  script.dataset.gaId = gaId;
  document.head.appendChild(script);
}

function loadMetaPixel(pixelId: string): void {
  if (document.querySelector(`script[data-meta-pixel="${pixelId}"]`)) {
    return;
  }

  if (!window.fbq) {
    const fbqImpl = function fbq(...args: unknown[]) {
      (fbqImpl as unknown as { queue: unknown[] }).queue.push(args);
    } as FbqFn & {
      callMethod?: (...args: unknown[]) => void;
      queue: unknown[];
      push: (...args: unknown[]) => number;
      loaded: boolean;
      version: string;
    };
    fbqImpl.queue = [];
    fbqImpl.push = (...args: unknown[]) => fbqImpl.queue.push(args);
    fbqImpl.loaded = true;
    fbqImpl.version = "2.0";
    window.fbq = fbqImpl;
    window._fbq = fbqImpl;
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  script.dataset.metaPixel = pixelId;
  document.head.appendChild(script);

  window.fbq("init", pixelId);
  window.fbq("track", "PageView");
}

/**
 * Load GA4 and Meta Pixel scripts ONLY when explicit consent is granted
 * and the corresponding environment IDs are configured.
 */
export function initAnalyticsIfConsented(): void {
  if (typeof window === "undefined" || scriptsLoaded || !hasConsent()) {
    return;
  }

  const { gaId, metaPixelId } = siteConfig.analytics;
  if (!gaId && !metaPixelId) {
    return;
  }

  scriptsLoaded = true;
  if (gaId) {
    loadGoogleAnalytics(gaId);
  }
  if (metaPixelId) {
    loadMetaPixel(metaPixelId);
  }
}

/** Track a conversion event when analytics consent and IDs are active. */
export function trackEvent(
  eventName: "Lead" | "Contact",
  params?: Record<string, unknown>
): void {
  if (typeof window === "undefined" || !hasConsent()) {
    return;
  }

  const { gaId, metaPixelId } = siteConfig.analytics;
  if (gaId && typeof window.gtag === "function") {
    window.gtag("event", eventName === "Lead" ? "generate_lead" : "contact", params ?? {});
  }
  if (metaPixelId && typeof window.fbq === "function") {
    window.fbq("track", eventName, params ?? {});
  }
}
