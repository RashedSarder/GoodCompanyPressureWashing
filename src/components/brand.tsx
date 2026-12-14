import Image from "next/image";
import logo from "@/assets/logo-good-company.png";
import logoLight from "@/assets/logo-good-company-light.png";
import { site } from "@/lib/site";

export function Logo({
  variant = "color",
  className = "",
  preload = false,
}: {
  variant?: "color" | "light";
  className?: string;
  preload?: boolean;
}) {
  return (
    <Image
      src={variant === "light" ? logoLight : logo}
      alt={site.name}
      className={`h-auto ${className}`}
      sizes="220px"
      preload={preload}
      loading={preload ? "eager" : undefined}
    />
  );
}

/** The spray fan from the logo, reused as a brand motif. */
export function SprayMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 24" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        <path d="M2 12h12" />
        <path d="M18 12h20" />
        <path d="M18 9.2 36.5 3.5" />
        <path d="M18 14.8 36.5 20.5" />
        <path d="M18 10.6 37.6 7.6" />
        <path d="M18 13.4 37.6 16.4" />
      </g>
    </svg>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow ${light ? "text-brand-300" : ""}`}>
      <SprayMark className="h-3 w-5 shrink-0" />
      {children}
    </p>
  );
}

export function Stars({ rating = 5, className = "h-4 w-4" }: { rating?: number; className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true" className={`${className} ${i < Math.round(rating) ? "text-star" : "text-ink-200"}`}>
          <path
            fill="currentColor"
            d="M10 1.5l2.6 5.5 6 .7-4.5 4.1 1.2 5.9L10 14.8l-5.3 2.9 1.2-5.9L1.4 7.7l6-.7L10 1.5z"
          />
        </svg>
      ))}
    </span>
  );
}

export function GoogleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"
      />
    </svg>
  );
}
