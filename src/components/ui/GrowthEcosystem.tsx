"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Layers, LineChart, Palette, Rocket } from "lucide-react";
import { useState } from "react";
import { ECOSYSTEM_NODES, type EcosystemNode } from "@/data/agency-data";

const NODE_COORDS: Record<EcosystemNode["id"], { cx: number; cy: number; color: string }> = {
  brand: { cx: 64, cy: 76, color: "#6366F1" },
  build: { cx: 184, cy: 76, color: "#06B6D4" },
  traffic: { cx: 304, cy: 76, color: "#06B6D4" },
  revenue: { cx: 424, cy: 76, color: "#10B981" },
};

function NodeIcon({ id }: { id: EcosystemNode["id"] }) {
  switch (id) {
    case "brand":
      return <Palette className="h-3.5 w-3.5 text-indigo-accent" />;
    case "build":
      return <Layers className="h-3.5 w-3.5 text-cyan-accent" />;
    case "traffic":
      return <LineChart className="h-3.5 w-3.5 text-cyan-accent" />;
    case "revenue":
      return <Rocket className="h-3.5 w-3.5 text-emerald-accent" />;
  }
}

export function GrowthEcosystem() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<EcosystemNode["id"]>("revenue");

  const activeNode =
    ECOSYSTEM_NODES.find((node) => node.id === activeId) ?? ECOSYSTEM_NODES[3];

  return (
    <div className="glass-surface relative overflow-hidden rounded-3xl border border-hairline p-5 shadow-2xl sm:p-6">
      {/* Top gradient hairline accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-indigo-accent/80 via-cyan-accent/80 to-emerald-accent/80"
      />

      {/* Command Center Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            {!prefersReducedMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-accent opacity-75" />
            )}
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-accent" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
            GROWTH COMMAND CENTER
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-emerald-accent">
          +215% PIPELINE VELOCITY
          <ArrowUpRight className="h-3 w-3" />
        </span>
      </div>

      {/* Interactive Ecosystem Node Graph */}
      <div className="relative mt-5 rounded-2xl border border-hairline bg-canvas/85 p-3 sm:p-4">
        <svg
          viewBox="0 0 488 152"
          className="h-auto w-full"
          role="img"
          aria-label="Digital Growth Ecosystem connecting Brand Identity, Web & App Build, Traffic & Marketing, and Revenue Growth"
        >
          <defs>
            <linearGradient id="growth-spectrum-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>

          {/* Background dotted rail */}
          <path
            d="M 64 76 L 424 76"
            stroke="var(--hairline-strong)"
            strokeWidth="2"
            strokeDasharray="4 4"
            fill="none"
          />

          {/* Compounding feedback arc from Revenue back to Brand */}
          <motion.path
            d="M 424 76 C 360 18, 128 18, 64 76"
            stroke="url(#growth-spectrum-line)"
            strokeOpacity="0.4"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            fill="none"
            initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <text
            x="244"
            y="24"
            textAnchor="middle"
            className="fill-secondary font-mono text-[9px]"
          >
            Compounding LTV &amp; Brand Loop
          </text>

          {/* Self-drawing main signal rail */}
          <motion.path
            d="M 64 76 L 424 76"
            stroke="url(#growth-spectrum-line)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Animated pulse along pipeline */}
          {!prefersReducedMotion && (
            <motion.circle
              cy="76"
              r="3.8"
              fill="#10B981"
              initial={{ cx: 64, opacity: 0 }}
              animate={{
                cx: [64, 184, 304, 424],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          )}

          {/* Nodes */}
          {ECOSYSTEM_NODES.map((node) => {
            const coord = NODE_COORDS[node.id];
            const isSelected = node.id === activeNode.id;
            return (
              <g
                key={node.id}
                onClick={() => setActiveId(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.label}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(node.id);
                  }
                }}
              >
                <circle
                  cx={coord.cx}
                  cy={coord.cy}
                  r={isSelected ? 22 : 17}
                  fill="var(--surface-solid)"
                  stroke={isSelected ? coord.color : "var(--hairline-strong)"}
                  strokeWidth={isSelected ? 2 : 1.25}
                />
                <circle cx={coord.cx} cy={coord.cy} r="6.5" fill={coord.color} />
                <text
                  x={coord.cx}
                  y={coord.cy + 36}
                  textAnchor="middle"
                  className="fill-primary font-mono text-[9.5px] font-medium"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Node Selector Tabs */}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {ECOSYSTEM_NODES.map((node) => {
          const isSelected = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              className={`rounded-xl border px-3 py-2.5 text-left transition-colors ${
                isSelected
                  ? "border-cyan-accent/60 bg-cyan-accent/10 text-primary"
                  : "border-hairline bg-surface-elevated/60 text-secondary hover:border-hairline-strong hover:text-primary"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-muted">{node.step}</span>
                <NodeIcon id={node.id} />
              </div>
              <div className="mt-1 text-xs font-semibold leading-tight">
                {node.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Node Output Card */}
      <div className="mt-4 rounded-2xl border border-hairline bg-surface-elevated/75 p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <NodeIcon id={activeNode.id} />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  {activeNode.label}
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-lg font-bold text-emerald-accent">
                  {activeNode.metric}
                </span>
                <span className="font-mono text-[11px] text-muted">
                  {activeNode.metricLabel}
                </span>
              </div>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-secondary sm:text-sm">
              {activeNode.summary}
            </p>

            <div className="mt-3.5 flex flex-wrap gap-2">
              {activeNode.signals.map((signal) => (
                <span
                  key={signal}
                  className="rounded-md border border-hairline bg-canvas/90 px-2.5 py-1 font-mono text-[11px] text-secondary"
                >
                  {signal}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
