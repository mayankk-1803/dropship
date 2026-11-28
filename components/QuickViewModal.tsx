"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Truck,
  X,
} from "lucide-react";
import { Product, ProductVariant, formatINR } from "@/data/products";
import { MagneticButton } from "./MotionPrimitives";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (
    product: Product,
    variant: ProductVariant,
    quantity: number
  ) => void;
}

const METRO_PIN_PREFIXES = [
  "110",
  "400",
  "560",
  "600",
  "700",
  "500",
  "411",
  "201",
  "122",
];

export function QuickViewModal({
  product,
  onClose,
  onAddToBag,
}: QuickViewModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    null
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const [pinInput, setPinInput] = useState("");
  const [pinStatus, setPinStatus] = useState<{
    type: "metro" | "standard" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0]);
      setQuantity(1);
      setAddedFeedback(false);
      setPinStatus(null);
    }
  }, [product]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleConfirmAdd = () => {
    if (!product || !selectedVariant) return;
    onAddToBag(product, selectedVariant, quantity);
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      onClose();
    }, 550);
  };

  const handleCheckPin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pinInput.trim();
    if (!/^[1-8]\d{5}$/.test(cleaned)) {
      setPinStatus({
        type: "error",
        message: "Please enter a valid 6-digit Indian PIN code (starts with 1–8).",
      });
      return;
    }

    const prefix = cleaned.slice(0, 3);
    if (METRO_PIN_PREFIXES.includes(prefix)) {
      setPinStatus({
        type: "metro",
        message:
          "✓ Express Delivery in 2–3 business days • Free COD & UPI eligible",
      });
    } else {
      setPinStatus({
        type: "standard",
        message:
          "✓ Standard Pan-India Delivery in 4–6 business days • COD & UPI eligible",
      });
    }
  };

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="relative z-10 grid w-full max-w-3xl max-h-[92vh] overflow-y-auto grid-cols-1 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-[#141414] shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-700 bg-white/90 dark:bg-[#0a0a0a]/80 text-zinc-800 dark:text-zinc-300 transition hover:bg-zinc-950 hover:text-white dark:hover:bg-white dark:hover:text-zinc-950 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left: Image */}
            <div className="relative aspect-[4/3] md:aspect-auto md:col-span-5 bg-zinc-200 dark:bg-zinc-900">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                <span className="rounded-full bg-black/75 border border-white/20 px-2.5 py-0.5 font-mono">
                  {product.category}
                </span>
                <span className="flex items-center gap-1 font-medium tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-white text-white" />
                  {product.rating} ({product.reviewsCount})
                </span>
              </div>
            </div>

            {/* Right: Details */}
            <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-7">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white pr-8">
                  {product.name}
                </h2>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="text-2xl font-bold text-zinc-950 dark:text-white tabular-nums">
                    {formatINR(product.price)}
                  </span>
                  <span className="text-sm text-zinc-400 dark:text-zinc-500 line-through tabular-nums">
                    {formatINR(product.originalPrice)}
                  </span>
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    • Only {product.stockLeft} left
                  </span>
                </div>

                <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {product.description}
                </p>

                {/* Variant Swatches */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      Finish
                    </span>
                    <span className="font-mono text-zinc-500 dark:text-zinc-400">
                      {selectedVariant?.name}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2.5">
                    {product.variants.map((variant) => {
                      const active = selectedVariant?.name === variant.name;
                      return (
                        <button
                          key={variant.name}
                          type="button"
                          onClick={() => setSelectedVariant(variant)}
                          title={variant.name}
                          className={`relative h-8 w-8 rounded-full border transition cursor-pointer ${
                            active
                              ? "border-zinc-950 dark:border-white ring-2 ring-zinc-950/25 dark:ring-white/30 scale-110"
                              : "border-zinc-300 dark:border-zinc-700 hover:scale-105"
                          }`}
                          style={{ backgroundColor: variant.hex }}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Key Feature Highlights */}
                <ul className="mt-5 space-y-2 border-t border-zinc-200 dark:border-zinc-800 pt-4">
                  {product.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-950 dark:text-white" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity Stepper + Add to Bag */}
              <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0a0a0a] p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center font-mono text-sm font-semibold text-zinc-950 dark:text-white tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stockLeft, q + 1))
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <MagneticButton
                  variant="primary"
                  onClick={handleConfirmAdd}
                  className="flex-1 py-3 px-6 text-sm"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" />
                      Added to Bag!
                    </>
                  ) : (
                    <>Add to Bag — {formatINR(product.price * quantity)}</>
                  )}
                </MagneticButton>
              </div>

              {/* Pre-Cart 6-Digit Indian PIN Code Serviceability & ETA Checker */}
              <div className="mt-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#0a0a0a] p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Check Delivery &amp; COD
                </p>
                <form onSubmit={handleCheckPin} className="flex gap-2">
                  <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={pinInput}
                      onChange={(e) => {
                        setPinInput(e.target.value.replace(/\D/g, ""));
                        setPinStatus(null);
                      }}
                      placeholder="Enter 6-digit PIN (e.g. 560038)"
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#141414] py-1.5 pl-8 pr-3 font-mono text-xs text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-3.5 py-1.5 text-xs font-semibold transition hover:opacity-90 cursor-pointer"
                  >
                    Check
                  </button>
                </form>

                {pinStatus && (
                  <p
                    className={`mt-2 text-[11px] font-medium ${
                      pinStatus.type === "error"
                        ? "text-zinc-600 dark:text-zinc-400 font-mono"
                        : "text-zinc-950 dark:text-zinc-100"
                    }`}
                  >
                    {pinStatus.message}
                  </p>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500">
                <span className="flex items-center gap-1">
                  <Truck className="h-3.5 w-3.5 text-zinc-700 dark:text-zinc-300" />
                  Free Pan-India shipping over ₹1,999
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-zinc-700 dark:text-zinc-300" />
                  7-day easy replacement
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
