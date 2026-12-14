import type { StaticImageData } from "next/image";
import homeSiding from "@/assets/photos/home-siding.jpg";
import homeDriveway from "@/assets/photos/home-driveway.jpg";
import paverPatio from "@/assets/photos/paver-patio.jpg";
import { ENABLED_SERVICE_SLUGS } from "@/lib/service-slugs";

export type Service = {
  slug: string;
  title: string;
  /** Short card description. */
  summary: string;
  /** Lead paragraph for the service page. */
  intro: string;
  /** Typical surfaces/areas, written as possibilities, not promises. */
  surfaces: string[];
  image?: StaticImageData;
  imageAlt?: string;
  seoTitle: string;
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: "house-washing",
    title: "House Washing",
    summary:
      "Remove dirt, grime, algae, and organic buildup from your siding and other suitable exterior surfaces.",
    intro:
      "Your home's exterior takes a beating from Carolina pollen, humidity, red clay, and everyday dirt. A professional house wash lifts that buildup off your siding so your home looks fresh, cared for, and ready to make a great first impression.",
    surfaces: ["Vinyl siding", "Trim and fascia", "Porches and entryways", "Other suitable exterior surfaces"],
    image: homeSiding,
    imageAlt: "Two-story home with clean light green siding, white porch columns, and a concrete driveway",
    seoTitle: "House Washing in Rock Hill, SC",
    seoDescription:
      "Professional house washing in Rock Hill, SC. Good Company Pressure Washing removes dirt, grime, and algae from your home's exterior. Request a free quote.",
  },
  {
    slug: "driveway-cleaning",
    title: "Driveway Pressure Washing",
    summary:
      "Refresh concrete driveways by removing dirt, stains, and the grime that builds up over time.",
    intro:
      "Your driveway is one of the largest surfaces people see when they look at your home. Pressure washing clears away dirt, mildew, and accumulated grime so your concrete looks bright and well kept again.",
    surfaces: ["Concrete driveways", "Parking pads", "Garage aprons", "Curbs and approaches"],
    image: homeDriveway,
    imageAlt: "Single-story home with a wide, freshly cleaned concrete driveway at dusk",
    seoTitle: "Driveway Cleaning in Rock Hill, SC",
    seoDescription:
      "Driveway pressure washing in Rock Hill, SC. Remove dirt, stains, and grime from your concrete driveway with Good Company Pressure Washing. Get a free quote.",
  },
  {
    slug: "concrete-cleaning",
    title: "Sidewalk & Concrete Cleaning",
    summary:
      "Restore the look of walkways, patios, and other suitable concrete and paver surfaces around your property.",
    intro:
      "Walkways, patios, and pool areas collect dirt, algae, and slippery buildup fast in our climate. Concrete cleaning brings back a clean, even surface you'll be glad to walk on and show off.",
    surfaces: ["Sidewalks and walkways", "Patios", "Paver areas", "Steps and entries"],
    image: paverPatio,
    imageAlt: "Clean paver patio with a curved retaining wall and a circular paver pattern",
    seoTitle: "Concrete & Sidewalk Cleaning in Rock Hill, SC",
    seoDescription:
      "Sidewalk, patio, and concrete cleaning in Rock Hill, SC. Good Company Pressure Washing restores walkways and outdoor surfaces. Request your free quote.",
  },
  {
    slug: "soft-washing",
    title: "Soft Washing",
    summary: "A low-pressure cleaning approach for delicate exterior surfaces.",
    intro: "",
    surfaces: [],
    seoTitle: "Soft Washing in Rock Hill, SC",
    seoDescription: "",
  },
  {
    slug: "roof-cleaning",
    title: "Roof Cleaning",
    summary: "Help improve the appearance of your roof by addressing organic buildup.",
    intro: "",
    surfaces: [],
    seoTitle: "Roof Cleaning in Rock Hill, SC",
    seoDescription: "",
  },
  {
    slug: "deck-fence-cleaning",
    title: "Deck & Fence Cleaning",
    summary: "Clean suitable wooden and other outdoor surfaces.",
    intro: "",
    surfaces: [],
    seoTitle: "Deck & Fence Cleaning in Rock Hill, SC",
    seoDescription: "",
  },
];

/** Services published on the site. Toggle them in service-slugs.ts. */
export const activeServices = services.filter((s) => ENABLED_SERVICE_SLUGS.includes(s.slug) && s.image);

export const getService = (slug: string) => activeServices.find((s) => s.slug === slug);

/** Options for the quote form's "Service Needed" field. */
export const serviceOptions = [
  ...activeServices.map((s) => s.title),
  "Multiple services",
  "Something else / not sure",
];
