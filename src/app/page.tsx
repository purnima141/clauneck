import type { Metadata } from "next";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { GrowthInquirySection } from "@/components/sections/GrowthInquirySection";
import { GrowthProcessSection } from "@/components/sections/GrowthProcessSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { TrustBar } from "@/components/sections/TrustBar";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_CONFIG } from "@/data/site-content";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getPortfolioSchema,
  getProfessionalServiceSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.companyName} | ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE_CONFIG.companyName} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.domain,
    type: "website",
  },
};

export default function HomePage() {
  return (
    <main>
      <JsonLd data={getProfessionalServiceSchema()} />
      <JsonLd data={getPortfolioSchema()} />
      <JsonLd data={getFaqSchema()} />
      <JsonLd data={getBreadcrumbSchema([{ name: "Home", path: "/" }])} />

      <HeroSection />
      <TrustBar />
      <ServicesBento />
      <PortfolioShowcase />
      <GrowthProcessSection />
      <CaseStudiesSection />
      <FaqSection />
      <GrowthInquirySection />
    </main>
  );
}
