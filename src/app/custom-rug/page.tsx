"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

const YARN_BLENDS = [
  { name: "Highland Wool", hex: "#E5D3B3" },
  { name: "Merino Cream", hex: "#F5F5F0" },
  { name: "Charcoal Heather", hex: "#4A4A4A" },
  { name: "Fjord Grey", hex: "#A89F91" },
  { name: "Terracotta Sand", hex: "#D9C5B2" },
  { name: "Arctic White", hex: "#FDFCFB" },
  { name: "Peat Brown", hex: "#6D6150" },
  { name: "Slate", hex: "#747878" },
];

const SIZES = [
  { label: "120 × 180 cm", multiplier: 0.6 },
  { label: "160 × 230 cm", multiplier: 0.85 },
  { label: "200 × 300 cm", multiplier: 1.0 },
  { label: "250 × 350 cm", multiplier: 1.3 },
  { label: "300 × 400 cm", multiplier: 1.6 },
  { label: "Custom Spec", multiplier: 2.0 },
];

const WEAVES = [
  { name: "Flatweave", basePrice: 2800 },
  { name: "Loop Pile", basePrice: 3600 },
  { name: "Hand-Knotted", basePrice: 4800 },
];

export default function CustomRugPage() {
  const [selectedYarn, setSelectedYarn] = useState(YARN_BLENDS[0]);
  const [selectedSize, setSelectedSize] = useState(SIZES[2]);
  const [selectedWeave, setSelectedWeave] = useState(WEAVES[0]);
  const [isCommissioned, setIsCommissioned] = useState(false);

  // Compute live price estimate
  const estimatedPrice = useMemo(() => {
    return Math.round(selectedWeave.basePrice * selectedSize.multiplier);
  }, [selectedSize, selectedWeave]);

  const handleCommissionSubmit = () => {
    setIsCommissioned(true);
    setTimeout(() => setIsCommissioned(false), 5000);
  };

  return (
    <div className="pt-32 md:pt-40 pb-20 px-6 md:px-16 max-w-[1440px] mx-auto">
      <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
        <span className="font-sans text-[10px] font-semibold tracking-[0.4em] uppercase mb-4 block opacity-50 text-primary">
          BESPOKE ATELIER
        </span>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-[64px] leading-[1.1] tracking-tight mb-6 md:mb-8 text-primary">
          Design Your <span className="italic">Masterpiece</span>
        </h1>
        <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed">
          Collaborate with our master weavers to create a piece that speaks to your space&apos;s unique character. Each commission takes 8–12 weeks to hand-loom in our Aarhus atelier.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16">
        {/* Configuration Forms */}
        <div className="lg:col-span-7 space-y-12">
          {/* Yarn Selection */}
          <div>
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase mb-6 text-primary border-b border-outline-variant/30 pb-2">
              1. Select Yarn Blend: <span className="font-normal opacity-60 ml-2 normal-case">{selectedYarn.name}</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {YARN_BLENDS.map((yarn) => {
                const isSelected = selectedYarn.name === yarn.name;
                return (
                  <button
                    key={yarn.name}
                    onClick={() => setSelectedYarn(yarn)}
                    className={`flex flex-col items-center gap-3 p-4 rounded-sm transition-all border ${
                      isSelected
                        ? "border-primary bg-surface-container-low"
                        : "border-transparent hover:bg-surface-container-low/50"
                    }`}
                  >
                    <div
                      className="w-12 h-12 rounded-full border border-outline-variant/30 relative flex items-center justify-center shadow-inner"
                      style={{ backgroundColor: yarn.hex }}
                    >
                      {isSelected && (
                        <Check className="w-4 h-4 text-primary bg-white/80 rounded-full p-0.5" />
                      )}
                    </div>
                    <span className="font-sans text-[10px] font-semibold tracking-wider uppercase text-center text-primary leading-tight">
                      {yarn.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size */}
          <div>
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase mb-6 text-primary border-b border-outline-variant/30 pb-2">
              2. Dimensions
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {SIZES.map((size) => {
                const isSelected = selectedSize.label === size.label;
                return (
                  <button
                    key={size.label}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-4 rounded-sm border font-sans text-xs uppercase tracking-wider transition-all ${
                      isSelected
                        ? "border-primary bg-primary text-on-primary font-semibold"
                        : "border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary"
                    }`}
                  >
                    {size.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Weave Pattern */}
          <div>
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase mb-6 text-primary border-b border-outline-variant/30 pb-2">
              3. Weave Pattern & Texture
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {WEAVES.map((weave) => {
                const isSelected = selectedWeave.name === weave.name;
                return (
                  <button
                    key={weave.name}
                    onClick={() => setSelectedWeave(weave)}
                    className={`px-4 py-4 rounded-sm border font-sans text-xs uppercase tracking-wider transition-all text-left ${
                      isSelected
                        ? "border-primary bg-primary text-on-primary font-semibold"
                        : "border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary"
                    }`}
                  >
                    <div className="font-bold mb-1">{weave.name}</div>
                    <div className="text-[10px] opacity-70">Base: €{weave.basePrice.toLocaleString()}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Preview & Summary Card */}
        <div className="lg:col-span-5">
          <div className="sticky top-32 space-y-8">
            <div className="bg-surface-container-low rounded-sm p-8 md:p-12 aspect-square flex flex-col items-center justify-between border border-outline-variant/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/2 opacity-0 hover:opacity-100 transition-opacity" />
              <div className="text-center w-full my-auto flex flex-col items-center">
                <motion.div
                  animate={{ backgroundColor: selectedYarn.hex }}
                  transition={{ duration: 0.5 }}
                  className="w-48 h-48 rounded-sm border border-outline-variant/50 flex items-center justify-center shadow-lg relative"
                >
                  <div className="absolute inset-0 bg-black/5 opacity-40 mix-blend-overlay" />
                  <div className="absolute inset-0 flex flex-col justify-center items-center p-4">
                    <span className="font-serif text-lg font-bold text-black bg-white/70 px-4 py-2 rounded-sm select-none shadow-sm backdrop-blur-sm">
                      {selectedWeave.name}
                    </span>
                  </div>
                </motion.div>
                <div className="mt-8 space-y-2">
                  <p className="font-serif text-2xl text-primary font-medium">
                    {selectedYarn.name}
                  </p>
                  <p className="font-sans text-sm text-on-surface-variant">
                    {selectedSize.label} — {selectedWeave.name}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-sm p-8 md:p-10 border border-outline-variant/30">
              <div className="flex justify-between items-center mb-6">
                <span className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase opacity-50 text-primary">
                  Estimated Price
                </span>
                <span className="font-serif text-4xl text-primary font-semibold">
                  €{estimatedPrice.toLocaleString()}
                </span>
              </div>
              <p className="font-sans text-sm text-on-surface-variant mb-8 opacity-60 leading-relaxed">
                Includes bespoke material catalog mailing, design rendering consultation, and white-glove shipping. Lead time: 8–12 weeks.
              </p>

              <AnimatePresence mode="wait">
                {isCommissioned ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="w-full bg-secondary-container text-on-secondary-container p-5 text-center font-sans text-xs tracking-wider uppercase font-semibold border border-secondary/20"
                  >
                    Bespoke Commission Initiated. Our Atelier will contact you shortly.
                  </motion.div>
                ) : (
                  <motion.button
                    key="action"
                    onClick={handleCommissionSubmit}
                    className="w-full bg-primary text-on-primary font-sans text-[10px] font-semibold px-14 py-6 uppercase tracking-[0.3em] hover:opacity-90 transition-all text-center shadow-md"
                  >
                    Begin Commission
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
