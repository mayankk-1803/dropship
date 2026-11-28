"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Package,
  Search,
  Truck,
} from "lucide-react";
import { MagneticButton } from "@/components/MotionPrimitives";

const DEMO_ORDER_ID = "#IN-48291";

const TIMELINE_STEPS = [
  {
    num: "01",
    title: "Order Confirmed",
    detail: "Payment verified & order logged in Kinetix India OMS.",
    time: "Day 0 • 10:14 AM IST",
    completed: true,
  },
  {
    num: "02",
    title: "14-Point QC & Packed at Bengaluru / NCR Hub",
    detail: "Hardware & finish inspected, BIS adapter sealed, airway bill generated.",
    time: "Day 0 • 04:40 PM IST",
    completed: true,
  },
  {
    num: "03",
    title: "In Transit via BlueDart / Delhivery Air",
    detail: "Departed regional linehaul facility toward destination city hub.",
    time: "Day 1 • 06:20 AM IST",
    completed: true,
  },
  {
    num: "04",
    title: "Out for Delivery",
    detail: "Courier assigned. Expect doorstep delivery today between 11 AM – 7 PM.",
    time: "Estimated Today",
    completed: false,
  },
];

export default function TrackOrderPage() {
  const [orderInput, setOrderInput] = useState("");
  const [lastSavedOrder, setLastSavedOrder] = useState<string | null>(null);
  const [trackedOrder, setTrackedOrder] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("kinetix-last-order");
      if (saved) {
        setLastSavedOrder(saved);
        setOrderInput(saved);
        setTrackedOrder(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = orderInput.trim().toUpperCase();
    if (!cleaned || cleaned.length < 5) {
      setError("Enter a valid Order ID (e.g. #IN-48291).");
      return;
    }
    setError("");
    const normalized = cleaned.startsWith("#") ? cleaned : `#${cleaned}`;
    setTrackedOrder(normalized);
  };

  const handleUseId = (id: string) => {
    setOrderInput(id);
    setError("");
    setTrackedOrder(id);
  };

  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="border-b border-zinc-200 dark:border-zinc-800 pb-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          // PAN-INDIA SHIPMENT STATUS
        </p>
        <h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tighter text-zinc-950 dark:text-white uppercase">
          Track Order.
        </h1>
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Enter your Kinetix India Order ID to view live 4-stage dispatch and
          courier milestones across Bengaluru, Delhi NCR, and 19,000+ PIN codes.
        </p>
      </motion.div>

      {/* Search Box */}
      <section className="mt-10 glass-card rounded-3xl p-6 sm:p-8">
        <form
          onSubmit={handleTrack}
          className="flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={orderInput}
              onChange={(e) => {
                setOrderInput(e.target.value);
                setError("");
              }}
              placeholder="Enter Order ID (e.g. #IN-48291)"
              className="w-full rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0a0a0a] py-3 pl-11 pr-4 font-mono text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none uppercase"
            />
          </div>
          <MagneticButton
            type="submit"
            variant="primary"
            className="px-7 py-3 text-sm"
          >
            Track Shipment
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </form>

        {error && (
          <p className="mt-3 font-mono text-xs text-zinc-600 dark:text-zinc-400">
            {error}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
          <span>Try:</span>
          <button
            type="button"
            onClick={() => handleUseId(DEMO_ORDER_ID)}
            className="rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0a0a0a] px-3 py-1 font-mono text-zinc-950 dark:text-zinc-200 hover:border-zinc-500 cursor-pointer"
          >
            {DEMO_ORDER_ID}
          </button>
          {lastSavedOrder && lastSavedOrder !== DEMO_ORDER_ID && (
            <button
              type="button"
              onClick={() => handleUseId(lastSavedOrder)}
              className="rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0a0a0a] px-3 py-1 font-mono text-zinc-950 dark:text-zinc-200 hover:border-zinc-500 cursor-pointer"
            >
              Recent: {lastSavedOrder}
            </button>
          )}
        </div>
      </section>

      {/* 4-Step Monochrome Shipment Timeline */}
      {trackedOrder && (
        <motion.section
          key={trackedOrder}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-8 glass-card rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
                <Package className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase text-zinc-500">
                  Tracking Reference
                </p>
                <h2 className="font-mono text-lg font-bold text-zinc-950 dark:text-white">
                  {trackedOrder}
                </h2>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0a0a0a] px-3.5 py-1 font-mono text-xs text-zinc-900 dark:text-zinc-200">
              <Truck className="h-3.5 w-3.5" />
              IN TRANSIT • PAN-INDIA AIR
            </span>
          </div>

          <div className="mt-6 space-y-4">
            {TIMELINE_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08 }}
                className="flex items-start gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0a0a0a] p-4"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                    step.completed
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                      : "border border-zinc-300 dark:border-zinc-700 text-zinc-500"
                  }`}
                >
                  {step.completed ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    step.num
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {step.num} — {step.title}
                    </h3>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {step.time}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    {step.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      <div className="mt-10 text-center text-xs text-zinc-500">
        Need help with your shipment?{" "}
        <Link
          href="/company"
          className="text-zinc-950 dark:text-white underline underline-offset-4"
        >
          Contact Bengaluru / NCR Support
        </Link>
      </div>
    </main>
  );
}
