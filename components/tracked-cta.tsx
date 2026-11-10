"use client";

import type { ReactNode } from "react";
import { pushEvent } from "@/lib/analytics";

interface TrackedCtaProps {
  href: string;
  children: ReactNode;
  className?: string;
  /** dataLayer event name, e.g. "assessment_form_click" or "whatsapp_click". */
  event: string;
  /** Where on the page the CTA sits, e.g. "collab_hero". */
  source: string;
  /** Open in a new tab (external links such as the Google Form or WhatsApp). */
  external?: boolean;
}

/** Anchor that pushes a GTM dataLayer event on click. Server pages cannot attach onClick themselves. */
export function TrackedCta({
  href,
  children,
  className,
  event,
  source,
  external = false,
}: TrackedCtaProps) {
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => pushEvent({ event, source })}
    >
      {children}
    </a>
  );
}
