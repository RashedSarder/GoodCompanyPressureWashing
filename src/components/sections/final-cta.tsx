import Image from "next/image";
import { ClipboardList, Phone } from "lucide-react";
import drivewayPhoto from "@/assets/photos/home-driveway.jpg";
import { SprayMark } from "@/components/brand";
import { QuoteLink } from "@/components/quote-link";
import { site } from "@/lib/site";

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="relative isolate overflow-hidden bg-brand-700">
      <Image
        src={drivewayPhoto}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-25 mix-blend-luminosity"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-800 via-brand-700/90 to-brand-600/70" />
      <div className="container-site flex flex-col items-start gap-10 py-20 sm:py-24 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl" data-reveal>
          <SprayMark className="h-6 w-10 text-brand-200" />
          <h2 id="final-cta-title" className="mt-5 text-4xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl">
            Let&apos;s Make Your Property Shine Again.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/85">
            Give your home or property the attention it deserves with professional exterior cleaning.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row" data-reveal>
          <QuoteLink className="btn btn-lg bg-white text-brand-700 shadow-lg hover:bg-brand-50">
            <ClipboardList className="h-5 w-5" aria-hidden="true" />
            Get Your Free Quote
          </QuoteLink>
          <a href={site.phone.href} className="btn btn-ghost-light btn-lg">
            <Phone className="h-5 w-5" aria-hidden="true" />
            {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
