import { CheckCircle2, Clock, GitBranch, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { FadeInView } from "@/components/motion/FadeInView";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { GrowthInquirySection } from "@/components/sections/GrowthInquirySection";
import { GrowthProcessSection } from "@/components/sections/GrowthProcessSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_CONFIG } from "@/data/site-content";
import {
  getBreadcrumbSchema,
  getProfessionalServiceSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "Growth Process — From Idea to Market Dominance",
  description:
    "Discover how Clauneck Technologies executes Brand & Strategy, Web & App Engineering, Growth & Acquisition, and Continuous Scale in one unified pod.",
  alternates: {
    canonical: "/process",
  },
  openGraph: {
    title: `Growth Process | ${SITE_CONFIG.companyName}`,
    description:
      "Four-phase Digital Growth Partner workflow uniting brand positioning, Next.js & mobile engineering, and performance acquisition.",
    url: `${SITE_CONFIG.domain}/process`,
    type: "website",
  },
};

const GOVERNANCE_PILLARS = [
  {
    icon: Clock,
    code: "CADENCE",
    title: "Weekly Live Staging Previews",
    detail:
      "Review real deployed web builds, Android APKs, and campaign mockups every Friday—zero black-box waiting.",
  },
  {
    icon: GitBranch,
    code: "OWNERSHIP",
    title: "Direct Commits in Your Repos",
    detail:
      "All Next.js, mobile, design token, and analytics setups ship directly inside your organization's GitHub and cloud accounts.",
  },
  {
    icon: ShieldCheck,
    code: "QUALITY",
    title: "Core Web Vitals & Play Gates",
    detail:
      "Automated Lighthouse speed budgets, type-checking, and crash-free telemetry gates run prior to every release.",
  },
  {
    icon: CheckCircle2,
    code: "REPORTING",
    title: "Single Unified KPI Scorecard",
    detail:
      "Track brand lift, website conversion rate, app installs, and blended ROAS together on one executive roadmap.",
  },
];

export default function ProcessPage() {
  return (
    <main>
      <JsonLd data={getProfessionalServiceSchema()} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Process", path: "/process" },
        ])}
      />

      {/* Hero Header */}
      <section className="border-b border-hairline bg-dot-grid py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView immediate yOffset={12} className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              From Idea to Market Dominance
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
              One integrated process linking Brand, Code, and Acquisition.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-secondary sm:text-lg">
              Explore each phase of our four-stage delivery system—from brand positioning
              and sub-second web/mobile engineering to SEO/AEO, Google Play scaling, and
              continuous growth sprints.
            </p>
          </FadeInView>
        </div>
      </section>

      {/* Interactive 4-Phase Process */}
      <GrowthProcessSection showHeading={false} />

      {/* Sprint Governance & Quality */}
      <section className="border-b border-hairline bg-surface/35 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              Delivery Governance
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-primary sm:text-4xl">
              Built-in transparency from Sprint 1 to scale.
            </h2>
          </FadeInView>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GOVERNANCE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <SpotlightCard key={item.code} className="p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-surface-elevated">
                    <Icon className="h-5 w-5 text-cyan-accent" />
                  </div>
                  <div className="mt-4 font-mono text-[10px] uppercase tracking-wider text-emerald-accent">
                    {item.code}
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-secondary">
                    {item.detail}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      <GrowthInquirySection />
    </main>
  );
}
