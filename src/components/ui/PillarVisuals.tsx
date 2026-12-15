"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Monitor,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import type { ServicePillar } from "@/data/site-content";

const BRAND_PALETTES = [
  {
    name: "Obsidian Indigo",
    primary: "#6366F1",
    secondary: "#06B6D4",
    tertiary: "#10B981",
    font: "Plus Jakarta Sans",
  },
  {
    name: "Emerald Studio",
    primary: "#10B981",
    secondary: "#06B6D4",
    tertiary: "#6366F1",
    font: "Inter Display",
  },
  {
    name: "Cobalt Editorial",
    primary: "#38BDF8",
    secondary: "#6366F1",
    tertiary: "#F4F4F5",
    font: "JetBrains Mono",
  },
];

const APP_FEATURES = [
  { label: "Live Test Series", stat: "Active Batch · 1.2k students" },
  { label: "Subscription Wallet", stat: "Auto-renew · Daily Milk" },
  { label: "Push Notifications", stat: "99.4% delivery rate" },
];

export function PillarVisual({ variant }: { variant: ServicePillar["variant"] }) {
  const prefersReducedMotion = useReducedMotion();
  const [webMode, setWebMode] = useState<"desktop" | "mobile">("desktop");
  const [appFeatureIdx, setAppFeatureIdx] = useState(0);
  const [paletteIdx, setPaletteIdx] = useState(0);

  if (variant === "web") {
    return (
      <div className="mt-5 rounded-2xl border border-hairline bg-canvas/85 p-3.5">
        {/* Browser Mockup Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/75" />
            <span className="h-2 w-2 rounded-full bg-amber-400/75" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
            <span className="ml-2 rounded bg-surface px-2 py-0.5 font-mono text-[10px] text-muted">
              https://portal.enterprise
            </span>
          </div>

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
            <span className="rounded bg-emerald-accent/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-accent">
              99/100 Speed Score
            </span>
          </div>
        </div>

        <div className="mt-3 flex justify-center">
          <motion.div
            layout={!prefersReducedMotion}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`rounded-xl border border-hairline bg-surface p-3 ${
              webMode === "desktop" ? "w-full" : "w-48"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="h-2 w-2/5 rounded bg-indigo-accent/60" />
              <div className="font-mono text-[9px] text-cyan-accent">LCP 0.8s</div>
            </div>
            <div
              className={`mt-2.5 grid gap-2 ${
                webMode === "desktop" ? "grid-cols-3" : "grid-cols-1"
              }`}
            >
              <div className="h-9 rounded-lg border border-hairline bg-canvas/80 p-1.5 font-mono text-[9px] text-secondary">
                SSR Edge
              </div>
              <div className="h-9 rounded-lg border border-hairline bg-canvas/80 p-1.5 font-mono text-[9px] text-secondary">
                Headless CMS
              </div>
              <div className="h-9 rounded-lg border border-hairline bg-canvas/80 p-1.5 font-mono text-[9px] text-emerald-accent">
                SEO 100
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (variant === "app") {
    const activeFeature = APP_FEATURES[appFeatureIdx];
    return (
      <div className="mt-5 rounded-2xl border border-hairline bg-canvas/85 p-3.5">
        <div className="mx-auto max-w-[260px] rounded-2xl border border-hairline-strong bg-surface p-3 shadow-lg">
          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-hairline-strong" />

          {/* Interactive Notification Banner */}
          <div className="flex items-center justify-between rounded-xl border border-hairline bg-canvas/90 px-2.5 py-2">
            <div className="flex items-center gap-2">
              <Bell className="h-3.5 w-3.5 text-cyan-accent" />
              <div>
                <div className="text-[11px] font-semibold text-primary">
                  {activeFeature.label}
                </div>
                <div className="font-mono text-[9px] text-emerald-accent">
                  {activeFeature.stat}
                </div>
              </div>
            </div>
            <span className="rounded bg-emerald-accent/15 px-1.5 py-0.5 font-mono text-[9px] text-emerald-accent">
              PLAY
            </span>
          </div>

          {/* Interactive Feature Pills */}
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {APP_FEATURES.map((feat, idx) => (
              <button
                key={feat.label}
                type="button"
                onClick={() => setAppFeatureIdx(idx)}
                className={`rounded-full border px-2 py-0.5 font-mono text-[9px] transition-colors ${
                  idx === appFeatureIdx
                    ? "border-cyan-accent bg-cyan-accent/15 text-primary"
                    : "border-hairline bg-canvas text-muted hover:text-primary"
                }`}
              >
                {feat.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === "marketing") {
    const funnelSteps = [
      { label: "Search & Social", width: "100%", value: "42.8k" },
      { label: "Qualified Visits", width: "74%", value: "31.6k" },
      { label: "Leads & Installs", width: "48%", value: "4.1x ROAS" },
    ];
    return (
      <div className="mt-5 rounded-2xl border border-hairline bg-canvas/85 p-3.5">
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="flex items-center gap-1.5 text-secondary">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-accent" />
            GROWTH FUNNEL &amp; ROAS
          </span>
          <span className="text-emerald-accent">+215% TRAFFIC</span>
        </div>

        {/* Rising Sparkline SVG */}
        <svg
          viewBox="0 0 240 48"
          className="mt-2 h-11 w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="roas-spark" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="55%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 4 40 C 48 38, 72 28, 112 24 C 148 20, 178 12, 236 4"
            fill="none"
            stroke="url(#roas-spark)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>

        {/* Funnel Bars */}
        <div className="mt-2 space-y-1.5">
          {funnelSteps.map((step) => (
            <div
              key={step.label}
              className="flex items-center justify-between gap-2 text-[10px]"
            >
              <span className="w-24 shrink-0 text-secondary">{step.label}</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface">
                <div
                  className="spectrum-gradient-bg h-full rounded-full"
                  style={{ width: step.width }}
                />
              </div>
              <span className="w-16 text-right font-mono text-primary">
                {step.value}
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
      <div className="mt-5 rounded-2xl border border-hairline bg-canvas/85 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
            BRAND SWATCH &amp; TYPE SCALE
          </span>
          <div className="flex items-center gap-1.5">
            {BRAND_PALETTES.map((palette, index) => (
              <button
                key={palette.name}
                type="button"
                onClick={() => setPaletteIdx(index)}
                aria-label={`Preview ${palette.name} swatch`}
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

        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {/* Typography Scale */}
          <div className="rounded-xl border border-hairline bg-surface p-2.5">
            <div className="font-mono text-[9px] text-muted">TYPOGRAPHY SCALE</div>
            <div className="mt-1 text-base font-extrabold tracking-tight text-primary">
              Aa · {active.font}
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-secondary">
              H1 56px / Body 16px / Mono 12px
            </div>
          </div>

          {/* Mini Logo-Grid Showcase */}
          <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-hairline bg-surface p-2.5">
            <div
              className="flex items-center justify-center rounded-lg border border-hairline"
              style={{ backgroundColor: `${active.primary}22` }}
            >
              <Sparkles className="h-3.5 w-3.5" style={{ color: active.primary }} />
            </div>
            <div
              className="flex items-center justify-center rounded-lg border border-hairline"
              style={{ backgroundColor: `${active.secondary}22` }}
            >
              <span
                className="font-mono text-[10px] font-bold"
                style={{ color: active.secondary }}
              >
                UI
              </span>
            </div>
            <div
              className="flex items-center justify-center rounded-lg border border-hairline"
              style={{ backgroundColor: `${active.tertiary}22` }}
            >
              <span
                className="font-mono text-[10px] font-bold"
                style={{ color: active.tertiary }}
              >
                ID
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Flagship Digital Growth Partner: Connected Ecosystem Node Diagram
  const ecosystemNodes = [
    { label: "Brand", metric: "2.8x Trust", color: "text-indigo-accent" },
    { label: "Web / App", metric: "99/100 Speed", color: "text-cyan-accent" },
    { label: "Marketing", metric: "+215% Reach", color: "text-cyan-accent" },
    { label: "Scale", metric: "3.4x ROI", color: "text-emerald-accent" },
  ];

  return (
    <div className="mt-5 rounded-2xl border border-hairline bg-canvas/85 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5 font-mono text-[10px]">
        <span className="text-cyan-accent">UNIFIED GROWTH POD ECOSYSTEM</span>
        <span className="inline-flex items-center gap-1 text-emerald-accent">
          <CheckCircle2 className="h-3 w-3" />
          Single KPI Roadmap
        </span>
      </div>

      <div className="mt-3.5 grid gap-2 sm:grid-cols-4">
        {ecosystemNodes.map((node, idx) => (
          <div
            key={node.label}
            className="relative flex items-center justify-between rounded-xl border border-hairline bg-surface p-3"
          >
            <div>
              <div className="font-mono text-[10px] text-muted">
                0{idx + 1}
              </div>
              <div className="text-sm font-bold text-primary">{node.label}</div>
              <div className={`mt-0.5 font-mono text-[11px] ${node.color}`}>
                {node.metric}
              </div>
            </div>
            {idx < ecosystemNodes.length - 1 && (
              <ArrowRight className="hidden h-4 w-4 text-muted sm:block" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
