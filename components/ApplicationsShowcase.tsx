"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { applicationTabs } from "@/data/content";

export default function ApplicationsShowcase() {
  const [activeId, setActiveId] = useState(applicationTabs[0].id);
  const active = applicationTabs.find((t) => t.id === activeId)!;

  return (
    <section id="applications" className="bg-ink text-paper">
      <div className="max-w-content mx-auto px-6 md:px-10 pt-16 md:pt-24">
        <h2 className="font-head font-bold text-3xl md:text-5xl mb-8 md:mb-10">
          Be Inspired by Real Applications
        </h2>

        <div
          role="tablist"
          aria-label="Applications"
          className="flex flex-wrap gap-x-8 gap-y-3 border-b border-paper/15 pb-6 mb-10"
        >
          {applicationTabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={tab.id === activeId}
              onClick={() => setActiveId(tab.id)}
              className={`font-head text-sm uppercase tracking-wide pb-1 border-b-2 transition-colors ${
                tab.id === activeId
                  ? "text-paper border-paper"
                  : "text-paper/45 border-transparent hover:text-paper/75"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <Image
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="relative h-full max-w-content mx-auto px-6 md:px-10 flex flex-col justify-end pb-10 md:pb-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="max-w-xl"
            >
              <p className="text-paper/90 text-base md:text-lg mb-4">
                {active.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] uppercase tracking-wide border border-paper/30 px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
