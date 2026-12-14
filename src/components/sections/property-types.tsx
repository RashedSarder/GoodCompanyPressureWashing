import Image from "next/image";
import { Building2, Check, House, MessageSquareText, Phone } from "lucide-react";
import washingPhoto from "@/assets/photos/washing-driveway.jpg";
import { QuoteLink } from "@/components/quote-link";
import { activeServices } from "@/lib/services";
import { site } from "@/lib/site";

export function PropertyTypes() {
  return (
    <section aria-label="Residential and commercial cleaning" className="bg-ink-50 py-20 sm:py-28">
      <div className="container-site grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        {/* Residential */}
        <article className="grid overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-40px_rgb(0_0_0/0.5)] md:grid-cols-2" data-reveal>
          <div className="relative min-h-72 md:min-h-full">
            <Image
              src={washingPhoto}
              alt="A concrete driveway being pressure washed in front of a home"
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded bg-white/90 px-2 py-1 text-[11px] font-medium text-ink-600">
              Representative photo
            </span>
          </div>
          <div className="flex flex-col p-8 sm:p-10">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <House className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-3xl leading-tight font-extrabold">Residential Pressure Washing</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">
              Give your home a cleaner, fresher exterior and make a great first impression.
            </p>
            <ul className="mt-6 space-y-2.5">
              {activeServices.map((s) => (
                <li key={s.slug} className="flex items-center gap-2.5 text-[15px] font-medium text-ink-800">
                  <Check className="h-4.5 w-4.5 text-brand-600" aria-hidden="true" />
                  {s.title}
                </li>
              ))}
            </ul>
            <QuoteLink propertyType="residential" className="btn btn-primary btn-lg mt-8 self-start">
              Request Residential Quote
            </QuoteLink>
          </div>
        </article>

        {site.offersCommercial ? (
          <article className="relative flex flex-col overflow-hidden rounded-3xl bg-ink-950 p-8 text-white sm:p-10" data-reveal>
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-brand-300">
              <Building2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-3xl leading-tight font-extrabold text-white">Commercial Exterior Cleaning</h2>
            <p className="mt-4 flex-1 text-lg leading-relaxed text-white/70">
              Maintain a clean, welcoming appearance for your commercial property.
            </p>
            <QuoteLink propertyType="commercial" className="btn btn-primary btn-lg mt-8 self-start">
              Request Commercial Quote
            </QuoteLink>
          </article>
        ) : (
          <article className="relative flex flex-col overflow-hidden rounded-3xl bg-ink-950 p-8 text-white sm:p-10" data-reveal>
            <div aria-hidden="true" className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full border-[36px] border-brand-600/20" />
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-brand-300">
              <MessageSquareText className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-3xl leading-tight font-extrabold text-white">Have a different kind of property?</h2>
            <p className="mt-4 flex-1 text-lg leading-relaxed text-white/70">
              Tell us what you&apos;re working with. We&apos;ll talk through your project and let you know how we can
              help.
            </p>
            <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <QuoteLink service="Something else / not sure" className="btn btn-primary btn-lg">
                Ask About Your Project
              </QuoteLink>
              <a href={site.phone.href} className="btn btn-ghost-light btn-lg">
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call Us
              </a>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
