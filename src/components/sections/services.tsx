import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageSquareText, Phone } from "lucide-react";
import { Eyebrow } from "@/components/brand";
import { QuoteLink } from "@/components/quote-link";
import { activeServices } from "@/lib/services";
import { site } from "@/lib/site";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-20 sm:py-28">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl" data-reveal>
            <Eyebrow>Our Services</Eyebrow>
            <h2 id="services-title" className="mt-4 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
              Pressure washing services in Rock Hill, SC
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">
              From siding to sidewalks, we clean the surfaces that shape your home&apos;s first impression. Pick a
              service to request your free quote.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 font-display text-sm font-bold text-brand-700 hover:text-brand-800"
            data-reveal
          >
            Not sure what you need? Ask us
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activeServices.map((service, i) => (
            <article
              key={service.slug}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-[0_20px_40px_-32px_rgb(0_0_0/0.5)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_50px_-30px_rgb(0_0_0/0.45)]"
            >
              <Link href={`/services/${service.slug}`} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden="true">
                <Image
                  src={service.image!}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  placeholder="blur"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-600 transition duration-500 group-hover:scale-x-100" />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-extrabold">
                  <Link href={`/services/${service.slug}`} className="hover:text-brand-700">
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-600">{service.summary}</p>
                <div className="mt-6 flex items-center justify-between gap-3">
                  <QuoteLink service={service.slug} className="btn btn-primary px-4 py-2.5">
                    Request a Quote
                  </QuoteLink>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-ink-600 hover:text-brand-700"
                    aria-label={`Learn more about ${service.title}`}
                  >
                    Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}

          {/* Catch-all banner */}
          <article
            data-reveal
            className="relative overflow-hidden rounded-2xl bg-ink-950 p-7 text-white sm:p-9 md:col-span-2 lg:col-span-3"
          >
            <div aria-hidden="true" className="absolute -top-20 -right-10 h-56 w-56 rounded-full border-[32px] border-brand-600/25" />
            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow text-brand-300">Something else?</p>
                <h3 className="mt-3 text-2xl leading-snug font-extrabold text-white sm:text-3xl">
                  Have another surface that needs a refresh?
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/70 sm:text-base">
                  Tell us what you&apos;d like cleaned. We&apos;ll let you know if it&apos;s something we can help with
                  and get you an estimate.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <QuoteLink service="Something else / not sure" className="btn btn-primary btn-lg">
                  <MessageSquareText className="h-5 w-5" aria-hidden="true" />
                  Ask About Your Project
                </QuoteLink>
                <a href={site.phone.href} className="btn btn-ghost-light btn-lg">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {site.phone.display}
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
