"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Menu, X, User } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";
import { cn } from "@/lib/utils";

import { useCart } from "@/context/CartContext";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500 border-b border-transparent",
        isScrolled
          ? "glass-nav-scrolled py-3 md:py-4"
          : "glass-nav py-4 md:py-5"
      )}
    >
      <div className="flex justify-between items-center px-6 md:px-16 max-w-[1440px] mx-auto">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 font-serif text-2xl md:text-3xl tracking-tighter text-primary"
        >
          <Image
            src="/logo/Logo.jpeg"
            alt="CarpetByYRC Logo"
            width={36}
            height={36}
            style={{ height: "auto" }}
            className="object-contain rounded-sm"
          />
          <span>CarpetByYRC</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-12 lg:gap-16 items-center">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-on-surface-variant hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6 md:gap-8">
          <button
            className="hover:opacity-50 transition-opacity"
            aria-label="Search"
          >
            <Search className="w-5 h-5 text-primary" strokeWidth={1.5} />
          </button>
          <Link
            href="/cart"
            className="hover:opacity-50 transition-opacity relative"
            aria-label="Shopping bag"
          >
            <ShoppingBag className="w-5 h-5 text-primary" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-primary text-on-primary font-sans text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            href="/account"
            className="hover:opacity-50 transition-opacity"
            aria-label="Account"
          >
            <User className="w-5 h-5 text-primary" strokeWidth={1.5} />
          </Link>
          <button
            className="md:hidden hover:opacity-50 transition-opacity"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-primary" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5 text-primary" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden glass-nav overflow-hidden"
          >
            <div className="flex flex-col gap-6 px-6 py-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-on-surface-variant hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
