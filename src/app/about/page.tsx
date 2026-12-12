import type { Metadata } from "next";
import { FadeInView } from "@/components/motion/FadeInView";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { GrowthInquirySection } from "@/components/sections/GrowthInquirySection";
import { TrustBar } from "@/components/sections/TrustBar";
import { JsonLd } from "@/components/ui/JsonLd";
import { AGENCY_PRINCIPLES, SITE_CONFIG } from "@/data/agency-data";
import { getBreadcrumbSchema, getOrganizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About Us — Digital Growth Partner Studio",
  description:
    "Learn how Clauneck Technologies unites Brand Building, Website & Application Development, and Digital Marketing into one accountable Digital Growth Partner pod.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About Us | ${SITE_CONFIG.companyName}`,
    description:
      "Meet the Digital Growth Partner studio combining brand identity, Next.js & mobile engineering, and performance marketing.",
    url: `${SITE_CONFIG.domain}/about`,
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={getOrganizationSchema()} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <section className="border-b border-hairline bg-dot-grid py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              About {SITE_CONFIG.companyName}
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
              Your full-lifecycle Digital Growth Partner—from brand spark to scale.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-secondary sm:text-lg">
              Headquartered in {SITE_CONFIG.location.city}, {SITE_CONFIG.location.region},
              {" "}{SITE_CONFIG.companyName} partners with ambitious founders and enterprises
              worldwide. We replace siloed agencies with integrated pods that craft brands,
              build ultra-fast software, and scale acquisition together.
            </p>
          </FadeInView>
        </div>
      </section>

      <TrustBar />

      <section className="border-b border-hairline py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              How We Operate
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-primary sm:text-4xl">
              Four principles behind compounding digital growth.
            </h2>
          </FadeInView>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {AGENCY_PRINCIPLES.map((principle) => (
              <SpotlightCard key={principle.code} className="p-6 sm:p-8">
                <span className="font-mono text-xs font-semibold text-cyan-accent">
                  {principle.code}
                </span>
                <h3 className="mt-2 text-xl font-bold text-primary">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-secondary">
                  {principle.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <GrowthInquirySection />
    </main>
  );
}
