# Good Company Pressure Washing: Website

Marketing website for **Good Company Pressure Washing**, Rock Hill, SC.
Built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4, and Lucide icons.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Required before launch.** The live domain. Used for canonical URLs, Open Graph, sitemap, and structured data. |
| `NEXT_PUBLIC_QUOTE_FORM_ENDPOINT` | Optional form backend (Formspree, Basin, Web3Forms…). When set, quote requests and photos are submitted directly. When empty, the form builds the request and opens the visitor's texting app addressed to (803) 517-7358, with Copy and Call fallbacks. |

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, services, about/why choose us, before & after gallery, process, residential, reviews, service area, quote form, closing CTA |
| `/services/house-washing`, `/services/driveway-cleaning`, `/services/concrete-cleaning` | Local-SEO service pages with FAQ and quote form |
| `/contact` | Quote request page (accepts `?service=<slug>&property=residential`) |
| `/photo-credits` | Licenses and attribution for stock photos |

Also: `sitemap.xml`, `robots.txt`, Open Graph image, favicons, LocalBusiness / Service / FAQ / Breadcrumb JSON-LD.
`src/proxy.ts` returns a real 404 for unknown service URLs.

## Where things live

| File | What to edit |
| --- | --- |
| `src/lib/site.ts` | Phone, email, Google rating and review count, social links, service areas, commercial toggle |
| `src/lib/service-slugs.ts` | Which services are published |
| `src/lib/services.ts` | Service copy, photos, SEO text |
| `src/lib/reviews.ts` | Customer review quotes (empty until genuine reviews are added) |
| `src/lib/gallery.ts` | Before & after pairs |
| `src/app/globals.css` | Brand colors and design tokens (from the logo: blue `#1D74B1`, charcoal `#363636`) |

## Owner to confirm

The site only states facts that could be publicly verified. These are switched off until the owner confirms them:

- **Email address**: `site.email` in `src/lib/site.ts` is `null`. The Facebook listing appears to show one, but it couldn't be independently verified.
- **Extra services**: soft washing, roof cleaning, and deck & fence cleaning are drafted but not published (`src/lib/service-slugs.ts`).
- **Commercial cleaning**: `offersCommercial: false` in `src/lib/site.ts`. Turning it on adds the commercial panel and form option.
- **Service areas beyond Rock Hill**: `additionalServiceAreas` is empty.
- **Google rating / review count**: currently 5.0 and 44. Update in `src/lib/site.ts` as it changes.

## Adding real content

**Reviews.** Copy reviews word for word from Google or Facebook into `src/lib/reviews.ts` (author, rating, text, source, link). The Reviews section shows them as cards automatically. Never edit or invent review text.

**Project photos.** Put before/after photos in `src/assets/photos/`, import them in `src/lib/gallery.ts`, and add an entry with `illustrative: false`. The three current comparisons are clearly labelled **illustrative examples**: the "before" images are digitally altered stock photos, not Good Company jobs. Replace them with real projects as soon as possible.

**Stock photos.** Licensed under Pexels, CC0, and CC BY 2.0 (see `/photo-credits`). If you replace a photo, update that page.
