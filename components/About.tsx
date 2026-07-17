"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const points = [
  "Manufacturing-led product development",
  "Decorative surface expertise",
  "PVC-based panel solutions",
  "Quality-focused production",
  "Support for distributors and project buyers",
];

export default function About() {
  return (
    <section id="about" className="bg-paper py-16 md:py-24 border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-head font-bold text-3xl md:text-5xl text-ink mb-6">
            Built for Trade.
            <br />
            Designed for Modern Interiors.
          </h2>
          <p className="text-ink/60 leading-relaxed mb-8 max-w-md">
            ANG is a manufacturing-led decorative panel brand focused on
            practical materials for cabinetry, furniture, wall applications,
            commercial interiors and B2B supply.
          </p>
          <ul className="space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-ink/75">
                <span className="mt-1.5 w-1.5 h-1.5 bg-petrol shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative aspect-[4/5] overflow-hidden"
        >
          <Image
            src="https://images.unsplash.com/photo-1565043666747-69f6646db940?q=80&w=1600&auto=format&fit=crop"
            alt="ANG manufacturing composition, placeholder photography"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
