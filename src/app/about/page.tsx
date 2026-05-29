"use client";

import Image from "next/image";
import Link from "next/link";
import { Leaf, Droplets, ShieldCheck, ArrowRight } from "lucide-react";

const SUSTAINABILITY_CARDS = [
  {
    icon: Leaf,
    title: "Raw Material Sourcing",
    desc: "All processes of making our carpets start from the procurement of raw materials, selected carefully to ensure longevity and texture under expert supervision.",
  },
  {
    icon: Droplets,
    title: "Expert Supervision",
    desc: "Every step, from raw material procurement to final inspection, is completed under expert supervision in our own production units in Mirzapur and Bhadohi.",
  },
  {
    icon: ShieldCheck,
    title: "Complete Customization",
    desc: "We offer complete customization services over design, shades, and sizes to facilitate the specific requirements of our valuable buyers.",
  },
];

const MAKERS = [
  {
    name: "Ramesh Kumar",
    role: "Master Weaver, 35 Years",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3Zlp7UHsFuNHlAXRjF082vrszxE479E2yCDa1y3EpID-AGVFSHrfo1q-fxAsffQShYGqoAUEUegB8st91OEI4173PBzlBeehR0lU6s3sqL2_VbvHtD93L4VEs0OQ2K9oAyD7ffMKp81aDuLWs9Qi_J2eq0cuNc_Ow7dqGZwpJjB7v3oIn6NEneLVdO8lE3-QRbPWTQWMOeaZiYqXiK96CFM1CE4RH4xgVjFOlGC505OByzsuZr8E2iwbjyo3IYMo3a6Zieu5F5WM",
  },
  {
    name: "Sanjay Maurya",
    role: "Lead Carpet Designer",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXNlkHss7ND0vm49ovgXWUQOWKG6MN2GaIIJzAMd0hG-J6bUnYsqXxr-vHsId-qimIknhYIHWI6kJ0pE0BCc0RoUF_LO8QX6hQZx63UftbVgY9vSgAeM-zx5Z6tDst0kwZKZUB-PU1donxdlXWqsKfxVM2zl0g3C43Vk4ZMaEmRI6XwAzLmYSiqo5ONaPd0t5TjPyO4OIoN6QJtxkt8MYIWHc53rlTEgVOTnYP5o33CjeHYcJ90Smlex9G8AllsAKEga8IANWiziA",
  },
  {
    name: "Sunita Devi",
    role: "Natural Dye Specialist",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDq9I_VES41sASGB9peQh6_ouVFy8SE7BBZ9eepphnezZGBugNyQTdlcJ_2a0bZB32wyVs8H_Wh57ZMRQakUSGB64y0R8fjA6U8VCsivm8k28gM-Cs8lbFaKHFIjbMHsRfE6Qa2HIe4xY3hpOsANp7Vo5MEuwTLkSEE85xng2N13KSi73y6cXDQQwwJ8c3yTvU-PMyba9H2HvtaYTkf1R_zkpGhgZZmrY7JsuleJs4nQAkUZlT_msoeEByd8gkUVUN3A8pd6wOS5aU",
  },
  {
    name: "Amit Ansari",
    role: "Loom Master",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXrrBWuDR7firTnnQV99yiD7B1PNZyQqI0J7LSzjuSmp7E6ntQP2Ey3U03jpb38frA5nw8IDjfLubSBSdmmRBY-7oMLaZX7-1s6SWxPTgfA_8p4h4--xQCHgR6vhyi7__txZtnQjuz35Bdph6lNFFcOw8aiF_u2sgz9S2merWzcKMLqdwXBIbmmhM5JHGqvrheyD4BYc5pvLp2n-6ZcVo2BdEO7BDZ39VtnxaO6j1-x_GQpv_OcAKqYa_QG3M1Wk79nuGOTk5bEqw",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-32 bg-surface text-primary">
      {/* Hero Section */}
      <section className="px-6 md:px-16 max-w-[1440px] mx-auto mb-32 md:mb-40">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <h1 className="font-serif text-5xl md:text-[64px] tracking-tight leading-tight mb-8">
              The Atelier: Where Legacy Finds its Shape.
            </h1>
            <p className="font-sans text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed opacity-85">
              We are one of the leading Handmade carpets manufacturer and suppliers of Hand Knotted and Custom Rugs. Located in the city of Mirzapur on the bank of the river Ganges, Uttar Pradesh, India, we have been in carpet manufacturing business for the past five decades and maintaining the legacy.
            </p>
          </div>
          <div className="md:col-span-4 pb-4 flex md:justify-end text-xs tracking-widest text-on-surface-variant/50 uppercase font-semibold">
            Est. 1979 • Mirzapur, India
          </div>
        </div>
        <div className="mt-12 overflow-hidden rounded-sm aspect-[21/9] w-full bg-surface-container relative">
          <Image
            alt="CarpetByYRC Weaving Studio"
            fill
            className="object-cover contrast-[1.02]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBekOZU7mpCHSobmDXp5CABI-fsVYb8Q5HxUPbNKMDDX8a53QsgqpgnIHl-nPiznKyA1vQC41Jyr1DEdyWQlCcGeM3vExFQDP8cwcYPyWD2hi7pNHqcYcpKTOE3B9DaYUsDc_UKsML_71tst10RLJdRKEaSGKhQ9Q6cbgXbV4bnTwQCHO2KpZqM4eeBQky2mFwg958LiMEtCoTaaiGdL8rPiOA_7krW9ORZbo-YRN3x54vchGOgoBmIie2Uo7HlXr6frePO4Y2Soi4"
            sizes="100vw"
            priority
          />
        </div>
      </section>

      {/* Our Heritage */}
      <section className="px-6 md:px-16 max-w-[1440px] mx-auto mb-32 md:mb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="order-2 md:order-1 relative aspect-[4/3] w-full rounded-sm overflow-hidden bg-surface-container">
            <Image
              alt="Raw Wool Textures"
              fill
              className="object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5JzBoOsA1d6Z0P2z9I-CUl3YRdgsXL6u7MppUfdgvueCXd-sh6GhcaVFh_SbyMT67mEDMHSmbYR_k1otpnPXfuq2IWqVtRUC4M3ZQuABD3_qE_2hLnHtt0yqI8h2Q8wbHxtehZOab6ejwncKSzBUNXKGeItltw7TNHy__LE3HXYfzXZwxm1xe-8MsXnUz2i6VjGYKyWUzVIJt1UyVmmFvCuyg0iWpPsoMjhBe_IYLMPIr3mmrmfjYWMNrmkAVCmSN_WTaDN9HPYc"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <span className="font-sans text-[10px] font-bold tracking-widest text-secondary uppercase block">
              Our Heritage
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-primary leading-tight font-medium">
              Five Decades of Hand-Knotted Mastery.
            </h2>
            <p className="font-sans text-base text-on-surface-variant leading-relaxed opacity-85">
              The Foundation of Yash Raj Carpet was laid in 1979 by my grandfather, who works as artisan in a small town of Mirzapur. His dedication and love toward his work brought him as local manufacturer and seller of Hand knotted carpet in marketplace of Bhadohi, which is known as carpet city of India. Through his journey he has achieved well-known name in market for his quality and timely delivery of carpets.
            </p>
            <p className="font-sans text-base text-on-surface-variant leading-relaxed opacity-85">
              Later, for achieving new height in business his elder son joined the business and started his career as manufacturer. His good understanding of carpets made him able to be one of the well-known Handmade carpet manufacturers at marketplace of Bhadohi.
            </p>
            <p className="font-serif text-lg text-primary italic pt-4">
              &quot;Quality and dedication passed down through generations.&quot;
            </p>
          </div>
        </div>
      </section>

      {/* Sustainability (Glassmorphic) */}
      <section className="bg-surface-container py-24 md:py-36 border-t border-b border-outline-variant/30">
        <div className="px-6 md:px-16 max-w-[1440px] mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="font-serif text-4xl md:text-5xl text-primary mb-6">
              Crafted Under Expert Supervision.
            </h2>
            <p className="font-sans text-base md:text-lg text-on-surface-variant max-w-xl mx-auto opacity-80 leading-relaxed">
              We operate our own production unit spread over Mirzapur and Bhadohi. Every process of making our carpets is under expert supervision to ensure premium quality.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SUSTAINABILITY_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="glass-panel p-10 md:p-12 rounded-sm border border-white/20 hover:-translate-y-1.5 transition-transform duration-500 shadow-sm space-y-6"
                >
                  <Icon className="w-8 h-8 text-primary opacity-80" strokeWidth={1} />
                  <h3 className="font-serif text-xl text-primary font-medium">{card.title}</h3>
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed opacity-85">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet the Makers */}
      <section className="px-6 md:px-16 max-w-[1440px] mx-auto py-24 md:py-36">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-20 gap-6">
          <div>
            <span className="font-sans text-[10px] font-bold tracking-widest text-secondary uppercase block mb-3">
              The Hands Behind the Loom
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-primary leading-tight">
              Meet the Makers
            </h2>
          </div>
          <div>
            <Link
              href="#"
              className="font-sans text-[10px] font-bold tracking-widest uppercase border-b border-outline pb-2 hover:border-primary transition-colors text-primary inline-flex items-center gap-2"
            >
              Explore Careers <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MAKERS.map((maker, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden rounded-sm bg-surface-container relative mb-4">
                <Image
                  alt={maker.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700"
                  src={maker.image}
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
              <h4 className="font-serif text-lg text-primary">{maker.name}</h4>
              <p className="font-sans text-[10px] font-semibold tracking-wider text-on-surface-variant/70 uppercase mt-1">
                {maker.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Visit Our Studio CTA */}
      <section className="mb-32 px-6 md:px-16 max-w-[1440px] mx-auto">
        <div className="relative h-[500px] flex items-center justify-center overflow-hidden rounded-sm">
          <div className="absolute inset-0 bg-black/45 z-10" />
          <Image
            alt="Atelier Showroom"
            fill
            className="object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-4Tfttujl7xYgHdqCfyibqxt4J2a9K80Syu8eGJGL2s9a2bt6h-nQhUrvArgL1H6PLeb3DyJTmiP_HLujGSZjmFSqmmngdzgNcirWmC24O3Njic61PihYjO41wjSfElxGlEwgXN4MbVFKTkvDHROf5p29HJ8TM9bwymfDUGz7RXc-FKsQWcDa8ZSrLY6pLOEg4K4X8JvZJ1fMZO9apXn_E7LhE33fD9DPN4JzN5zPfIp1EiADbDQmXQBHfPPuvOyTlP1I4T-FqxI"
            sizes="100vw"
          />
          <div className="relative z-20 text-center text-white px-6 max-w-xl mx-auto space-y-6">
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">Visit Our Atelier</h2>
            <p className="font-sans text-sm md:text-base opacity-90 leading-relaxed">
              Experience the craft firsthand. We welcome buyers for private visits and customization consultations at our production units.
            </p>
            <button className="bg-white text-black font-sans text-[10px] font-bold tracking-widest uppercase px-10 py-5 rounded-sm hover:opacity-90 transition-opacity">
              Schedule a Visit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
