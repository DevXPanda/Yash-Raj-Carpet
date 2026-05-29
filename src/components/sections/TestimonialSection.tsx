"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export function TestimonialSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const testimonial = TESTIMONIALS[0];

  return (
    <section ref={ref} className="py-24 md:py-48 bg-surface">
      <motion.div
        className="px-6 md:px-16 max-w-[1440px] mx-auto text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <Quote
          className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-8 md:mb-12 opacity-20"
          strokeWidth={1}
        />
        <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl italic leading-tight max-w-5xl mx-auto mb-10 md:mb-16">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>
        <div className="font-sans text-[11px] font-semibold tracking-widest uppercase">
          <span className="text-primary">{testimonial.author}</span> —{" "}
          {testimonial.title.toUpperCase()}, {testimonial.company}
        </div>
      </motion.div>
    </section>
  );
}
