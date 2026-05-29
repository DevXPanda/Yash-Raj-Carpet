"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/lib/data";

export function FeaturedCollections() {
  const ref = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const scrollSlider = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    const scrollAmount = direction === "left" ? -500 : 500;
    sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section ref={ref} className="py-24 md:py-48 bg-surface">
      {/* Header */}
      <motion.div
        className="px-6 md:px-16 max-w-[1440px] mx-auto mb-12 md:mb-20 flex justify-between items-end"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <p className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase mb-3 md:mb-4 opacity-50">
            CURATED SELECTIONS
          </p>
          <h2 className="font-serif text-3xl md:text-[40px] leading-[1.2]">
            Featured Series
          </h2>
        </div>
        <div className="hidden md:flex gap-4 md:gap-6">
          <button
            onClick={() => scrollSlider("left")}
            className="w-12 h-12 md:w-14 md:h-14 border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all rounded-full"
            aria-label="Previous collection"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <button
            onClick={() => scrollSlider("right")}
            className="w-12 h-12 md:w-14 md:h-14 border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all rounded-full"
            aria-label="Next collection"
          >
            <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </motion.div>

      {/* Carousel */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        <div
          ref={sliderRef}
          className="flex gap-6 md:gap-8 overflow-x-auto no-scrollbar pb-8 md:pb-12 snap-x snap-mandatory"
        >
          {COLLECTIONS.map((collection, i) => (
            <motion.div
              key={collection.id}
              className="min-w-[80vw] sm:min-w-[45vw] md:min-w-[500px] snap-start group"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 1,
                delay: i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="aspect-[4/5] overflow-hidden mb-6 md:mb-8 bg-surface-container-low card-hover rounded-sm">
                <Image
                  src={collection.image}
                  alt={collection.imageAlt}
                  width={500}
                  height={625}
                  className="w-full h-full object-cover"
                  sizes="(max-width: 768px) 80vw, 500px"
                  priority={i < 2}
                />
              </div>
              <h3 className="font-serif text-xl md:text-2xl mb-2">
                {collection.name}
              </h3>
              <p className="font-sans text-base text-on-surface-variant mb-4 md:mb-6">
                {collection.description}
              </p>
              <Link
                href={`/collections`}
                className="font-sans text-[10px] font-semibold tracking-widest uppercase border-b border-primary/20 pb-1 hover:border-primary transition-all"
              >
                VIEW SERIES
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
