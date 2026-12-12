"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { FadeInView } from "@/components/motion/FadeInView";
import { AGENCY_FAQS } from "@/data/agency-data";

export function FaqSection() {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string>(AGENCY_FAQS[0].id);

  return (
    <section
      id="faq"
      className="border-b border-hairline bg-surface/35 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <FadeInView className="text-center">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-accent">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-primary sm:text-4xl">
            Clear answers on timelines, pricing, and our Digital Growth Partner model.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-secondary">
            Direct, verifiable details on how we combine brand building, web and mobile
            engineering, and performance marketing.
          </p>
        </FadeInView>

        <div className="mt-12 space-y-3">
          {AGENCY_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="glass-surface overflow-hidden rounded-2xl border border-hairline transition-colors hover:border-hairline-strong"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${item.id}`}
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-accent">
                        {item.category}
                      </span>
                      <div className="mt-1 text-base font-semibold text-primary">
                        {item.question}
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-secondary transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-cyan-accent" : ""
                      }`}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${item.id}`}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: -4 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="border-t border-hairline px-6 pt-4 pb-5 text-sm leading-relaxed text-secondary"
                    >
                      {item.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
