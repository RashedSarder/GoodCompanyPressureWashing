import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { FacebookIcon, GoogleIcon, Logo } from "@/components/brand";
import { CopyrightYear } from "@/components/layout/copyright-year";
import { activeServices } from "@/lib/services";
import { nav, serviceAreaLabel, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink-950 pb-24 text-white/70 lg:pb-0">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
        <div>
          <Logo variant="light" className="w-[190px]" />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed">
            {site.name} is a Rock Hill, SC exterior cleaning company helping homeowners keep their
            houses, driveways, and walkways looking their best.
          </p>
          <p className="mt-4 font-display text-sm font-bold text-white">{site.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-sm font-bold tracking-[0.14em] text-white uppercase">Explore</h2>
          <ul className="mt-5 space-y-3 text-[15px]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-bold tracking-[0.14em] text-white uppercase">Services</h2>
          <ul className="mt-5 space-y-3 text-[15px]">
            {activeServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="transition hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="transition hover:text-white">
                Request a Free Quote
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold tracking-[0.14em] text-white uppercase">Get in touch</h2>
          <ul className="mt-5 space-y-4 text-[15px]">
            <li>
              <a href={site.phone.href} className="flex items-center gap-3 font-semibold text-white transition hover:text-brand-200">
                <Phone className="h-4.5 w-4.5 text-brand-400" aria-hidden="true" />
                {site.phone.display}
              </a>
            </li>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition hover:text-white">
                  <Mail className="h-4.5 w-4.5 text-brand-400" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
            )}
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-400" aria-hidden="true" />
              Serving {serviceAreaLabel()}
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Good Company Pressure Washing on Facebook"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/8 text-white transition hover:bg-[#1877F2]"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a
              href={site.google.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Good Company Pressure Washing on Google Maps"
              className="grid h-10 w-10 place-items-center rounded-full bg-white transition hover:bg-ink-100"
            >
              <GoogleIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <p className="flex gap-5">
            <span>Rock Hill, South Carolina</span>
            <Link href="/photo-credits" className="hover:text-white">
              Photo credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
