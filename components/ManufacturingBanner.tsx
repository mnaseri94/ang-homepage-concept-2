"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ManufacturingBanner() {
  return (
    <section id="manufacturing" className="relative h-[70vh] min-h-[480px] w-full overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1581091877018-dac6a371d50f?q=80&w=2600&auto=format&fit=crop"
        alt="ANG panel production line, placeholder photography"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-ink/60" />

      <div className="relative h-full max-w-content mx-auto px-6 md:px-10 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="max-w-lg"
        >
          <p className="text-paper/90 text-lg md:text-xl leading-relaxed mb-6">
            From material preparation to extrusion, co-extrusion,
            lamination, cutting, inspection and export packing, ANG focuses
            on consistent production for trade customers.
          </p>
          <a
            href="#resources"
            className="link-underline text-paper font-head text-sm uppercase tracking-wide"
          >
            Manufacturing process
            <ArrowRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
