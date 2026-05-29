"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FOOTER_COLUMNS } from "@/lib/data";

export function Footer() {
  return (
    <footer className="w-full bg-surface pt-12 md:pt-20 pb-6 md:pb-8 border-t border-outline-variant/20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-20 px-6 md:px-16 max-w-[1440px] mx-auto mb-12 md:mb-16">
        {/* Brand Column */}
        <div className="col-span-1">
          <Link
            href="/"
            className="flex items-center gap-2 font-serif text-xl md:text-2xl text-primary mb-8 md:mb-10 tracking-tighter"
          >
            <Image
              src="/logo/Logo.jpeg"
              alt="CarpetByYRC Logo"
              width={32}
              height={32}
              style={{ height: "auto" }}
              className="object-contain rounded-sm"
            />
            <span>CarpetByYRC</span>
          </Link>
          <p className="font-sans text-base text-on-surface-variant max-w-xs mb-8 md:mb-10 leading-relaxed">
            Redefining luxury through sustainable, artisanal weaving from our
            Danish atelier.
          </p>
          <div className="flex gap-8 opacity-40">
            <a
              href="#"
              className="text-xs tracking-widest hover:opacity-100 transition-opacity uppercase font-semibold"
            >
              Instagram
            </a>
            <a
              href="#"
              className="text-xs tracking-widest hover:opacity-100 transition-opacity uppercase font-semibold"
            >
              Pinterest
            </a>
          </div>
        </div>

        {/* Link Columns */}
        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title}>
            <h5 className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase mb-8 md:mb-10 opacity-50">
              {column.title}
            </h5>
            <ul className="space-y-4 md:space-y-5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-base text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Newsletter Column */}
        <div>
          <h5 className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase mb-8 md:mb-10 opacity-50">
            The Journal
          </h5>
          <p className="font-sans text-base text-on-surface-variant mb-6 md:mb-8">
            Architectural inspiration and early access.
          </p>
          <form
            className="flex border-b border-primary/20 pb-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              className="bg-transparent border-none focus:outline-none p-0 font-sans text-base w-full placeholder:opacity-30"
              placeholder="your@email.com"
              type="email"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="hover:opacity-50 transition-opacity"
              aria-label="Subscribe"
            >
              <ArrowRight className="w-5 h-5 text-primary" strokeWidth={1.5} />
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="px-6 md:px-16 py-6 md:py-8 max-w-[1440px] mx-auto border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4 opacity-30 font-sans text-[9px] font-semibold tracking-widest uppercase">
        <span>© 2024 CarpetByYRC. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-8 md:gap-12">
          <span>AARHUS, DENMARK</span>
          <span>INTERNATIONAL SHIPPING</span>
        </div>
      </div>
    </footer>
  );
}
