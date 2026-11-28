"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Eye, Plus, Star } from "lucide-react";
import { Product, formatINR } from "@/data/products";
import { TiltCard } from "./MotionPrimitives";

interface ProductCardProps {
  product: Product;
  index: number;
  justAdded: boolean;
  onAddToBag: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export function ProductCard({
  product,
  index,
  justAdded,
  onAddToBag,
  onQuickView,
}: ProductCardProps) {
  const discountPct = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );
  const stockPct = Math.max(
    12,
    Math.min(100, Math.round((product.stockLeft / product.maxStock) * 100))
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        type: "spring",
        stiffness: 240,
        damping: 24,
        delay: Math.min(index * 0.05, 0.25),
      }}
      className="h-full"
    >
      <TiltCard
        tiltIntensity={6}
        glareColor="rgba(161, 161, 170, 0.12)"
        className="rounded-2xl"
      >
        <article className="glass-card group flex h-full flex-col overflow-hidden rounded-2xl p-3.5 transition-colors hover:border-zinc-400 dark:hover:border-zinc-600">
          {/* Image Container */}
          <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-xl bg-zinc-200 dark:bg-zinc-900">
            <img
              src={product.image}
              alt={product.name}
              onClick={() => onQuickView(product)}
              className="h-full w-full cursor-pointer object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 dark:from-black/70 via-transparent to-transparent" />

            {/* Top Badges */}
            <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
              <span className="rounded-full border border-zinc-300 dark:border-zinc-700 bg-white/90 dark:bg-[#0a0a0a]/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-zinc-900 dark:text-zinc-200 tabular-nums">
                -{discountPct}%
              </span>
              {product.badge && (
                <span className="rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Quick View Floating Pill */}
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="absolute bottom-2.5 right-2.5 z-30 flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white/90 dark:bg-[#0a0a0a]/90 px-3 py-1.5 text-xs font-medium text-zinc-950 dark:text-zinc-100 opacity-100 sm:opacity-0 sm:translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-zinc-950 hover:text-white dark:hover:bg-white dark:hover:text-zinc-950 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              Quick View
            </button>
          </div>

          {/* Content */}
          <div className="mt-3.5 flex flex-1 flex-col justify-between px-0.5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  {product.category}
                </span>
                <div className="flex items-center gap-1 text-xs text-zinc-700 dark:text-zinc-300 tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span className="font-medium">{product.rating}</span>
                  <span className="text-zinc-400 dark:text-zinc-500">
                    ({product.reviewsCount})
                  </span>
                </div>
              </div>

              <h3
                onClick={() => onQuickView(product)}
                className="mt-1.5 cursor-pointer text-base font-semibold tracking-tight text-zinc-950 dark:text-white transition-colors group-hover:opacity-75"
              >
                {product.name}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {product.tagline}
              </p>
            </div>

            <div className="mt-4">
              {/* Low Stock Progress Bar */}
              <div className="mb-3">
                <div className="mb-1 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-zinc-700 dark:text-zinc-300 tabular-nums">
                    Only {product.stockLeft} left in stock
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    FAST MOVING
                  </span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${stockPct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="h-full rounded-full bg-zinc-950 dark:bg-zinc-200"
                  />
                </div>
              </div>

              {/* Price + Add to Bag Morph Button */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-zinc-950 dark:text-white tabular-nums">
                    {formatINR(product.price)}
                  </span>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500 line-through tabular-nums">
                    {formatINR(product.originalPrice)}
                  </span>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.93 }}
                  onClick={() => onAddToBag(product)}
                  className={`relative z-30 flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    justAdded
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 scale-[1.03]"
                      : "bg-white text-zinc-950 border border-zinc-300 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-700 dark:hover:bg-white dark:hover:text-zinc-950 dark:hover:border-white"
                  }`}
                >
                  {justAdded ? (
                    <motion.span
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="inline-flex items-center gap-1"
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      Added
                    </motion.span>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" />
                      Add to Bag
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.div>
  );
}
