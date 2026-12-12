import { CheckCircle2, Compass, Sparkles } from "lucide-react";
import { FadeInView } from "@/components/motion/FadeInView";
import { MultiStepInquiry } from "@/components/ui/MultiStepInquiry";
import { SITE_CONFIG } from "@/data/agency-data";

export function GrowthInquirySection() {
  return (
    <section
      id="start-growing"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-[340px] w-[520px] rounded-full bg-emerald-accent/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Executive Framing */}
          <FadeInView className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              Start Growing
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-primary sm:text-4xl">
              Build your brand, ship faster products, and scale pipeline with one pod.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-secondary">
              Tell us which growth pillars you want to activate. You will meet directly
              with our Principal Architect and Growth Lead—zero generic sales handoffs.
            </p>

            <div className="mt-8 space-y-3.5">
              <div className="glass-surface flex items-start gap-3.5 rounded-2xl border border-hairline p-4">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-indigo-accent" />
                <div>
                  <div className="text-sm font-semibold text-primary">
                    90-Day Growth &amp; Product Audit Included
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-secondary">
                    Walk away from discovery with concrete UX, CWV, SEO/AEO, and funnel
                    recommendations.
                  </p>
                </div>
              </div>

              <div className="glass-surface flex items-start gap-3.5 rounded-2xl border border-hairline p-4">
                <Compass className="mt-0.5 h-5 w-5 shrink-0 text-cyan-accent" />
                <div>
                  <div className="text-sm font-semibold text-primary">
                    Unified KPI Roadmap
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-secondary">
                    Clear sprint deliverables, transparent pricing, and 100% source code
                    and brand IP ownership.
                  </p>
                </div>
              </div>

              <div className="glass-surface flex items-start gap-3.5 rounded-2xl border border-hairline p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-accent" />
                <div>
                  <div className="text-sm font-semibold text-primary">
                    Direct Partner Contact
                  </div>
                  <p className="mt-1 font-mono text-xs text-secondary">
                    {SITE_CONFIG.email} · {SITE_CONFIG.phone}
                  </p>
                </div>
              </div>
            </div>
          </FadeInView>

          {/* Right Multi-Step Inquiry Card */}
          <FadeInView delay={0.1} className="lg:col-span-7">
            <MultiStepInquiry />
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
