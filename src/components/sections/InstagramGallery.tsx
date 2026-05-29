"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { IMAGES } from "@/lib/data";

export function InstagramGallery() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="py-32 md:py-60 bg-surface">
      {/* Header */}
      <motion.div
        className="px-6 md:px-16 max-w-[1440px] mx-auto mb-12 md:mb-20 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="font-sans text-sm uppercase tracking-widest mb-4 md:mb-6 font-semibold">
          In the Wild
        </h2>
        <a
          href="#"
          className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase opacity-40 hover:opacity-100 transition-opacity"
        >
          @NORDICLOOM_STUDIO
        </a>
      </motion.div>

      {/* Grid */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 px-2 md:px-4"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {IMAGES.instagram.map((src, i) => (
          <div key={i} className="aspect-square overflow-hidden card-hover">
            <Image
              src={src}
              alt={`CarpetByYRC in interiors - ${i + 1}`}
              width={400}
              height={400}
              className="w-full h-full object-cover"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
