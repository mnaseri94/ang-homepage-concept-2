"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { resources } from "@/data/content";

export default function Resources() {
  return (
    <section id="resources" className="bg-paper py-16 md:py-24 border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-14">
          <div>
            <h2 className="font-head font-bold text-3xl md:text-5xl text-ink mb-3">
              Resources
            </h2>
            <p className="text-ink/55 max-w-md">
              Request product information, sample support and technical
              documentation from the ANG team.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {resources.map((res, i) => (
            <motion.a
              key={res.id}
              href="#contact"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group border-t-2 border-ink pt-6"
            >
              <h3 className="font-head font-semibold text-xl text-ink mb-3">
                {res.title}
              </h3>
              <p className="text-ink/55 text-sm leading-relaxed mb-6">
                {res.description}
              </p>
              <span className="link-underline text-sm font-head uppercase tracking-wide text-ink">
                {res.cta}
                <ArrowRight size={15} />
              </span>
            </motion.a>
          ))}
        </div>

        <p className="text-xs text-ink/40 mt-10 max-w-xl">
          Final product specifications, test reports and availability are
          subject to confirmation.
        </p>
      </div>
    </section>
  );
}
