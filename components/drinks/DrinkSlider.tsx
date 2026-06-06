"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Drink } from "@/types/drink";
import { DrinkVisual } from "./DrinkVisual";

interface DrinkSliderProps {
  drinks: Drink[];
  onQuickView: (drink: Drink) => void;
  onAddToCart: (drink: Drink) => void;
}

export function DrinkSlider({ drinks, onQuickView, onAddToCart }: DrinkSliderProps) {
  const [index, setIndex] = useState(0);
  const current = drinks[index];

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % drinks.length);
  }, [drinks.length]);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + drinks.length) % drinks.length);
  }, [drinks.length]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  if (!current) return null;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-400 via-cyan-400 to-blue-500 p-6 shadow-xl sm:p-10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.3)_0%,_transparent_60%)]" />
      <motion.div
        className="absolute -right-8 top-4 text-8xl opacity-20"
        animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        💧
      </motion.div>

      <div className="relative flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
        <div className="flex gap-2 self-start lg:flex-col">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous drink"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/25 text-cream backdrop-blur-sm transition-colors hover:bg-white/40"
          >
            ←
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next drink"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/25 text-cream backdrop-blur-sm transition-colors hover:bg-white/40"
          >
            →
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="flex flex-1 flex-col items-center gap-6 lg:flex-row lg:gap-12"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="relative"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 rounded-full bg-white/20 blur-2xl" />
              <DrinkVisual
                visual={current.visual}
                alt={current.name}
                className="relative h-48 w-40 sm:h-56 sm:w-48"
              />
            </motion.div>

            <div className="max-w-md text-center lg:text-left">
              <span className="inline-block rounded-full bg-white/25 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cream backdrop-blur-sm">
                ⭐ Featured Sip
              </span>
              <h2 className="mt-3 text-3xl font-bold text-cream sm:text-4xl">
                {current.name}
              </h2>
              <p className="mt-2 text-cream/85">{current.description}</p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <span className="text-2xl font-bold text-cheese">
                  ${current.price.toFixed(2)}
                </span>
                <span className="text-sm text-cream/70">{current.size}</span>
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-sm font-bold text-cream">
                  ★ {current.rating}
                </span>
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
                <Button
                  variant="secondary"
                  size="default"
                  onClick={() => onQuickView(current)}
                >
                  Quick View
                </Button>
                <Button
                  variant="primary"
                  size="default"
                  onClick={() => onAddToCart(current)}
                >
                  Add to Cart
                </Button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-2 self-center lg:flex-col">
          {drinks.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 lg:h-2 lg:w-2 ${
                i === index
                  ? "w-8 bg-cream lg:h-8 lg:w-2"
                  : "w-2 bg-cream/40 hover:bg-cream/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
