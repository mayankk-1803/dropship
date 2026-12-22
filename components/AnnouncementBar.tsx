"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { PROMO_CODE } from "@/data/products";
import { VelocityMarquee } from "./VelocityMarquee";

export function AnnouncementBar() {
  const [secondsLeft, setSecondsLeft] = useState(9859);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 9859));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const countdown = [
    Math.floor(secondsLeft / 3600),
    Math.floor((secondsLeft % 3600) / 60),
    secondsLeft % 60,
  ].map((value) => String(value).padStart(2, "0")).join(":");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative z-50 flex h-9 w-full items-center overflow-hidden bg-accent text-white">
      <VelocityMarquee countdown={countdown} />
      <div className="relative flex h-full shrink-0 items-center gap-2 border-l border-white/25 bg-accent px-3 sm:px-5">
        <span className="hidden text-[11px] font-semibold sm:inline">20% off</span>
        <button
          type="button"
          onClick={handleCopy}
          title="Copy promo code"
          aria-label={copied ? "Promo code copied" : `Copy promo code ${PROMO_CODE}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/40 px-2.5 py-0.5 font-mono text-[11px] font-bold transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
        >
          {PROMO_CODE}
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
        </button>
      </div>
    </div>
  );
}
