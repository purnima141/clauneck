import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { SERVICE_PILLARS, SITE_CONFIG } from "@/data/agency-data";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-8 w-8" />
              <div>
                <div className="font-display text-base font-bold text-primary">
                  {SITE_CONFIG.companyName}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {SITE_CONFIG.positioning}
                </div>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-secondary">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-hairline bg-canvas px-3 py-1 font-mono text-[11px] text-secondary">
                99.9% App Reliability
              </span>
              <span className="rounded-full border border-hairline bg-canvas px-3 py-1 font-mono text-[11px] text-secondary">
                AEO &amp; SEO Engineered
              </span>
              <span className="rounded-full border border-hairline bg-canvas px-3 py-1 font-mono text-[11px] text-secondary">
                100% IP Ownership
              </span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              5 Core Pillars
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-secondary">
              {SERVICE_PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <Link
                    href={`/services/${pillar.slug}`}
                    className="transition-colors hover:text-cyan-accent"
                  >
                    {pillar.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              Agency
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-secondary">
              <li>
                <Link href="/services" className="hover:text-cyan-accent">
                  Services Matrix
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-cyan-accent">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyan-accent">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-accent">
                  Growth Call
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              Direct Desk
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-secondary">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="break-all hover:text-cyan-accent"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="font-mono text-xs hover:text-cyan-accent"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="text-xs leading-relaxed text-muted">
                {SITE_CONFIG.location.display}
              </li>
              <li className="font-mono text-[11px] text-muted">
                {SITE_CONFIG.location.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {SITE_CONFIG.lastModified.slice(0, 4)} {SITE_CONFIG.companyName}. All
            rights reserved.
          </p>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <Link href="/sitemap.xml" className="hover:text-primary">
              sitemap.xml
            </Link>
            <a href="/llms.txt" className="hover:text-primary">
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
