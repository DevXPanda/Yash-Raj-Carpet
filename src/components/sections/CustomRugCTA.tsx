"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { IMAGES } from "@/lib/data";

export function CustomRugCTA() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <section
      ref={ref}
      className="relative h-[70vh] md:h-[90vh] flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Background */}
      <motion.div className="absolute inset-0" style={{ y: imageY }}>
        <Image
          src={IMAGES.customRug}
          alt="Architectural space with custom rug"
          fill
          className="object-cover brightness-50"
          sizes="100vw"
        />
      </motion.div>

      {/* Glass Card */}
      <motion.div
        className="relative z-10 glass-panel p-10 md:p-16 lg:p-32 max-w-4xl mx-6 text-center card-hover"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="font-serif text-4xl md:text-5xl lg:text-[64px] leading-[1.1] tracking-tight mb-6 md:mb-10">
          Your Canvas. <br />
          Our Legacy.
        </h2>
        <p className="font-sans text-base md:text-lg mb-10 md:mb-16 max-w-xl mx-auto opacity-70">
          Collaborate with our atelier to design a bespoke piece tailored to
          your room&apos;s unique light profile. Choose from 40 exclusive yarn
          blends.
        </p>
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 justify-center">
          <Link
            href="/custom-rug"
            className="bg-primary text-on-primary font-sans text-[10px] font-semibold px-12 md:px-16 py-5 md:py-7 uppercase tracking-[0.3em] hover:opacity-90 transition-all inline-block"
          >
            Start Commission
          </Link>
          <Link
            href="/custom-rug"
            className="border border-primary/20 font-sans text-[10px] font-semibold px-12 md:px-16 py-5 md:py-7 uppercase tracking-[0.3em] hover:bg-white/50 transition-all inline-block"
          >
            Order Sample Kit
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
