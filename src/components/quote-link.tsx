"use client";

import type { ReactNode } from "react";

export const SELECT_SERVICE_EVENT = "gc:select-service";

/**
 * Link to the quote form. If the form is on the current page it scrolls there
 * (and pre-selects the service); otherwise it navigates to /contact.
 */
export function QuoteLink({
  service,
  propertyType,
  className,
  children,
  onNavigate,
}: {
  service?: string;
  propertyType?: string;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
}) {
  const params = new URLSearchParams();
  if (service) params.set("service", service);
  if (propertyType) params.set("property", propertyType);
  const qs = params.toString();
  const href = `/contact${qs ? `?${qs}` : ""}#quote`;

  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        onNavigate?.();
        const form = document.getElementById("quote");
        if (!form) return; // fall through to /contact
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: { service, propertyType } }));
        form.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        history.replaceState(null, "", "#quote");
        window.setTimeout(() => document.getElementById("quote-name")?.focus({ preventScroll: true }), 600);
      }}
    >
      {children}
    </a>
  );
}
