"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { FadeInView } from "@/components/motion/FadeInView";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { CASE_STUDIES, type CaseStudyItem } from "@/data/agency-data";

const FILTER_TABS: Array<"All" | CaseStudyItem["category"]> = [
  "All",
  "Web & App",
  "Brand",
  "Marketing",
];

function DeviceMockup({ study }: { study: CaseStudyItem }) {
  if (study.deviceType === "mobile") {
    return (
      <div className="mt-5 flex items-center justify-center rounded-2xl border border-hairline bg-canvas/90 p-4">
        <div className="w-48 rounded-2xl border border-hairline-strong bg-surface p-3 shadow-lg">
          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-hairline-strong" />
          <div className="flex items-center justify-between font-mono text-[9px] text-muted">
            <span>{study.client}</span>
            <span className="text-emerald-accent">LIVE</span>
          </div>
          <div className="mt-2 rounded-lg border border-hairline bg-canvas/80 p-2.5">
            <div className="font-mono text-lg font-bold text-emerald-accent">
              <AnimatedCounter
                value={study.primaryMetric.numericValue}
                decimals={study.primaryMetric.decimals ?? 0}
                prefix={study.primaryMetric.prefix ?? ""}
                suffix={study.primaryMetric.suffix}
              />
            </div>
            <div className="text-[10px] text-secondary">
              {study.primaryMetric.label}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-2xl border border-hairline bg-canvas/90 p-4">
      {/* Sleek Browser Frame */}
      <div className="flex items-center justify-between border-b border-hairline pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        </div>
        <span className="rounded bg-surface px-2.5 py-0.5 font-mono text-[10px] text-muted">
          {study.client.toLowerCase()}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-hairline bg-surface p-3">
          <div className="font-mono text-xl font-bold text-emerald-accent sm:text-2xl">
            <AnimatedCounter
              value={study.primaryMetric.numericValue}
              decimals={study.primaryMetric.decimals ?? 0}
              prefix={study.primaryMetric.prefix ?? ""}
              suffix={study.primaryMetric.suffix}
            />
          </div>
          <div className="mt-0.5 text-[11px] text-secondary">
            {study.primaryMetric.label}
          </div>
        </div>
        {study.secondaryMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-hairline bg-surface p-3"
          >
            <div className="font-mono text-xl font-bold text-primary">
              {metric.value}
            </div>
            <div className="mt-0.5 text-[11px] text-secondary">
              {metric.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface CaseStudiesSectionProps {
  showHeading?: boolean;
}

export function CaseStudiesSection({ showHeading = true }: CaseStudiesSectionProps) {
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof FILTER_TABS)[number]>("All");

  const visibleStudies =
    selectedFilter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === selectedFilter);

  return (
    <section id="case-studies" className="border-b border-hairline py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <FadeInView className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
                Results &amp; Case Studies
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-primary sm:text-4xl lg:text-[2.6rem]">
                Before-to-After impact across Web, Mobile, Brand, and Growth.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-secondary">
                Inspect how unified brand design, sub-second engineering, and full-funnel
                acquisition deliver compounding commercial outcomes.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="glass-surface inline-flex shrink-0 items-center gap-2 rounded-full border border-hairline-strong px-5 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-surface-elevated"
            >
              View All Results
              <ArrowUpRight className="h-4 w-4 text-cyan-accent" />
            </Link>
          </FadeInView>
        )}

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter case studies"
          className={`${showHeading ? "mt-10" : ""} flex flex-wrap gap-2`}
        >
          {FILTER_TABS.map((tab) => {
            const active = selectedFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(tab)}
                className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
                  active
                    ? "border-cyan-accent bg-cyan-accent/15 text-primary"
                    : "border-hairline bg-surface/60 text-secondary hover:border-hairline-strong hover:text-primary"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Case Study Cards */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {visibleStudies.map((study) => (
            <SpotlightCard key={study.id} className="p-6 sm:p-8">
              <article className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="font-semibold text-cyan-accent">
                        {study.client}
                      </span>
                      <span className="text-muted">·</span>
                      <span className="text-muted">{study.industry}</span>
                    </div>
                    <span className="rounded-full border border-hairline bg-canvas/80 px-2.5 py-0.5 font-mono text-[11px] text-secondary">
                      {study.timeline}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-[-0.03em] text-primary sm:text-2xl">
                    {study.title}
                  </h3>

                  {/* Sleek Device Mockup + Animated Metric Counter */}
                  <DeviceMockup study={study} />

                  {/* Before -> Solution -> After Impact */}
                  <dl className="mt-6 space-y-3 text-sm leading-relaxed">
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        Before
                      </dt>
                      <dd className="mt-1 text-secondary">{study.before}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        What We Built &amp; Launched
                      </dt>
                      <dd className="mt-1 text-secondary">{study.solution}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-emerald-accent">
                        After Impact
                      </dt>
                      <dd className="mt-1 text-primary">{study.afterImpact}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
