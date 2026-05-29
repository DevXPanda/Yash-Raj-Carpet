"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Truck,
  Heart,
  FolderHeart,
  Settings,
  LogOut,
  ArrowRight,
} from "lucide-react";

const SIDEBAR_ITEMS = [
  { label: "Overview", icon: LayoutDashboard, id: "overview" },
  { label: "My Orders", icon: Truck, id: "orders" },
  { label: "Saved Designs", icon: Heart, id: "saved" },
  { label: "My Archive", icon: FolderHeart, id: "archive" },
  { label: "Settings", icon: Settings, id: "settings" },
];

const RECOMMENDED_PRODUCTS = [
  {
    name: "Oatmeal Serenity",
    price: 2140,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpHcaHMWUd09IkKk7eKs5gFwAG_2OJceAi2gHmdXx3jIAj4i_0fq9bo4jLeWTp-A0g3X0RiEvIBbAmnKIfHQKvxWPNAuHkPTqaVvaAFBAmu8RyeO2jlBASLda0XBY-dNdFKh6m1R6LNcQeGjGiqp3ulARCT4FGPJ-y6qYSjCTUds9GGUH_14hKfW2OJV6jfGu7Eesj68S5sO9SSqqKz5NYHN63dB9ZaKhVNVFoE8T4ava_VhrQVJO0Lo2y-3q-ljAV528rtTLBy40",
    slug: "heritage-no-01",
  },
  {
    name: "Obsidian Loop",
    price: 3400,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBVRpIHqNxGY7vDVwhbw-X-Ox4TVZ7WNkr-1l3QVUZepe0otGRAx0vXEOj7OJmRDSMTm0td6Z3eYgCjBIlc5qIpp_cTRtDEeLBCX5iuVC2jVDiZZa53FkYoDZSB5Iwj3o-_X1sg5yOrKdkAdvo8RO-q9ylSChIsnOnvEY8aZJiV_SVDJbYQ6XpwV4zPxsAYuEOWGSrpLdK3Hexpdwld3VOS3Y5yQV_BH76blp5GVxJ7OdMUACILqtxDZi70H-C7yPzVRuz3DevAkI4",
    slug: "midnight-loom",
  },
  {
    name: "Arctic Moss",
    price: 1890,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1uBfjuHSkNlxi00f3O6GiwM5dwPSRNmwxieUQ60F9KRVYhtLQxb3aKGyrMEAEtvGYkcCJRKogsuORAMxpN4gtyTp5rlxucbqJ4alNIMJNYEwZEdZRO-9Pr_TKVoD2B7tMiifBNulozfdXdv8uhx0mh6kMPdWdxY7Z7OcIbhIZx7_hB899k00jNsMhbzv9YlCXkXjcJxKnV2K1Vm5dEozr1tEdW1-K6dIykvHM5ySWvME-jfJyvpd5Ci1E8osGS4TAhaUnIxxycBQ",
    slug: "linear-pure",
  },
];

export default function CustomerDashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="pt-24 min-h-screen bg-surface flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-72 bg-surface border-b md:border-b-0 md:border-r border-outline-variant/30 px-6 py-10 flex flex-col justify-between">
        <div className="space-y-8">
          <div>
            <p className="font-sans text-[10px] font-semibold text-on-surface-variant/60 tracking-[0.25em] uppercase mb-1">
              Member Dashboard
            </p>
            <h2 className="font-serif text-lg font-medium text-primary">Soren Larsen</h2>
          </div>
          <nav className="flex flex-row md:flex-col gap-1 md:gap-4 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-none">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-3 px-4 py-3 text-xs tracking-wider uppercase font-semibold transition-all shrink-0 rounded-sm ${
                    isActive
                      ? "text-primary bg-surface-container-low border-b-2 md:border-b-0 md:border-l-2 border-primary"
                      : "text-on-surface-variant/70 hover:text-primary hover:bg-surface-container-low/50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
        <div className="pt-8 border-t border-outline-variant/20 hidden md:block">
          <Link
            href="/account"
            className="flex items-center gap-3 px-4 py-3 text-xs tracking-wider uppercase font-semibold text-on-surface-variant/70 hover:text-primary transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 px-6 md:px-12 py-10 md:py-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Greeting */}
          <header className="mb-12">
            <h1 className="font-serif text-3xl md:text-[40px] leading-tight text-primary mb-2">
              Welcome back, Soren
            </h1>
            <p className="font-sans text-base text-on-surface-variant opacity-80">
              Your bespoke collection and recent orders are curated below.
            </p>
          </header>

          {/* Overview Tab Content */}
          {activeTab === "overview" && (
            <div className="space-y-12">
              {/* Order and Stats Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Active Order Card */}
                <div className="lg:col-span-2 bg-surface-container-low p-8 rounded-sm border border-outline-variant/30 shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <p className="font-sans text-[10px] font-semibold text-on-surface-variant/60 tracking-[0.2em] uppercase mb-1">
                        Active Commission
                      </p>
                      <h2 className="font-serif text-xl md:text-2xl text-primary font-semibold">#NL-88290</h2>
                    </div>
                    <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-sans text-[9px] tracking-widest uppercase font-bold rounded-full">
                      Weaving
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6 items-center">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-surface-container-high rounded-sm overflow-hidden relative border border-outline-variant/20">
                      <Image
                        className="object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlF_BHSDBBCbJL1_zja6Y_a7LZJug-eNSEzTGDbgM6sP9h9rCGZF4loQzezVldxYJarw-uo5yGRd86xHdKo4_2SXIN0lseIiVj2Dbc2QpF2AsMc78PSdy9EhPuLEgEkbeRpQ4IqBz7jzKreJGRZwutGJe00XRhVeyCdwsVKMGfO29oIgFfwnk6flPhfHLiHCI-gaGcsDcN9CBIg7qGlfA6AfwCvddrl20jYHjs5RGF9sPxfeN8mUrI5yWKcQ0by4R-_A9JR0EO-xY"
                        alt="Active Loom Detail"
                        fill
                        sizes="128px"
                      />
                    </div>
                    <div className="flex-1 w-full space-y-4">
                      <div className="flex justify-between text-[10px] font-semibold tracking-wider uppercase text-on-surface-variant/60">
                        <span>Concept Design</span>
                        <span>Est. Delivery</span>
                      </div>
                      <div className="flex justify-between font-sans text-sm text-primary">
                        <span className="font-semibold">The Fjord Weave (Custom)</span>
                        <span>Nov 12, 2024</span>
                      </div>

                      {/* Progress Steps */}
                      <div className="pt-2">
                        <div className="h-1 w-full bg-surface-container-high rounded-full relative">
                          <div className="absolute top-0 left-0 h-full w-[65%] bg-primary rounded-full" />
                        </div>
                        <div className="flex justify-between mt-3 font-sans text-[9px] tracking-widest text-on-surface-variant/60 uppercase font-semibold">
                          <span>Placed</span>
                          <span className="text-primary font-bold">Weaving</span>
                          <span>Shipped</span>
                          <span>Delivered</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick metrics */}
                <div className="space-y-6 flex flex-col justify-between">
                  <div className="bg-surface-container-low p-6 rounded-sm border border-outline-variant/30 shadow-sm flex-1 flex flex-col justify-center">
                    <p className="font-sans text-[10px] font-semibold text-on-surface-variant/60 tracking-[0.25em] uppercase mb-2">
                      Saved Designs
                    </p>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-serif text-3xl md:text-4xl text-primary font-semibold">04</span>
                      <Link href="/custom-rug" className="text-on-surface-variant hover:text-primary transition-colors">
                        <ArrowRight className="w-5 h-5" />
                      </Link>
                    </div>
                    <p className="text-on-surface-variant/70 text-xs">Custom palette explorations</p>
                  </div>
                  <div className="bg-surface-container-low p-6 rounded-sm border border-outline-variant/30 shadow-sm flex-1 flex flex-col justify-center mt-6 lg:mt-0">
                    <p className="font-sans text-[10px] font-semibold text-on-surface-variant/60 tracking-[0.25em] uppercase mb-2">
                      Archive Items
                    </p>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-serif text-3xl md:text-4xl text-primary font-semibold">12</span>
                      <Link href="/collections" className="text-on-surface-variant hover:text-primary transition-colors">
                        <ArrowRight className="w-5 h-5" />
                      </Link>
                    </div>
                    <p className="text-on-surface-variant/70 text-xs">Awaiting future curations</p>
                  </div>
                </div>
              </div>

              {/* Recommended Section */}
              <section className="pt-8">
                <div className="flex justify-between items-end mb-8 border-b border-outline-variant/30 pb-4">
                  <div>
                    <p className="font-sans text-[10px] font-semibold text-on-surface-variant/60 tracking-[0.2em] uppercase mb-1">
                      Curated Works
                    </p>
                    <h3 className="font-serif text-2xl text-primary">Recommended for You</h3>
                  </div>
                  <Link
                    className="font-sans text-[10px] font-semibold tracking-widest uppercase border-b border-primary pb-1 hover:opacity-70 transition-opacity text-primary"
                    href="/collections"
                  >
                    View Atelier
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {RECOMMENDED_PRODUCTS.map((prod) => (
                    <Link
                      key={prod.name}
                      href={`/products/${prod.slug}`}
                      className="group cursor-pointer block"
                    >
                      <div className="aspect-[4/5] bg-surface-container-high rounded-sm overflow-hidden mb-4 relative">
                        <Image
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          src={prod.image}
                          alt={prod.name}
                          width={400}
                          height={500}
                        />
                      </div>
                      <h4 className="font-serif text-lg text-primary mb-1 group-hover:underline">
                        {prod.name}
                      </h4>
                      <p className="font-sans text-sm text-on-surface-variant">
                        €{prod.price.toLocaleString()}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* Simple Fallback for other tabs */}
          {activeTab !== "overview" && (
            <div className="py-20 text-center bg-surface-container-low rounded-sm border border-outline-variant/30 px-6">
              <p className="font-sans text-base text-on-surface-variant mb-4">
                This section is currently being archived in our studio index.
              </p>
              <button
                onClick={() => setActiveTab("overview")}
                className="bg-primary text-on-primary font-sans text-[10px] font-semibold px-6 py-3 uppercase tracking-wider hover:opacity-90"
              >
                Return to Overview
              </button>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
