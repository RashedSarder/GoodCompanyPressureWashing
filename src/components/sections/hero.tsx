import Image from "next/image";
import { Phone, MapPin, ClipboardList, House } from "lucide-react";
import heroImage from "@/assets/photos/hero-home.jpg";
import { Eyebrow, GoogleIcon, Stars } from "@/components/brand";
import { QuoteLink } from "@/components/quote-link";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate">
      <div className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-ink-950 sm:min-h-[680px] lg:min-h-[min(86svh,820px)] lg:items-center">
        <Image
          src={heroImage}
          alt="Craftsman-style home with clean siding and a freshly washed concrete driveway at sunset"
          fill
          preload
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          sizes="100vw"
          quality={80}
          className="-z-10 object-cover object-[68%_center] lg:object-center"
        />
        {/* Legibility scrims */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/10 lg:bg-gradient-to-r lg:from-ink-950/90 lg:via-ink-950/55 lg:to-transparent" />

        <div className="container-site relative pt-28 pb-16 lg:py-24">
          <div className="max-w-2xl">
            <div className="animate-reveal">
              <Eyebrow light>Pressure Washing · Rock Hill, SC</Eyebrow>
            </div>
            <h1
              id="hero-title"
              className="mt-5 animate-reveal text-[2.6rem] leading-[1.04] font-extrabold tracking-tight text-white [animation-delay:80ms] sm:text-6xl lg:text-7xl"
            >
              Bring Back the <span className="text-brand-300">Beauty</span> of Your Property.
            </h1>
            <p className="mt-6 max-w-xl animate-reveal text-lg leading-relaxed text-white/85 [animation-delay:160ms] sm:text-xl">
              Professional pressure washing and exterior cleaning services in Rock Hill, SC. Let us help restore the
              clean, fresh appearance your property deserves.
            </p>
            <div className="mt-9 flex animate-reveal flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <QuoteLink className="btn btn-primary btn-lg">
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
                Get Your Free Quote
              </QuoteLink>
              <a href={site.phone.href} className="btn btn-ghost-light btn-lg">
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {site.phone.display}
              </a>
            </div>
            <a
              href={site.google.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex animate-reveal items-center gap-3 rounded-full bg-white/10 py-2 pr-5 pl-2 text-sm text-white ring-1 ring-white/20 backdrop-blur-sm transition [animation-delay:320ms] hover:bg-white/15"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white">
                <GoogleIcon className="h-4.5 w-4.5" />
              </span>
              <Stars rating={site.google.rating} className="h-4 w-4" />
              <span className="flex flex-col leading-tight sm:flex-row sm:items-center">
                <strong className="font-bold">{site.google.rating.toFixed(1)}-Star Google Rating</strong>
                <span className="mx-2 hidden text-white/40 sm:inline">|</span>
                <span className="text-white/80 sm:text-white">{site.google.reviewCount} Customer Reviews</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      <TrustStrip />
    </section>
  );
}

function TrustStrip() {
  const items = [
    {
      icon: <Stars rating={5} className="h-4 w-4" />,
      title: `${site.google.rating.toFixed(1)} on Google`,
      text: `${site.google.reviewCount} customer reviews`,
      href: site.google.mapsUrl,
    },
    {
      icon: <ClipboardList className="h-5 w-5 text-brand-600" aria-hidden="true" />,
      title: "Free quotes",
      text: "Tell us about your project",
    },
    {
      icon: <House className="h-5 w-5 text-brand-600" aria-hidden="true" />,
      title: "Residential cleaning",
      text: "Homes, driveways & walkways",
    },
    {
      icon: <MapPin className="h-5 w-5 text-brand-600" aria-hidden="true" />,
      title: "Rock Hill based",
      text: "Local South Carolina service",
    },
  ];

  return (
    <div className="container-site relative z-10 -mt-px lg:-mt-14">
      <ul className="grid grid-cols-2 overflow-hidden rounded-b-2xl border border-t-0 border-ink-100 bg-white shadow-[0_24px_50px_-30px_rgb(0_0_0/0.45)] lg:grid-cols-4 lg:rounded-2xl lg:border-t">
        {items.map((item, i) => {
          const content = (
            <>
              <span className="flex h-6 items-center">{item.icon}</span>
              <span className="mt-2 block font-display text-[15px] font-bold text-ink-950 sm:text-base">{item.title}</span>
              <span className="mt-0.5 block text-[13px] text-ink-500 sm:text-sm">{item.text}</span>
            </>
          );
          return (
            <li
              key={item.title}
              className={`border-ink-100 p-5 sm:p-6 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} lg:border-r lg:last:border-r-0`}
            >
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="block transition hover:opacity-80">
                  {content}
                </a>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
