"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MAX_FLOATING_SLICES } from "@/lib/animations";
import { cn } from "@/lib/cn";

function SliceSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden>
      <path d="M60 10 L110 100 A55 55 0 0 1 10 100 Z" fill="#E8A838" stroke="#C47F17" strokeWidth="3" />
      <path d="M60 10 L110 100 A55 55 0 0 1 10 100 Z" fill="#FFD93D" opacity="0.85" />
      <circle cx="45" cy="65" r="9" fill="#C0392B" />
      <circle cx="70" cy="55" r="8" fill="#C0392B" />
      <circle cx="58" cy="78" r="7" fill="#C0392B" />
    </svg>
  );
}

const slices = [
  { top: "14%", right: "8%", size: 72, duration: 6, delay: 0, rotate: 25 },
  { top: "55%", right: "3%", size: 56, duration: 5, delay: 0.5, rotate: -15 },
  { bottom: "18%", left: "6%", size: 64, duration: 5.5, delay: 0.3, rotate: 40 },
  { top: "22%", left: "10%", size: 48, duration: 4.8, delay: 0.8, rotate: -30 },
].slice(0, MAX_FLOATING_SLICES);

interface FloatingPizzaSlicesProps {
  className?: string;
}

export function FloatingPizzaSlices({ className }: FloatingPizzaSlicesProps) {
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 z-10", className)}
      aria-hidden
      style={{ contain: "layout style" }}
    >
      {slices.map((slice, i) => (
        <motion.div
          key={i}
          className="absolute drop-shadow-xl will-change-transform"
          style={{
            top: slice.top,
            right: slice.right,
            bottom: slice.bottom,
            left: slice.left,
            width: slice.size,
            height: slice.size,
          }}
          animate={{
            y: [0, -14, -4, -18, 0],
            rotate: [slice.rotate, slice.rotate + 8, slice.rotate - 4, slice.rotate + 6, slice.rotate],
          }}
          transition={{
            duration: slice.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: slice.delay,
          }}
        >
          <SliceSvg className="h-full w-full" />
        </motion.div>
      ))}
    </div>
  );
}
