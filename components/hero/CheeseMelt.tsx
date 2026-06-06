"use client";

import { motion } from "framer-motion";

const drips = [
  { left: "8%", width: 28, delay: 0 },
  { left: "18%", width: 42, delay: 0.3 },
  { left: "32%", width: 24, delay: 0.6 },
  { left: "48%", width: 56, delay: 0.1 },
  { left: "62%", width: 34, delay: 0.5 },
  { left: "76%", width: 48, delay: 0.2 },
  { left: "88%", width: 30, delay: 0.7 },
];

export function CheeseMelt() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-32 sm:h-40"
      aria-hidden
    >
      <div className="absolute inset-0 bg-gradient-to-b from-cheese via-cheese/90 to-transparent" />

      <svg
        className="absolute bottom-0 w-full"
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
          className="absolute top-full origin-top rounded-b-full bg-gradient-to-b from-cheese to-amber-300"
          style={{
            left: drip.left,
            width: drip.width,
            height: 48 + (i % 3) * 16,
          }}
          animate={{
            scaleY: [1, 1.2, 0.95, 1.15, 1],
            opacity: [0.85, 1, 0.9, 1, 0.85],
          }}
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
