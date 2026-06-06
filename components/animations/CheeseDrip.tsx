"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

const drips = [
  { left: "8%", width: 28, delay: 0 },
  { left: "22%", width: 42, delay: 0.3 },
  { left: "38%", width: 24, delay: 0.6 },
  { left: "52%", width: 56, delay: 0.1 },
  { left: "66%", width: 34, delay: 0.5 },
  { left: "78%", width: 48, delay: 0.2 },
  { left: "90%", width: 30, delay: 0.7 },
];

interface CheeseDripProps {
  className?: string;
  variant?: "banner" | "inline";
}

export function CheeseDrip({ className, variant = "banner" }: CheeseDripProps) {
  const reduced = useReducedMotion();
  const height = variant === "banner" ? "h-32 sm:h-40" : "h-16";

  if (reduced) {
    return (
      <div
        className={cn("pointer-events-none absolute inset-x-0 top-0 bg-cheese/80", height, className)}
        aria-hidden
      />
    );
  }

  return (
    <div
      className={cn("pointer-events-none absolute inset-x-0 top-0 z-20", height, className)}
      aria-hidden
      style={{ contain: "layout style" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-cheese via-cheese/90 to-transparent" />
      <svg
        className="absolute bottom-0 w-full will-change-transform"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0,0 L1440,0 L1440,40 C1320,70 1200,20 1080,50 C960,80 840,30 720,55 C600,80 480,25 360,50 C240,75 120,30 0,60 Z"
          fill="#FFD93D"
        />
      </svg>
      {drips.map((drip, i) => (
        <motion.div
          key={i}
          className="absolute top-full origin-top rounded-b-full bg-gradient-to-b from-cheese to-amber-300 will-change-transform"
          style={{ left: drip.left, width: drip.width, height: 40 + (i % 3) * 12 }}
          animate={{ scaleY: [1, 1.2, 0.95, 1.15, 1], opacity: [0.85, 1, 0.9, 1, 0.85] }}
          transition={{
            duration: 2.5 + (i % 2) * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: drip.delay,
          }}
        />
      ))}
    </div>
  );
}
