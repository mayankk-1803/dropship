"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  PackageCheck,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { MagneticButton } from "@/components/MotionPrimitives";

const STANDARDS = [
  {
    num: "01",
    title: "14-POINT HARDWARE & FINISH QC",
    icon: PackageCheck,
    summary:
      "Every unit is unboxed, powered, and inspected at our Indian fulfillment hubs before it ever reaches a courier.",
    points: [
      "CNC tolerance, anodization, and matte coating inspection",
      "Switch actuation, dimming curve, and Qi2 coil thermal testing",
      "BIS-compliant Indian power adapters & braided USB-C cables",
    ],
  },
  {
    num: "02",
    title: "PAN-INDIA EXPRESS TIMELINES",
    icon: Truck,
    summary:
      "48-hour dispatch from Bengaluru and Delhi NCR hubs with real-time tracking across 19,000+ Indian PIN codes.",
    points: [
      "Metros (Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune): 2–3 business days",
      "Tier-1 & Tier-2 Cities: 3–5 business days via air-express partners",
      "Free Express Shipping on orders over ₹1,999; UPI, Card & COD supported",
    ],
  },
  {
    num: "03",
    title: "7-DAY EASY INDIAN REPLACEMENT",
    icon: ShieldCheck,
    summary:
      "Zero international return headaches. If a drop arrives damaged or doesn't fit your setup, we pick it up from your doorstep.",
    points: [
      "7-day no-questions doorstep pickup across serviceable PIN codes",
      "Instant replacement dispatch or full UPI/source refund within 48 hours",
      "1-year Indian replacement warranty on all electronics & lighting",
    ],
  },
];

const VERIFIED_REVIEWS = [
  {
    name: "Arjun Nair",
    city: "Bengaluru • 560038",
    product: "Aether Architectural Desk Lamp",
    quote:
      "Ordered on Tuesday night via UPI, arrived Thursday afternoon. Zero screen glare and the weighted base doesn't budge.",
  },
  {
    name: "Priya Deshmukh",
    city: "Mumbai • 400050",
    product: "Kinetix 75% CNC Keyboard",
    quote:
      "Finally a curated Indian store stocking proper CNC aluminum boards without waiting 4 weeks for customs.",
  },
  {
    name: "Rohan Malhotra",
    city: "Gurugram • 122002",
    product: "Monolith 3-in-1 Qi2 Dock",
    quote:
      "The zinc base is heavy enough for one-hand MagSafe detach. Packaging felt like flagship hardware.",
  },
];

export default function WhyUsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="border-b border-zinc-200 dark:border-zinc-800 pb-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          // KINETIX INDIA STANDARDS
        </p>
        <h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tighter text-zinc-950 dark:text-white uppercase">
          Why Us.
        </h1>
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Built to solve the biggest frustration in Indian desk &amp; lifestyle
          hardware: slow international shipping, zero quality checks, and
          impossible returns.
        </p>
      </motion.div>

      <div className="mt-12 space-y-6">
        {STANDARDS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.section
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card grid grid-cols-1 gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800 pb-5 lg:pb-0 lg:pr-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-3xl font-bold text-zinc-400 dark:text-zinc-500">
                    {item.num}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0a0a0a] text-zinc-950 dark:text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <h2 className="mt-6 text-xl font-bold tracking-tight text-zinc-950 dark:text-white uppercase">
                  {item.title}
                </h2>
              </div>

              <div className="lg:col-span-8 flex flex-col justify-between">
                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {item.summary}
                </p>
                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 border-t border-zinc-200 dark:border-zinc-800 pt-5">
                  {item.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-950 dark:text-white" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.section>
          );
        })}
      </div>

      <section className="mt-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white uppercase">
            Verified Indian Buyers
          </h2>
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            4.9 / 5.0 AVG RATING
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {VERIFIED_REVIEWS.map((rev) => (
            <div
              key={rev.name}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-0.5 text-zinc-950 dark:text-white">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-zinc-200 dark:border-zinc-800 pt-3">
                <p className="text-xs font-semibold text-zinc-950 dark:text-white">
                  {rev.name}
                </p>
                <p className="font-mono text-[11px] text-zinc-500 mt-0.5">
                  {rev.city} • {rev.product}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-14 flex justify-center">
        <Link href="/#drops">
          <MagneticButton variant="primary" className="px-7 py-3.5 text-sm">
            Explore Drop 04
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </Link>
      </div>
    </main>
  );
}
