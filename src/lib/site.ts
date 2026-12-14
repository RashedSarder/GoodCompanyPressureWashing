/**
 * Single source of truth for business facts used across the site.
 *
 * Only publicly confirmed information lives here. Anything marked
 * "OWNER TO CONFIRM" is switched off until the owner verifies it.
 */

export const site = {
  name: "Good Company Pressure Washing",
  shortName: "Good Company",
  tagline: "Good Company. Great Results. Cleaner Properties.",
  description:
    "Looking for professional pressure washing in Rock Hill, SC? Contact Good Company Pressure Washing for exterior cleaning services and request your quote today.",

  /** Set NEXT_PUBLIC_SITE_URL to the live domain (e.g. https://www.example.com) before launch. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),

  phone: {
    display: "(803) 517-7358",
    e164: "+18035177358",
    href: "tel:+18035177358",
    sms: "sms:+18035177358",
  },

  /**
   * OWNER TO CONFIRM: the Facebook listing appears to show an email address,
   * but it could not be independently verified. Add it here (e.g.
   * "name@example.com") to enable email links and the "Email this request" option.
   */
  email: null as string | null,

  location: {
    city: "Rock Hill",
    region: "SC",
    regionName: "South Carolina",
    country: "US",
    // Approximate city-center coordinates for Rock Hill, SC (used for structured data only).
    geo: { lat: 34.9249, lng: -81.0251 },
  },

  /**
   * Communities beyond Rock Hill. Left empty because no service area list
   * has been publicly confirmed. Add towns here once confirmed by the owner.
   */
  additionalServiceAreas: [] as string[],

  social: {
    facebook: "https://www.facebook.com/p/Good-Company-Pressure-Washing-100057565654848/",
    facebookReviews: "https://www.facebook.com/100057565654848/reviews",
  },

  google: {
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Good+Company+Pressure+Washing+Rock+Hill+SC",
    embedUrl:
      "https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1sGood+Company+Pressure+Washing,+Rock+Hill,+SC",
    rating: 5.0,
    reviewCount: 44,
  },

  /**
   * Optional form backend. When NEXT_PUBLIC_QUOTE_FORM_ENDPOINT is set
   * (e.g. a Formspree / Basin / Web3Forms URL that accepts multipart POSTs),
   * the quote form submits there directly, photos included. Without it, the
   * form hands the finished request to the visitor's texting app.
   */
  quoteEndpoint: process.env.NEXT_PUBLIC_QUOTE_FORM_ENDPOINT || null,

  /** OWNER TO CONFIRM: flip to true to show commercial cleaning content site-wide. */
  offersCommercial: false,
} as const;

export const nav = [
  { label: "Home", href: "/#top" },
  { label: "Services", href: "/#services" },
  { label: "About Us", href: "/#about" },
  { label: "Our Work", href: "/#our-work" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#quote" },
] as const;

export const serviceAreaLabel = () =>
  site.additionalServiceAreas.length
    ? `Rock Hill, SC, ${site.additionalServiceAreas.join(", ")}`
    : "Rock Hill, SC and the surrounding area";
