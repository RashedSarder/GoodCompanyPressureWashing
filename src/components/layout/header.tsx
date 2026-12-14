"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, X, ArrowRight } from "lucide-react";
import { Logo, Stars } from "@/components/brand";
import { QuoteLink } from "@/components/quote-link";
import { nav, site } from "@/lib/site";

export function TopBar() {
  return (
    <div className="hidden bg-ink-950 text-[13px] text-white/75 md:block">
      <div className="container-site flex h-10 items-center justify-between gap-6">
        <p>Pressure washing &amp; exterior cleaning in Rock Hill, South Carolina</p>
        <div className="flex items-center gap-6">
          <a
            href={site.google.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-white"
          >
            <Stars rating={site.google.rating} className="h-3.5 w-3.5" />
            <span>
              <strong className="font-semibold text-white">{site.google.rating.toFixed(1)}</strong> on Google ·{" "}
              {site.google.reviewCount} reviews
            </span>
          </a>
          <a href={site.phone.href} className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-brand-200">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {site.phone.display}
          </a>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow duration-300 supports-[backdrop-filter]:bg-white/90 ${
        scrolled ? "border-ink-100 shadow-[0_8px_24px_-16px_rgb(0_0_0/0.35)]" : "border-transparent"
      }`}
    >
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0" onClick={() => setOpen(false)}>
          <Logo preload className="w-[150px] lg:w-[178px]" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 text-[15px] font-medium text-ink-700 transition hover:bg-ink-50 hover:text-brand-700"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={site.phone.href}
            className="hidden items-center gap-2 rounded-md px-2 py-2 font-display text-sm font-bold text-ink-900 transition hover:text-brand-700 xl:inline-flex"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-50 text-brand-600">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            {site.phone.display}
          </a>
          <QuoteLink className="btn btn-primary hidden sm:inline-flex">
            Get a Free Quote
          </QuoteLink>
          <a
            href={site.phone.href}
            aria-label={`Call ${site.phone.display}`}
            className="grid h-11 w-11 place-items-center rounded-md bg-brand-50 text-brand-700 sm:hidden"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-md text-ink-900 hover:bg-ink-50 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[4.5rem] bottom-0 overflow-y-auto border-t border-ink-100 bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-site py-4">
          <ul className="divide-y divide-ink-100">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-lg font-bold text-ink-900"
                >
                  {item.label}
                  <ArrowRight className="h-5 w-5 text-brand-600" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <QuoteLink className="btn btn-primary btn-lg w-full" onNavigate={() => setOpen(false)}>
              Get Your Free Quote
            </QuoteLink>
            <a href={site.phone.href} className="btn btn-outline btn-lg w-full">
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {site.phone.display}
            </a>
          </div>
          <a
            href={site.google.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center justify-center gap-2 text-sm text-ink-600"
          >
            <Stars rating={site.google.rating} className="h-4 w-4" />
            {site.google.rating.toFixed(1)} on Google · {site.google.reviewCount} reviews
          </a>
        </nav>
      </div>
    </header>
  );
}
