import type { Metadata } from "next";
import { FadeInView } from "@/components/motion/FadeInView";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { GrowthInquirySection } from "@/components/sections/GrowthInquirySection";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_CONFIG } from "@/data/agency-data";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Case Studies & Client Growth Results",
  description:
    "Explore Before-to-After case studies across Website Development, Application Development, Brand Building, and Digital Marketing.",
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: `Case Studies | ${SITE_CONFIG.companyName}`,
    description:
      "Verified client outcomes: +215% organic traffic, 3.4x conversion lift, and 99.9% crash-free mobile apps.",
    url: `${SITE_CONFIG.domain}/case-studies`,
    type: "website",
  },
};

export default function CaseStudiesPage() {
  return (
    <main>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
        ])}
      />

      <section className="border-b border-hairline bg-dot-grid py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              Verified Client Outcomes
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
              Before-to-After transformations measured in revenue and retention.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-secondary sm:text-lg">
              Filter across Web &amp; App Engineering, Brand Building, and Digital Marketing
              to inspect real product launches and growth metrics.
            </p>
          </FadeInView>
        </div>
      </section>

      <CaseStudiesSection showHeading={false} />
      <GrowthInquirySection />
    </main>
  );
}
