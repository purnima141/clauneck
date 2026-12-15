"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { CheckCircle2, Layers3 } from "lucide-react";
import { useRef, useState } from "react";
import { FadeInView } from "@/components/motion/FadeInView";
import { GROWTH_PROCESS } from "@/data/agency-data";

interface GrowthProcessSectionProps {
  showHeading?: boolean;
}

export function GrowthProcessSection({
  showHeading = true,
}: GrowthProcessSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedStep, setSelectedStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });

  const railScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const activePhase = GROWTH_PROCESS[selectedStep];

  return (
    <section
      id="process"
      ref={containerRef}
      className="border-b border-hairline bg-dot-grid py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <FadeInView className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              From Idea to Market Dominance
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-primary sm:text-4xl lg:text-[2.6rem]">
              How Brand, Engineering, and Marketing compound together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-secondary">
              Instead of sequential handoffs across disconnected vendors, one integrated
              pod moves seamlessly from positioning and engineering into acquisition and
              continuous scale.
            </p>
          </FadeInView>
        )}

        <div className={`${showHeading ? "mt-14" : ""} grid gap-10 lg:grid-cols-12`}>
          {/* Left Scroll-Linked Vertical Timeline */}
          <div className="relative pl-7 lg:col-span-6">
            {/* Static background track */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2.5 w-0.5 rounded-full bg-hairline-strong"
            />
            {/* GPU Scroll-Linked Progress Line */}
            <motion.div
              aria-hidden="true"
              className="spectrum-gradient-bg absolute top-2 bottom-2 left-2.5 w-0.5 origin-top rounded-full"
              style={prefersReducedMotion ? undefined : { scaleY: railScaleY }}
            />

            <div className="space-y-4">
              {GROWTH_PROCESS.map((phase, idx) => {
                const isActive = idx === selectedStep;
                return (
                  <button
                    key={phase.step}
                    type="button"
                    onClick={() => setSelectedStep(idx)}
                    className={`glass-surface relative block w-full rounded-2xl border p-5 text-left transition-colors ${
                      isActive
                        ? "border-cyan-accent/60 shadow-xl"
                        : "border-hairline hover:border-hairline-strong"
                    }`}
                  >
                    {/* Node dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-6 -left-[1.52rem] h-3.5 w-3.5 rounded-full border-2 border-canvas ${
                        isActive ? "bg-cyan-accent" : "bg-hairline-strong"
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-cyan-accent">
                          {phase.step}
                        </span>
                        <h3 className="text-lg font-bold text-primary">
                          {phase.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[11px] text-muted">
                        {phase.duration}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {phase.disciplines.map((disc) => (
                        <span
                          key={disc}
                          className="rounded-md border border-hairline bg-canvas/80 px-2 py-0.5 font-mono text-[10px] text-secondary"
                        >
                          {disc}
                        </span>
                      ))}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-secondary">
                      {phase.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Sticky Phase Inspector */}
          <FadeInView className="lg:col-span-6">
            <div className="glass-surface sticky top-24 rounded-3xl border border-hairline p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-accent">
                    PHASE {activePhase.step} · {activePhase.duration}
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-primary">
                    {activePhase.title}
                  </h3>
                </div>
                <span className="rounded-full border border-hairline bg-surface-elevated px-3 py-1 font-mono text-[11px] text-emerald-accent">
                  {activePhase.milestoneMetric}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-secondary">
                {activePhase.summary}
              </p>

              <div className="mt-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
                  <Layers3 className="h-3.5 w-3.5 text-cyan-accent" />
                  Phase Deliverables
                </div>
                <ul className="mt-3 space-y-3">
                  {activePhase.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-hairline bg-canvas/80 px-4 py-3 text-sm text-primary"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
