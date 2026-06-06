"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CarouselProps {
  items: ReactNode[];
  className?: string;
  autoplay?: boolean;
  interval?: number;
  showArrows?: boolean;
  showDots?: boolean;
}

export function Carousel({
  items,
  className,
  autoplay = true,
  interval = 5000,
  showArrows = true,
  showDots = true,
}: CarouselProps) {
  const [index, setIndex] = useState(0);
  const count = items.length;

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (!autoplay || count <= 1) return;
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [autoplay, interval, next, count]);

  if (count === 0) return null;

  return (
    <div className={cn("relative", className)}>
      {showArrows && count > 1 && (
        <div className="absolute left-4 top-1/2 z-10 flex -translate-y-1/2 gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-surface/80 text-foreground shadow-md backdrop-blur-sm transition-all hover:scale-110 dark:bg-surface/90"
          >
            ←
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-surface/80 text-foreground shadow-md backdrop-blur-sm transition-all hover:scale-110 dark:bg-surface/90"
          >
            →
          </button>
        </div>
      )}

      <div className="overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {items[index]}
          </motion.div>
        </AnimatePresence>
      </div>

      {showDots && count > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                "rounded-full transition-all duration-300",
                i === index
                  ? "h-2 w-8 bg-pizza-orange"
                  : "h-2 w-2 bg-foreground/20 hover:bg-foreground/40",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
