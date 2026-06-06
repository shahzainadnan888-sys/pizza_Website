"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Drink } from "@/types/drink";
import { Z_INDEX } from "@/lib/z-index";
import { DrinkVisual } from "./DrinkVisual";

interface DrinkQuickViewModalProps {
  drink: Drink | null;
  onClose: () => void;
  onAddToCart: (drink: Drink) => void;
}

export function DrinkQuickViewModal({
  drink,
  onClose,
  onAddToCart,
}: DrinkQuickViewModalProps) {
  useEffect(() => {
    if (!drink) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [drink, onClose]);

  return (
    <AnimatePresence>
      {drink && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{ zIndex: Z_INDEX.modal }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-foreground/50 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal
            aria-labelledby="drink-modal-title"
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
            initial={{ opacity: 0, scale: 0.85, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-foreground shadow-md transition-colors hover:bg-sky-500 hover:text-cream"
            >
              ✕
            </button>

            <div className="relative bg-gradient-to-br from-sky-100 via-cyan-50 to-blue-100 px-8 py-10">
              <motion.div
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.2)_0%,_transparent_70%)]"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15, type: "spring" }}
              >
                <DrinkVisual
                  visual={drink.visual}
                  alt={drink.name}
                  className="mx-auto h-52 w-44"
                />
              </motion.div>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap gap-2">
                {drink.isFeatured && <Badge variant="orange">⭐ Featured</Badge>}
                {drink.isNew && <Badge variant="cheese">✨ New</Badge>}
                <Badge variant="cream" className="capitalize">
                  {drink.category.replace("-", " ")}
                </Badge>
              </div>

              <h2
                id="drink-modal-title"
                className="mt-4 text-2xl font-bold text-foreground"
              >
                {drink.name}
              </h2>

              <div className="mt-2 flex items-center gap-3 text-sm text-foreground/50">
                <span className="font-bold text-cheese">★ {drink.rating}</span>
                <span>·</span>
                <span>{drink.size}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-foreground/65">
                {drink.description}
              </p>

              <p className="mt-4 text-3xl font-bold text-sky-600">
                ${drink.price.toFixed(2)}
              </p>

              <Button
                variant="primary"
                className="mt-6 w-full bg-sky-500 hover:bg-sky-600"
                onClick={() => {
                  onAddToCart(drink);
                  onClose();
                }}
              >
                Add to Cart
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
