"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";

interface Article {
  id: string;
  category: "DESIGN" | "CRAFT" | "LIVING";
  date: string;
  title: string;
  excerpt: string;
  image: string;
  aspect: string; // for masonry styling simulation
}

const ARTICLES: Article[] = [
  {
    id: "art-1",
    category: "LIVING",
    date: "OCTOBER 14, 2024",
    title: "The Poetics of Empty Space",
    excerpt: "Exploring the philosophical foundations of Nordic minimalism and why we must allow our interiors room to breathe.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB36tD4NddoZgKvHvuBhv8uMWMS8zFgfhZdcQfRf_AAIsO8huhPryc67syZemmXmiXLeF_hq4tAaov7WgYlr0NLohH2dYBzokoZidkiARCjHiBAgrYGcpl35hV3IqwVtOMxOF8rwp_6pT0zIOj70JbVrmedisRVrQbEZZetP4ViE78Di22wFHEZYgmcy3wdoBty-d-H2CdO0nsMTcaL52qCWgpaKmd7PAwbC0rcTXoa-qc0IBSJgfD9Z_2mhj9BnQ3AnameALOGhEs",
    aspect: "aspect-[16/10]",
  },
  {
    id: "art-2",
    category: "CRAFT",
    date: "SEPTEMBER 28, 2024",
    title: "Weaving Permanence: The Long Thread",
    excerpt: "How a return to traditional weaving techniques is defining the next decade of sustainable luxury design.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0-SO_odEsYK-FfDpuV5Fju095fa8_r0sBjddrEjB1XzkdZIz9oBjsosV5BXop06qKMsULEovj7GoSaThSgG8ev8dZX0ma0M7IuE-Y2oz6MY5vzQwiqQnr91uJBVISl30Llozb8UEoMOSVvPAal0Pj7ATgBhfZLwsFhWY82rlSKv6-VMICb_nSjCFHDVWUnpOeKueq44D8yzomu7y3l3eG4PYBxv8JB9hodds_WfPxC8j9sfi1IrfgXVjLw1CkNHQJR0gGxpvDvDA",
    aspect: "aspect-[3/4]",
  },
  {
    id: "art-3",
    category: "DESIGN",
    date: "AUGUST 12, 2024",
    title: "Architectural Silence",
    excerpt: "Interpreting the geometry of the modern home as a sanctuary from the digital noise of the outside world.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhcCzk5NQPzIgeMZ9ofiJZySmtaP5nxnvdjZYkykGTzRxvEkEhlRSTSy-pnWUDtW_sLXLp1EJiu0GVDfKlQt0fNfsS2bp0VagGaUMlDdHOnudiS7aJS_ckh5g95vVICMnW9JYImOyGKR_mvt9biTw8MXmJGlF2iRXaRLMONyzTeaiPfUw_OvlLbIcE84iD6quLRxms2_7-QXyDFtQMx0j-P3dVy0i_rDcJTLkU1CTqi3w-C-lTsatzLY_DhvQcBAh_75KPZrRR2_E",
    aspect: "aspect-[16/11]",
  },
  {
    id: "art-4",
    category: "CRAFT",
    date: "JULY 05, 2024",
    title: "The Loop: A Tactile Study",
    excerpt: "A deep dive into the beauty of raw wool fibers and the engineering behind our signature loom textures.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtAuKvC_xC_Vc-APgMorLGNn4uRt_kt553IoTDEsVD143Fs0GvZfD9nD-bJ_Jn3Y79Cdrk6nOgN1Q8pPDiOCMSNOGtcfsizsHFvWVOATBeGh44Q6FjygHRElG2YSZaQeuTN-i-l4COkFUjVwSgwRdaYznb-T16BLDZ2Ery_0_EGvzMRDSXi9e4DZ5cJqTPwgwBtE8FBl-kB80Qrvpfkhufg7RLbuNuECe3yyTqxalKS-AeBD1tNsFjkn-97uMK6GFugL8XN6Wey7Q",
    aspect: "aspect-[4/5]",
  },
];

export default function JournalPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const filteredArticles = useMemo(() => {
    return ARTICLES.filter((art) => {
      const matchesCategory = selectedFilter === "ALL" || art.category === selectedFilter;
      const matchesSearch =
        art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedFilter, searchQuery]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => setIsSubscribed(false), 5000);
  };

  return (
    <div className="pt-32 md:pt-40 pb-20 bg-surface text-primary">
      {/* Header */}
      <header className="px-6 md:px-16 max-w-[1440px] mx-auto mb-16 md:mb-20 text-center md:text-left">
        <h1 className="font-serif text-5xl md:text-[64px] tracking-tight mb-6 leading-none">
          Archive Notes
        </h1>
        <p className="font-sans text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed opacity-80">
          A curated repository of thoughts on materiality, the quiet rhythms of Nordic domesticity, and the enduring craft of textile weaving.
        </p>
      </header>

      {/* Filters & Search */}
      <section className="px-6 md:px-16 max-w-[1440px] mx-auto mb-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-outline-variant/30 pb-6">
          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2.5 w-full md:w-auto">
            {["ALL", "DESIGN", "CRAFT", "LIVING"].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-5 py-2.5 rounded-sm font-sans text-[10px] font-bold tracking-widest uppercase transition-all ${
                  selectedFilter === filter
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-primary"
                }`}
              >
                {filter === "ALL" ? "All Articles" : filter}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80 flex items-center border-b border-outline-variant py-1.5">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search the archive..."
              className="w-full bg-transparent border-none focus:outline-none focus:ring-0 p-0 font-sans text-sm tracking-wider uppercase placeholder:text-on-surface-variant/40"
            />
            <Search className="w-4 h-4 text-on-surface-variant/50 absolute right-0" />
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-16 max-w-[1440px] mx-auto min-h-[300px]">
        {filteredArticles.length === 0 ? (
          <div className="text-center py-20 bg-surface-container-low rounded-sm border border-outline-variant/30 px-6">
            <p className="font-sans text-base text-on-surface-variant">No notes found matching your criteria.</p>
          </div>
        ) : (
          <motion.div
            layout
            className="columns-1 md:columns-2 gap-8 [column-fill:_balance] box-border"
          >
            <AnimatePresence mode="popLayout">
              {filteredArticles.map((art) => (
                <motion.article
                  key={art.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="break-inside-avoid mb-8 bg-surface p-4 border border-outline-variant/20 hover:border-outline-variant/60 transition-colors duration-300 group cursor-pointer block"
                >
                  <div className={`overflow-hidden rounded-sm mb-6 ${art.aspect} relative bg-surface-container-low`}>
                    <Image
                      alt={art.title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700"
                      src={art.image}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-sans text-[9px] font-bold tracking-widest text-on-surface-variant border border-outline-variant/40 px-2 py-0.5 uppercase">
                      {art.category}
                    </span>
                    <span className="font-sans text-[9px] font-semibold tracking-widest text-on-surface-variant/55 uppercase">
                      {art.date}
                    </span>
                  </div>
                  <h2 className="font-serif text-xl md:text-2xl text-primary mb-3 leading-snug group-hover:text-primary/70 transition-colors">
                    {art.title}
                  </h2>
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed opacity-80">
                    {art.excerpt}
                  </p>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      {/* Newsletter */}
      <section className="mt-32 md:mt-40 bg-surface-container py-24 md:py-32 px-6 md:px-16">
        <div className="max-w-3xl mx-auto text-center">
          <span className="font-sans text-[10px] font-semibold tracking-[0.3em] text-primary mb-4 block">
            STAY INFORMED
          </span>
          <h2 className="font-serif text-3xl md:text-[40px] leading-tight mb-6 text-primary">
            Join the Inner Circle
          </h2>
          <p className="font-sans text-base text-on-surface-variant mb-10 max-w-xl mx-auto opacity-80 leading-relaxed">
            Receive monthly dispatches on craft, architecture, and exclusive early access to our limited archive collections.
          </p>

          <AnimatePresence mode="wait">
            {isSubscribed ? (
              <motion.div
                key="subbed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-4 bg-secondary-container text-on-secondary-container text-xs font-sans tracking-widest uppercase font-semibold border border-secondary/20 max-w-md mx-auto"
              >
                Thank you for joining. Welcome to the Atelier.
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-4 items-stretch max-w-xl mx-auto"
              >
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  className="flex-1 bg-surface border-none border-b border-outline-variant focus:border-primary focus:ring-0 px-6 py-4 font-sans text-sm uppercase tracking-wider placeholder:text-on-surface-variant/30 text-primary"
                />
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-10 py-4 font-sans text-[10px] font-bold tracking-widest hover:opacity-90 transition-opacity uppercase"
                >
                  Subscribe
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
