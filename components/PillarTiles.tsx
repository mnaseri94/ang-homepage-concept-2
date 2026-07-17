"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { pillars } from "@/data/content";

export default function PillarTiles() {
  return (
    <section className="bg-paper pb-16 md:pb-24">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {pillars.map((pillar, i) => (
            <motion.a
              key={pillar.id}
              href={pillar.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[3/4] overflow-hidden bg-ink"
            >
              <Image
                src={pillar.image}
                alt={pillar.imageAlt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-ink/10" />
              <div className="absolute inset-0 p-7 flex flex-col justify-between">
                <span className="eyebrow text-paper/60">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-head font-bold text-paper text-2xl md:text-3xl mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-paper/70 text-sm mb-5 max-w-[26ch]">
                    {pillar.description}
                  </p>
                  <span className="link-underline text-paper text-sm font-head uppercase tracking-wide">
                    {pillar.cta}
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
