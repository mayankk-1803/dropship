"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowUpDown, SearchX } from "lucide-react";
import {
  CATEGORIES,
  Category,
  PRODUCTS,
  SortOption,
} from "@/data/products";
import { useStore } from "@/components/StoreProvider";
import { Hero } from "@/components/Hero";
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

  const reduceMotion = useReducedMotion();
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
        onQuickView={(p) => setQuickViewProduct(p)}
      />

      {/* Interactive Product Catalog */}
      <section
        id="drops"
        className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {"// CURATED COLLECTION"}
            </p>
            <div className="mt-2 flex items-baseline gap-3">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-foreground">
                Drop 04 Essentials
              </h2>
              <span className="font-mono text-xs text-muted tabular-nums">
                ({filteredProducts.length} of {PRODUCTS.length})
              </span>
            </div>
          </div>

          {/* Controls: Category layoutId Tabs + Sort */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Sliding Category Tabs */}
            <LayoutGroup id="catalog-categories">
              <div role="group" aria-label="Product categories" className="flex flex-wrap items-center gap-1 rounded-2xl sm:rounded-full border border-line bg-surface-muted p-1">
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`relative rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? "text-white font-semibold"
                          : "text-muted hover:text-accent"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="activeCategoryPill"
                          initial={false}
                          transition={reduceMotion ? { duration: 0 } : {
                            type: "spring",
                            stiffness: 400,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-full bg-accent shadow-[0_3px_12px_#FF1F8E30]"
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>

            {/* Sort Select */}
            <div className="relative flex items-center">
              <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-muted" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="appearance-none rounded-full border border-line bg-surface-muted py-2 pl-8 pr-8 text-xs sm:text-sm font-medium text-foreground focus:border-accent focus:outline-none cursor-pointer"
              >
                <option value="featured" className="bg-surface">
                  Featured
                </option>
                <option value="price-asc" className="bg-surface">
                  Price: Low to High
                </option>
                <option value="rating-desc" className="bg-surface">
                  Top Rated
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Search Banner */}
        {searchQuery.trim() && (
          <div className="mt-5 flex items-center justify-between rounded-2xl border border-line bg-surface-muted px-4 py-2.5 text-xs text-muted">
            <span>
              Filtering by{" "}
              <span className="font-mono font-semibold text-foreground">
                &ldquo;{searchQuery}&rdquo;
              </span>{" "}
              — {filteredProducts.length} match
              {filteredProducts.length === 1 ? "" : "es"}
            </span>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="font-mono text-muted hover:text-accent underline underline-offset-4 cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="glass-card mt-10 flex flex-col items-center justify-center rounded-3xl py-16 text-center px-4">
            <SearchX className="h-10 w-10 text-muted" />
            <h3 className="mt-4 text-lg font-semibold text-foreground">
              No drops match &ldquo;{searchQuery}&rdquo;
            </h3>
            <p className="mt-1 text-sm text-muted">
              Try clearing your search or switching categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All Drops");
              }}
              className="mt-5 rounded-full bg-accent text-white px-5 py-2 text-xs font-semibold hover:opacity-90 cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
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
