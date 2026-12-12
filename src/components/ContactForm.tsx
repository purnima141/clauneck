"use client";

import { FormEvent, useEffect, useState } from "react";

interface ConfettiPiece {
  id: number;
  left: string;
  color: string;
  delay: string;
  duration: string;
}

const CONFETTI_COLORS = [
  "#3b82f6",
  "#8b5cf6",
  "#10b981",
  "#f472b6",
  "#fbbf24",
  "#60a5fa",
];

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const closeModal = () => {
    setModalOpen(false);
    setConfetti([]);
  };

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && modalOpen) {
        closeModal();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setLoading(true);
    setErrorMessage(null);

    try {
      const formData = new FormData(form);
      const response = await fetch("https://formspree.io/f/xqenvnvk", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        form.reset();
        const pieces: ConfettiPiece[] = Array.from({ length: 25 }, (_, i) => ({
          id: i,
          left: `${20 + Math.random() * 60}%`,
          color:
            CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          delay: `${Math.random() * 0.4}s`,
          duration: `${Math.random() * 0.8 + 0.8}s`,
        }));
        setConfetti(pieces);
        setModalOpen(true);
      } else {
        const data = (await response.json()) as {
          errors?: Array<{ message: string }>;
        };
        if (data.errors) {
          setErrorMessage(data.errors.map((err) => err.message).join("\n"));
        } else {
          setErrorMessage("Something went wrong. Please try again later.");
        }
      }
    } catch {
      setErrorMessage(
        "Network error. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="service-card contact-form-wrapper fade-in visible">
        <h3 style={{ marginBottom: "0.25rem", fontSize: "1.25rem" }}>
          Send us a Message
        </h3>
        <p
          style={{
            color: "var(--text-secondary)",
            marginBottom: "1.5rem",
            fontSize: "0.9rem",
          }}
        >
          Fill out the form below and we&apos;ll get back to you shortly.
        </p>

        {errorMessage && (
          <div
            role="alert"
            style={{
              marginBottom: "1.25rem",
              padding: "0.85rem 1rem",
              borderRadius: "10px",
              background: "rgba(239, 68, 68, 0.12)",
              border: "1px solid rgba(239, 68, 68, 0.35)",
              color: "#fca5a5",
              fontSize: "0.9rem",
              whiteSpace: "pre-line",
            }}
          >
            {errorMessage}
          </div>
        )}

        <form id="contactForm" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">
                Full Name <span className="required">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">
                Email Address <span className="required">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+91 98765 43210"
              />
            </div>
            <div className="form-group">
              <label htmlFor="service">Service Interested In</label>
              <select id="service" name="service" defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                <option value="website-development">Website Development</option>
                <option value="app-development">App Development</option>
                <option value="ai-marketing">AI-Powered Marketing</option>
                <option value="seo">SEO Services</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="subject">
              Subject <span className="required">*</span>
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              placeholder="How can we help you?"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">
              Your Message <span className="required">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell us about your project or query in detail..."
              required
            />
          </div>

          {/* Honeypot for spam protection */}
          <input type="text" name="_gotcha" style={{ display: "none" }} />

          <button
            type="submit"
            className={`submit-btn${loading ? " loading" : ""}`}
            id="submitBtn"
            disabled={loading}
          >
            <span className="spinner" />
            <span className="btn-text">Send Message →</span>
          </button>
        </form>
      </div>

      {/* Success Modal */}
      <div
        className={`modal-overlay${modalOpen ? " active" : ""}`}
        id="successModal"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            closeModal();
          }
        }}
      >
        <div className="modal-box">
          <div className="modal-glow" />
          {confetti.map((piece) => (
            <div
              key={piece.id}
              className="confetti"
              style={{
                left: piece.left,
                top: "30%",
                background: piece.color,
                animationDelay: piece.delay,
                animationDuration: piece.duration,
              }}
            />
          ))}
          <div className="modal-icon-wrap">✓</div>
          <h3>Message Sent Successfully!</h3>
          <p>
            Thank you for reaching out to us. We have received your request and
            will connect with you shortly. Our team typically responds within 24
            hours.
          </p>
          <button
            type="button"
            className="modal-close-btn"
            onClick={closeModal}
          >
            Got It!
          </button>
        </div>
      </div>
    </>
  );
}

