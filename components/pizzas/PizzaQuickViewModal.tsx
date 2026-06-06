"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Pizza } from "@/types/pizza";
import { Z_INDEX } from "@/lib/z-index";
import { PizzaVisual } from "./PizzaVisual";

interface PizzaQuickViewModalProps {
  pizza: Pizza | null;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (pizza: Pizza) => void;
}

export function PizzaQuickViewModal({
  pizza,
  isFavorite,
  onClose,
  onToggleFavorite,
  onAddToCart,
}: PizzaQuickViewModalProps) {
  useEffect(() => {
    if (!pizza) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [pizza, onClose]);

  return (
    <AnimatePresence>
      {pizza && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{ zIndex: Z_INDEX.modal }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            role="dialog"
            aria-modal
            aria-labelledby="quick-view-title"
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-foreground shadow-md transition-colors hover:bg-tomato hover:text-cream"
            >
              ✕
            </button>

            <div className="grid md:grid-cols-2">
              <div className="relative bg-gradient-to-br from-cream to-amber-50 p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,217,61,0.3)_0%,_transparent_70%)]" />
                <motion.div
                  initial={{ scale: 0.8, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PizzaVisual
                    visual={pizza.visual}
                    alt={pizza.name}
                    className="mx-auto h-56 w-56 drop-shadow-2xl md:h-64 md:w-64"
                  />
                </motion.div>
              </div>

              <div className="flex flex-col p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  {pizza.isBestseller && <Badge variant="tomato">★ Bestseller</Badge>}
                  <Badge variant={pizza.isVeg ? "cheese" : "orange"}>
                    {pizza.isVeg ? "🌱 Veg" : "🍖 Non-Veg"}
                  </Badge>
                  <Badge variant="cream" className="capitalize">
                    {pizza.category}
                  </Badge>
                </div>

                <h2 id="quick-view-title" className="mt-4 text-2xl font-bold text-foreground">
                  {pizza.name}
                </h2>

                <div className="mt-2 flex items-center gap-1 text-cheese">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={i < Math.floor(pizza.rating) ? "text-cheese" : "text-foreground/20"}>
                      ★
                    </span>
                  ))}
                  <span className="ml-1 text-sm font-bold text-foreground">
                    {pizza.rating}
                  </span>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/65">
                  {pizza.description}
                </p>

                <p className="mt-4 text-3xl font-bold text-pizza-orange">
                  ${pizza.price.toFixed(2)}
                </p>

                <div className="mt-6 flex gap-3">
                  <Button
                    variant="primary"
                    className="flex-1"
                    onClick={() => {
                      onAddToCart(pizza);
                      onClose();
                    }}
                  >
                    Add to Cart
                  </Button>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(pizza.id)}
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                      isFavorite
                        ? "border-tomato bg-tomato text-cream"
                        : "border-foreground/15 text-foreground/40 hover:border-tomato hover:text-tomato"
                    }`}
                    aria-label="Toggle favorite"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill={isFavorite ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
