import type { Metadata } from "next";
import { FadeIn } from "@/components/FadeIn";
import { PortfolioCard } from "@/components/PortfolioCard";
import { PORTFOLIO_ITEMS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "View our portfolio of successful web development, app development, and digital marketing projects for clients across Gujarat and UAE.",
};

export default function PortfolioPage() {
  return (
    <main style={{ paddingTop: "120px", minHeight: "60vh" }}>
      <section className="portfolio" style={{ paddingTop: "40px" }}>
        <div className="container">
          <FadeIn className="section-header">
            <span className="section-badge">Our Work</span>
            <h2>Featured Projects</h2>
            <p>
              Explore our successful projects and see how we&apos;ve helped
              businesses grow digitally
            </p>
          </FadeIn>

          <div className="portfolio-grid">
            {PORTFOLIO_ITEMS.map((project) => (
              <PortfolioCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

