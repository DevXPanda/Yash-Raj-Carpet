"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function LogisticsBar() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.section
      ref={ref}
      className="py-16 md:py-24 border-y border-outline-variant/30 bg-surface-container-low"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="px-6 md:px-16 max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-10 md:gap-16">
        {/* Left */}
        <div className="text-center md:text-left">
          <p className="font-sans text-[9px] font-semibold tracking-[0.4em] uppercase mb-2 md:mb-3 opacity-50">
            Global Fulfillment
          </p>
          <p className="font-sans text-base opacity-70">
            White glove delivery to 40+ countries.
          </p>
        </div>

        {/* Shipping Partners */}
        <div className="flex items-center gap-10 md:gap-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-1000">
          <span className="font-serif text-2xl md:text-4xl tracking-tighter font-bold">
            DHL
          </span>
          <span className="font-serif text-2xl md:text-4xl tracking-tighter font-bold">
            FedEx
          </span>
          <span className="font-serif text-2xl md:text-4xl tracking-tighter font-bold">
            UPS
          </span>
        </div>

        {/* Right */}
        <div className="text-center md:text-right">
          <p className="font-sans text-[9px] font-semibold tracking-[0.4em] uppercase mb-2 md:mb-3 opacity-50">
            The Trial
          </p>
          <p className="font-sans text-base opacity-70">
            30-day architectural home assessment.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
