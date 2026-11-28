"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FileText, Lock, RefreshCw, Truck } from "lucide-react";

const POLICY_SECTIONS = [
  {
    num: "01",
    title: "PAN-INDIA SHIPPING POLICY",
    icon: Truck,
    items: [
      "All orders placed before 2:00 PM IST are dispatched within 48 business hours from our Bengaluru or Delhi NCR fulfillment hubs.",
      "Express Metro Delivery (Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, Chennai): 2–3 business days. Rest of India (Tier-1/Tier-2): 3–5 business days.",
      "Orders of ₹1,999 or above qualify for Free Pan-India Express Shipping. Orders below ₹1,999 carry a flat ₹99 express shipping fee.",
      "Cash on Delivery (COD) and UPI are available across 19,000+ serviceable Indian PIN codes.",
    ],
  },
  {
    num: "02",
    title: "7-DAY REPLACEMENT & UNBOXING VIDEO POLICY",
    icon: RefreshCw,
    items: [
      "Every hardware drop is covered by a 7-day easy replacement window from the date of delivery for transit damage, manufacturing defects, or DOA units.",
      "For transit damage or missing accessory claims, a continuous 360-degree unboxing video from package seal opening is required to expedite instant pickup.",
      "Reverse pickup is arranged at no extra cost across serviceable PIN codes. Replacements ship within 24 hours of pickup scan.",
      "Prepaid UPI/Card refunds (where applicable) are processed back to the original payment source within 3–5 business days.",
    ],
  },
  {
    num: "03",
    title: "PRIVACY POLICY",
    icon: Lock,
    items: [
      "We collect only essential fulfillment details (name, delivery address, PIN code, phone number, and email) required to dispatch your order and send BlueDart/Delhivery tracking updates.",
      "Kinetix India does not sell, rent, or share customer contact data with third-party marketing brokers.",
      "Cart state and theme preferences are stored locally in your browser via localStorage.",
    ],
  },
  {
    num: "04",
    title: "TERMS OF SERVICE & GST INVOICING",
    icon: FileText,
    items: [
      "All listed product prices in INR (₹) are inclusive of applicable Indian GST.",
      "A digital GST-compliant tax invoice is generated and emailed upon dispatch for every order.",
      "1-year Indian replacement warranty applies to internal electronics and LED drivers against manufacturing defects (excludes physical impact or liquid damage).",
    ],
  },
];

export default function PoliciesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="border-b border-zinc-200 dark:border-zinc-800 pb-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          // TRANSPARENT INDIA D2C TERMS
        </p>
        <h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tighter text-zinc-950 dark:text-white uppercase">
          Shipping, Returns &amp; Policies.
        </h1>
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Clear, jargon-free policies governing Pan-India express shipping,
          7-day doorstep replacements, GST invoicing, and buyer privacy.
        </p>
      </motion.div>

      <div className="mt-12 space-y-6">
        {POLICY_SECTIONS.map((section, idx) => {
          const Icon = section.icon;
          return (
            <motion.section
              key={section.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="glass-card grid grid-cols-1 gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800 pb-5 lg:pb-0 lg:pr-6 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-3xl font-bold text-zinc-400 dark:text-zinc-500">
                    {section.num}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0a0a0a] text-zinc-950 dark:text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <h2 className="mt-6 text-xl font-bold tracking-tight text-zinc-950 dark:text-white uppercase">
                  {section.title}
                </h2>
              </div>

              <ul className="lg:col-span-8 space-y-3">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0a0a0a] p-4 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.section>
          );
        })}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#141414] p-6 sm:p-8">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
            Have an active order?
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Check live Bengaluru / Delhi NCR dispatch status anytime.
          </p>
        </div>
        <Link
          href="/track-order"
          className="rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-6 py-3 text-xs sm:text-sm font-semibold hover:opacity-90 transition"
        >
          Track Order →
        </Link>
      </div>
    </main>
  );
}
