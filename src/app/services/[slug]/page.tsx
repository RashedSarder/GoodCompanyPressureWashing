import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight, ClipboardList, Phone, Plus } from "lucide-react";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { Eyebrow, GoogleIcon, Stars } from "@/components/brand";
import { JsonLd } from "@/components/json-ld";
import { QuoteLink } from "@/components/quote-link";
import { QuoteSection } from "@/components/sections/quote-section";
import { transformations } from "@/lib/gallery";
import { activeServices, getService } from "@/lib/services";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/structured-data";
import { site } from "@/lib/site";

const galleryFor: Record<string, string> = {
  "house-washing": "siding",
  "driveway-cleaning": "driveway",
  "concrete-cleaning": "pavers",
};

export function generateStaticParams() {
  return activeServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.seoTitle} | ${site.name}`,
      description: service.seoDescription,
      url: `/services/${service.slug}`,
    },
  };
}

function faqsFor(title: string) {
  const others = activeServices.filter((s) => s.title !== title).map((s) => s.title.toLowerCase());
  return [
    {
      q: `How do I get a quote for ${title.toLowerCase()} in Rock Hill?`,
      a: `Call or text ${site.phone.display}, or fill out the quote form on this page. Tell us about your property and what you'd like cleaned, and we'll follow up to discuss your project and estimate.`,
    },
    {
      q: "Can I send photos of my property?",
      a: "Yes. Photos help us understand your project. You can attach up to five photos to the quote form, or include them when you text us.",
    },
    {
      q: "What areas do you serve?",
      a: "Good Company Pressure Washing is based in Rock Hill, South Carolina. If you're outside Rock Hill, give us a call with your address and we'll let you know if we can help.",
    },
    {
      q: "What other services do you offer?",
      a: `In addition to ${title.toLowerCase()}, we offer ${others.join(" and ")}. Ask about combining services when you request your quote.`,
    },
  ];
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const pair = transformations.find((t) => t.id === galleryFor[service.slug]);
  const faqs = faqsFor(service.title);
  const others = activeServices.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Page hero */}
      <section className="bg-ink-50">
        <div className="container-site grid gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-500">
                <li>
                  <Link href="/" className="hover:text-brand-700">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <Link href="/#services" className="hover:text-brand-700">
                    Services
                  </Link>
                </li>
                <li className="flex items-center gap-1.5 font-semibold text-ink-800">
                  <ChevronRight className="h-3.5 w-3.5 text-ink-500" aria-hidden="true" />
                  <span aria-current="page">{service.title}</span>
                </li>
              </ol>
            </nav>
            <div className="mt-8">
              <Eyebrow>Rock Hill, SC</Eyebrow>
            </div>
            <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {service.title} in Rock Hill, SC
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-600">{service.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <QuoteLink service={service.slug} className="btn btn-primary btn-lg">
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
                Request a Quote
              </QuoteLink>
              <a href={site.phone.href} className="btn btn-outline btn-lg">
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {site.phone.display}
              </a>
            </div>
            <a
              href={site.google.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2.5 text-sm text-ink-600 hover:text-ink-900"
            >
              <GoogleIcon className="h-4.5 w-4.5" />
              <Stars rating={site.google.rating} className="h-4 w-4" />
              <span>
                <strong className="text-ink-900">{site.google.rating.toFixed(1)}</strong> from {site.google.reviewCount}{" "}
                Google reviews
              </span>
            </a>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_40px_80px_-40px_rgb(0_0_0/0.5)]">
            <Image
              src={service.image!}
              alt={service.imageAlt ?? service.title}
              fill
              preload
              loading="eager"
              fetchPriority="high"
              placeholder="blur"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <Eyebrow>What We Clean</Eyebrow>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">
              {service.title} for Rock Hill homes
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">{service.summary}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.surfaces.map((surface) => (
                <li key={surface} className="flex items-center gap-3 rounded-xl border border-ink-100 bg-white p-4 font-medium text-ink-800">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {surface}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-500">
              Every property is different. Tell us about yours when you request a quote and we&apos;ll talk through what
              it needs.
            </p>
          </div>
          {pair && (
            <div data-reveal>
              <BeforeAfterSlider
                before={pair.before}
                after={pair.after}
                beforeAlt={pair.beforeAlt}
                afterAlt={pair.afterAlt}
                label={pair.title}
                illustrative={pair.illustrative}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="shadow-[0_30px_60px_-40px_rgb(0_0_0/0.6)]"
              />
              <p className="mt-3 text-sm text-ink-500">Drag the slider to compare before and after.</p>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="bg-ink-50 py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div data-reveal>
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="faq-title" className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">
              Questions about {service.title.toLowerCase()}
            </h2>
            <p className="mt-5 text-lg text-ink-600">
              Still wondering about something? Call{" "}
              <a href={site.phone.href} className="font-semibold text-brand-700 underline underline-offset-2">
                {site.phone.display}
              </a>
              .
            </p>
          </div>
          <div className="divide-y divide-ink-200 border-y border-ink-200" data-reveal>
            {faqs.map((f) => (
              <details key={f.q} className="group py-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-ink-950">
                  {f.q}
                  <Plus className="h-5 w-5 shrink-0 text-brand-600 transition group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="mt-3 leading-relaxed text-ink-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Other services */}
      <section aria-labelledby="more-title" className="py-20 sm:py-24">
        <div className="container-site">
          <h2 id="more-title" className="text-3xl font-extrabold sm:text-4xl" data-reveal>
            More exterior cleaning services
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                data-reveal
                className="group grid overflow-hidden rounded-2xl border border-ink-100 bg-white transition hover:border-brand-200 sm:grid-cols-[200px_1fr]"
              >
                <span className="relative block aspect-[16/9] sm:aspect-auto">
                  <Image src={s.image!} alt="" fill sizes="(min-width: 640px) 200px, 100vw" placeholder="blur" className="object-cover" />
                </span>
                <span className="flex flex-col p-6">
                  <span className="font-display text-xl font-extrabold text-ink-950 group-hover:text-brand-700">{s.title}</span>
                  <span className="mt-2 text-[15px] text-ink-600">{s.summary}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                    Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection />

      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/#services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
    </>
  );
}
