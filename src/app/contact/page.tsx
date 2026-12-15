import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { FadeInView } from "@/components/motion/FadeInView";
import { MultiStepInquiry } from "@/components/ui/MultiStepInquiry";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_CONFIG } from "@/data/agency-data";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Book a Growth Strategy Call",
  description:
    "Schedule a Growth Strategy Call with Clauneck Technologies for Website Development, Application Development, Digital Marketing, Brand Building, or a Growth Partner pod.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Book a Growth Strategy Call | ${SITE_CONFIG.companyName}`,
    description:
      "Launch your interactive growth inquiry and receive a 90-day product, brand, and acquisition roadmap.",
    url: `${SITE_CONFIG.domain}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="border-b border-hairline bg-dot-grid py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView immediate yOffset={12} className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
              Growth Strategy Call
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
              Let&apos;s architect your next stage of digital growth.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-secondary sm:text-lg">
              Select your target pillars and timeline in the interactive brief below. Our
              Principal Architect and Growth Lead respond within one business day.
            </p>
          </FadeInView>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <FadeInView immediate yOffset={12} className="space-y-4 lg:col-span-5">
              <div className="glass-surface rounded-2xl border border-hairline p-6">
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-indigo-accent" />
                  <div>
                    <h2 className="text-sm font-semibold text-primary">
                      Growth &amp; Strategy Desk
                    </h2>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="mt-1 block font-mono text-xs text-cyan-accent hover:underline"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass-surface rounded-2xl border border-hairline p-6">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-cyan-accent" />
                  <div>
                    <h2 className="text-sm font-semibold text-primary">
                      Direct Partner Line
                    </h2>
                    <a
                      href={`tel:${SITE_CONFIG.phone}`}
                      className="mt-1 block font-mono text-xs text-primary hover:text-cyan-accent"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass-surface rounded-2xl border border-hairline p-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-accent" />
                  <div>
                    <h2 className="text-sm font-semibold text-primary">
                      Studio Location
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-secondary">
                      {SITE_CONFIG.location.display}
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-surface rounded-2xl border border-hairline p-6">
                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-cyan-accent" />
                  <div>
                    <h2 className="text-sm font-semibold text-primary">
                      Collaboration Window
                    </h2>
                    <p className="mt-1 font-mono text-xs text-secondary">
                      {SITE_CONFIG.location.hours}
                    </p>
                  </div>
                </div>
              </div>
            </FadeInView>

            <FadeInView immediate delay={0.08} yOffset={12} className="lg:col-span-7">
              <div id="growth-inquiry" className="scroll-mt-24">
                <MultiStepInquiry />
              </div>
            </FadeInView>
          </div>
        </div>
      </section>
    </main>
  );
}
