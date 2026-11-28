"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Star,
} from "lucide-react";

const REVIEWS = [
  {
    handle: "@arjun.desk",
    city: "Bengaluru",
    item: "Aether Architectural Desk Lamp",
    quote:
      "Delivered to Indiranagar in 48 hours. Zero screen glare and the weighted matte base feels like solid architectural hardware.",
  },
  {
    handle: "@priya.builds",
    city: "Mumbai",
    item: "Kinetix 75% CNC Keyboard",
    quote:
      "Paid via UPI and got it in 2 days. The anodized aluminum weight and creamy acoustics easily rival custom boards twice the price.",
  },
  {
    handle: "@rohan_edc",
    city: "Delhi NCR",
    item: "MagLock Carbon EDC Wallet",
    quote:
      "Fits Indian notes cleanly without folding twice, and the quick-eject trigger is ridiculously crisp.",
  },
];

export function WhyUsBento() {
  return (
    <section
      id="why-us"
      className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24"
    >
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            // THE KINETIX INDIA STANDARD
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tighter text-zinc-950 dark:text-white">
            Engineered Beyond Standard Drops.
          </h2>
        </div>
        <Link
          href="/why-us"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white transition-colors"
        >
          Read Full Standards
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 3-Column Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Card 1: Pan-India Express Radar Dispatch (2 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-2 flex flex-col justify-between min-h-[240px]"
        >
          {/* Monochrome Radar Pulse */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-10 h-64 w-64 flex items-center justify-center"
          >
            <span className="absolute h-24 w-24 rounded-full border border-zinc-400/40 dark:border-white/25 animate-ping" />
            <span className="absolute h-44 w-44 rounded-full border border-zinc-300 dark:border-zinc-700" />
            <span className="absolute h-64 w-64 rounded-full border border-zinc-200 dark:border-zinc-800" />
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-600 text-zinc-950 dark:text-white">
              <MapPin className="h-5 w-5" />
            </div>
          </div>

          <div className="relative z-10 max-w-lg">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0a0a0a] px-3 py-1 font-mono text-[11px] text-zinc-800 dark:text-zinc-200">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-950 dark:bg-white animate-pulse" />
              PAN-INDIA LOGISTICS NETWORK
            </span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              48-Hour Dispatch Across India
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Tracked Pan-India Express Delivery in{" "}
              <span className="text-zinc-950 dark:text-zinc-100 font-semibold">
                2–5 business days
              </span>{" "}
              across Indian metros &amp; Tier-1/Tier-2 cities. Orders over{" "}
              <span className="text-zinc-950 dark:text-white font-semibold">
                ₹1,999
              </span>{" "}
              ship free.
            </p>
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap gap-3 text-xs font-mono text-zinc-700 dark:text-zinc-300">
            <span className="rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#0a0a0a] px-3 py-1.5">
              Metros: 2–3 Days
            </span>
            <span className="rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#0a0a0a] px-3 py-1.5">
              Tier-1 / Tier-2: 3–5 Days
            </span>
            <span className="rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#0a0a0a] px-3 py-1.5">
              UPI / Card / COD
            </span>
          </div>
        </motion.div>

        {/* Card 2: QC & 7-Day Indian Replacement (1 col) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white dark:bg-[#0a0a0a] border border-zinc-300 dark:border-zinc-700 text-zinc-950 dark:text-white">
              <PackageCheck className="h-6 w-6" />
            </div>
            <span className="flex items-center gap-1 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0a0a0a] px-2.5 py-1 font-mono text-[10px] text-zinc-800 dark:text-zinc-200">
              <Award className="h-3 w-3" />
              QC VERIFIED
            </span>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              7-Day Easy Replacement
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Every unit passes a 14-point hardware check at our Bengaluru &amp;
              Delhi NCR hubs before dispatch. Zero-hassle doorstep pickup if
              anything feels off.
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300 border-t border-zinc-200 dark:border-zinc-800 pt-4">
            <ShieldCheck className="h-4 w-4 text-zinc-950 dark:text-white" />
            <span>1-Year Indian Replacement Warranty</span>
          </div>
        </motion.div>

        {/* Card 3: Verified Indian Buyer Reviews */}
        <div
          id="reviews"
          className="lg:col-span-3 grid grid-cols-1 gap-5 md:grid-cols-3 pt-2"
        >
          {REVIEWS.map((rev, idx) => (
            <motion.div
              key={rev.handle}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-zinc-950 dark:text-white">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    VERIFIED INDIA BUYER
                  </span>
                </div>
                <p className="mt-3 text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800 pt-3 text-xs">
                <span className="font-semibold text-zinc-950 dark:text-white">
                  {rev.handle}
                </span>
                <span className="text-zinc-500">{rev.city}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
