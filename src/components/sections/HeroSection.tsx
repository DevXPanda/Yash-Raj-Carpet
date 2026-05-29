"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { IMAGES } from "@/lib/data";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen flex items-center overflow-hidden bg-surface"
    >
      {/* Parallax Background Image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: imageY, scale: imageScale }}
      >
        <Image
          src={IMAGES.hero}
          alt="High-fidelity cinematic photography of a thick, cream-colored artisan wool rug in a minimalist architectural space"
          fill
          className="object-cover brightness-[0.95]"
          priority
          sizes="100vw"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 px-6 md:px-16 max-w-[1440px] mx-auto w-full">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase mb-6 md:mb-8 text-primary/60">
            EST. COPENHAGEN
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[72px] leading-[1.05] tracking-tight mb-8 md:mb-12">
            The Art of <br />
            <span className="italic">Tactile</span> Permanence.
          </h1>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 items-start sm:items-center">
            <Link
              href="/collections"
              className="bg-primary text-on-primary font-sans text-[11px] font-semibold px-10 md:px-12 py-5 md:py-6 hover:opacity-90 transition-all uppercase tracking-[0.25em] inline-block"
            >
              Explore Collection
            </Link>
            <Link
              href="/collections"
              className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase border-b border-primary/20 pb-2 hover:border-primary transition-all"
            >
              The Archive
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-12 md:bottom-16 left-6 md:left-16 flex items-center gap-4 md:gap-6 text-on-surface-variant/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="w-12 md:w-16 h-[1px] bg-primary/20" />
        <span className="font-sans text-[9px] font-semibold tracking-[0.2em] uppercase">
          SCROLL TO DISCOVER
        </span>
      </motion.div>
    </section>
  );
}
