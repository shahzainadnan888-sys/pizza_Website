"use client";

import { motion } from "framer-motion";

const pizzaDrips = [
  { x: "22%", height: 72, width: 14, delay: 0 },
  { x: "35%", height: 96, width: 18, delay: 0.4 },
  { x: "48%", height: 110, width: 22, delay: 0.2 },
  { x: "58%", height: 88, width: 16, delay: 0.6 },
  { x: "68%", height: 78, width: 14, delay: 0.3 },
  { x: "78%", height: 64, width: 12, delay: 0.5 },
];

export function CheeseDrips() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[38%] z-30 flex justify-center"
      aria-hidden
    >
      <div className="relative h-28 w-[min(90vw,520px)]">
        {pizzaDrips.map((drip, i) => (
          <motion.div
            key={i}
            className="absolute top-0 rounded-b-full bg-gradient-to-b from-amber-200 via-cheese to-amber-400 shadow-sm"
            style={{
              left: drip.x,
              width: drip.width,
              height: drip.height,
            }}
            animate={{
              scaleY: [1, 1.25, 0.9, 1.18, 1],
              y: [0, 8, 2, 6, 0],
            }}
            transition={{
              duration: 2.2 + (i % 3) * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: drip.delay,
            }}
          >
            <div className="absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cheese" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
