"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTABand() {
  return (
    <section className="bg-petrol">
      <div className="max-w-content mx-auto px-6 md:px-10 py-14 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="font-head font-bold text-paper text-2xl md:text-3xl max-w-xl"
        >
          Discover our full decorative panel range
        </motion.h2>
        <a
          href="#contact"
          className="shrink-0 inline-flex items-center gap-2 bg-paper text-ink font-head text-sm uppercase tracking-wide px-6 py-3.5 hover:bg-ink hover:text-paper transition-colors"
        >
          Request samples
          <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
