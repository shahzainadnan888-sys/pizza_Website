"use client";

import { motion } from "framer-motion";

function PizzaSlice({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M60 10 L110 100 A55 55 0 0 1 10 100 Z"
        fill="#E8A838"
        stroke="#C47F17"
        strokeWidth="3"
      />
      <path
        d="M60 10 L110 100 A55 55 0 0 1 10 100 Z"
        fill="url(#cheeseGradient)"
        opacity="0.85"
      />
      <circle cx="45" cy="65" r="9" fill="#C0392B" />
      <circle cx="70" cy="55" r="8" fill="#C0392B" />
      <circle cx="58" cy="78" r="7" fill="#C0392B" />
      <ellipse cx="52" cy="48" rx="6" ry="4" fill="#2D6A4F" opacity="0.8" />
      <ellipse cx="68" cy="72" rx="5" ry="3" fill="#2D6A4F" opacity="0.8" />
      <defs>
        <linearGradient id="cheeseGradient" x1="60" y1="10" x2="60" y2="100">
          <stop offset="0%" stopColor="#FFE566" />
          <stop offset="100%" stopColor="#FFD93D" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const slices = [
  { top: "14%", right: "8%", size: 80, duration: 6, delay: 0, rotate: 25 },
  { top: "55%", right: "3%", size: 64, duration: 5, delay: 0.5, rotate: -15 },
  { bottom: "18%", left: "6%", size: 72, duration: 5.5, delay: 0.3, rotate: 40 },
  { top: "22%", left: "10%", size: 56, duration: 4.8, delay: 0.8, rotate: -30 },
];

export function FloatingPizzaSlices() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10" aria-hidden>
      {slices.map((slice, i) => (
        <motion.div
          key={i}
          className="absolute drop-shadow-xl"
          style={{
            top: slice.top,
            right: slice.right,
            bottom: slice.bottom,
            left: slice.left,
            width: slice.size,
            height: slice.size,
          }}
          animate={{
            y: [0, -16, -6, -20, 0],
            rotate: [slice.rotate, slice.rotate + 10, slice.rotate - 5, slice.rotate + 8, slice.rotate],
          }}
          transition={{
            duration: slice.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: slice.delay,
          }}
        >
          <PizzaSlice className="h-full w-full" />
        </motion.div>
      ))}
    </div>
  );
}
