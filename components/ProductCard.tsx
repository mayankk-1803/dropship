"use client";

import React, { forwardRef } from "react";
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

export const ProductCard = forwardRef<HTMLDivElement, ProductCardProps>(
  function ProductCard({ product, index, justAdded, onAddToBag, onQuickView }, ref) {
    const discountPct = Math.round(
      ((product.originalPrice - product.price) / product.originalPrice) * 100
    );
    const badge = product.badge || (discountPct > 0 ? `-${discountPct}%` : null);

    return (
      <motion.div
        ref={ref}
        layout
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 26,
          delay: Math.min(index * 0.04, 0.18),
        }}
        className="h-full min-w-0"
      >
        <TiltCard
          tiltIntensity={4}
          glareColor="rgba(255, 31, 142, 0.08)"
          className="rounded-2xl"
        >
          <article className="glass-card group flex h-full min-w-0 flex-col rounded-2xl p-2.5 transition-colors hover:border-accent/60">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-muted">
              <button
                type="button"
                aria-label={`Quick view ${product.name}`}
                onClick={() => onQuickView(product)}
                className="relative block h-full w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                {badge && (
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">{badge}</span>
                )}
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 flex translate-y-1 items-center gap-1.5 rounded-full border border-line bg-surface/95 px-3 py-1.5 text-xs font-semibold text-foreground opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <Eye className="h-3.5 w-3.5" />
                  Quick View
                </span>
              </button>
            </div>

            <div className="flex flex-1 flex-col px-1 pb-1 pt-3">
              <div className="flex items-center justify-between gap-2 text-[11px] text-muted">
                <span className="truncate font-medium">{product.category}</span>
                <span className="flex shrink-0 items-center gap-1 font-medium tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-current text-accent" />
                  {product.rating}
                </span>
              </div>

              <h3 className="mt-1.5 min-w-0 text-[15px] font-semibold leading-snug tracking-tight text-foreground">
                <button type="button" onClick={() => onQuickView(product)} className="text-left transition-colors hover:text-accent">
                  {product.name}
                </button>
              </h3>
              <p className="mt-1 truncate text-xs leading-relaxed text-muted" title={product.tagline}>
                {product.tagline}
              </p>

              <div className="mt-auto pt-3">
                <p className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {product.stockLeft} left in stock
                </p>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5">
                  <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                    <span className="text-base font-bold text-foreground tabular-nums">{formatINR(product.price)}</span>
                    <span className="text-[11px] text-muted line-through tabular-nums">{formatINR(product.originalPrice)}</span>
                  </div>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => onAddToBag(product)}
                    aria-label={justAdded ? `Added ${product.name} to bag` : `Add ${product.name} to bag`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {justAdded ? (
                      <><Check className="h-3.5 w-3.5" /> Added</>
                    ) : (
                      <><Plus className="h-3.5 w-3.5" /> Bag</>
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
);
