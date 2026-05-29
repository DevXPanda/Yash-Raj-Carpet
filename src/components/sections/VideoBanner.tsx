"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { IMAGES } from "@/lib/data";

export function VideoBanner() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      ref={ref}
      className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden flex items-center justify-center bg-black"
    >
      {/* Background */}
      <div className="absolute inset-0 opacity-60">
        <Image
          src={IMAGES.videoBanner}
          alt="Abstract ambient movement of textile fibers"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-4 md:mb-6 italic">
          Quiet Luxury.
        </h2>
        <p className="text-white/70 font-sans max-w-xl mx-auto uppercase tracking-widest text-xs md:text-sm">
          A sensory exploration of texture and light.
        </p>
      </motion.div>
    </section>
  );
}
