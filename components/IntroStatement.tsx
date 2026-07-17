"use client";

import { motion } from "framer-motion";

export default function IntroStatement() {
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="font-head text-2xl md:text-4xl leading-snug max-w-4xl text-ink"
        >
          ANG decorative panels are designed to offer a practical range of
          possibilities for cabinetry, bathroom furniture, joinery and
          commercial interior projects — find the right panel among our
          decorative surfaces, structural boards and finishes.
        </motion.p>
      </div>
    </section>
  );
}
