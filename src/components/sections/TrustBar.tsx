import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/StaggerContainer";
import { OUTCOME_STATS } from "@/data/agency-data";

export function TrustBar() {
  return (
    <section
      aria-label="Verified Client Growth Outcomes"
      className="border-b border-hairline bg-surface/40 py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OUTCOME_STATS.map((stat) => (
            <StaggerItem
              key={stat.id}
              className="glass-surface rounded-2xl border border-hairline p-6"
            >
              <div className="font-mono text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                <span className="spectrum-gradient-text">
                  <AnimatedCounter
                    value={stat.value}
                    decimals={stat.decimals ?? 0}
                    prefix={stat.prefix ?? ""}
                    suffix={stat.suffix}
                  />
                </span>
              </div>
              <div className="mt-2 text-sm font-semibold text-primary">
                {stat.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-secondary">
                {stat.sublabel}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
