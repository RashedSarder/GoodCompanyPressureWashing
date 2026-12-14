import { activeServices, type Service } from "@/lib/services";
import { site } from "@/lib/site";

const businessId = `${site.url}/#business`;

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    telephone: site.phone.e164,
    ...(site.email ? { email: site.email } : {}),
    image: `${site.url}/opengraph-image.jpg`,
    logo: `${site.url}/icon.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: site.location.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.location.geo.lat,
      longitude: site.location.geo.lng,
    },
    areaServed: [
      { "@type": "City", name: "Rock Hill", containedInPlace: { "@type": "State", name: "South Carolina" } },
      ...site.additionalServiceAreas.map((name) => ({ "@type": "City", name })),
    ],
    sameAs: [site.social.facebook, site.google.mapsUrl],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Exterior cleaning services",
      itemListElement: activeServices.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}` },
      })),
    },
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription,
    url: `${site.url}/services/${service.slug}`,
    provider: { "@id": businessId, "@type": "HomeAndConstructionBusiness", name: site.name },
    areaServed: { "@type": "City", name: "Rock Hill, SC" },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
