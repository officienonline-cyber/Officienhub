export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}

const STORAGE_KEY = "officien_utm_params";
const UTM_KEYS: Array<keyof UtmParams> = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
];

/**
 * Read UTM parameters from the current URL query string, persist them in
 * sessionStorage across route changes, and return the merged object.
 */
export function getUtmParams(): UtmParams {
  if (typeof window === "undefined") {
    return {};
  }

  let stored: UtmParams = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      for (const key of UTM_KEYS) {
        const value = parsed[key];
        if (typeof value === "string" && value.trim()) {
          stored[key] = value.trim();
        }
      }
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }

  try {
    const search = new URLSearchParams(window.location.search);
    let updated = false;
    for (const key of UTM_KEYS) {
      const value = search.get(key)?.trim();
      if (value) {
        stored[key] = value;
        updated = true;
      }
    }
    if (updated) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    }
  } catch {
    // Ignore storage write errors in restricted contexts
  }

  return stored;
}
