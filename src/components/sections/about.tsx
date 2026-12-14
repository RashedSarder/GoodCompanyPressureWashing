import Image from "next/image";
import { CircleCheck, Droplets, Handshake, House, MessagesSquare, ScanSearch } from "lucide-react";
import mark from "@/assets/logo-gc.png";
import { Eyebrow, SprayMark, Stars } from "@/components/brand";
import { QuoteLink } from "@/components/quote-link";
import { site } from "@/lib/site";

const reasons = [
  {
    icon: Droplets,
    title: "Professional exterior cleaning",
    text: "Pressure washing focused on the outside of your property: siding, driveways, walkways, and more.",
  },
  {
    icon: ScanSearch,
    title: "Attention to detail",
    text: "Corners, edges, and the spots people notice. We take care to give your property an even, finished look.",
  },
  {
    icon: CircleCheck,
    title: "Quality-focused results",
    text: "The goal is simple: a visibly cleaner property you're proud to come home to.",
  },
  {
    icon: Handshake,
    title: "Customer satisfaction",
    text: `Our ${site.google.rating.toFixed(1)}-star Google rating across ${site.google.reviewCount} reviews says it best.`,
  },
  {
    icon: House,
    title: "Residential cleaning solutions",
    text: "Services built around homeowners, from the front walk to the back patio.",
  },
  {
    icon: MessagesSquare,
    title: "Clear communication",
    text: "Convenient estimates and straightforward answers. Call, text, or send a quote request online.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-ink-50 py-20 sm:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start" data-reveal>
          <Eyebrow>About Us</Eyebrow>
          <h2 id="about-title" className="mt-4 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
            Why choose Good Company Pressure Washing?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-600">
            Good Company Pressure Washing is a Rock Hill, South Carolina exterior cleaning company. We help local
            homeowners wash away the dirt, grime, and buildup that dull a property&apos;s curb appeal, with clear
            communication and competitive pricing.
          </p>

          <div className="relative mt-10 overflow-hidden rounded-2xl bg-brand-600 p-8 text-white">
            <SprayMark className="absolute -right-6 -bottom-4 h-32 w-56 text-white/12" />
            <div className="flex items-center gap-5">
              <span className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-white p-2.5">
                <Image src={mark} alt="" sizes="80px" className="h-auto w-full" />
              </span>
              <p className="font-display text-xl leading-snug font-extrabold sm:text-2xl">
                Good Company. Great Results. Cleaner Properties.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/20 pt-6">
              <a
                href={site.google.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
              >
                <Stars rating={site.google.rating} className="h-4 w-4" />
                {site.google.rating.toFixed(1)} on Google
              </a>
              <QuoteLink className="ml-auto inline-flex items-center rounded-md bg-white px-4 py-2.5 font-display text-sm font-bold text-brand-700 transition hover:bg-brand-50">
                Get a Free Quote
              </QuoteLink>
            </div>
          </div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              data-reveal
              style={{ "--reveal-delay": `${(i % 2) * 90}ms` } as React.CSSProperties}
              className="rounded-2xl border border-ink-100 bg-white p-7 transition hover:border-brand-200"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
