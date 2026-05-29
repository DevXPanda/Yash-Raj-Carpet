"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS } from "@/lib/data";

const CATEGORIES = ["All Masterpieces", "The Living Series", "Atelier Runners", "Limited Editions"];
const MATERIALS = ["All Materials", "Wool", "Silk"];
const COLOR_SWATCHES = [
  { name: "Oatmeal", hex: "#E5D3B3" },
  { name: "Warm Grey", hex: "#A89F91" },
  { name: "Charcoal", hex: "#171818" },
  { name: "Terracotta Soft", hex: "#D9C5B2" },
  { name: "Pristine", hex: "#F5F5F0" },
];

export default function CollectionsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Masterpieces");
  const [selectedMaterial, setSelectedMaterial] = useState("All Materials");
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(8500);
  const [sortBy, setSortBy] = useState("Featured");

  // Toggle color filter selection
  const handleColorToggle = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName)
        ? prev.filter((c) => c !== colorName)
        : [...prev, colorName]
    );
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSelectedCategory("All Masterpieces");
    setSelectedMaterial("All Materials");
    setSelectedColors([]);
    setMaxPrice(8500);
    setSortBy("Featured");
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Category filter
    if (selectedCategory !== "All Masterpieces") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Material filter
    if (selectedMaterial !== "All Materials") {
      result = result.filter((p) => p.material === selectedMaterial);
    }

    // Color filter
    if (selectedColors.length > 0) {
      result = result.filter(
        (p) =>
          p.colors &&
          p.colors.some((color) => selectedColors.includes(color.name))
      );
    }

    // Price filter
    result = result.filter((p) => p.price <= maxPrice);

    // Sorting logic
    if (sortBy === "Price: Low to High") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "Price: High to Low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "Newest") {
      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return result;
  }, [selectedCategory, selectedMaterial, selectedColors, maxPrice, sortBy]);

  return (
    <div className="pt-32 md:pt-40 pb-20">
      {/* Editorial Header */}
      <section className="px-6 md:px-16 max-w-[1440px] mx-auto mb-12 md:mb-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 md:gap-10">
          <div className="max-w-2xl">
            <span className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-on-surface-variant mb-3 md:mb-4 block">
              Selected Works
            </span>
            <h1 className="font-serif text-5xl md:text-[64px] leading-[1.1] tracking-tight mb-4 md:mb-6">
              The Archive
            </h1>
            <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed">
              A curated anthology of hand-loomed permanence. Each piece
              represents our commitment to the slow art of weaving, utilizing
              heritage techniques that prioritize structural integrity and
              tactile soul.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 mb-2">
            {(selectedCategory !== "All Masterpieces" ||
              selectedMaterial !== "All Materials" ||
              selectedColors.length > 0 ||
              maxPrice < 8500) && (
              <button
                onClick={handleClearFilters}
                className="font-sans text-[11px] font-semibold tracking-[0.1em] uppercase text-on-surface-variant hover:text-primary transition-colors border-b border-on-surface-variant/20 pb-1 mr-2"
              >
                Clear Filters
              </button>
            )}
            <div className="filter-pill-glass px-4 py-2 rounded-lg flex items-center gap-2">
              <span className="font-sans text-[11px] font-semibold tracking-[0.1em] uppercase opacity-60">
                Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none p-0 focus:outline-none font-sans text-[11px] font-semibold tracking-[0.1em] uppercase cursor-pointer"
              >
                <option>Featured</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid & Sidebar */}
      <section className="px-6 md:px-16 max-w-[1440px] mx-auto flex flex-col md:flex-row gap-8 md:gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-10 md:space-y-12">
          {/* Category */}
          <div>
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-primary mb-4 md:mb-6">
              Category
            </h3>
            <ul className="space-y-3 md:space-y-4">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => setSelectedCategory(cat)}
                    className={`font-sans text-base text-left ${
                      selectedCategory === cat
                        ? "text-primary font-semibold underline underline-offset-4"
                        : "text-on-surface-variant hover:text-primary"
                    } hover:translate-x-1 transition-transform duration-300`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Color Swatches */}
          <div>
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-primary mb-4 md:mb-6">
              Palette
            </h3>
            <div className="flex flex-wrap gap-3">
              {COLOR_SWATCHES.map((swatch) => {
                const isSelected = selectedColors.includes(swatch.name);
                return (
                  <button
                    key={swatch.name}
                    onClick={() => handleColorToggle(swatch.name)}
                    className={`w-8 h-8 rounded-full ring-1 ring-offset-2 transition-all ${
                      isSelected ? "ring-primary scale-110" : "ring-transparent hover:ring-primary/40"
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                    title={swatch.name}
                    aria-label={`Filter by ${swatch.name} color`}
                  />
                );
              })}
            </div>
          </div>

          {/* Material */}
          <div>
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-primary mb-4 md:mb-6">
              Material
            </h3>
            <div className="flex flex-wrap gap-2">
              {MATERIALS.map((mat) => (
                <button
                  key={mat}
                  onClick={() => setSelectedMaterial(mat)}
                  className={`px-4 py-1.5 rounded-lg border font-sans text-[10px] font-semibold uppercase tracking-wider transition-all ${
                    selectedMaterial === mat
                      ? "border-primary bg-primary text-on-primary"
                      : "border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary"
                  }`}
                >
                  {mat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-primary mb-4 md:mb-6">
              Price Range (Under €{maxPrice.toLocaleString()})
            </h3>
            <input
              className="w-full h-px bg-outline-variant appearance-none cursor-pointer custom-range accent-primary"
              max={8500}
              min={1200}
              step={100}
              type="range"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              aria-label="Price range"
            />
            <div className="flex justify-between mt-4 font-sans text-[10px] font-semibold text-on-surface-variant">
              <span>€1,200</span>
              <span>€8,500+</span>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-grow">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-surface-container-low rounded-lg border border-outline-variant/30 px-6">
              <p className="font-sans text-lg text-on-surface-variant mb-4">No masterpieces match your selected criteria.</p>
              <button
                onClick={handleClearFilters}
                className="bg-primary text-on-primary font-sans text-[10px] font-semibold px-6 py-3 uppercase tracking-wider hover:opacity-90"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      className="group cursor-pointer block"
                    >
                      <div className="relative overflow-hidden mb-4 md:mb-6 aspect-[3/4] bg-surface-container rounded-lg">
                        <Image
                          alt={product.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          src={product.image}
                          width={400}
                          height={533}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        {product.isLimitedEdition && (
                          <span className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 font-sans text-[9px] font-semibold tracking-wider uppercase rounded-sm">
                            Limited Edition
                          </span>
                        )}
                        {product.isNew && (
                          <span className="absolute top-4 left-4 bg-secondary text-on-secondary px-3 py-1 font-sans text-[9px] font-semibold tracking-wider uppercase rounded-sm">
                            New Arrival
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif text-xl md:text-2xl mb-1 md:mb-2 text-primary">
                        {product.name}
                      </h3>
                      <p className="font-sans text-base text-on-surface-variant mb-2 md:mb-3">
                        {product.subtitle}
                      </p>
                      <span className="font-sans text-[11px] font-semibold tracking-widest uppercase text-primary">
                        {product.currency}{product.price.toLocaleString()}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Pagination */}
          <div className="mt-16 md:mt-20 flex justify-center items-center gap-6 md:gap-8 border-t border-outline-variant pt-8 md:pt-10">
            <div className="flex gap-4 md:gap-6">
              <span className="font-sans text-[11px] font-semibold tracking-[0.1em] uppercase text-primary border-b border-primary">
                01
              </span>
              <span className="font-sans text-[11px] font-semibold tracking-[0.1em] uppercase text-on-surface-variant hover:text-primary cursor-pointer">
                02
              </span>
              <span className="font-sans text-[11px] font-semibold tracking-[0.1em] uppercase text-on-surface-variant hover:text-primary cursor-pointer">
                03
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
