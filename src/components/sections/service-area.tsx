import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Eyebrow } from "@/components/brand";
import { site } from "@/lib/site";

export function ServiceArea() {
  return (
    <section id="service-area" aria-labelledby="area-title" className="bg-ink-50 py-20 sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div data-reveal>
          <Eyebrow>Service Area</Eyebrow>
          <h2 id="area-title" className="mt-4 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
            Proudly serving Rock Hill, South Carolina
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-600">
            Good Company Pressure Washing is based right here in Rock Hill. We provide house washing, driveway
            cleaning, and concrete cleaning for homeowners across the Rock Hill area.
          </p>

          <ul className="mt-8 flex flex-wrap gap-3">
            <li className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 font-display text-sm font-bold text-white">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Rock Hill, SC
            </li>
            {site.additionalServiceAreas.map((area) => (
              <li key={area} className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-800">
                <MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" />
                {area}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-ink-100 bg-white p-6">
            <p className="font-display font-bold text-ink-950">Outside Rock Hill?</p>
            <p className="mt-1.5 text-ink-600">
              Give us a call or send a quote request with your address and we&apos;ll let you know if we can reach you.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={site.phone.href} className="btn btn-primary">
                <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                {site.phone.display}
              </a>
              <a href={site.google.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Open in Google Maps
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-ink-200 bg-ink-100 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.5)]" data-reveal>
          <iframe
            title="Map of Good Company Pressure Washing in Rock Hill, SC"
            src={site.google.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block aspect-[4/3] h-auto w-full border-0 lg:aspect-square"
          />
        </div>
      </div>
    </section>
  );
}
