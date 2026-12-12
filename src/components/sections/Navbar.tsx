"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { useTheme } from "@/components/ui/ThemeProvider";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/agency-data";

export function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleStartGrowingClick(event: MouseEvent<HTMLAnchorElement>) {
    setMobileOpen(false);

    if (pathname === "/contact") {
      event.preventDefault();
      const target = document.getElementById("growth-inquiry");
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    }
  }

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="relative mx-auto max-w-6xl">
        {/* Floating Glassmorphic Pill */}
        <nav
          aria-label="Primary Navigation"
          className="glass-surface flex h-14 items-center justify-between rounded-full border border-hairline px-3.5 shadow-2xl sm:px-5"
        >
          {/* Brand */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 text-primary"
          >
            <BrandMark className="h-7 w-7" />
            <span className="font-display text-sm font-bold tracking-tight sm:text-base">
              {SITE_CONFIG.shortName}
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : !item.href.startsWith("/#") &&
                    pathname.startsWith(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-surface-elevated"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-canvas/60 text-secondary transition-colors hover:border-hairline-strong hover:text-primary"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>

            <Link
              href="/contact#growth-inquiry"
              onClick={handleStartGrowingClick}
              className="spectrum-gradient-bg relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-zinc-950 shadow-[0_0_24px_rgba(6,182,212,0.32)] transition-transform hover:scale-[1.03]"
            >
              Start Growing
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-canvas/60 text-secondary"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-canvas/60 text-primary"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? undefined : { opacity: 0, y: -8 }
              }
              transition={{ duration: 0.18 }}
              className="glass-surface mt-2.5 rounded-3xl border border-hairline p-4 shadow-2xl lg:hidden"
            >
              <div className="space-y-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3 py-2 text-sm font-medium text-secondary hover:bg-surface-elevated hover:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/contact#growth-inquiry"
                onClick={handleStartGrowingClick}
                className="spectrum-gradient-bg mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-zinc-950"
              >
                Start Growing
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
