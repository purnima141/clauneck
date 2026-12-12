"use client";

import { useEffect, useState } from "react";

export function HeroParticles() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="hero-bg-animation">
      {[0, 1, 2, 3, 4].map((index) => {
        const speed = 0.5 + index * 0.1;
        return (
          <div
            key={index}
            className="particle"
            style={{
              transform:
                scrollY > 0 ? `translateY(${scrollY * speed}px)` : undefined,
            }}
          />
        );
      })}
    </div>
  );
}

