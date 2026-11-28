"use client";

import React from "react";
import { ShieldCheck, Sparkles, Star, Truck, Zap } from "lucide-react";

const TOP_ITEMS = [
  { text: "PAN-INDIA EXPRESS DELIVERY", icon: Truck },
  { text: "4.9★ RATED BY 15,000+ INDIAN BUYERS", icon: Star },
  { text: "7-DAY EASY REPLACEMENT", icon: ShieldCheck },
  { text: "UPI • CARD • CASH ON DELIVERY", icon: Sparkles },
  { text: "LIMITED DROP 04", icon: Zap },
];

const BOTTOM_ITEMS = [
  "CNC-MACHINED ALUMINUM",
  "ZERO-GLARE OPTICS",
  "48-HOUR INDIAN HUB DISPATCH",
  "FREE SHIPPING OVER ₹1,999",
  "USE CODE DROP20 FOR 20% OFF",
];

export function VelocityMarquee() {
  return (
    <section className="marquee-container relative my-4 overflow-hidden border-y border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-[#141414]/60 py-4 select-none transition-colors">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#fafafa] dark:from-[#0a0a0a] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#fafafa] dark:from-[#0a0a0a] to-transparent"
      />

      <div className="animate-marquee-left mb-2.5">
        {[...TOP_ITEMS, ...TOP_ITEMS, ...TOP_ITEMS, ...TOP_ITEMS].map(
          (item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`top-${idx}`}
                className="flex items-center gap-3 px-6 text-xs sm:text-sm font-semibold tracking-widest text-zinc-900 dark:text-zinc-200 uppercase"
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{item.text}</span>
                <span className="ml-4 text-zinc-300 dark:text-zinc-700">•</span>
              </div>
            );
          }
        )}
      </div>

      <div className="animate-marquee-right">
        {[...BOTTOM_ITEMS, ...BOTTOM_ITEMS, ...BOTTOM_ITEMS, ...BOTTOM_ITEMS].map(
          (label, idx) => (
            <div
              key={`bot-${idx}`}
              className="flex items-center gap-4 px-6 font-mono text-[11px] sm:text-xs tracking-[0.2em] text-zinc-500 uppercase"
            >
              <span>{label}</span>
              <span className="text-zinc-300 dark:text-zinc-700">//</span>
            </div>
          )
        )}
      </div>
    </section>
  );
}
