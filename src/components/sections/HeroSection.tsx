import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { FadeInView } from "@/components/motion/FadeInView";
import { GrowthEcosystem } from "@/components/ui/GrowthEcosystem";
import { HERO_DATA, SERVICE_PILLARS } from "@/data/agency-data";

export function HeroSection() {
  return (
    <section
      aria-label="Digital Growth Partner Hero"
      className="relative flex min-h-[calc(100svh-5.25rem)] items-center overflow-hidden border-b border-hairline bg-dot-grid pt-10 pb-20 sm:pt-14 sm:pb-24"
    >
      {/* Ambient radial glow meshes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 h-[480px] w-[640px] -translate-x-1/2 rounded-full bg-indigo-accent/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 h-[400px] w-[520px] rounded-full bg-cyan-accent/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[280px] w-[560px] -translate-x-1/2 rounded-full bg-emerald-accent/10 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Value Proposition */}
          <FadeInView immediate yOffset={12} className="lg:col-span-6">
            <div className="glass-surface inline-flex items-center gap-2 rounded-full border border-hairline px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-accent">
              <Sparkles className="h-3.5 w-3.5 text-emerald-accent" />
              <span>{HERO_DATA.eyebrow}</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {HERO_DATA.headlineTop}{" "}
              <span className="spectrum-gradient-text">
                {HERO_DATA.headlineAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
              {HERO_DATA.subheadline}
            </p>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/contact#growth-inquiry"
                className="spectrum-gradient-bg inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_28px_rgba(99,102,241,0.35)] transition-transform hover:scale-[1.02]"
              >
                {HERO_DATA.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={HERO_DATA.secondaryCta.href}
                className="glass-surface inline-flex items-center justify-center gap-2 rounded-full border border-hairline-strong px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-surface-elevated"
              >
                {HERO_DATA.secondaryCta.label}
              </Link>
            </div>

            {/* Live Client Outcome Pills */}
            <div className="mt-8 flex flex-wrap gap-2.5 border-t border-hairline pt-6">
              {HERO_DATA.outcomePills.map((pill) => (
                <span
                  key={pill}
                  className="glass-surface inline-flex items-center gap-2 rounded-full border border-hairline px-3.5 py-1.5 font-mono text-xs text-primary"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-accent" />
                  {pill}
                </span>
              ))}
            </div>
          </FadeInView>

          {/* Right Interactive Growth Command Center */}
          <FadeInView immediate delay={0.08} yOffset={12} className="lg:col-span-6">
            <GrowthEcosystem />
          </FadeInView>
        </div>

        {/* 5-Pillar Quick-Access Bar */}
        <FadeInView immediate delay={0.14} yOffset={10} className="mt-12">
          <div className="glass-surface grid gap-2 rounded-2xl border border-hairline p-2 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_PILLARS.map((pillar) => (
              <Link
                key={pillar.id}
                href={`/services/${pillar.slug}`}
                className="group flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-surface-elevated"
              >
                <div>
                  <div className="font-mono text-[10px] text-emerald-accent">
                    {pillar.kpiHighlight}
                  </div>
                  <div className="text-xs font-semibold text-primary group-hover:text-cyan-accent">
                    {pillar.shortTitle}
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-accent" />
              </Link>
            ))}
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
