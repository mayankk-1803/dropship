"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpDown, SearchX } from "lucide-react";
import {
  CATEGORIES,
  Category,
  PRODUCTS,
  SortOption,
} from "@/data/products";
import { useStore } from "@/components/StoreProvider";
import { Hero } from "@/components/Hero";
import { VelocityMarquee } from "@/components/VelocityMarquee";
import { ProductCard } from "@/components/ProductCard";
import { WhyUsBento } from "@/components/WhyUsBento";

export default function StorefrontPage() {
  const {
    searchQuery,
    setSearchQuery,
    addToCart,
    setQuickViewProduct,
    justAddedId,
  } = useStore();

  const [selectedCategory, setSelectedCategory] =
    useState<Category>("All Drops");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === "All Drops" || p.category === selectedCategory;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "rating-desc") return b.rating - a.rating;
      return a.featuredOrder - b.featuredOrder;
    });
  }, [selectedCategory, sortBy, searchQuery]);

  return (
    <main>
      <Hero
        heroProduct={PRODUCTS[0]}
        onQuickAdd={(p) => addToCart(p)}
        onQuickView={(p) => setQuickViewProduct(p)}
        justAddedId={justAddedId}
      />

      <VelocityMarquee />

      {/* Interactive Product Catalog */}
      <section
        id="drops"
        className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              // CURATED COLLECTION
            </p>
            <div className="mt-2 flex items-baseline gap-3">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-zinc-950 dark:text-white">
                Drop 04 Essentials
              </h2>
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                ({filteredProducts.length} of {PRODUCTS.length})
              </span>
            </div>
          </div>

          {/* Controls: Category layoutId Tabs + Sort */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Sliding Category Tabs */}
            <div className="flex flex-wrap items-center gap-1 rounded-2xl sm:rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#141414] p-1">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? "text-white dark:text-zinc-950 font-semibold"
                        : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeCategoryPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-zinc-950 dark:bg-white"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            {/* Sort Select */}
            <div className="relative flex items-center">
              <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="appearance-none rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#141414] py-2 pl-8 pr-8 text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-200 focus:border-zinc-500 focus:outline-none cursor-pointer"
              >
                <option value="featured" className="bg-white dark:bg-[#0a0a0a]">
                  Featured
                </option>
                <option value="price-asc" className="bg-white dark:bg-[#0a0a0a]">
                  Price: Low to High
                </option>
                <option value="rating-desc" className="bg-white dark:bg-[#0a0a0a]">
                  Top Rated
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Search Banner */}
        {searchQuery.trim() && (
          <div className="mt-5 flex items-center justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#141414] px-4 py-2.5 text-xs text-zinc-700 dark:text-zinc-300">
            <span>
              Filtering by{" "}
              <span className="font-mono font-semibold text-zinc-950 dark:text-white">
                &ldquo;{searchQuery}&rdquo;
              </span>{" "}
              — {filteredProducts.length} match
              {filteredProducts.length === 1 ? "" : "es"}
            </span>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="font-mono text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white underline underline-offset-4 cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="glass-card mt-10 flex flex-col items-center justify-center rounded-3xl py-16 text-center px-4">
            <SearchX className="h-10 w-10 text-zinc-400 dark:text-zinc-500" />
            <h3 className="mt-4 text-lg font-semibold text-zinc-950 dark:text-white">
              No drops match &ldquo;{searchQuery}&rdquo;
            </h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Try clearing your search or switching categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All Drops");
              }}
              className="mt-5 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-5 py-2 text-xs font-semibold hover:opacity-90 cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={idx}
                  justAdded={justAddedId === product.id}
                  onAddToBag={(p) => addToCart(p)}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      <WhyUsBento />
    </main>
  );
}
