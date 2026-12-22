"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Star } from "lucide-react";
import { PRODUCTS, Product, formatINR } from "@/data/products";

const showcase = [
  { product: PRODUCTS[0], label: "Aether Desk Lamp", rotation: -6 },
  { product: PRODUCTS[1], label: "Kinetix 75% Keyboard", rotation: 0 },
  { product: PRODUCTS[4], label: "Monolith Qi2 Dock", rotation: 6 },
];

export function Hero({ onQuickView }: { onQuickView: (product: Product) => void }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-stage relative isolate overflow-hidden px-4 pt-12 text-white sm:px-8 sm:pt-20">
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1 pr-3 text-xs font-medium text-[#A8B3CF] sm:text-sm"
        >
          <span className="rounded-full bg-[#FF1F8E] px-2.5 py-1 text-[10px] font-bold tracking-wide text-white">NEW</span>
          Use DROP20 for 20% off
        </motion.div>

        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="mx-auto mt-6 max-w-4xl text-[clamp(2.65rem,6.6vw,5.75rem)] font-bold leading-[0.99] tracking-[-0.065em]"
        >
          Precision crafted for the{" "}
          <em className="font-serif font-normal tracking-[-0.055em] text-[#FF1F8E]">modern</em>{" "}
          desk.
        </motion.h1>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.17 }}
          className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#A8B3CF] sm:text-lg"
        >
          Thoughtfully curated desk tech, ambient lighting and everyday essentials,
          engineered to elevate your workspace.
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-4"
        >
          <a href="#drops" className="inline-flex items-center gap-2.5 rounded-full bg-[#FF1F8E] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_#FF1F8E35] transition hover:bg-[#E60073] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            Explore Collection <ArrowRight className="h-4 w-4" />
          </a>
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <div className="flex gap-0.5 text-[#FF1F8E]" aria-label="5 stars">
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="text-xs font-medium text-[#A8B3CF]">4.9 from 2,400+ reviews</span>
          </div>
        </motion.div>
      </div>

      <div className="hero-collage relative mx-auto mt-12 flex max-w-[880px] items-end justify-center sm:mt-16">
        {showcase.map(({ product, label, rotation }, index) => {
          const focal = index === 1;
          const discount = Math.round((1 - product.price / product.originalPrice) * 100);

          return (
            <motion.div
              key={product.id}
              initial={reduceMotion ? false : { opacity: 0, y: 45, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: rotation }}
              whileHover={reduceMotion ? undefined : { y: -12, rotate: 0, zIndex: 4 }}
              transition={{ type: "spring", stiffness: 240, damping: 25, delay: 0.1 + index * 0.08 }}
              className={`hero-product relative shrink-0 origin-bottom ${focal ? "hero-product-main z-20" : "hero-product-side z-10"}`}
            >
              <button
                type="button"
                onClick={() => onQuickView(product)}
                aria-label={`Quick view ${product.name}`}
                className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-[#344261] bg-[#101935] p-1.5 text-left shadow-[0_18px_50px_#0005] transition-colors hover:border-[#FF1F8E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF1F8E] sm:rounded-[22px] sm:p-2.5"
              >
                <div className={`relative overflow-hidden rounded-lg bg-[#1F2B4D] sm:rounded-2xl ${focal ? "aspect-[1.28]" : "aspect-square"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  {focal && (
                    <span className="absolute left-2 top-2 rounded-full bg-[#FF1F8E] px-2 py-1 text-[9px] font-bold text-white sm:left-3 sm:top-3 sm:px-3 sm:text-xs">-{discount}% OFF</span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-1 px-1 py-2 sm:px-2 sm:py-3">
                  <div className="min-w-0">
                    <span className="block text-[10px] font-semibold leading-tight sm:text-sm md:text-base">{label}</span>
                    <span className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[10px] font-semibold sm:text-sm">
                      {formatINR(product.price)}
                      {focal && <span className="text-[9px] font-normal text-[#A8B3CF] line-through sm:text-xs">{formatINR(product.originalPrice)}</span>}
                    </span>
                  </div>
                  <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-[#FF1F8E] sm:block" />
                </div>
              </button>
              {index === 0 && (
                <div className="pointer-events-none absolute -left-2 top-[22%] z-30 flex rotate-6 items-center gap-1 rounded-full border border-[#FF1F8E]/70 bg-[#101935] px-2 py-1.5 text-[8px] font-semibold text-white shadow-lg sm:-left-5 sm:gap-2 sm:px-3 sm:py-2 sm:text-xs">
                  <CheckCircle2 className="h-3 w-3 shrink-0 text-[#FF1F8E] sm:h-4 sm:w-4" />
                  Just purchased
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
