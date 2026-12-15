"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  LineChart,
  Palette,
  Rocket,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FadeInView } from "@/components/motion/FadeInView";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { PillarVisual } from "@/components/ui/PillarVisuals";
import { SERVICE_PILLARS, type ServicePillar } from "@/data/site-content";

function PillarIcon({ variant }: { variant: ServicePillar["variant"] }) {
  switch (variant) {
    case "web":
      return <Globe className="h-5 w-5 text-indigo-accent" />;
    case "app":
      return <Smartphone className="h-5 w-5 text-cyan-accent" />;
    case "marketing":
      return <LineChart className="h-5 w-5 text-emerald-accent" />;
    case "brand":
      return <Palette className="h-5 w-5 text-indigo-accent" />;
    case "growth":
      return <Rocket className="h-5 w-5 text-emerald-accent" />;
  }
}

export function ServicesBento() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const visiblePillars =
    activeTab === "all"
      ? SERVICE_PILLARS
      : SERVICE_PILLARS.filter((pillar) => pillar.id === activeTab);

  return (
    <section
      id="services"
      className="relative overflow-hidden border-b border-hairline py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-1/4 h-[340px] w-[480px] rounded-full bg-indigo-accent/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInView className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              Services &amp; Capabilities
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-primary sm:text-4xl lg:text-[2.6rem]">
              Five core growth pillars built to launch, convert, and scale.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-secondary">
              Engage an individual discipline or deploy our flagship{" "}
              <strong className="font-semibold text-primary">
                Digital Growth Partner
              </strong>{" "}
              pod unifying engineering, Play Store apps, brand identity, and acquisition.
            </p>
          </div>
          <Link
            href="/services"
            className="glass-surface inline-flex shrink-0 items-center gap-2 rounded-full border border-hairline-strong px-5 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-surface-elevated"
          >
            Explore All Services
            <ArrowUpRight className="h-4 w-4 text-cyan-accent" />
          </Link>
        </FadeInView>

        {/* Interactive Pillar Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter service pillars"
          className="mt-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "all"}
            onClick={() => setActiveTab("all")}
            className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
              activeTab === "all"
                ? "border-cyan-accent bg-cyan-accent/15 text-primary"
                : "border-hairline bg-surface/60 text-secondary hover:border-hairline-strong hover:text-primary"
            }`}
          >
            All 5 Pillars
          </button>
          {SERVICE_PILLARS.map((pillar) => {
            const active = activeTab === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(pillar.id)}
                className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
                  active
                    ? "border-cyan-accent bg-cyan-accent/15 text-primary"
                    : "border-hairline bg-surface/60 text-secondary hover:border-hairline-strong hover:text-primary"
                }`}
              >
                {pillar.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Dynamic Bento Grid */}
        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          {visiblePillars.map((pillar, idx) => {
            const colSpan =
              activeTab !== "all"
                ? "lg:col-span-12"
                : pillar.span === "featured"
                ? "lg:col-span-12"
                : pillar.span === "wide"
                ? "lg:col-span-7"
                : "lg:col-span-5";

            return (
              <FadeInView
                key={pillar.id}
                delay={idx * 0.04}
                className={colSpan}
              >
                <SpotlightCard className="h-full p-6 sm:p-8">
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-surface-elevated">
                          <PillarIcon variant={pillar.variant} />
                        </div>
                        <span className="rounded-full border border-hairline bg-canvas/80 px-3 py-1 font-mono text-[11px] text-emerald-accent">
                          {pillar.kpiHighlight} · {pillar.kpiLabel}
                        </span>
                      </div>

                      <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-accent">
                        {pillar.eyebrow}
                      </div>
                      <h3 className="mt-1.5 text-2xl font-bold tracking-[-0.03em] text-primary">
                        {pillar.headline}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                        {pillar.summary}
                      </p>

                      {/* Custom Interactive UI Accent Preview */}
                      <PillarVisual variant={pillar.variant} />

                      {/* Concrete Deliverables */}
                      <div className="mt-5 border-t border-hairline pt-4">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          Key Deliverables
                        </div>
                        <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                          {pillar.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-secondary"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-accent" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {pillar.industryTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={`/services/${pillar.slug}`}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-cyan-accent hover:underline"
                      >
                        Explore {pillar.shortTitle}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                </SpotlightCard>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
