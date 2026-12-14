import { About } from "@/components/sections/about";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { OurWork } from "@/components/sections/our-work";
import { Process } from "@/components/sections/process";
import { PropertyTypes } from "@/components/sections/property-types";
import { QuoteSection } from "@/components/sections/quote-section";
import { Reviews } from "@/components/sections/reviews";
import { ServiceArea } from "@/components/sections/service-area";
import { Services } from "@/components/sections/services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <OurWork />
      <Process />
      <PropertyTypes />
      <Reviews />
      <ServiceArea />
      <QuoteSection />
      <FinalCta />
    </>
  );
}
