"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CartButton } from "@/components/cart/CartButton";
import { useCart } from "@/components/providers/CartProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { CursorFxToggle } from "./CursorFxToggle";
import { Tooltip } from "./Tooltip";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/pizzas", label: "Pizzas" },
  { href: "/pastas", label: "Pastas" },
  { href: "/drinks", label: "Drinks" },
  { href: "/desserts", label: "Desserts" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-border bg-surface/90 backdrop-blur-md dark:bg-surface/95"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <Image src="/icon.svg" alt="" width={32} height={32} className="h-8 w-8" aria-hidden />
          <span className="hidden text-lg font-bold text-foreground sm:inline">
            Cheesy &amp; Tasty
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                pathname === link.href
                  ? "text-pizza-orange"
                  : "text-foreground/60 hover:text-foreground",
              )}
            >
              {link.label}
              {pathname === link.href && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute inset-0 -z-10 rounded-full bg-pizza-orange/10 dark:bg-pizza-orange/20"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <CursorFxToggle />

          <Tooltip
            content={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            side="bottom"
          >
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-muted text-lg transition-all hover:scale-110 hover:border-pizza-orange"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          </Tooltip>

          <CartButton />

          <Tooltip content="View cart & checkout" side="bottom">
            <Button
              variant="primary"
              size="default"
              className="hidden text-sm sm:inline-flex"
              onClick={openCart}
            >
              Order Now
            </Button>
          </Tooltip>

          <Tooltip content={mobileOpen ? "Close menu" : "Open menu"} side="bottom">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border md:hidden"
            >
              {mobileOpen ? "✕" : "☰"}
            </button>
          </Tooltip>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-border md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                    pathname === link.href
                      ? "bg-pizza-orange/10 text-pizza-orange"
                      : "text-foreground/70 hover:bg-surface-muted",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                variant="primary"
                size="default"
                className="mt-2 w-full"
                onClick={() => {
                  setMobileOpen(false);
                  openCart();
                }}
              >
                Order Now
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
