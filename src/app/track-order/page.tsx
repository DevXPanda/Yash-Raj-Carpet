"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ShieldCheck, Headphones, Check, Truck } from "lucide-react";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [hasSearched, setHasSearched] = useState(true); // Default true to display Soren's active order NL-88290

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId) {
      setHasSearched(true);
    }
  };

  return (
    <div className="pt-32 md:pt-40 pb-20 bg-surface text-primary">
      <main className="px-6 md:px-16 max-w-[1440px] mx-auto">
        {/* Header & Form */}
        <section className="max-w-3xl mx-auto text-center mb-20 md:mb-24">
          <h1 className="font-serif text-5xl md:text-[64px] tracking-tight mb-6 leading-none">
            Locate Your Piece.
          </h1>
          <p className="font-sans text-base md:text-lg text-on-surface-variant max-w-xl mx-auto opacity-80 leading-relaxed mb-12">
            Trace the journey of your hand-knotted heirloom from our atelier to your sanctuary.
          </p>

          <form
            onSubmit={handleTrackSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left p-8 md:p-10 bg-surface-container-low rounded-sm border border-outline-variant/30 shadow-sm"
          >
            <div className="space-y-2">
              <label className="font-sans text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant/70">
                Order Identifier
              </label>
              <input
                type="text"
                required
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g. NL-88290"
                className="w-full bg-transparent border-b border-outline py-2.5 focus:outline-none focus:border-primary transition-all font-sans text-sm text-primary uppercase"
              />
            </div>
            <div className="space-y-2">
              <label className="font-sans text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant/70">
                Registered Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@nordicloom.com"
                className="w-full bg-transparent border-b border-outline py-2.5 focus:outline-none focus:border-primary transition-all font-sans text-sm text-primary"
              />
            </div>
            <div className="sm:col-span-2 pt-4">
              <button
                type="submit"
                className="w-full bg-primary text-on-primary font-sans text-[10px] font-bold uppercase tracking-[0.2em] py-5 hover:opacity-90 transition-all rounded-sm shadow-md"
              >
                Track Shipment
              </button>
            </div>
          </form>
        </section>

        <AnimatePresence mode="wait">
          {hasSearched && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              {/* Main Timeline logs */}
              <div className="lg:col-span-8 space-y-16">
                {/* Visual Steps Card */}
                <div className="bg-surface-container-lowest p-8 md:p-12 rounded-sm border border-outline-variant/20 shadow-sm">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12 border-b border-outline-variant/20 pb-8">
                    <div>
                      <span className="font-sans text-[10px] font-semibold text-on-surface-variant/60 tracking-widest uppercase block mb-1">
                        Estimated Arrival
                      </span>
                      <span className="font-serif text-xl md:text-2xl text-primary font-semibold">
                        November 24, 2024
                      </span>
                    </div>
                    <div>
                      <span className="font-sans text-[10px] font-semibold text-on-surface-variant/60 tracking-widest uppercase block mb-1">
                        Shipping Status
                      </span>
                      <span className="font-sans text-[10px] font-semibold bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full uppercase tracking-widest">
                        In Transit
                      </span>
                    </div>
                  </div>

                  {/* Horizontal Timeline (Desktop) */}
                  <div className="relative pt-4">
                    <div className="hidden md:flex justify-between items-start relative">
                      {/* Grey track */}
                      <div className="absolute top-4 left-0 w-full h-[1px] bg-outline-variant/30 z-0"></div>
                      {/* Active green/black progress track */}
                      <div className="absolute top-4 left-0 w-[70%] h-[1px] bg-primary z-0"></div>

                      <div className="relative z-10 flex flex-col items-center gap-3 w-28 text-center">
                        <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs shadow-sm">
                          <Check className="w-4 h-4" />
                        </div>
                        <span className="font-sans text-[9px] font-bold tracking-widest uppercase text-primary">
                          Placed
                        </span>
                      </div>

                      <div className="relative z-10 flex flex-col items-center gap-3 w-28 text-center">
                        <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs shadow-sm">
                          <Check className="w-4 h-4" />
                        </div>
                        <span className="font-sans text-[9px] font-bold tracking-widest uppercase text-primary">
                          Hand-knotted
                        </span>
                      </div>

                      <div className="relative z-10 flex flex-col items-center gap-3 w-28 text-center">
                        <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs shadow-sm">
                          <Check className="w-4 h-4" />
                        </div>
                        <span className="font-sans text-[9px] font-bold tracking-widest uppercase text-primary">
                          Quality Check
                        </span>
                      </div>

                      <div className="relative z-10 flex flex-col items-center gap-3 w-28 text-center">
                        <div className="w-8 h-8 rounded-full bg-surface border-2 border-primary flex items-center justify-center text-primary shadow-sm animate-pulse">
                          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                        </div>
                        <span className="font-sans text-[9px] font-bold tracking-widest uppercase text-primary">
                          Shipped
                        </span>
                      </div>

                      <div className="relative z-10 flex flex-col items-center gap-3 w-28 text-center">
                        <div className="w-8 h-8 rounded-full bg-surface border border-outline-variant/50 flex items-center justify-center text-on-surface-variant/40 text-xs">
                          5
                        </div>
                        <span className="font-sans text-[9px] font-bold tracking-widest uppercase text-on-surface-variant/50">
                          Delivered
                        </span>
                      </div>
                    </div>

                    {/* Vertical Timeline (Mobile) */}
                    <div className="md:hidden space-y-10 ml-4 border-l border-outline-variant/30 pl-6 relative">
                      {[
                        { title: "Order Placed", desc: "October 12, 2024", completed: true },
                        { title: "Hand-Knotted Weave", desc: "October 28, 2024", completed: true },
                        { title: "Quality Verification", desc: "November 02, 2024", completed: true },
                        { title: "Shipped & Dispatched", desc: "November 05, 2024", active: true },
                        { title: "Delivered to Residence", desc: "Pending Arrival", pending: true },
                      ].map((step, idx) => (
                        <div key={idx} className="relative">
                          <div
                            className={`absolute -left-[35px] top-0.5 w-4 h-4 rounded-full flex items-center justify-center text-xs ${
                              step.completed
                                ? "bg-primary text-on-primary"
                                : step.active
                                ? "bg-surface border-2 border-primary text-primary"
                                : "bg-surface border border-outline-variant/50 text-on-surface-variant/40"
                            }`}
                          >
                            {step.completed && <Check className="w-2.5 h-2.5" />}
                            {step.active && <div className="w-1.5 h-1.5 bg-primary rounded-full" />}
                          </div>
                          <h4 className="font-sans text-[10px] font-bold tracking-widest uppercase text-primary leading-tight">
                            {step.title}
                          </h4>
                          <p className="text-xs text-on-surface-variant opacity-80 mt-1">{step.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Manifest Logs */}
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-outline-variant/30 pb-4 gap-4">
                    <h3 className="font-serif text-xl text-primary font-medium">Shipping Manifest</h3>
                    <div className="flex items-center gap-2 text-[#a0a0a0]">
                      <Truck className="w-5 h-5 text-on-surface-variant/60" />
                      <span className="font-sans text-[9px] font-bold tracking-widest uppercase text-on-surface-variant/60">
                        DHL Express Global Premium
                      </span>
                    </div>
                  </div>

                  <div className="divide-y divide-outline-variant/20">
                    {[
                      { date: "Nov 08", time: "09:14 AM", title: "Departed Hub", desc: "Departed distribution facility in Copenhagen, Denmark. Package is currently in transit to local destination depot.", loc: "Copenhagen, DK" },
                      { date: "Nov 06", time: "03:45 PM", title: "Customs Clear", desc: "International shipment release. All export customs documents cleared and duty processing confirmed.", loc: "Malmö, SE" },
                      { date: "Nov 05", time: "10:20 AM", title: "Picked Up", desc: "Artisan rug securely packed and picked up by courier service at CarpetByYRC Main Atelier. Total weight: 42.5kg.", loc: "Stockholm, SE" },
                    ].map((log, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row gap-6 py-6 group hover:bg-surface-container-low/30 transition-colors px-4 -mx-4 rounded-sm">
                        <div className="w-24 shrink-0 font-sans text-[10px] font-semibold text-on-surface-variant/80 tracking-widest uppercase">
                          <span>{log.date}</span>
                          <span className="block text-on-surface-variant/50 font-normal mt-0.5">{log.time}</span>
                        </div>
                        <div className="flex-1 space-y-1">
                          <h5 className="font-sans text-sm font-bold text-primary">{log.title}</h5>
                          <p className="text-xs text-on-surface-variant/80 leading-relaxed">{log.desc}</p>
                        </div>
                        <div className="w-36 text-left sm:text-right shrink-0">
                          <span className="font-sans text-[9px] font-bold tracking-widest uppercase text-on-surface-variant/60 flex items-center gap-1.5 justify-start sm:justify-end">
                            <MapPin className="w-3 h-3 text-secondary" /> {log.loc}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar Info */}
              <aside className="lg:col-span-4 space-y-8">
                {/* Product Detail Card */}
                <div className="bg-surface-container-low p-6 rounded-sm border border-outline-variant/30 shadow-sm space-y-6">
                  <span className="font-sans text-[10px] font-semibold text-on-surface-variant/60 tracking-widest uppercase block border-b border-outline-variant/20 pb-3">
                    Shipped Item
                  </span>
                  <div className="aspect-[4/5] bg-surface-container-high rounded-sm overflow-hidden relative">
                    <Image
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1N32AfDPaP3cRKpxCemoS8wgP5p6X9JI78_BxJknoNZvGIewfpwRT50nBHnEW5ZWBoQwMM5eToamB2ekQGEjxULWt1YgUzeOduGwYDpeagkgHeBniihoR6def2o6o5KjUTfmgWwEXMVGXIw9S6ktDumxVxXe3_LkW-H0j16oXKITjOaag-PN6MgrkNkwKcdDPG-anz26hev47up9wr1RYqeWG0XgDoXbRxaJLgANORoBt5DsjHdQn47HiXs-PBF3vTKYRLwc9E9k"
                      alt="Sjöstrand Loom No. 12"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 30vw"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-primary font-semibold">
                      Sjöstrand Loom No. 12
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-1.5 leading-normal">
                      Dimensions: 240 x 300 cm<br />
                      Colorway: Nordic Slate
                    </p>
                  </div>
                </div>

                {/* Support Card */}
                <div className="bg-primary text-on-primary p-8 rounded-sm shadow-md space-y-6">
                  <Headphones className="w-8 h-8 text-on-primary opacity-90" strokeWidth={1} />
                  <h4 className="font-serif text-xl font-semibold">Atelier Support</h4>
                  <p className="text-xs text-on-primary/70 leading-relaxed">
                    Our dedicated concierge service is standing by to coordinate your white-glove installation or address any transport inquiries.
                  </p>
                  <div className="space-y-3 pt-2">
                    <button className="w-full border border-on-primary/20 py-4 font-sans text-[9px] font-bold uppercase tracking-widest hover:bg-on-primary hover:text-primary transition-all text-center">
                      Live Chat Concierge
                    </button>
                    <button className="w-full border border-on-primary/20 py-4 font-sans text-[9px] font-bold uppercase tracking-widest hover:bg-on-primary hover:text-primary transition-all text-center">
                      Call +46 8 123 456
                    </button>
                  </div>
                </div>

                {/* Insured Badge */}
                <div className="flex items-center gap-4 p-5 border border-outline-variant/30 rounded-sm bg-surface-container-low/30 shadow-inner">
                  <ShieldCheck className="w-6 h-6 text-secondary shrink-0" />
                  <div>
                    <h5 className="font-sans text-[9px] font-bold tracking-widest uppercase text-primary">
                      Insured Transit
                    </h5>
                    <p className="text-[10px] text-on-surface-variant mt-0.5">
                      Full-value atelier transit protection included.
                    </p>
                  </div>
                </div>
              </aside>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
