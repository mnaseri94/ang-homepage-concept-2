"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-ink">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=2600&auto=format&fit=crop"
          alt="Modern interior finished with ANG decorative panels, placeholder photography"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/45" />
      </motion.div>

      <div className="relative h-full max-w-content mx-auto px-6 md:px-10 flex flex-col justify-end pb-20 md:pb-24">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-head font-bold text-paper text-[13vw] leading-[0.95] sm:text-6xl md:text-8xl mb-6"
        >
          Decorative
          <br />
          Panel Solutions
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="text-paper/85 text-lg md:text-xl max-w-xl mb-8"
        >
          ANG manufactures PVC-based materials for moisture-sensitive
          interiors, furniture fabrication and trade supply.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
        >
          <a
            href="#products"
            className="inline-flex items-center gap-2 bg-paper text-ink font-head text-sm uppercase tracking-wide px-6 py-3.5 hover:bg-petrol hover:text-paper transition-colors"
          >
            Discover our panels
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
