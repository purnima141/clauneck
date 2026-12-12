import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Clauneck Technologies for web development, app development, and digital marketing services in Surat, Gujarat.",
};

export default function ContactPage() {
  return (
    <main style={{ paddingTop: "120px", minHeight: "60vh" }}>
      <section style={{ padding: "40px 0 80px" }}>
        <div className="container">
          <FadeIn className="section-header">
            <span className="section-badge">Get In Touch</span>
            <h2>Contact Us</h2>
            <p>
              Ready to start your digital journey? Let&apos;s discuss your
              project.
            </p>
          </FadeIn>

          <div className="contact-grid">
            {/* Left: Contact Info */}
            <FadeIn className="contact-info-stack">
              <div className="service-card contact-info-card">
                <h3>📧 Email</h3>
                <p>For general inquiries:</p>
                <a href="mailto:info@claunecktechnologies.com">
                  info@claunecktechnologies.com
                </a>
              </div>

              <div className="service-card contact-info-card">
                <h3>📱 Phone</h3>
                <p>Call us directly:</p>
                <a href="tel:+916354661263">+91-6354661263</a>
              </div>

              <div className="service-card contact-info-card">
                <h3>📍 Address</h3>
                <p>
                  Surat, Gujarat, India
                  <br />
                  🕐 Mon-Fri 9AM-6PM
                </p>
              </div>

              <div className="cta-section">
                <a href="tel:+916354661263" className="btn btn-primary btn-lg">
                  Call Us Now
                </a>
              </div>
            </FadeIn>

            {/* Right: Contact Form */}
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}

