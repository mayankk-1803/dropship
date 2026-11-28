"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Flame,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { Product, formatINR } from "@/data/products";
import { MagneticButton, TiltCard } from "./MotionPrimitives";

interface HeroProps {
  heroProduct: Product;
  onQuickAdd: (product: Product) => void;
  onQuickView: (product: Product) => void;
  justAddedId: string | null;
}

export function Hero({
  heroProduct,
  onQuickAdd,
  onQuickView,
  justAddedId,
}: HeroProps) {
  const isAdded = justAddedId === heroProduct.id;
  const discountPct = Math.round(
    ((heroProduct.originalPrice - heroProduct.price) /
      heroProduct.originalPrice) *
      100
  );

  return (
    <section className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Staggered Kinetic Typography */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.09 },
            },
          }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          {/* Editorial Social Proof Pill */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#141414] px-3.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200"
          >
            <Flame className="h-3.5 w-3.5 text-zinc-950 dark:text-white" />
            <span>4,200+ shipped across India this week</span>
            <span className="h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-600" />
            <span className="font-mono text-zinc-500 dark:text-zinc-400">
              DROP 04
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 22 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tighter leading-[1.02] text-zinc-950 dark:text-white"
          >
            Elevate Your{" "}
            <span className="bg-gradient-to-r from-zinc-950 via-zinc-600 to-zinc-400 dark:from-white dark:via-zinc-300 dark:to-zinc-500 bg-clip-text text-transparent animate-text-shimmer">
              Monochrome Setup
            </span>
            .
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mt-5 max-w-xl text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed"
          >
            Curated architectural desk tech, glare-free ambient lighting, and
            aerospace-grade everyday carry. Dispatched in 48 hours from Indian
            hubs with UPI, Card &amp; COD.
          </motion.p>

          {/* Dual Magnetic CTAs */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a href="#drops">
              <MagneticButton
                variant="primary"
                className="px-7 py-3.5 text-sm sm:text-base"
              >
                Shop The Drop
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
            </a>

            <MagneticButton
              variant="secondary"
              onClick={() => onQuickView(heroProduct)}
              className="px-6 py-3.5 text-sm sm:text-base"
            >
              <Sparkles className="h-4 w-4" />
              Inspect Flagship
            </MagneticButton>
          </motion.div>

          {/* Live Trust Metrics */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mt-10 grid grid-cols-3 gap-4 sm:gap-8 border-t border-zinc-200 dark:border-zinc-800 pt-6 w-full max-w-lg"
          >
            <div>
              <div className="flex items-center gap-1 text-lg sm:text-xl font-bold text-zinc-950 dark:text-white tabular-nums">
                4.9
                <Star className="h-4 w-4 fill-current" />
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                15,000+ Reviews
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-lg sm:text-xl font-bold text-zinc-950 dark:text-white tabular-nums">
                <Truck className="h-4 w-4" />
                2–5d
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Pan-India Express
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-lg sm:text-xl font-bold text-zinc-950 dark:text-white tabular-nums">
                <ShieldCheck className="h-4 w-4" />
                7-Day
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Easy Replacement
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive 3D Floating Hero Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative"
        >
          <TiltCard
            tiltIntensity={8}
            glareColor="rgba(161, 161, 170, 0.14)"
            className="rounded-3xl"
          >
            <div className="glass-card relative overflow-hidden rounded-3xl p-4 sm:p-5 shadow-xl dark:shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
              {/* Top Badges */}
              <div className="absolute top-7 left-7 z-30 flex items-center gap-2">
                <span className="rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                  Flagship
                </span>
                <span className="rounded-full border border-zinc-300 dark:border-zinc-700 bg-white/90 dark:bg-[#0a0a0a]/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-900 dark:text-zinc-200 tabular-nums">
                  -{discountPct}%
                </span>
              </div>

              {/* Live Viewing Pulse Badge */}
              <div className="absolute top-7 right-7 z-30 flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white/90 dark:bg-[#0a0a0a]/85 px-3 py-1 text-[11px] font-medium text-zinc-900 dark:text-zinc-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zinc-950 dark:bg-white opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-zinc-950 dark:bg-white" />
                </span>
                <span className="tabular-nums">24 viewing now</span>
              </div>

              {/* Product Image */}
              <div
                onClick={() => onQuickView(heroProduct)}
                className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-900 cursor-pointer group"
              >
                <img
                  src={heroProduct.image}
                  alt={heroProduct.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 dark:from-[#0a0a0a] via-transparent to-transparent opacity-60 dark:opacity-75" />
              </div>

              {/* Bottom Info & Instant Quick Add */}
              <div className="mt-4 flex items-end justify-between gap-4 px-1">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    {heroProduct.category}
                  </p>
                  <h2 className="mt-0.5 text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                    {heroProduct.name}
                  </h2>
                  <div className="mt-1.5 flex items-baseline gap-2.5">
                    <span className="text-2xl font-bold text-zinc-950 dark:text-white tabular-nums">
                      {formatINR(heroProduct.price)}
                    </span>
                    <span className="text-sm text-zinc-400 dark:text-zinc-500 line-through tabular-nums">
                      {formatINR(heroProduct.originalPrice)}
                    </span>
                  </div>
                </div>

                <MagneticButton
                  variant="primary"
                  onClick={() => onQuickAdd(heroProduct)}
                  className="px-5 py-2.5 text-xs sm:text-sm shrink-0"
                >
                  {isAdded ? (
                    <>
                      <Check className="h-4 w-4" />
                      Added
                    </>
                  ) : (
                    "Quick Add"
                  )}
                </MagneticButton>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
