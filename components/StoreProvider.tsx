"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Zap } from "lucide-react";
import { Product, ProductVariant } from "@/data/products";
import { ScrollProgressHairline } from "./MotionPrimitives";
import { AnnouncementBar } from "./AnnouncementBar";
import { Navbar } from "./Navbar";
import { QuickViewModal } from "./QuickViewModal";
import { CartDrawer, CartItem } from "./CartDrawer";
import { SocialProofToast } from "./SocialProofToast";
import { MobileCartBar } from "./MobileCartBar";

export type ThemeMode = "dark" | "light";

const CART_STORAGE_KEY = "kinetix-cart";

interface StoreContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  cartItems: CartItem[];
  totalCartCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (p: Product | null) => void;
  justAddedId: string | null;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  addToCart: (
    product: Product,
    variant?: ProductVariant,
    quantity?: number
  ) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const hasHydratedCart = useRef(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");

    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCartItems(parsed);
        }
      }
    } catch {
      // ignore malformed storage
    } finally {
      hasHydratedCart.current = true;
    }
  }, []);

  useEffect(() => {
    if (!hasHydratedCart.current) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage quota errors
    }
  }, [cartItems]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      try {
        localStorage.setItem("kinetix-theme", next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const totalCartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const addToCart = (
    product: Product,
    variant?: ProductVariant,
    quantity = 1
  ) => {
    const chosenVariant = variant ?? product.variants[0];
    const key = `${product.id}__${chosenVariant.name}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          variantName: chosenVariant.name,
          quantity,
        },
      ];
    });

    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1100);

    setIsCartOpen(true);
  };

  const updateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setCartItems([]);

  return (
    <StoreContext.Provider
      value={{
        theme,
        toggleTheme,
        cartItems,
        totalCartCount,
        isCartOpen,
        setIsCartOpen,
        quickViewProduct,
        setQuickViewProduct,
        justAddedId,
        searchQuery,
        setSearchQuery,
        addToCart,
        updateQty,
        removeItem,
        clearCart,
      }}
    >
      <div className="relative min-h-screen flex flex-col bg-[#fafafa] dark:bg-[#0a0a0a] text-zinc-950 dark:text-zinc-100 transition-colors duration-300">
        <ScrollProgressHairline />

        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none fixed inset-0 z-30 opacity-40 dark:opacity-50"
        />

        <div className="relative z-10 flex flex-1 flex-col">
          <AnnouncementBar />

          <Navbar
            cartCount={totalCartCount}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onOpenCart={() => setIsCartOpen(true)}
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          <div className="flex-1">{children}</div>

          <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-[#0a0a0a] transition-colors pb-20 md:pb-0">
            <div className="mx-auto flex max-w-7xl flex-col md:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-8 text-xs text-zinc-500">
              <div className="flex items-center gap-2 text-zinc-950 dark:text-zinc-200">
                <Zap className="h-4 w-4" />
                <span className="font-semibold tracking-tight">KINETIX</span>
                <span className="font-mono text-zinc-500">// INDIA</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-zinc-600 dark:text-zinc-400">
                <Link
                  href="/"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Drops
                </Link>
                <Link
                  href="/why-us"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Why Us
                </Link>
                <Link
                  href="/about"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  About
                </Link>
                <Link
                  href="/company"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Company
                </Link>
                <Link
                  href="/track-order"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Track Order
                </Link>
                <Link
                  href="/policies"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Policies
                </Link>
              </div>
              <p>
                Free Pan-India Shipping over{" "}
                <span className="font-mono text-zinc-950 dark:text-zinc-200">
                  ₹1,999
                </span>{" "}
                • Code{" "}
                <span className="font-mono text-zinc-950 dark:text-zinc-200">
                  DROP20
                </span>
              </p>
            </div>
          </footer>
        </div>

        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToBag={(p, v, qty) => addToCart(p, v, qty)}
        />

        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onUpdateQty={updateQty}
          onRemoveItem={removeItem}
          onClearCart={clearCart}
        />

        <MobileCartBar
          totalCount={totalCartCount}
          subtotal={subtotal}
          isCartOpen={isCartOpen}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <SocialProofToast />
      </div>
    </StoreContext.Provider>
  );
}
