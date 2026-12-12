"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer>
      <div className="footer-content">
        <div className="footer-brand">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            {!logoError && (
              <Image
                src="/images/logo.png"
                alt="Clauneck Technologies"
                width={90}
                height={45}
                style={{ height: "45px", width: "auto" }}
                onError={() => setLogoError(true)}
              />
            )}
            <h3>Clauneck Technologies</h3>
          </div>
          <p>
            Your trusted digital growth partner in Surat, Gujarat. We
            specialize in website development, application development, and
            AI-powered digital marketing solutions.
          </p>
          <div className="social-links">
            <a href="#" aria-label="LinkedIn">
              💼
            </a>
            <a href="#" aria-label="Instagram">
              📷
            </a>
            <a href="#" aria-label="Twitter">
              🐦
            </a>
            <a href="#" aria-label="Facebook">
              📘
            </a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Services</h4>
          <ul>
            <li>
              <Link href="/services#website">Website Development</Link>
            </li>
            <li>
              <Link href="/services#app">Application Development</Link>
            </li>
            <li>
              <Link href="/services#marketing">Digital AI Marketing</Link>
            </li>
            <li>
              <Link href="/services#growth">Digital Growth Partner</Link>
            </li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Company</h4>
          <ul>
            <li>
              <Link href="/about">About Us</Link>
            </li>
            <li>
              <Link href="/portfolio">Portfolio</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/dashboard">Analytics</Link>
            </li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Contact</h4>
          <ul>
            <li>📧 info@claunecktechnologies.com</li>
            <li>📱 +91-6354661263</li>
            <li>📍 Surat, Gujarat, India</li>
            <li>🕐 Mon-Fri 9AM-6PM</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 Clauneck Technologies. All rights reserved.</p>
        <p>Designed with ❤️ in Surat, Gujarat</p>
      </div>
    </footer>
  );
}

