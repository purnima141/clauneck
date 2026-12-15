import type { Metadata } from "next";
import { FadeInView } from "@/components/motion/FadeInView";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { GrowthInquirySection } from "@/components/sections/GrowthInquirySection";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_CONFIG } from "@/data/site-content";
import { getBreadcrumbSchema, getPortfolioSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies — Live Websites & Google Play Apps",
  description:
    "Explore live websites (Monaco Marble, Krishna Holiday, Rutvi Tours, First Choice Diamond) and Google Play mobile apps with QR download scanners.",
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: `Portfolio & Case Studies | ${SITE_CONFIG.companyName}`,
    description:
      "Verified client outcomes, live websites, and Google Play mobile applications shipped by Clauneck Technologies.",
    url: `${SITE_CONFIG.domain}/case-studies`,
    type: "website",
  },
};

export default function CaseStudiesPage() {
  return (
    <main>
      <JsonLd data={getPortfolioSchema()} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
        ])}
      />

      <section className="border-b border-hairline bg-dot-grid py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView immediate yOffset={12} className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              Portfolio &amp; Case Studies
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
              Live websites and Play Store apps built for measurable scale.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-secondary sm:text-lg">
              Visit our live production websites, scan QR codes to preview our Google
              Play applications, and inspect Before-to-After commercial impact.
            </p>
          </FadeInView>
        </div>
      </section>

      <PortfolioShowcase showHeading={false} />
      <CaseStudiesSection />
      <GrowthInquirySection />
    </main>
  );
}
