import type { Metadata } from "next";
import { Eyebrow } from "@/components/brand";

export const metadata: Metadata = {
  title: "Photo Credits",
  description: "Image credits and licenses for photography used on the Good Company Pressure Washing website.",
  alternates: { canonical: "/photo-credits" },
  robots: { index: false, follow: true },
};

const credits: { use: string; title: string; author?: string; source: string; license: string; licenseUrl: string; note?: string }[] = [
  {
    use: "Homepage hero; siding comparison",
    title: "Pexels photo #1396122",
    source: "https://www.pexels.com/photo/1396122/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/",
    note: "Siding comparison is a cropped detail; the \"before\" view is digitally altered for illustration.",
  },
  {
    use: "Driveway service; driveway comparison; closing banner",
    title: "Pexels photo #1396132",
    source: "https://www.pexels.com/photo/1396132/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/",
    note: "Driveway comparison is a cropped detail; the \"before\" view is digitally altered for illustration.",
  },
  {
    use: "House washing service",
    title: "Charming suburban home with driveway",
    author: "rawpixel.com",
    source: "https://www.rawpixel.com/image/9658092/house",
    license: "CC0 1.0 (Public Domain)",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  {
    use: "Residential cleaning section",
    title: "Pressure Washing Driveway - Lima OH",
    author: "Decorative Concrete Kingdom",
    source: "https://www.flickr.com/photos/38041294@N05/6215666345",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    use: "Concrete cleaning service; paver comparison",
    title: "Pressure Washed Patio",
    author: "Stevie Rocco",
    source: "https://www.flickr.com/photos/98336893@N00/7304363444",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    use: "Paver comparison",
    title: "Pressure Washed Patio",
    author: "Stevie Rocco",
    source: "https://www.flickr.com/photos/98336893@N00/7304361142",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    note: "Cropped; the \"before\" view is digitally altered for illustration.",
  },
];

export default function PhotoCreditsPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container-site max-w-4xl">
        <Eyebrow>Credits</Eyebrow>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Photo credits</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-600">
          Some photography on this site is licensed stock imagery used for illustration. It does not show specific
          Good Company Pressure Washing projects unless stated. Before-and-after comparisons marked
          &ldquo;Illustrative example&rdquo; were created by digitally altering the original photos listed below.
        </p>
        <ul className="mt-12 divide-y divide-ink-100 border-y border-ink-100">
          {credits.map((c) => (
            <li key={c.source} className="grid gap-2 py-6 sm:grid-cols-[1fr_1.3fr] sm:gap-8">
              <p className="text-sm font-semibold tracking-wide text-ink-500 uppercase">{c.use}</p>
              <div>
                <p className="font-display font-bold text-ink-950">
                  &ldquo;
                  <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand-700">
                    {c.title}
                  </a>
                  &rdquo;{c.author ? ` by ${c.author}` : ""}
                </p>
                <p className="mt-1 text-sm text-ink-600">
                  Licensed under{" "}
                  <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand-700">
                    {c.license}
                  </a>
                  .{c.note ? ` ${c.note}` : ""}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-ink-500">
          Logos and brand marks © Good Company Pressure Washing.
        </p>
      </div>
    </section>
  );
}
