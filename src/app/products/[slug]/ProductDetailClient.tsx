"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Heart } from "lucide-react";
import type { Product, ProductColor, ProductSize } from "@/lib/types";
import { useCart } from "@/context/CartContext";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState<ProductColor | undefined>(
    product.colors && product.colors.length > 0 ? product.colors[0] : undefined
  );
  const [selectedSize, setSelectedSize] = useState<ProductSize | undefined>(
    product.sizes && product.sizes.length > 0 ? product.sizes[0] : undefined
  );
  const [isAdded, setIsAdded] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const activePrice = selectedSize ? selectedSize.price : product.price;

  const handleAddToBag = () => {
    addToCart(product, 1, selectedColor, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 3000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
      {/* Image Gallery */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-surface-container-low">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedColor ? selectedColor.name : "default"}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full relative"
          >
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </AnimatePresence>
        {product.isLimitedEdition && (
          <span className="absolute top-6 left-6 bg-primary text-on-primary px-3 py-1 font-sans text-[10px] font-semibold tracking-widest uppercase">
            Limited Atelier Release
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-col justify-center">
        <span className="font-sans text-[10px] font-semibold tracking-[0.4em] uppercase mb-4 opacity-50">
          {product.category}
        </span>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.1] tracking-tight mb-3 md:mb-4 text-primary">
          {product.name}
        </h1>
        <p className="font-sans text-lg text-on-surface-variant mb-6 md:mb-8">
          {product.subtitle}
        </p>
        <div className="flex items-baseline gap-4 mb-8 md:mb-10">
          <p className="font-serif text-3xl md:text-4xl text-primary">
            {product.currency}{activePrice.toLocaleString()}
          </p>
          {selectedSize && (
            <span className="font-sans text-xs text-on-surface-variant italic">
              ({selectedSize.dimensions})
            </span>
          )}
        </div>

        {product.description && (
          <p className="font-sans text-base text-on-surface-variant leading-relaxed mb-8 md:mb-10 opacity-80">
            {product.description}
          </p>
        )}

        {/* Color Selector */}
        {product.colors && product.colors.length > 0 && (
          <div className="mb-8">
            <h3 className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase mb-4 text-primary">
              Color: <span className="font-normal opacity-60 normal-case ml-1">{selectedColor?.name}</span>
            </h3>
            <div className="flex gap-3">
              {product.colors.map((color) => {
                const isSelected = selectedColor?.name === color.name;
                return (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full ring-1 ring-offset-2 transition-all ${
                      isSelected ? "ring-primary scale-105" : "ring-transparent hover:ring-primary/40"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={`Select ${color.name} color`}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* Size Selector */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="mb-10">
            <h3 className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase mb-4 text-primary">
              Size Selection
            </h3>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size) => {
                const isSelected = selectedSize?.label === size.label;
                return (
                  <button
                    key={size.label}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 rounded-sm border font-sans text-sm transition-all ${
                      isSelected
                        ? "border-primary bg-primary text-on-primary font-semibold"
                        : "border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary"
                    }`}
                  >
                    {size.label} — {size.dimensions}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Add to Cart Actions */}
        <div className="flex flex-col sm:flex-row gap-4 relative">
          <button
            onClick={handleAddToBag}
            className="relative bg-primary text-on-primary font-sans text-[10px] font-semibold px-14 py-6 uppercase tracking-[0.3em] hover:opacity-90 transition-all flex-1 sm:flex-none flex items-center justify-center min-w-[200px]"
          >
            <AnimatePresence mode="wait">
              {isAdded ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2"
                >
                  <Check className="w-4 h-4" /> Added to Bag
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  Add to Bag
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button
            onClick={() => setIsSaved(!isSaved)}
            className={`border border-primary/20 font-sans text-[10px] font-semibold px-8 py-6 uppercase tracking-[0.3em] hover:bg-surface-container-low transition-all flex items-center justify-center gap-2 ${
              isSaved ? "bg-surface-container-low text-primary" : "text-on-surface-variant"
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? "fill-primary" : ""}`} />
            {isSaved ? "Saved" : "Save"}
          </button>
        </div>

        {/* Features */}
        <div className="mt-10 md:mt-16 pt-8 md:pt-10 border-t border-outline-variant/30 space-y-4">
          <div className="flex items-center gap-4">
            <span className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase opacity-50 w-24">
              Material
            </span>
            <span className="font-sans text-base text-primary">{product.material}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase opacity-50 w-24">
              Origin
            </span>
            <span className="font-sans text-base text-primary">Aarhus, Denmark</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase opacity-50 w-24">
              Lead Time
            </span>
            <span className="font-sans text-base text-primary">6–8 weeks (Hand-loomed)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
