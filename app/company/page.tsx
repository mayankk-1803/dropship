"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building2, Clock, Mail, MapPin, Phone, Truck } from "lucide-react";

const TIMELINE = [
  {
    year: "2024 Q2",
    event: "Founded in Indiranagar, Bengaluru",
    detail: "Launched Drop 01 with 400 units of CNC desk accessories.",
  },
  {
    year: "2025 Q1",
    event: "Delhi NCR Fulfillment Hub Live",
    detail:
      "Cut North India delivery times to 48–72 hours across Tier-1 & Tier-2 cities.",
  },
  {
    year: "2026 Q4",
    event: "15,000+ Verified Indian Setups",
    detail:
      "Expanded to 19,000+ serviceable PIN codes with UPI, Card & COD.",
  },
];

export default function CompanyPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="border-b border-line pb-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          // OPERATIONS &amp; SUPPORT
        </p>
        <h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tighter text-foreground uppercase">
          Company.
        </h1>
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-muted leading-relaxed">
          Kinetix Labs India Pvt. Ltd. operates direct-to-creator sourcing,
          local quality-control hubs, and Pan-India express fulfillment.
        </p>
      </motion.div>

      <div className="mt-12 space-y-6">
        {/* 01 Overview & Sourcing */}
        <section className="glass-card grid grid-cols-1 gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-line pb-5 lg:pb-0 lg:pr-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-3xl font-bold text-muted">
                01
              </span>
              <Building2 className="h-5 w-5 text-foreground" />
            </div>
            <h2 className="mt-6 text-xl font-bold tracking-tight text-foreground uppercase">
              INDIAN FULFILLMENT &amp; SOURCING
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-muted">
                <MapPin className="h-3.5 w-3.5 text-foreground" />
                South Hub — Bengaluru
              </div>
              <p className="mt-2 text-sm text-foreground font-medium">
                100 Feet Road, Indiranagar, Bengaluru 560038
              </p>
              <p className="mt-1 text-xs text-muted">
                Handles South &amp; West India express air dispatch + hardware
                QC.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-muted">
                <Truck className="h-3.5 w-3.5 text-foreground" />
                North Hub — Delhi NCR
              </div>
              <p className="mt-2 text-sm text-foreground font-medium">
                Udyog Vihar Phase IV, Gurugram 122015
              </p>
              <p className="mt-1 text-xs text-muted">
                Handles North &amp; East India orders with 2–5 day delivery SLA.
              </p>
            </div>
          </div>
        </section>

        {/* 02 Brand Timeline */}
        <section className="glass-card grid grid-cols-1 gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-line pb-5 lg:pb-0 lg:pr-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-3xl font-bold text-muted">
                02
              </span>
              <Clock className="h-5 w-5 text-foreground" />
            </div>
            <h2 className="mt-6 text-xl font-bold tracking-tight text-foreground uppercase">
              BRAND TIMELINE
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {TIMELINE.map((item) => (
              <div
                key={item.year}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border border-line bg-surface p-4"
              >
                <div>
                  <span className="font-mono text-xs text-muted">
                    {item.year}
                  </span>
                  <h3 className="text-sm font-semibold text-foreground mt-0.5">
                    {item.event}
                  </h3>
                </div>
                <p className="text-xs text-muted sm:max-w-xs sm:text-right">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 03 Indian Customer Support */}
        <section className="glass-card grid grid-cols-1 gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-line pb-5 lg:pb-0 lg:pr-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-3xl font-bold text-muted">
                03
              </span>
              <Mail className="h-5 w-5 text-foreground" />
            </div>
            <h2 className="mt-6 text-xl font-bold tracking-tight text-foreground uppercase">
              INDIA CUSTOMER SUPPORT
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-line bg-surface p-4">
              <p className="font-mono text-[11px] text-muted uppercase">
                Support Email
              </p>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                support@kinetix.in
              </p>
              <p className="mt-1 text-xs text-muted">
                Replies within 4 business hours
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-4">
              <p className="font-mono text-[11px] text-muted uppercase flex items-center gap-1">
                <Phone className="h-3 w-3" /> Concierge Desk
              </p>
              <p className="mt-1.5 text-sm font-semibold text-foreground tabular-nums">
                +91 80 4123 8890
              </p>
              <p className="mt-1 text-xs text-muted">
                Bengaluru &amp; Delhi NCR Support
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-4">
              <p className="font-mono text-[11px] text-muted uppercase">
                Operating Hours
              </p>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                Mon – Sat, 10 AM – 7 PM IST
              </p>
              <p className="mt-1 text-xs text-muted">
                7-Day Replacement Desk
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
