"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Dessert } from "@/types/dessert";
import { DessertVisual } from "./DessertVisual";

interface DessertCarouselProps {
  desserts: Dessert[];
  onAddToCart: (dessert: Dessert) => void;
}

export function DessertCarousel({ desserts, onAddToCart }: DessertCarouselProps) {
  const [index, setIndex] = useState(0);
  const current = desserts[index];

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % desserts.length);
  }, [desserts.length]);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + desserts.length) % desserts.length);
  }, [desserts.length]);

  useEffect(() => {
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [next]);

  if (!current) return null;

  return (
    <div className="dessert-glow relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-400 via-rose-400 to-purple-500 p-6 shadow-xl sm:p-10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.2)_0%,_transparent_65%)]" />

      <motion.span
        className="absolute left-8 top-8 text-5xl opacity-30"
        animate={{ y: [0, -12, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        🍰
      </motion.span>
      <motion.span
        className="absolute bottom-8 right-8 text-4xl opacity-30"
        animate={{ y: [0, -8, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      >
        🍫
      </motion.span>

      <div className="relative flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
        <div className="flex gap-2 self-start lg:flex-col">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous dessert"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/25 text-cream backdrop-blur-sm transition-colors hover:bg-white/40"
          >
            ←
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next dessert"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/25 text-cream backdrop-blur-sm transition-colors hover:bg-white/40"
          >
            →
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="flex flex-1 flex-col items-center gap-6 lg:flex-row lg:gap-12"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative h-44 w-44 shrink-0 sm:h-52 sm:w-52">
              <DessertVisual
                visual={current.visual}
                alt={current.name}
                className="h-full w-full shadow-xl ring-2 ring-white/40"
              />
            </div>

            <div className="max-w-md text-center lg:text-left">
              <span className="inline-block rounded-full bg-white/25 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cream backdrop-blur-sm">
                🌟 Featured Sweet
              </span>
              <h2 className="mt-3 text-3xl font-bold text-cream sm:text-4xl">
                {current.name}
              </h2>
              <p className="mt-2 text-cream/85">{current.description}</p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <span className="text-2xl font-bold text-cheese">
                  ${current.price.toFixed(2)}
                </span>
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-sm font-bold text-cream">
                  ★ {current.rating}
                </span>
              </div>
              <Button
                variant="secondary"
                size="default"
                className="mt-6"
                onClick={() => onAddToCart(current)}
              >
                Add to Cart
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-2 self-center lg:flex-col">
          {desserts.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === index
                  ? "h-2 w-8 bg-cream lg:h-8 lg:w-2"
                  : "h-2 w-2 bg-cream/40 hover:bg-cream/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
