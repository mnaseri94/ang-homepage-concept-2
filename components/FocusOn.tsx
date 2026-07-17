"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { focusItems } from "@/data/content";

export default function FocusOn() {
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <h2 className="font-head font-bold text-3xl md:text-5xl text-ink mb-10 md:mb-14">
          Focus On
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {focusItems.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="relative aspect-[4/3] overflow-hidden mb-5">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h3 className="font-head font-semibold text-xl text-ink mb-2 leading-snug">
                {item.title}
              </h3>
              <p className="text-ink/60 text-sm leading-relaxed">
                {item.excerpt}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
