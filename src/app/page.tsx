import Link from "next/link";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { CodePreview } from "@/components/CodePreview";
import { FadeIn } from "@/components/FadeIn";
import { HeroParticles } from "@/components/HeroParticles";
import { PortfolioCard } from "@/components/PortfolioCard";
import { ServiceCard } from "@/components/ServiceCard";
import { PORTFOLIO_ITEMS, SERVICES, TRUSTED_CLIENTS } from "@/data/siteData";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Clauneck Technologies",
  url: "https://claunecktechnologies.com",
  telephone: "+91-6354661263",
  email: "info@claunecktechnologies.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surat",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "21.1702",
    longitude: "72.8311",
  },
  priceRange: "₹₹",
  openingHours: "Mo-Fr 09:00-18:00",
  serviceType: [
    "Website Development",
    "Application Development",
    "Digital AI Marketing",
    "Digital Growth Partner",
  ],
};

const PROCESS_STEPS = [
  {
    number: "01",
    icon: "💡",
    title: "Discovery",
    description:
      "We understand your business goals, target audience, and project requirements through detailed consultation.",
  },
  {
    number: "02",
    icon: "🎨",
    title: "Design",
    description:
      "Our designers create stunning, user-centric mockups and prototypes tailored to your brand identity.",
  },
  {
    number: "03",
    icon: "💻",
    title: "Development",
    description:
      "We build your solution using cutting-edge technologies with clean, scalable, and maintainable code.",
  },
  {
    number: "04",
    icon: "🚀",
    title: "Launch",
    description:
      "Rigorous testing, deployment, and ongoing support to ensure your digital success.",
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />

      {/* Hero Section */}
      <section className="hero" id="home">
        <HeroParticles />
        <div className="hero-content">
          <FadeIn className="hero-text">
            <div className="badge">🏆 Top IT Company in Surat</div>
            <h1>
              Transform Your Digital Presence{" "}
              <span className="gradient-text">With Clauneck Technologies</span>
            </h1>
            <p>
              Leading website development, application development, and
              AI-powered digital marketing agency in Surat, Gujarat. We
              don&apos;t just build websites — we build your digital growth.
            </p>
            <div className="hero-buttons">
              <Link href="/contact" className="btn btn-primary">
                Start Your Project
              </Link>
              <Link href="/portfolio" className="btn btn-outline">
                View Our Work
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span>
                  <AnimatedCounter target={8} />+
                </span>
                <span className="stat-label">Projects Delivered</span>
              </div>
              <div className="stat">
                <span>
                  <AnimatedCounter target={8} />+
                </span>
                <span className="stat-label">Happy Clients</span>
              </div>
              <div className="stat">
                <span>
                  <AnimatedCounter target={2} />+
                </span>
                <span className="stat-label">Years Experience</span>
              </div>
            </div>
          </FadeIn>

          <FadeIn className="hero-visual">
            <div className="hero-card">
              <div className="hero-card-header">
                <div className="dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="status">● Live</span>
              </div>
              <h3>Why Choose Us?</h3>
              <p>Your trusted digital growth partner in Surat</p>
              <div className="tech-stack">
                <span className="tech-tag">SEO Optimized</span>
                <span className="tech-tag">Mobile First</span>
                <span className="tech-tag">AI Marketing</span>
                <span className="tech-tag">24/7 Support</span>
                <span className="tech-tag">Cloud Ready</span>
                <span className="tech-tag">Secure</span>
              </div>
              <CodePreview />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Trusted By */}
      <section className="trusted-by">
        <div className="container">
          <p className="trusted-text">
            Trusted by innovative businesses across India &amp; all over World
          </p>
          <div className="trusted-logos">
            {TRUSTED_CLIENTS.map((client) => (
              <div key={client} className="trusted-logo">
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services" id="services">
        <div className="container">
          <FadeIn className="section-header">
            <span className="section-badge">Our Expertise</span>
            <h2>Services We Offer</h2>
            <p>
              Comprehensive digital solutions tailored to grow your business
              online presence and revenue
            </p>
          </FadeIn>

          <div className="services-grid">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} variant="home" />
            ))}
          </div>

          <div className="text-center" style={{ marginTop: "3rem" }}>
            <Link href="/services" className="btn btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process">
        <div className="container">
          <FadeIn className="section-header">
            <span className="section-badge">How We Work</span>
            <h2>Our Development Process</h2>
            <p>
              A streamlined approach to deliver exceptional results every time
            </p>
          </FadeIn>

          <div className="process-grid">
            {PROCESS_STEPS.map((step, index) => (
              <div key={step.number} style={{ display: "contents" }}>
                <FadeIn className="process-step">
                  <div className="step-number">{step.number}</div>
                  <div className="step-icon">{step.icon}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </FadeIn>
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="process-arrow">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="portfolio" id="portfolio">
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

          <div className="text-center" style={{ marginTop: "3rem" }}>
            <Link href="/portfolio" className="btn btn-outline">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <FadeIn className="cta-content">
            <h2>Ready to Start Your Digital Journey?</h2>
            <p>
              Let&apos;s discuss how Clauneck Technologies can help transform
              your business with cutting-edge digital solutions.
            </p>
            <div className="cta-buttons">
              <Link href="/contact" className="btn btn-primary btn-lg">
                Get Free Quote
              </Link>
              <a href="tel:+916354661263" className="btn btn-outline btn-lg">
                Call Us Now
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
