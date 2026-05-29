"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Leaf, Palette } from "lucide-react";
import { IMAGES } from "@/lib/data";

export function CraftsmanshipStory() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-32 md:py-60 bg-surface-container-low">
      <div className="px-6 md:px-16 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-40 items-center">
          {/* Image Column */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="card-hover">
              <Image
                src={IMAGES.craftsman}
                alt="Artisan hands weaving a rug"
                width={600}
                height={750}
                className="w-full aspect-[4/5] object-cover shadow-2xl rounded-sm"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Overlapping Detail Image */}
            <div className="absolute -bottom-8 md:-bottom-16 -right-4 md:-right-16 w-1/2 aspect-square hidden md:block border-[16px] md:border-[20px] border-surface-container-low shadow-xl card-hover z-10">
              <Image
                src={IMAGES.rawWool}
                alt="Raw wool detail"
                width={300}
                height={300}
                className="w-full h-full object-cover rounded-sm"
                sizes="25vw"
              />
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 1.2,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="font-sans text-[10px] font-semibold tracking-[0.4em] uppercase mb-8 md:mb-10 block opacity-50">
              OUR MANIFESTO
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-[64px] leading-[1.1] tracking-tight mb-8 md:mb-12">
              Slowly Made. <br />
              <span className="italic">Deeply Felt.</span>
            </h2>
            <p className="font-sans text-base md:text-lg mb-12 md:mb-16 opacity-70 leading-relaxed">
              Each CarpetByYRC piece is a testament to patience. Our weavers in
              Aarhus spend over 150 hours on a single 3×4 meter rug, rejecting
              the frantic pace of modern production in favor of a timeless,
              rhythmic excellence.
            </p>
            <div className="space-y-6 md:space-y-8">
              <div className="flex items-center gap-6 md:gap-8 group cursor-default">
                <Leaf
                  className="w-8 h-8 md:w-9 md:h-9 opacity-30 group-hover:opacity-100 transition-opacity duration-500"
                  strokeWidth={1}
                />
                <div>
                  <h4 className="font-sans text-[12px] font-semibold tracking-[0.1em] uppercase mb-1">
                    TRACEABLE ORIGINS
                  </h4>
                  <p className="font-sans text-base opacity-60">
                    Sustainably sourced from certified herds.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6 md:gap-8 group cursor-default">
                <Palette
                  className="w-8 h-8 md:w-9 md:h-9 opacity-30 group-hover:opacity-100 transition-opacity duration-500"
                  strokeWidth={1}
                />
                <div>
                  <h4 className="font-sans text-[12px] font-semibold tracking-[0.1em] uppercase mb-1">
                    BOTANICAL DYES
                  </h4>
                  <p className="font-sans text-base opacity-60">
                    100% non-toxic, mineral-based pigmentation.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
