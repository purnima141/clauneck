"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Monitor, Smartphone, TrendingUp } from "lucide-react";
import { useState } from "react";
import type { ServicePillar } from "@/data/agency-data";

const BRAND_PALETTES = [
  { name: "Indigo Pulse", primary: "#6366F1", secondary: "#06B6D4", font: "Plus Jakarta Sans" },
  { name: "Emerald Craft", primary: "#10B981", secondary: "#06B6D4", font: "Space Grotesk" },
  { name: "Cobalt Edge", primary: "#3B82F6", secondary: "#8B5CF6", font: "Inter Display" },
];

export function PillarVisual({ variant }: { variant: ServicePillar["variant"] }) {
  const prefersReducedMotion = useReducedMotion();
  const [webMode, setWebMode] = useState<"desktop" | "mobile">("desktop");
  const [paletteIdx, setPaletteIdx] = useState(0);

  if (variant === "web") {
    return (
      <div className="mt-5 rounded-xl border border-hairline bg-canvas/85 p-3.5">
        <div className="flex items-center justify-between border-b border-hairline pb-2.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setWebMode("desktop")}
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] transition-colors ${
                webMode === "desktop"
                  ? "bg-indigo-accent/20 text-primary"
                  : "text-muted hover:text-primary"
              }`}
            >
              <Monitor className="h-3 w-3" /> Desktop
            </button>
            <button
              type="button"
              onClick={() => setWebMode("mobile")}
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] transition-colors ${
                webMode === "mobile"
                  ? "bg-cyan-accent/20 text-primary"
                  : "text-muted hover:text-primary"
              }`}
            >
              <Smartphone className="h-3 w-3" /> Mobile
            </button>
          </div>
          <span className="font-mono text-[10px] text-emerald-accent">CWV 99/100</span>
        </div>

        <div className="mt-3 flex justify-center">
          <motion.div
            layout={!prefersReducedMotion}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`rounded-lg border border-hairline bg-surface p-2.5 ${
              webMode === "desktop" ? "w-full" : "w-44"
            }`}
          >
            <div className="h-2 w-1/2 rounded bg-indigo-accent/50" />
            <div
              className={`mt-2 grid gap-2 ${
                webMode === "desktop" ? "grid-cols-3" : "grid-cols-1"
              }`}
            >
              <div className="h-9 rounded border border-hairline bg-canvas/80" />
              <div className="h-9 rounded border border-hairline bg-canvas/80" />
              <div className="h-9 rounded border border-hairline bg-canvas/80" />
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (variant === "app") {
    return (
      <div className="mt-5 rounded-xl border border-hairline bg-canvas/85 p-3.5 font-mono text-[11px]">
        <div className="flex items-center justify-between text-[10px] text-muted">
          <span>iOS + ANDROID BUILD</span>
          <span className="text-emerald-accent">99.9% CRASH-FREE</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-hairline bg-surface p-2.5">
            <div className="text-[10px] text-muted">API P95</div>
            <div className="mt-0.5 text-sm font-bold text-cyan-accent">34ms</div>
          </div>
          <div className="rounded-lg border border-hairline bg-surface p-2.5">
            <div className="text-[10px] text-muted">FRAME BUDGET</div>
            <div className="mt-0.5 text-sm font-bold text-primary">60 fps</div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "marketing") {
    const bars = [
      { label: "Q1", scale: 0.36 },
      { label: "Q2", scale: 0.54 },
      { label: "Q3", scale: 0.78 },
      { label: "Q4", scale: 1.0 },
    ];
    return (
      <div className="mt-5 rounded-xl border border-hairline bg-canvas/85 p-3.5">
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="flex items-center gap-1 text-secondary">
            <TrendingUp className="h-3 w-3 text-emerald-accent" />
            FUNNEL CONVERSION
          </span>
          <span className="text-emerald-accent">+215% ORGANIC</span>
        </div>
        <div className="mt-3 grid h-16 grid-cols-4 items-end gap-2">
          {bars.map((bar, idx) => (
            <div key={bar.label} className="flex h-full flex-col justify-end gap-1">
              <motion.div
                className="w-full origin-bottom rounded-t-md bg-gradient-to-t from-indigo-accent via-cyan-accent to-emerald-accent"
                style={{ height: `${Math.round(bar.scale * 100)}%` }}
                initial={prefersReducedMotion ? false : { scaleY: 0.25, opacity: 0.5 }}
                whileInView={{ scaleY: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              />
              <span className="text-center font-mono text-[9px] text-muted">
                {bar.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "brand") {
    const active = BRAND_PALETTES[paletteIdx];
    return (
      <div className="mt-5 rounded-xl border border-hairline bg-canvas/85 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
            LIVE TOKEN SWITCHER
          </span>
          <div className="flex items-center gap-1.5">
            {BRAND_PALETTES.map((palette, index) => (
              <button
                key={palette.name}
                type="button"
                onClick={() => setPaletteIdx(index)}
                aria-label={`Preview ${palette.name} palette`}
                className={`h-4 w-4 rounded-full border transition-transform ${
                  index === paletteIdx
                    ? "scale-110 border-white"
                    : "border-hairline opacity-70 hover:opacity-100"
                }`}
                style={{
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                }}
              />
            ))}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[10px] text-muted">TYPEFACE</div>
            <div className="text-sm font-bold text-primary">{active.font}</div>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold text-zinc-950"
              style={{ backgroundColor: active.primary }}
            >
              {active.name}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Flagship Digital Growth Partner unified KPI dashboard
  return (
    <div className="mt-5 grid gap-3 rounded-xl border border-hairline bg-canvas/85 p-4 sm:grid-cols-3">
      <div className="rounded-lg border border-hairline bg-surface p-3">
        <div className="font-mono text-[10px] text-muted">BRAND LIFT</div>
        <div className="mt-1 font-mono text-lg font-bold text-indigo-accent">2.8x</div>
        <div className="text-[11px] text-secondary">Identity &amp; Design System</div>
      </div>
      <div className="rounded-lg border border-hairline bg-surface p-3">
        <div className="font-mono text-[10px] text-muted">SHIP CADENCE</div>
        <div className="mt-1 font-mono text-lg font-bold text-cyan-accent">2-Wk</div>
        <div className="text-[11px] text-secondary">Web &amp; App Feature Sprints</div>
      </div>
      <div className="rounded-lg border border-hairline bg-surface p-3">
        <div className="font-mono text-[10px] text-muted">PIPELINE ROI</div>
        <div className="mt-1 font-mono text-lg font-bold text-emerald-accent">3.4x</div>
        <div className="text-[11px] text-secondary">Unified SEO, AEO &amp; CRO</div>
      </div>
    </div>
  );
}
