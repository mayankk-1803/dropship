"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD, formatINR } from "@/data/products";

interface MobileCartBarProps {
  totalCount: number;
  subtotal: number;
  isCartOpen: boolean;
  onOpenCart: () => void;
}

export function MobileCartBar({
  totalCount,
  subtotal,
  isCartOpen,
  onOpenCart,
}: MobileCartBarProps) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const unlocked = subtotal >= FREE_SHIPPING_THRESHOLD;

  return (
    <AnimatePresence>
      {totalCount > 0 && !isCartOpen && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="fixed bottom-3 left-3 right-3 z-40 md:hidden"
        >
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-950 text-white dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-950 px-4 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.35)]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 dark:bg-zinc-950/10">
                <ShoppingBag className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-semibold tabular-nums">
                  <span>
                    {totalCount} {totalCount === 1 ? "item" : "items"}
                  </span>
                  <span className="opacity-40">•</span>
                  <span className="font-mono text-sm">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="truncate text-[11px] opacity-75">
                  {unlocked
                    ? "Free Shipping Unlocked"
                    : `Add ${formatINR(remaining)} for Free Shipping`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white px-4 py-2 text-xs font-semibold transition active:scale-95 cursor-pointer"
            >
              View Bag
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
