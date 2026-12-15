"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ExternalLink,
  Globe,
  Maximize2,
  QrCode,
  Smartphone,
  X,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";
import { FadeInView } from "@/components/motion/FadeInView";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import {
  MOBILE_APP_PORTFOLIO,
  WEBSITE_PORTFOLIO,
  type MobileAppProject,
  type WebsiteProject,
} from "@/data/site-content";

type FilterTab = "All Work" | "Websites" | "Mobile Apps";

const TABS: FilterTab[] = ["All Work", "Websites", "Mobile Apps"];

function WebsiteCard({ site }: { site: WebsiteProject }) {
  return (
    <SpotlightCard className="h-full p-6 sm:p-7">
      <article className="flex h-full flex-col justify-between">
        <div>
          {/* Stylized Browser Mockup Header */}
          <div className="overflow-hidden rounded-2xl border border-hairline bg-canvas/90">
            <div className="flex items-center justify-between border-b border-hairline bg-surface-elevated/80 px-3.5 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="rounded-md border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-secondary">
                {site.domain}
              </span>
              <Globe className="h-3.5 w-3.5 text-cyan-accent" aria-hidden="true" />
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[10px] text-cyan-accent">
                  {site.category}
                </span>
                <span className="font-mono text-[10px] text-emerald-accent">
                  {site.highlightMetric}
                </span>
              </div>
              {/* Stylized wireframe accent bar */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div
                  className="col-span-2 h-8 rounded-lg border border-hairline"
                  style={{
                    background: `linear-gradient(120deg, ${site.accentColor}28, transparent)`,
                  }}
                />
                <div className="h-8 rounded-lg border border-hairline bg-surface" />
              </div>
            </div>
          </div>

          <h3 className="mt-5 text-xl font-bold tracking-[-0.03em] text-primary sm:text-2xl">
            {site.name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-secondary">
            {site.summary}
          </p>
        </div>

        <div className="mt-6 space-y-4 border-t border-hairline pt-4">
          <div className="flex flex-wrap gap-1.5">
            {site.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>

          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit live website for ${site.name} (${site.domain})`}
            className="spectrum-gradient-bg inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-transform hover:scale-[1.01]"
          >
            Visit Live Website
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </article>
    </SpotlightCard>
  );
}

function resolvePlayUrl(app: MobileAppProject): string {
  if (app.playStoreUrl.startsWith("http")) {
    return app.playStoreUrl;
  }
  return `https://play.google.com/store/search?q=${encodeURIComponent(app.name)}&c=apps`;
}

function MobileAppCard({
  app,
  onOpenQr,
}: {
  app: MobileAppProject;
  onOpenQr: (app: MobileAppProject) => void;
}) {
  const targetUrl = resolvePlayUrl(app);
  return (
    <SpotlightCard className="h-full p-6 sm:p-7">
      <article className="flex h-full flex-col justify-between">
        <div>
          {/* Top App Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-accent/35 bg-emerald-accent/10 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-accent" />
              {app.badgeText}
            </span>
            <span className="font-mono text-[11px] text-muted">
              {app.packageId}
            </span>
          </div>

          <div className="mt-4 flex items-start gap-3.5">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-hairline bg-surface-elevated"
              style={{
                boxShadow: `0 0 20px ${app.accentColor}26`,
              }}
            >
              <Smartphone
                className="h-5 w-5"
                style={{ color: app.accentColor }}
                aria-hidden="true"
              />
            </div>
            <div>
              <div className="font-mono text-[11px] text-cyan-accent">
                {app.category}
              </div>
              <h3 className="mt-1 text-xl font-bold tracking-[-0.03em] text-primary">
                {app.name}
              </h3>
            </div>
          </div>

          <p className="mt-3.5 text-sm leading-relaxed text-secondary">
            {app.summary}
          </p>

          {/* Interactive QR Code + Scan to Download Box */}
          <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-hairline bg-canvas/85 p-3.5">
            <div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                <QrCode className="h-3.5 w-3.5 text-cyan-accent" />
                Scan to Download
              </div>
              <p className="mt-1 text-xs leading-relaxed text-secondary">
                Point your phone camera or click the QR badge to open a high-contrast
                scanner view.
              </p>
              <button
                type="button"
                onClick={() => onOpenQr(app)}
                className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-cyan-accent hover:underline"
              >
                <Maximize2 className="h-3 w-3" />
                Enlarge QR Scanner
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenQr(app)}
              aria-label={`Open large QR code scanner for ${app.name}`}
              className="group/qr relative shrink-0 rounded-xl bg-white p-2 shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-accent"
            >
              <QRCodeSVG
                value={targetUrl}
                size={76}
                bgColor="#FFFFFF"
                fgColor="#07080B"
                level="M"
                title={`QR code to download ${app.name} on Google Play`}
              />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-4 border-t border-hairline pt-4">
          <div className="flex flex-wrap gap-1.5">
            {app.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>

          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Get ${app.name} on Google Play`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-hairline-strong bg-surface-elevated px-4 py-2.5 text-xs font-semibold text-primary transition-colors hover:border-cyan-accent/60 hover:text-cyan-accent"
          >
            Get it on Google Play
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </article>
    </SpotlightCard>
  );
}

interface PortfolioShowcaseProps {
  showHeading?: boolean;
}

export function PortfolioShowcase({
  showHeading = true,
}: PortfolioShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<FilterTab>("All Work");
  const [modalApp, setModalApp] = useState<MobileAppProject | null>(null);

  useEffect(() => {
    if (!modalApp) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalApp(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalApp]);

  const showWebsites = activeTab === "All Work" || activeTab === "Websites";
  const showApps = activeTab === "All Work" || activeTab === "Mobile Apps";

  return (
    <section
      id="portfolio"
      className="relative border-b border-hairline py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <FadeInView className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
                Featured Work &amp; Portfolio
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-primary sm:text-4xl lg:text-[2.6rem]">
                Live websites and Google Play apps shipped for ambitious brands.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-secondary">
                Inspect our production web platforms across luxury stone, travel, and
                fine jewelry—or scan any mobile application QR code to preview directly
                on Google Play.
              </p>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-secondary">
              <span className="rounded-full border border-hairline bg-surface px-3.5 py-1.5">
                {WEBSITE_PORTFOLIO.length} Live Websites
              </span>
              <span className="rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-emerald-accent">
                {MOBILE_APP_PORTFOLIO.length} Play Store Apps
              </span>
            </div>
          </FadeInView>
        )}

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio work"
          className={`${showHeading ? "mt-10" : ""} flex flex-wrap gap-2`}
        >
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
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

        {/* Websites Grid */}
        {showWebsites && (
          <div className="mt-10">
            <div className="mb-5 flex items-center justify-between border-b border-hairline pb-3">
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Globe className="h-4 w-4 text-cyan-accent" />
                Live Websites ({WEBSITE_PORTFOLIO.length})
              </h3>
              <span className="font-mono text-[11px] text-muted">
                Click &quot;Visit Live Website&quot; to open
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {WEBSITE_PORTFOLIO.map((site, idx) => (
                <FadeInView key={site.id} delay={idx * 0.05}>
                  <WebsiteCard site={site} />
                </FadeInView>
              ))}
            </div>
          </div>
        )}

        {/* Mobile Applications Grid */}
        {showApps && (
          <div className={showWebsites ? "mt-16" : "mt-10"}>
            <div className="mb-5 flex items-center justify-between border-b border-hairline pb-3">
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Smartphone className="h-4 w-4 text-emerald-accent" />
                Mobile Applications ({MOBILE_APP_PORTFOLIO.length})
              </h3>
              <span className="font-mono text-[11px] text-muted">
                Scan QR on desktop or open Google Play
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {MOBILE_APP_PORTFOLIO.map((app, idx) => (
                <FadeInView key={app.id} delay={idx * 0.05}>
                  <MobileAppCard app={app} onOpenQr={setModalApp} />
                </FadeInView>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Glassmorphic QR Code Lightbox Modal */}
      <AnimatePresence>
        {modalApp && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={() => setModalApp(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, scale: 0.96, y: 8 }
              }
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="glass-surface relative w-full max-w-md rounded-3xl border border-hairline-strong p-6 text-center shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setModalApp(null)}
                aria-label="Close QR scanner modal"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-canvas/80 text-secondary hover:text-primary"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-accent/35 bg-emerald-accent/10 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-accent">
                {modalApp.badgeText}
              </span>

              <h3
                id="qr-modal-title"
                className="mt-4 text-2xl font-bold tracking-[-0.03em] text-primary"
              >
                {modalApp.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-cyan-accent">
                {modalApp.category}
              </p>

              {/* High-Contrast Scannable QR Container */}
              <div className="mx-auto mt-6 inline-block rounded-2xl bg-white p-4 shadow-xl">
                <QRCodeSVG
                  value={resolvePlayUrl(modalApp)}
                  size={220}
                  bgColor="#FFFFFF"
                  fgColor="#07080B"
                  level="H"
                  title={`Scannable Google Play QR code for ${modalApp.name}`}
                />
              </div>

              <p className="mt-4 text-xs leading-relaxed text-secondary">
                Open your phone camera and point it at the QR code above to open{" "}
                <strong className="text-primary">{modalApp.name}</strong> directly in
                Google Play.
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={resolvePlayUrl(modalApp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spectrum-gradient-bg inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold text-zinc-950 transition-transform hover:scale-[1.01]"
                >
                  Open in Google Play
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setModalApp(null)}
                  className="inline-flex w-full items-center justify-center rounded-xl border border-hairline px-5 py-2.5 text-xs font-medium text-secondary hover:border-hairline-strong hover:text-primary"
                >
                  Close Scanner
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
