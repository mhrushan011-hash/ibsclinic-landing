"use client";

import { useEffect } from "react";
import { captureFirstTouch } from "@/lib/attribution";
import { pushEvent } from "@/lib/analytics";

/**
 * Mounted once in the root layout.
 * 1. Saves first-touch referrer/UTM/landing page for lead attribution.
 * 2. Pushes a `contact_click` dataLayer event for every WhatsApp or phone link,
 *    with the page path, so GA4 (via GTM) can report calls/WhatsApp per page.
 */
export function AttributionCapture(): null {
  useEffect(() => {
    captureFirstTouch();

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const channel = href.startsWith("tel:")
        ? "phone"
        : href.includes("wa.me/") || href.includes("api.whatsapp.com")
          ? "whatsapp"
          : null;
      if (!channel) return;
      pushEvent({
        event: "contact_click",
        contact_channel: channel,
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
