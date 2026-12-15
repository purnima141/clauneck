import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FadeInView } from "@/components/motion/FadeInView";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { GrowthInquirySection } from "@/components/sections/GrowthInquirySection";
import { JsonLd } from "@/components/ui/JsonLd";
import { PillarVisual } from "@/components/ui/PillarVisuals";
import { SERVICE_PILLARS, SITE_CONFIG } from "@/data/agency-data";
import {
  getBreadcrumbSchema,
  getProfessionalServiceSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "Services — Brand, Web, App & Digital Growth Partner",
  description:
    "Explore our 5 core growth pillars: Website Development, Application Development, Digital Marketing, Brand Building, and the Digital Growth Partner pod.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `Services | ${SITE_CONFIG.companyName}`,
    description:
      "Full-lifecycle Website Development, Application Development, Digital Marketing, Brand Building, and Digital Growth Consulting.",
    url: `${SITE_CONFIG.domain}/services`,
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <main>
      <JsonLd data={getProfessionalServiceSchema()} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="border-b border-hairline bg-dot-grid py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView immediate yOffset={12} className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              5 Core Service Pillars
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
              Full-lifecycle digital growth, engineered under one roof.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-secondary sm:text-lg">
              Every service pillar is structured for measurable ROI—from brand identity
              and Next.js engineering to mobile apps and compounding demand acquisition.
            </p>
          </FadeInView>
        </div>
      </section>

      <section className="border-b border-hairline py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {SERVICE_PILLARS.map((pillar) => (
            <SpotlightCard key={pillar.id} className="p-6 sm:p-8">
              <article id={pillar.id} className="scroll-mt-24">
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs uppercase tracking-wider text-cyan-accent">
                        {pillar.eyebrow}
                      </span>
                      <span className="rounded-full border border-hairline bg-canvas/80 px-3 py-0.5 font-mono text-[11px] text-emerald-accent">
                        {pillar.kpiHighlight} · {pillar.kpiLabel}
                      </span>
                    </div>

                    <h2 className="mt-3 text-2xl font-bold tracking-[-0.03em] text-primary sm:text-3xl">
                      {pillar.title}
                    </h2>
                    <div className="mt-1.5 text-base font-medium text-cyan-accent">
                      {pillar.headline}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-secondary sm:text-base">
                      {pillar.aeoDefinition}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {pillar.industryTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-hairline bg-surface px-2.5 py-1 font-mono text-xs text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                      {pillar.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-hairline bg-canvas px-2.5 py-1 font-mono text-xs text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6">
                      <Link
                        href={`/services/${pillar.slug}`}
                        className="spectrum-gradient-bg inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-transform hover:scale-[1.02]"
                      >
                        Explore {pillar.shortTitle}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-2xl border border-hairline bg-canvas/75 p-5">
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                        Core Deliverables
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {pillar.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-secondary"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <PillarVisual variant={pillar.variant} />
                    </div>
                  </div>
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <GrowthInquirySection />
    </main>
  );
}
