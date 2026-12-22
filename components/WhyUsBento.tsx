"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Quote,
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
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {"// THE KINETIX INDIA STANDARD"}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tighter text-foreground">
            Engineered Beyond Standard Drops.
          </h2>
        </div>
        <Link
          href="/why-us"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted hover:text-accent transition-colors"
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
          className="glass-card standards-card relative isolate overflow-hidden rounded-2xl p-6 sm:p-8 lg:col-span-2 flex flex-col justify-between min-h-[240px]"
        >
          {/* Subtle logistics radar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-10 h-64 w-64 flex items-center justify-center"
          >
            <span className="absolute h-24 w-24 rounded-full border border-accent/30" />
            <span className="absolute h-44 w-44 rounded-full border border-accent/15" />
            <span className="absolute h-64 w-64 rounded-full border border-accent/15" />
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 border border-accent/30 text-accent">
              <MapPin className="h-5 w-5" />
            </div>
          </div>

          <div className="relative z-10 max-w-lg">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/5 px-3 py-1 text-[11px] font-semibold text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              PAN-INDIA LOGISTICS NETWORK
            </span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground">
              48-Hour Dispatch Across India
            </h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Tracked Pan-India Express Delivery in{" "}
              <span className="text-foreground font-semibold">
                2–5 business days
              </span>{" "}
              across Indian metros &amp; Tier-1/Tier-2 cities. Orders over{" "}
              <span className="text-foreground font-semibold">
                ₹1,999
              </span>{" "}
              ship free.
            </p>
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap gap-2 text-xs text-muted">
            <span className="rounded-lg border border-line bg-surface/80 px-3 py-2">
              Metros <strong className="ml-1 text-foreground">2–3 days</strong>
            </span>
            <span className="rounded-lg border border-line bg-surface/80 px-3 py-2">
              Tier-1 / Tier-2 <strong className="ml-1 text-foreground">3–5 days</strong>
            </span>
            <span className="rounded-lg border border-line bg-surface/80 px-3 py-2">
              <strong className="text-foreground">UPI · Card · COD</strong>
            </span>
          </div>
        </motion.div>

        {/* Card 2: QC & 7-Day Indian Replacement (1 col) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="glass-card standards-card relative isolate overflow-hidden rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 border border-accent/30 text-accent">
              <PackageCheck className="h-6 w-6" />
            </div>
            <span className="flex items-center gap-1 rounded-full border border-line bg-accent/5 px-2.5 py-1 text-[10px] font-semibold text-accent">
              <Award className="h-3 w-3" />
              QC VERIFIED
            </span>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-bold tracking-tight text-foreground">
              7-Day Easy Replacement
            </h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Every unit passes a 14-point hardware check at our Bengaluru &amp;
              Delhi NCR hubs before dispatch. Zero-hassle doorstep pickup if
              anything feels off.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-muted border-t border-line pt-4">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface/80 px-3 py-2"><ShieldCheck className="h-4 w-4 text-accent" /> <strong className="text-foreground">1-year warranty</strong></span>
            <span className="rounded-lg border border-line bg-surface/80 px-3 py-2"><strong className="text-foreground">14-point QC</strong></span>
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
              className="glass-card review-card relative overflow-hidden rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-accent">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <Quote aria-hidden="true" className="h-7 w-7 fill-accent/10 text-accent/40" />
                </div>
                <blockquote className="mt-3 text-sm text-foreground leading-relaxed">
                  {rev.quote}
                </blockquote>
                <div className="mt-4 inline-flex max-w-full items-center gap-1.5 rounded-lg border border-accent/20 bg-accent/5 px-2.5 py-1.5 text-[11px] font-medium text-muted">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" />
                  <span><span className="text-accent">Verified item</span> · {rev.item}</span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs">
                <span className="font-semibold text-foreground">
                  {rev.handle}
                </span>
                <span className="text-muted">{rev.city}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
