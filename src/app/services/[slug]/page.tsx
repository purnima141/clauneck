import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeInView } from "@/components/motion/FadeInView";
import { GrowthInquirySection } from "@/components/sections/GrowthInquirySection";
import { JsonLd } from "@/components/ui/JsonLd";
import { PillarVisual } from "@/components/ui/PillarVisuals";
import { SERVICE_PILLARS, SITE_CONFIG } from "@/data/agency-data";
import {
  getBreadcrumbSchema,
  getProfessionalServiceSchema,
} from "@/lib/schema";

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICE_PILLARS.map((pillar) => ({
    slug: pillar.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const pillar = SERVICE_PILLARS.find((item) => item.slug === slug);

  if (!pillar) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: pillar.title,
    description: pillar.aeoDefinition,
    alternates: {
      canonical: `/services/${pillar.slug}`,
    },
    openGraph: {
      title: `${pillar.title} | ${SITE_CONFIG.companyName}`,
      description: pillar.aeoDefinition,
      url: `${SITE_CONFIG.domain}/services/${pillar.slug}`,
      type: "website",
    },
  };
}

export default async function ServicePillarPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const pillar = SERVICE_PILLARS.find((item) => item.slug === slug);

  if (!pillar) {
    notFound();
  }

  const relatedPillars = SERVICE_PILLARS.filter((item) => item.slug !== slug);

  return (
    <main>
      <JsonLd data={getProfessionalServiceSchema()} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: pillar.title, path: `/services/${pillar.slug}` },
        ])}
      />

      <section className="border-b border-hairline bg-dot-grid py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs text-secondary hover:text-cyan-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Service Pillars
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <FadeInView immediate yOffset={12} className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
                {pillar.eyebrow}
              </span>
              <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
                {pillar.title}
              </h1>
              <p className="mt-3 text-lg font-medium text-cyan-accent">
                {pillar.headline}
              </p>
              <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
                {pillar.aeoDefinition}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {pillar.industryTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-hairline bg-surface-elevated px-3 py-1 font-mono text-xs text-primary"
                  >
                    {tag}
                  </span>
                ))}
                {pillar.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-hairline bg-surface px-3 py-1 font-mono text-xs text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </FadeInView>

            <FadeInView immediate delay={0.08} yOffset={12} className="lg:col-span-5">
              <div className="glass-surface rounded-3xl border border-hairline p-6">
                <div className="flex items-center justify-between border-b border-hairline pb-3">
                  <span className="font-mono text-xs text-muted">TARGET OUTCOME</span>
                  <span className="font-mono text-sm font-bold text-emerald-accent">
                    {pillar.kpiHighlight} · {pillar.kpiLabel}
                  </span>
                </div>
                <PillarVisual variant={pillar.variant} />
                <ul className="mt-5 space-y-2.5 border-t border-hairline pt-4">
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
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Cross-linking to the other 4 pillars */}
      <section className="border-b border-hairline py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-primary">
            Explore Complementary Growth Pillars
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedPillars.map((item) => (
              <Link
                key={item.id}
                href={`/services/${item.slug}`}
                className="glass-surface group rounded-2xl border border-hairline p-5 transition-colors hover:border-cyan-accent/50"
              >
                <div className="font-mono text-[10px] text-cyan-accent">
                  {item.kpiHighlight}
                </div>
                <div className="mt-1.5 flex items-center justify-between text-sm font-bold text-primary group-hover:text-cyan-accent">
                  <span>{item.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-secondary">
                  {item.tagline}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GrowthInquirySection />
    </main>
  );
}
