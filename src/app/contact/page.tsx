import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { QuoteSection } from "@/components/sections/quote-section";
import { Process } from "@/components/sections/process";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Request a Free Quote | Pressure Washing in Rock Hill, SC",
  description:
    "Request a free pressure washing quote in Rock Hill, SC. Tell Good Company Pressure Washing about your house, driveway, or concrete cleaning project.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <QuoteSection headingLevel="h1" />
      <Process />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Request a Quote", path: "/contact" },
        ])}
      />
    </>
  );
}
