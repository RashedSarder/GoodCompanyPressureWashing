import { ArrowUpRight, Quote } from "lucide-react";
import { Eyebrow, FacebookIcon, GoogleIcon, Stars } from "@/components/brand";
import { reviews } from "@/lib/reviews";
import { site } from "@/lib/site";

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="py-20 sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div data-reveal>
          <Eyebrow>Customer Reviews</Eyebrow>
          <h2 id="reviews-title" className="mt-4 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
            Rated 5.0 stars on Google
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-600">
            Don&apos;t just take our word for it. Read what customers have shared about working with Good Company
            Pressure Washing.
          </p>

          <a
            href={site.google.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 flex items-center gap-6 rounded-2xl border border-ink-100 bg-white p-6 shadow-[0_24px_50px_-36px_rgb(0_0_0/0.5)] transition hover:border-brand-200 sm:p-8"
          >
            <span className="font-display text-7xl leading-none font-black tracking-tight text-ink-950 sm:text-8xl">
              {site.google.rating.toFixed(1)}
            </span>
            <span className="flex flex-col gap-2">
              <Stars rating={site.google.rating} className="h-6 w-6" />
              <span className="flex items-center gap-2 font-display font-bold text-ink-900">
                <GoogleIcon className="h-5 w-5" />
                Google Rating
              </span>
              <span className="text-ink-500">
                Based on <strong className="text-ink-800">{site.google.reviewCount} customer reviews</strong>
              </span>
            </span>
            <ArrowUpRight className="ml-auto hidden h-6 w-6 shrink-0 text-ink-300 transition group-hover:text-brand-600 sm:block" aria-hidden="true" />
          </a>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a href={site.google.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
              <GoogleIcon className="h-4.5 w-4.5" />
              Read Google Reviews
            </a>
            <a href={site.social.facebookReviews} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <FacebookIcon className="h-4.5 w-4.5 text-[#1877F2]" />
              Facebook Reviews
            </a>
          </div>
        </div>

        {reviews.length > 0 ? (
          <ul className="grid gap-5 sm:grid-cols-2">
            {reviews.map((r, i) => (
              <li
                key={`${r.author}-${i}`}
                data-reveal
                style={{ "--reveal-delay": `${(i % 2) * 90}ms` } as React.CSSProperties}
                className="flex flex-col rounded-2xl border border-ink-100 bg-white p-7"
              >
                <Stars rating={r.rating} />
                <blockquote className="mt-4 flex-1 leading-relaxed text-ink-700">&ldquo;{r.text}&rdquo;</blockquote>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-ink-100 pt-4 text-sm">
                  <span>
                    <span className="block font-display font-bold text-ink-950">{r.author}</span>
                    {r.date && <span className="text-ink-500">{r.date}</span>}
                  </span>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-ink-500 hover:text-brand-700">
                    {r.source === "Google" ? <GoogleIcon className="h-4 w-4" /> : <FacebookIcon className="h-4 w-4 text-[#1877F2]" />}
                    View on {r.source}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="relative overflow-hidden rounded-3xl bg-brand-600 p-8 text-white sm:p-12" data-reveal>
            <Quote aria-hidden="true" className="absolute -top-4 -right-4 h-44 w-44 rotate-180 text-white/10" />
            <p className="eyebrow text-brand-100">Real reviews, real customers</p>
            <p className="relative mt-5 font-display text-3xl leading-tight font-extrabold sm:text-4xl">
              {site.google.reviewCount} reviews. A perfect {site.google.rating.toFixed(1)}-star average.
            </p>
            <p className="relative mt-5 max-w-lg text-lg leading-relaxed text-white/85">
              We&apos;d rather you hear it straight from our customers. Every review is posted publicly on our Google
              Business Profile, so you can read them in full, unedited.
            </p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <a href={site.google.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn bg-white text-brand-700 hover:bg-brand-50">
                See All {site.google.reviewCount} Reviews
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="relative mt-10 border-t border-white/20 pt-6 text-sm text-white/75">
              Worked with us already? We&apos;d be grateful if you{" "}
              <a href={site.google.mapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-2">
                shared your experience on Google
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
