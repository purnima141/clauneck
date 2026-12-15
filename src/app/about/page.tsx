import {
  ArrowRight,
  Building2,
  Compass,
  Globe2,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FadeInView } from "@/components/motion/FadeInView";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { TrustBar } from "@/components/sections/TrustBar";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  AGENCY_PRINCIPLES,
  MOBILE_APP_PORTFOLIO,
  SERVICE_PILLARS,
  SITE_CONFIG,
  WEBSITE_PORTFOLIO,
} from "@/data/site-content";
import { getBreadcrumbSchema, getOrganizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About Us — Digital Growth Partner Studio",
  description:
    "Learn about Clauneck Technologies: our mission, cross-functional pod structure, industries served, and operating principles from Surat, India to global markets.",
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

const INDUSTRIES_SERVED = [
  {
    sector: "Luxury & Fine Jewelry",
    examples: "Monaco Marble (UAE), First Choice Diamond",
    focus: "High-trust editorial web showcases, B2B catalogs, and brand positioning.",
  },
  {
    sector: "Travel, Tours & Mobility",
    examples: "Krishna Holiday, Rutvi Tours, Loyal Safar",
    focus: "Conversion-focused itinerary portals and on-demand Android ride apps.",
  },
  {
    sector: "EdTech & Coaching Institutes",
    examples: "Sudeeksha Coaching App, Aarohi Coaching Classes",
    focus: "Google Play student apps with video batches, notes, and live test series.",
  },
  {
    sector: "D2C & Daily Subscriptions",
    examples: "Noorani Dairy",
    focus: "Recurring wallet billing, morning doorstep delivery, and retention loops.",
  },
];

const POD_ROLES = [
  {
    icon: Compass,
    role: "Brand & Product Design",
    detail: "Visual identity systems, Figma tokens, and conversion-driven UX architecture.",
  },
  {
    icon: Layers,
    role: "Web & App Engineering",
    detail: "Next.js App Router platforms, Play Store Android/iOS apps, and cloud APIs.",
  },
  {
    icon: Globe2,
    role: "SEO, AEO & Acquisition",
    detail: "Technical schema graphs, Google/Meta ads, ASO, and continuous CRO testing.",
  },
];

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

      {/* About Hero */}
      <section className="border-b border-hairline bg-dot-grid py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <FadeInView immediate yOffset={12} className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
                About {SITE_CONFIG.companyName}
              </span>
              <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
                Built to replace siloed agencies with one accountable growth pod.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-secondary sm:text-lg">
                Founded in {SITE_CONFIG.foundedYear} and headquartered in{" "}
                {SITE_CONFIG.location.city}, {SITE_CONFIG.location.region},{" "}
                {SITE_CONFIG.companyName} partners with founders and enterprises across
                India, the UAE, and global markets to design brands, engineer fast web
                and Play Store products, and scale measurable demand.
              </p>
            </FadeInView>

            <FadeInView immediate delay={0.08} yOffset={12} className="lg:col-span-5">
              <div className="glass-surface grid grid-cols-2 gap-3 rounded-3xl border border-hairline p-5">
                <div className="rounded-2xl border border-hairline bg-canvas/80 p-4">
                  <div className="font-mono text-2xl font-bold text-indigo-accent">
                    {SERVICE_PILLARS.length}
                  </div>
                  <div className="mt-1 text-xs font-medium text-primary">
                    Core Growth Pillars
                  </div>
                </div>
                <div className="rounded-2xl border border-hairline bg-canvas/80 p-4">
                  <div className="font-mono text-2xl font-bold text-cyan-accent">
                    {WEBSITE_PORTFOLIO.length + MOBILE_APP_PORTFOLIO.length}+
                  </div>
                  <div className="mt-1 text-xs font-medium text-primary">
                    Live Web &amp; App Products
                  </div>
                </div>
                <div className="rounded-2xl border border-hairline bg-canvas/80 p-4">
                  <div className="font-mono text-2xl font-bold text-emerald-accent">
                    100%
                  </div>
                  <div className="mt-1 text-xs font-medium text-primary">
                    Client IP &amp; Code Ownership
                  </div>
                </div>
                <div className="rounded-2xl border border-hairline bg-canvas/80 p-4">
                  <div className="font-mono text-2xl font-bold text-primary">
                    {SITE_CONFIG.location.city}
                  </div>
                  <div className="mt-1 text-xs font-medium text-secondary">
                    Global Delivery Studio
                  </div>
                </div>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* Why We Exist & Pod Model */}
      <section className="border-b border-hairline py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <FadeInView className="lg:col-span-5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
                Our Story &amp; Structure
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-primary sm:text-4xl">
                Why brands outgrow traditional agency handoffs.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-secondary sm:text-base">
                Most businesses hire one studio for logos, another freelancer for
                websites, a third vendor for Android apps, and an ad agency that blames the
                landing page when ROAS drops.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                We built {SITE_CONFIG.shortName} around cross-functional pods where brand
                designers, full-stack engineers, and growth marketers sit at the same
                roadmap table—shipping faster and sharing accountability for revenue.
              </p>
            </FadeInView>

            <div className="grid gap-4 lg:col-span-7">
              {POD_ROLES.map((item) => {
                const Icon = item.icon;
                return (
                  <SpotlightCard key={item.role} className="p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface-elevated">
                        <Icon className="h-5 w-5 text-cyan-accent" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-primary">{item.role}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="border-b border-hairline bg-surface/35 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              Industries We Serve
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-primary sm:text-4xl">
              Domain depth proven across live client launches.
            </h2>
          </FadeInView>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {INDUSTRIES_SERVED.map((item) => (
              <SpotlightCard key={item.sector} className="p-6 sm:p-7">
                <div className="flex items-center gap-2.5 font-mono text-xs text-emerald-accent">
                  <Building2 className="h-4 w-4" />
                  <span>{item.examples}</span>
                </div>
                <h3 className="mt-2.5 text-xl font-bold text-primary">
                  {item.sector}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {item.focus}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Principles */}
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

      {/* Compact CTA Banner (distinct from /contact) */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="glass-surface rounded-3xl border border-hairline p-8 text-center sm:p-12">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-hairline bg-canvas/80 px-3.5 py-1 font-mono text-[11px] text-emerald-accent">
              <Users className="h-3.5 w-3.5" />
              PARTNER WITH CLAUNECK
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-primary sm:text-4xl">
              Ready to meet your dedicated Digital Growth Pod?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-secondary sm:text-base">
              Review our live website and Google Play launches or schedule a 30-minute
              growth strategy call with our team.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
              <Link
                href="/contact"
                className="spectrum-gradient-bg inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.02]"
              >
                Book a Growth Strategy Call
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline-strong bg-surface px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-surface-elevated"
              >
                <ShieldCheck className="h-4 w-4 text-cyan-accent" />
                Explore Portfolio &amp; Results
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
