import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Clauneck Technologies Analytics Dashboard - Track your digital performance.",
};

export default function DashboardPage() {
  return (
    <main style={{ paddingTop: "120px", minHeight: "60vh" }}>
      <section style={{ padding: "40px 0 80px" }}>
        <div className="container">
          <FadeIn className="section-header">
            <span className="section-badge">Analytics</span>
            <h2>Dashboard</h2>
            <p>Real-time analytics and insights for your digital presence.</p>
          </FadeIn>

          <div
            style={{
              maxWidth: "800px",
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <div className="service-card" style={{ padding: "3rem" }}>
              <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>📊</div>
              <h3 style={{ marginBottom: "1rem" }}>Analytics Dashboard</h3>
              <p
                style={{
                  color: "var(--text-secondary)",
                  marginBottom: "2rem",
                }}
              >
                Coming Soon! We&apos;re building a powerful analytics dashboard
                to help you track your website performance, visitor insights,
                and marketing campaign results.
              </p>
              <Link href="/" className="btn btn-primary">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

