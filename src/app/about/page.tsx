import type { Metadata } from "next";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Clauneck Technologies - Surat's premier IT company.",
};

export default function AboutPage() {
  return (
    <main style={{ paddingTop: "120px", minHeight: "60vh" }}>
      <section
        className="hero"
        style={{ minHeight: "auto", padding: "40px 0 60px" }}
      >
        <div className="container">
          <FadeIn className="section-header" style={{ marginBottom: "2rem" }}>
            <span className="section-badge">Who We Are</span>
            <h1 style={{ fontSize: "3rem" }}>
              Building Digital Futures from Surat
            </h1>
          </FadeIn>

          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <p
              style={{
                fontSize: "1.15rem",
                color: "var(--text-secondary)",
                lineHeight: 1.8,
                marginBottom: "2rem",
              }}
            >
              Clauneck Technologies is a premier IT services company based in
              Surat, Gujarat. Founded with a vision to empower businesses
              through technology, we have grown into a trusted partner for
              companies across India and the UAE.
            </p>
            <p
              style={{
                fontSize: "1.15rem",
                color: "var(--text-secondary)",
                lineHeight: 1.8,
                marginBottom: "3rem",
              }}
            >
              Our team of skilled developers, designers, and digital marketers
              work collaboratively to deliver solutions that drive real business
              results. We believe in building long-term relationships with our
              clients by consistently exceeding expectations.
            </p>

            <div className="mission-vision-grid">
              <div className="service-card" style={{ padding: "2rem" }}>
                <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🎯</div>
                <h3 style={{ marginBottom: "0.75rem" }}>Mission</h3>
                <p style={{ color: "var(--text-secondary)" }}>
                  To empower businesses with innovative digital solutions that
                  drive growth and success.
                </p>
              </div>
              <div className="service-card" style={{ padding: "2rem" }}>
                <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>👁️</div>
                <h3 style={{ marginBottom: "0.75rem" }}>Vision</h3>
                <p style={{ color: "var(--text-secondary)" }}>
                  To be the most trusted digital transformation partner for
                  businesses in Gujarat and beyond.
                </p>
              </div>
            </div>

            <div
              className="hero-stats"
              style={{
                justifyContent: "center",
                gap: "4rem",
                borderTop: "1px solid var(--border)",
                paddingTop: "2rem",
                flexWrap: "wrap",
              }}
            >
              <div className="stat">
                <AnimatedCounter target={72} />
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <AnimatedCounter target={50} />
                <span className="stat-label">Happy Clients</span>
              </div>
              <div className="stat">
                <AnimatedCounter target={15} />
                <span className="stat-label">Team Members</span>
              </div>
              <div className="stat">
                <AnimatedCounter target={5} />
                <span className="stat-label">Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

