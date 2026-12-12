import type { Metadata } from "next";
import { FadeIn } from "@/components/FadeIn";
import { ServiceCard } from "@/components/ServiceCard";
import { SERVICES } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our comprehensive digital services - Website Development, App Development, AI Marketing, and Digital Growth Consulting.",
};

export default function ServicesPage() {
  return (
    <main style={{ paddingTop: "120px", minHeight: "60vh" }}>
      <section className="services" style={{ paddingTop: "40px" }}>
        <div className="container">
          <FadeIn className="section-header">
            <span className="section-badge">Our Services</span>
            <h2>What We Offer</h2>
            <p>Comprehensive digital solutions tailored to grow your business</p>
          </FadeIn>

          <div className="services-grid">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                variant="services"
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

