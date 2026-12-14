import { ArrowUpRight, Mail, MapPin, MessageSquareText, Phone } from "lucide-react";
import { Eyebrow, FacebookIcon } from "@/components/brand";
import { QuoteForm } from "@/components/quote-form";
import { site } from "@/lib/site";

export function QuoteSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  const contacts = [
    { icon: Phone, label: "Call us", value: site.phone.display, href: site.phone.href },
    { icon: MessageSquareText, label: "Text us", value: site.phone.display, href: site.phone.sms },
    ...(site.email ? [{ icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` }] : []),
    { icon: FacebookIcon, label: "Facebook", value: "Message us on Facebook", href: site.social.facebook, external: true },
    { icon: MapPin, label: "Google Maps", value: "Rock Hill, SC", href: site.google.mapsUrl, external: true },
  ];

  return (
    <section id="quote" aria-labelledby="quote-title" className="relative overflow-hidden bg-brand-950 py-20 text-white sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -bottom-40 h-[32rem] w-[32rem] rounded-full bg-brand-600/30 blur-3xl" />
      <div className="container-site relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
        <div className="lg:col-start-1 lg:row-start-1">
          <Eyebrow light>Free Quote</Eyebrow>
          <Heading id="quote-title" className="mt-4 text-4xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl">
            Ready for a Cleaner Property?
          </Heading>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            Tell us about your exterior cleaning project. Good Company Pressure Washing is ready to help you take the
            next step toward a cleaner property.
          </p>
        </div>

        <div className="shadow-[0_40px_80px_-40px_rgb(0_0_0/0.7)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <QuoteForm />
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <p className="mb-4 font-display text-sm font-bold text-white lg:sr-only">Prefer to reach out directly?</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {contacts.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-600 text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold tracking-wider text-brand-200 uppercase">{label}</span>
                    <span className="block truncate font-display font-bold text-white">{value}</span>
                  </span>
                  {external && <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-white/40 group-hover:text-white" aria-hidden="true" />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
