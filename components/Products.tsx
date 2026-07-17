"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/content";

export default function Products() {
  return (
    <section id="products" className="bg-paper py-16 md:py-24 border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between mb-10 md:mb-14 gap-4">
          <h2 className="font-head font-bold text-3xl md:text-5xl text-ink max-w-xl">
            The Range
          </h2>
          <span className="eyebrow text-ink/40 hidden sm:block">
            {products.length} Products
          </span>
        </div>

        <div className="divide-y divide-line border-t border-b border-line">
          {products.map((product, i) => (
            <motion.a
              key={product.id}
              href="#contact"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group flex items-center gap-6 py-6 md:py-8"
            >
              <span className="eyebrow text-ink/35 w-10 shrink-0">
                0{i + 1}
              </span>
              <div className="relative w-20 h-20 md:w-28 md:h-28 shrink-0 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="120px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-head font-semibold text-lg md:text-2xl text-ink mb-1">
                  {product.name}
                </h3>
                <p className="text-ink/55 text-sm hidden sm:block max-w-xl">
                  {product.description}
                </p>
                <p className="text-ink/40 text-xs mt-1 uppercase tracking-wide">
                  {product.technicalName}
                </p>
              </div>
              <ArrowUpRight
                size={20}
                className="shrink-0 text-ink/40 group-hover:text-ink group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
