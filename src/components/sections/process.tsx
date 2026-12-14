import { CalendarCheck, ClipboardList, House } from "lucide-react";
import { Eyebrow, SprayMark } from "@/components/brand";
import { QuoteLink } from "@/components/quote-link";
import { site } from "@/lib/site";

const steps = [
  {
    icon: ClipboardList,
    title: "Request Your Quote",
    text: "Tell us about your property and the cleaning service you need. Call, text, or use our quick online form.",
  },
  {
    icon: CalendarCheck,
    title: "Get Your Estimate",
    text: "Discuss the project with us and receive an estimate, with clear answers to your questions.",
  },
  {
    icon: House,
    title: "Enjoy a Cleaner Property",
    text: "Let Good Company Pressure Washing help refresh your property's exterior.",
  },
];

export function Process() {
  return (
    <section aria-labelledby="process-title" className="py-20 sm:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <div className="flex justify-center">
            <Eyebrow>How It Works</Eyebrow>
          </div>
          <h2 id="process-title" className="mt-4 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
            Our cleaning process
          </h2>
          <p className="mt-5 text-lg text-ink-600">Three simple steps from first call to a cleaner property.</p>
        </div>

        <div className="relative mt-16">
          <div aria-hidden="true" className="absolute top-10 right-[16%] left-[16%] hidden border-t-2 border-dashed border-brand-200 md:block" />
        <ol className="relative grid gap-6 md:grid-cols-3 md:gap-8">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              data-reveal
              style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
              className="relative rounded-2xl border border-ink-100 bg-white p-8 text-center"
            >
              <span className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-600 text-white shadow-[0_0_0_10px_white]">
                <Icon className="h-8 w-8" aria-hidden="true" />
                <span className="absolute -top-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-ink-950 font-display text-sm font-extrabold">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-7 text-xl font-extrabold">{title}</h3>
              <p className="mt-3 leading-relaxed text-ink-600">{text}</p>
            </li>
          ))}
        </ol>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row" data-reveal>
          <QuoteLink className="btn btn-primary btn-lg">Start With Step 1</QuoteLink>
          <a href={site.phone.href} className="inline-flex items-center gap-2 font-display text-sm font-bold text-ink-900 hover:text-brand-700">
            <SprayMark className="h-3 w-5 text-brand-600" />
            or call {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
