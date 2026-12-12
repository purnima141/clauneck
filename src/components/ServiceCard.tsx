"use client";

import Link from "next/link";
import { MouseEvent, useEffect, useRef, useState } from "react";
import { ServiceItem } from "@/data/siteData";

interface ServiceCardProps {
  service: ServiceItem;
  variant?: "home" | "services";
}

function ServiceIcon({ type }: { type: ServiceItem["iconType"] }) {
  switch (type) {
    case "website":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case "app":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
      );
    case "marketing":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
          <path d="M12 2a10 10 0 0 1 10 10" />
          <path d="M12 12L2.5 12" />
        </svg>
      );
    case "growth":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="20" x2="12" y2="10" />
          <line x1="18" y1="20" x2="18" y2="4" />
          <line x1="6" y1="20" x2="6" y2="16" />
        </svg>
      );
  }
}

export function ServiceCard({ service, variant = "home" }: ServiceCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform =
      "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
  };

  const description =
    variant === "home" ? service.shortDescription : service.fullDescription;
  const keywords =
    variant === "home" ? service.shortKeywords : service.fullKeywords;

  return (
    <article
      ref={cardRef}
      id={variant === "services" ? service.id : undefined}
      className={`service-card fade-in${visible ? " visible" : ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="service-icon"
        style={
          service.iconBackground
            ? { background: service.iconBackground }
            : undefined
        }
      >
        <ServiceIcon type={service.iconType} />
      </div>
      <h3>{service.title}</h3>
      <p>{description}</p>
      <div className="service-keywords">
        {keywords.map((kw) => (
          <span key={kw}>{kw}</span>
        ))}
      </div>
      {variant === "home" && (
        <Link href={service.href} className="service-link">
          Learn More →
        </Link>
      )}
    </article>
  );
}

