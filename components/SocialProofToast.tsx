"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { SOCIAL_PROOF_EVENTS } from "@/data/products";

export function SocialProofToast() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    const initialTimer = setTimeout(() => {
      setVisible(true);
    }, 3500);

    const cycleInterval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % SOCIAL_PROOF_EVENTS.length);
        setVisible(true);
      }, 600);
    }, 9000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(cycleInterval);
    };
  }, [dismissed]);

  if (dismissed) return null;

  const event = SOCIAL_PROOF_EVENTS[index];

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-xs sm:max-w-sm pointer-events-none">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="pointer-events-auto glass-card toast-accent flex items-center gap-3 rounded-2xl p-3 pr-8 shadow-xl dark:shadow-[0_16px_48px_rgba(0,0,0,0.85)]"
          >
            <img
              src={event.image}
              alt={event.productName}
              className="h-11 w-11 shrink-0 rounded-xl object-cover bg-surface-muted"
            />
            <div className="min-w-0">
              <p className="text-xs text-muted leading-snug">
                <span className="font-semibold text-foreground">
                  {event.buyer}
                </span>{" "}
                in{" "}
                <span className="text-foreground font-medium">
                  {event.city}
                </span>{" "}
                just ordered{" "}
                <span className="font-semibold text-foreground">
                  {event.productName}
                </span>
              </p>
              <div className="mt-1 flex items-center gap-1.5 font-mono text-[10px] text-muted">
                <CheckCircle2 className="h-3 w-3 text-accent" />
                <span>Verified India Order • {event.timeAgo}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Close notification"
              className="absolute top-2.5 right-2.5 text-muted hover:text-accent cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
