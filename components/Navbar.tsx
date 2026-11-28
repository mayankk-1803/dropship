"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Search, ShoppingBag, Sun, X, Zap } from "lucide-react";
import type { ThemeMode } from "./StoreProvider";

interface NavbarProps {
  cartCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCart: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: "/", label: "Drops" },
  { href: "/why-us", label: "Why Us" },
  { href: "/about", label: "About" },
  { href: "/company", label: "Company" },
];

export function Navbar({
  cartCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [searchOpen]);

  const handleSearchInput = (value: string) => {
    onSearchChange(value);
    if (pathname !== "/" && value.trim().length > 0) {
      router.push("/#drops");
    }
  };

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-7xl px-4 sm:px-6 pt-3">
      {/* Inverted high-contrast floating pill navbar:
          Light mode -> Dark pill (bg-zinc-950 text-white)
          Dark mode  -> Light pill (bg-zinc-100 text-zinc-950) */}
      <nav className="flex items-center justify-between rounded-full border border-zinc-800 bg-zinc-950 text-white dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-950 px-4 sm:px-6 py-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.22)] transition-colors duration-300">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white transition-transform duration-300 group-hover:scale-105">
            <Zap className="h-4 w-4 fill-current" />
          </span>
          <span className="font-semibold tracking-tighter text-base sm:text-lg">
            KINETIX
            <span className="ml-1.5 font-mono text-[11px] font-normal opacity-60 hidden sm:inline">
              // IN
            </span>
          </span>
        </Link>

        {/* Pill Navigation Links */}
        <div className="hidden md:flex items-center gap-1 rounded-full bg-zinc-900 dark:bg-zinc-200/80 p-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  active
                    ? "bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white font-semibold shadow-sm"
                    : "text-zinc-400 hover:text-white dark:text-zinc-600 dark:hover:text-zinc-950"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Actions: Live Search + Theme Toggle + Cart */}
        <div className="flex items-center gap-2">
          <div className="relative flex items-center">
            <AnimatePresence initial={false}>
              {searchOpen && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="overflow-hidden mr-1.5"
                >
                  <div className="relative flex items-center">
                    <input
                      ref={inputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => handleSearchInput(e.target.value)}
                      placeholder="Search drops..."
                      aria-label="Search products"
                      className="w-full rounded-full border border-zinc-700 bg-zinc-900 text-white placeholder:text-zinc-500 dark:border-zinc-300 dark:bg-white dark:text-zinc-950 dark:placeholder:text-zinc-400 py-1.5 pl-3.5 pr-7 text-xs focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => onSearchChange("")}
                        className="absolute right-2 opacity-60 hover:opacity-100 cursor-pointer"
                        aria-label="Clear search"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle search"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition cursor-pointer ${
                searchOpen || searchQuery
                  ? "bg-white text-zinc-950 border-white dark:bg-zinc-950 dark:text-white dark:border-zinc-950"
                  : "border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-600 dark:border-zinc-300 dark:bg-white dark:text-zinc-800 dark:hover:border-zinc-400"
              }`}
            >
              {searchOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Sun / Moon Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-600 dark:border-zinc-300 dark:bg-white dark:text-zinc-900 dark:hover:border-zinc-400 transition cursor-pointer overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === "dark" ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  <Sun className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, scale: 0.6, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -90, scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  <Moon className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Bag Trigger */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onOpenCart}
            className="relative flex items-center gap-2 rounded-full bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white px-3.5 py-2 text-xs sm:text-sm font-semibold transition hover:opacity-90 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Bag</span>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 22 }}
                className="flex h-5 min-w-5 items-center justify-center rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-1.5 font-mono text-[11px] font-bold tabular-nums"
              >
                {cartCount}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </nav>

      {/* Mobile Nav Links */}
      <div className="mt-2 flex md:hidden items-center justify-center gap-1 rounded-full border border-zinc-800 bg-zinc-950 text-white dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-950 p-1">
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                active
                  ? "bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white font-semibold"
                  : "text-zinc-400 hover:text-white dark:text-zinc-600 dark:hover:text-zinc-950"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
