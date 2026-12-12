"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  target: number;
}

export function AnimatedCounter({ target }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStarted(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const speed = 200;
    let current = 0;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const increment = target / speed;
      if (current < target) {
        current = Math.min(target, Math.ceil(current + increment));
        setCount(current);
        if (current < target) {
          timer = setTimeout(tick, 20);
        }
      } else {
        setCount(target);
      }
    };

    tick();
    return () => clearTimeout(timer);
  }, [started, target]);

  return (
    <span ref={ref} className="stat-number">
      {count}
    </span>
  );
}

