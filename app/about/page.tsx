"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Layers, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/MotionPrimitives";

const PILLARS = [
  {
    num: "01",
    title: "OUR STORY",
    icon: Compass,
    body: "Kinetix began in Bengaluru with a simple observation: Indian creators, engineers, and minimalists were stuck choosing between overpriced imported desk gear or flimsy marketplace knockoffs. We set out to curate small-batch, architectural hardware and stock it locally for 48-hour dispatch.",
  },
  {
    num: "02",
    title: "CURATION PHILOSOPHY",
    icon: Layers,
    body: "We don't list 500 random gadgets. Every drop is capped at 8 tightly edited essentials—tested for material honesty (CNC aluminum, 3K carbon fiber, Merino wool felt) and daily tactile satisfaction.",
  },
  {
    num: "03",
    title: "MONOCHROME DESIGN ETHOS",
    icon: Sparkles,
    body: "Great workspace tools should quiet visual noise, not add to it. No loud RGB plastics or disposable shells—only matte coal, brushed graphite, and clean off-white forms engineered for Indian homes and studios.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="border-b border-zinc-200 dark:border-zinc-800 pb-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          // BRAND MANIFESTO
        </p>
        <h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tighter text-zinc-950 dark:text-white uppercase">
          About Us.
        </h1>
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Minimalist workspace hardware and everyday carry, curated specifically
          for India&apos;s builders, designers, and late-night thinkers.
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PILLARS.map((pillar, idx) => {
          const Icon = pillar.icon;
          return (
            <motion.article
              key={pillar.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-5">
                  <span className="font-mono text-3xl font-bold text-zinc-400 dark:text-zinc-500">
                    {pillar.num}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0a0a0a] text-zinc-950 dark:text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <h2 className="mt-6 text-xl font-bold tracking-tight text-zinc-950 dark:text-white uppercase">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {pillar.body}
                </p>
              </div>

              <div className="mt-8 border-t border-zinc-200 dark:border-zinc-800 pt-4 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                KINETIX INDIA // DROP 04
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#141414] p-6 sm:p-8">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Ready to refine your desk?
          </h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Free Pan-India Express Shipping on orders above ₹1,999.
          </p>
        </div>
        <Link href="/#drops">
          <MagneticButton variant="primary" className="px-6 py-3 text-sm">
            Shop Drop 04
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </Link>
      </div>
    </main>
  );
}
