"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODE,
  PROMO_DISCOUNT_RATE,
  Product,
  STANDARD_SHIPPING_FEE,
  formatINR,
} from "@/data/products";
import { AnimatedNumber, MagneticButton } from "./MotionPrimitives";

export interface CartItem {
  key: string;
  product: Product;
  variantName: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type PaymentMethod = "UPI" | "Card" | "COD";

const CONFETTI_PARTICLES = Array.from({ length: 18 }).map((_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const dist = 65 + (i % 3) * 28;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    color: ["#18181b", "#71717a", "#d4d4d8", "#ffffff"][i % 4],
  };
});

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);

  const [city, setCity] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("UPI");
  const [checkoutError, setCheckoutError] = useState("");

  const [confirmedOrder, setConfirmedOrder] = useState<{
    id: string;
    city: string;
    pinCode: string;
    payment: PaymentMethod;
  } | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discount = promoApplied ? subtotal * PROMO_DISCOUNT_RATE : 0;
  const finalSubtotal = Math.max(0, subtotal - discount);

  const shippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const freeShippingUnlocked = subtotal >= FREE_SHIPPING_THRESHOLD;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === PROMO_CODE) {
      setPromoApplied(true);
      setPromoError(false);
    } else {
      setPromoApplied(false);
      setPromoError(true);
    }
  };

  const handleCompleteOrder = () => {
    const cleanCity = city.trim() || "Bengaluru";
    const cleanPin = pinCode.trim() || "560038";
    if (pinCode.trim() && !/^\d{6}$/.test(pinCode.trim())) {
      setCheckoutError("Enter a valid 6-digit Indian PIN code.");
      return;
    }
    setCheckoutError("");
    const generatedId = `#IN-${Math.floor(10000 + Math.random() * 89999)}`;
    try {
      localStorage.setItem("kinetix-last-order", generatedId);
    } catch {
      // ignore storage errors
    }
    setConfirmedOrder({
      id: generatedId,
      city: cleanCity,
      pinCode: cleanPin,
      payment: paymentMethod,
    });
    onClearCart();
  };

  const handleClose = () => {
    if (confirmedOrder) setConfirmedOrder(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-zinc-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-[#0a0a0a] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-zinc-950 dark:text-white" />
                <h2 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                  Your Drop Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-[#141414] text-zinc-600 dark:text-zinc-400 transition hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Order Confirmation State */}
            {confirmedOrder ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="relative flex items-center justify-center">
                  {CONFETTI_PARTICLES.map((p) => (
                    <motion.span
                      key={p.id}
                      initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                      animate={{ x: p.x, y: p.y, scale: 0, opacity: 0 }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                      style={{ backgroundColor: p.color }}
                      className="absolute h-2 w-2 rounded-full"
                    />
                  ))}
                  <motion.div
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 340, damping: 18 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-lg"
                  >
                    <CheckCircle2 className="h-10 w-10" />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  <p className="mt-6 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    PAN-INDIA DISPATCH QUEUED
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    Order Confirmed!
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Order{" "}
                    <span className="font-mono font-semibold text-zinc-950 dark:text-white">
                      {confirmedOrder.id}
                    </span>{" "}
                    via{" "}
                    <span className="text-zinc-800 dark:text-zinc-200">
                      {confirmedOrder.payment}
                    </span>{" "}
                    will reach{" "}
                    <span className="text-zinc-800 dark:text-zinc-200">
                      {confirmedOrder.city} ({confirmedOrder.pinCode})
                    </span>{" "}
                    in 2–5 business days.
                  </p>

                  <MagneticButton
                    variant="primary"
                    onClick={handleClose}
                    className="mt-8 px-7 py-3 text-sm"
                  >
                    Continue Exploring
                  </MagneticButton>
                </motion.div>
              </div>
            ) : (
              <>
                {/* Free Shipping Progress Bar */}
                <div className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-[#141414]/60 px-6 py-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
                      <Truck className="h-4 w-4 text-zinc-950 dark:text-white" />
                      {freeShippingUnlocked ? (
                        <span className="font-semibold">
                          Unlocked! Free Pan-India Express Shipping
                        </span>
                      ) : (
                        <span>
                          Add{" "}
                          <span className="font-mono font-semibold tabular-nums">
                            {formatINR(remainingForFreeShipping)}
                          </span>{" "}
                          for Free Pan-India Express
                        </span>
                      )}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                      {Math.round(shippingProgress)}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                    <motion.div
                      animate={{ width: `${shippingProgress}%` }}
                      transition={{ type: "spring", stiffness: 160, damping: 24 }}
                      className={`h-full rounded-full ${
                        freeShippingUnlocked
                          ? "bg-zinc-950 dark:bg-white"
                          : "bg-zinc-500 dark:bg-zinc-400"
                      }`}
                    />
                  </div>
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                  {items.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-center py-12">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#141414] text-zinc-400 dark:text-zinc-500">
                        <ShoppingBag className="h-7 w-7" />
                      </div>
                      <p className="mt-4 text-base font-semibold text-zinc-950 dark:text-white">
                        Your bag is empty
                      </p>
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 max-w-[240px]">
                        Add desk tech, ambient lighting, or everyday carry from
                        Drop 04. Free shipping over ₹1,999.
                      </p>
                    </div>
                  ) : (
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.div
                          key={item.key}
                          layout
                          initial={{ opacity: 0, y: 14, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, x: 40, scale: 0.94 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 26,
                          }}
                          className="glass-card flex gap-3.5 rounded-2xl p-3"
                        >
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-20 w-20 shrink-0 rounded-xl object-cover bg-zinc-200 dark:bg-zinc-900"
                          />
                          <div className="flex flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="text-sm font-semibold text-zinc-950 dark:text-white leading-snug">
                                  {item.product.name}
                                </h4>
                                <p className="mt-0.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                                  {item.variantName}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.key)}
                                aria-label="Remove item"
                                className="text-zinc-400 hover:text-zinc-950 dark:text-zinc-500 dark:hover:text-white transition cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-2 flex items-center justify-between">
                              <div className="flex items-center rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0a0a0a] p-0.5">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.key, -1)}
                                  className="flex h-6 w-6 items-center justify-center rounded-full text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="w-6 text-center font-mono text-xs font-semibold text-zinc-950 dark:text-white tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.key, 1)}
                                  className="flex h-6 w-6 items-center justify-center rounded-full text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>

                              <span className="font-mono text-sm font-bold text-zinc-950 dark:text-white tabular-nums">
                                {formatINR(item.product.price * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  )}
                </div>

                {/* Footer: Indian Delivery Details + Promo + Totals + Checkout */}
                {items.length > 0 && (
                  <div className="border-t border-zinc-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-[#0a0a0a] px-6 py-4 space-y-3.5">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="City (e.g. Bengaluru)"
                          className="w-full rounded-xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#141414] py-2 pl-8 pr-3 text-xs text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none"
                        />
                      </div>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={pinCode}
                        onChange={(e) => {
                          setPinCode(e.target.value.replace(/\D/g, ""));
                          setCheckoutError("");
                        }}
                        placeholder="PIN Code (560038)"
                        className="w-full rounded-xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#141414] py-2 px-3 font-mono text-xs text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#141414] p-1">
                      {(["UPI", "Card", "COD"] as PaymentMethod[]).map(
                        (method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            className={`rounded-lg py-1.5 font-mono text-[11px] font-semibold transition cursor-pointer ${
                              paymentMethod === method
                                ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                            }`}
                          >
                            {method}
                          </button>
                        )
                      )}
                    </div>

                    {checkoutError && (
                      <p className="text-xs text-zinc-700 dark:text-zinc-300 font-mono">
                        {checkoutError}
                      </p>
                    )}

                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => {
                            setPromoInput(e.target.value);
                            setPromoError(false);
                          }}
                          placeholder={`Promo code (${PROMO_CODE})`}
                          className="w-full rounded-xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-[#141414] py-2 pl-8 pr-3 font-mono text-xs text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none uppercase"
                        />
                      </div>
                      <button
                        type="submit"
                        className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-950 dark:text-white transition hover:bg-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
                      >
                        Apply
                      </button>
                    </form>

                    {promoApplied && (
                      <div className="flex items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-[#141414] px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-200">
                        <Check className="h-3.5 w-3.5" />
                        <span>
                          <strong>{PROMO_CODE}</strong> applied — 20% off active
                        </span>
                      </div>
                    )}
                    {promoError && (
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        Invalid code. Try{" "}
                        <span className="font-mono text-zinc-950 dark:text-white">
                          {PROMO_CODE}
                        </span>
                        .
                      </p>
                    )}

                    <div className="space-y-1.5 text-sm pt-1">
                      <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                        <span>Subtotal</span>
                        <AnimatedNumber
                          value={subtotal}
                          prefix="₹"
                          className="text-zinc-900 dark:text-zinc-200"
                        />
                      </div>
                      {promoApplied && (
                        <div className="flex justify-between text-zinc-900 dark:text-zinc-200">
                          <span>Promo ({PROMO_CODE})</span>
                          <AnimatedNumber value={discount} prefix="-₹" />
                        </div>
                      )}
                      <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                        <span>Pan-India Express</span>
                        <span className="font-mono text-xs text-zinc-900 dark:text-zinc-200">
                          {freeShippingUnlocked
                            ? "FREE"
                            : formatINR(STANDARD_SHIPPING_FEE)}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-zinc-200 dark:border-zinc-800 pt-2.5 text-base font-bold text-zinc-950 dark:text-white">
                        <span>Total (Incl. GST)</span>
                        <AnimatedNumber
                          value={
                            finalSubtotal +
                            (freeShippingUnlocked ? 0 : STANDARD_SHIPPING_FEE)
                          }
                          prefix="₹"
                        />
                      </div>
                    </div>

                    <MagneticButton
                      variant="primary"
                      onClick={handleCompleteOrder}
                      className="w-full py-3.5 text-sm"
                    >
                      <Sparkles className="h-4 w-4" />
                      Complete Order ({paymentMethod})
                      <ArrowRight className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                )}
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
