"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { Eyebrow, FacebookIcon } from "@/components/brand";
import { QuoteLink } from "@/components/quote-link";
import { transformations } from "@/lib/gallery";
import { site } from "@/lib/site";

export function OurWork() {
  const [activeId, setActiveId] = useState(transformations[0].id);
  const active = transformations.find((t) => t.id === activeId) ?? transformations[0];
  const anyIllustrative = transformations.some((t) => t.illustrative);

  return (
    <section id="our-work" aria-labelledby="work-title" className="relative overflow-hidden bg-ink-950 py-20 text-white sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-brand-600/20 blur-3xl" />
      <div className="container-site relative">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div data-reveal>
            <Eyebrow light>Our Work</Eyebrow>
            <h2 id="work-title" className="mt-4 text-4xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl">
              See the difference a professional clean makes.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-white/70 lg:pb-1" data-reveal>
            Drag the slider to compare. Dirt, algae, and everyday grime build up slowly, so most people don&apos;t
            notice how dull their surfaces have become until they see them clean again.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
          <div data-reveal id="work-panel" role="tabpanel" aria-label={active.title}>
            <BeforeAfterSlider
              key={active.id}
              before={active.before}
              after={active.after}
              beforeAlt={active.beforeAlt}
              afterAlt={active.afterAlt}
              label={active.title}
              illustrative={active.illustrative}
              className="shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] ring-1 ring-white/10"
            />
          </div>

          <div className="flex flex-col gap-4" data-reveal>
            <div role="tablist" aria-label="Choose a surface" className="grid gap-3">
              {transformations.map((t, i) => {
                const selected = t.id === active.id;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls="work-panel"
                    onClick={() => setActiveId(t.id)}
                    className={`flex items-center gap-4 rounded-xl border p-4 text-left transition ${
                      selected
                        ? "border-brand-500 bg-brand-600/15"
                        : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                    }`}
                  >
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg font-display text-sm font-extrabold ${
                        selected ? "bg-brand-600 text-white" : "bg-white/10 text-white/70"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span>
                      <span className="block font-display font-bold text-white">{t.title}</span>
                      <span className="block text-sm text-white/55">{t.surface} cleaning</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-auto rounded-xl border border-white/10 bg-white/[0.04] p-5">
              {anyIllustrative && (
                <p className="text-sm leading-relaxed text-white/65">
                  These comparisons are illustrative examples, not photos of specific Good Company jobs. See recent
                  projects on our Facebook page.
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border border-white/15 bg-white/5 px-4 py-2.5 text-white hover:bg-white/10"
                >
                  <FacebookIcon className="h-4.5 w-4.5 text-[#4c8df6]" />
                  See Recent Jobs
                  <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                </a>
                <QuoteLink className="btn btn-primary px-4 py-2.5">Get My Free Quote</QuoteLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
