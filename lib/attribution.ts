/**
 * Lead attribution: which page a lead came from, and how the visitor first arrived.
 *
 * - First touch (external referrer + UTM tags + landing page) is saved once per
 *   browser session by <AttributionCapture>, before any internal navigation.
 * - pageUrl is the page the form was submitted on.
 * Both lead forms spread getAttribution() into the Sheet payload; the Apps Script
 * writes pageUrl, referrer, utmSource, utmMedium, utmCampaign columns.
 */

const STORAGE_KEY = "ibs_first_touch";

export interface FirstTouch {
  referrer: string;
  landingPage: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
}

export interface Attribution extends FirstTouch {
  pageUrl: string;
}

const EMPTY: FirstTouch = {
  referrer: "",
  landingPage: "",
  utmSource: "",
  utmMedium: "",
  utmCampaign: "",
};

function readStored(): FirstTouch | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<FirstTouch>) } : null;
  } catch {
    return null;
  }
}

/** Save first-touch data once per session. Safe to call on every page load. */
export function captureFirstTouch(): void {
  if (typeof window === "undefined" || readStored()) return;
  const params = new URLSearchParams(window.location.search);
  const ref = document.referrer;
  const external = ref && !ref.startsWith(window.location.origin) ? ref : "";
  const touch: FirstTouch = {
    referrer: external,
    landingPage: window.location.pathname,
    utmSource: params.get("utm_source") ?? "",
    utmMedium: params.get("utm_medium") ?? "",
    utmCampaign: params.get("utm_campaign") ?? "",
  };
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(touch));
  } catch {
    // Storage blocked (private mode): attribution falls back to empty values.
  }
}

/** Attribution fields for a lead payload. Never throws. */
export function getAttribution(): Attribution {
  if (typeof window === "undefined") return { ...EMPTY, pageUrl: "" };
  const touch = readStored() ?? EMPTY;
  return { ...touch, pageUrl: window.location.origin + window.location.pathname };
}
