"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

function LoadingBarInner() {
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(true);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setActive(true);
    });

    const fadeTimer = setTimeout(() => {
      setOpacity(0);
    }, 800);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 1100);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`loading-bar${active ? " active" : ""}`}
      id="loader"
      style={{ opacity }}
    />
  );
}

export function LoadingBar() {
  const pathname = usePathname();
  return <LoadingBarInner key={pathname} />;
}
