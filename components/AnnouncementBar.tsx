"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, Flame } from "lucide-react";
import { PROMO_CODE } from "@/data/products";

export function AnnouncementBar() {
  const [secondsLeft, setSecondsLeft] = useState(9859);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 9859));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(
    2,
    "0"
  );
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROMO_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative z-50 border-b border-zinc-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-[#0a0a0a] transition-colors">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-4 py-2 text-xs sm:text-[13px]">
        <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
          <Flame className="h-3.5 w-3.5 text-zinc-950 dark:text-white" />
          <span className="font-medium tracking-tight uppercase text-[11px]">
            Drop 04 Ends In
          </span>
          <span className="font-mono font-semibold text-white bg-zinc-950 dark:text-zinc-950 dark:bg-zinc-100 tabular-nums tracking-wider px-2 py-0.5 rounded">
            {hours}h : {minutes}m : {seconds}s
          </span>
        </div>

        <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700">
          |
        </span>

        <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
          <span>Pan-India Express • Use</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-0.5 font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-100 transition hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer"
            title="Copy promo code"
          >
            {PROMO_CODE}
            {copied ? (
              <Check className="h-3 w-3" />
            ) : (
              <Copy className="h-3 w-3 opacity-60" />
            )}
          </button>
          <span>for 20% off</span>
        </div>
      </div>
    </div>
  );
}
