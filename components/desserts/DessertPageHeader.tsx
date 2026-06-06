"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { fadeUp } from "@/lib/motion";

const floatingDesserts = [
  { emoji: "🍰", top: "15%", left: "8%", size: 48, delay: 0 },
  { emoji: "🍪", top: "25%", right: "10%", size: 40, delay: 0.5 },
  { emoji: "🍫", bottom: "20%", left: "15%", size: 36, delay: 1 },
  { emoji: "🍨", bottom: "25%", right: "12%", size: 44, delay: 0.8 },
  { emoji: "🧁", top: "40%", left: "45%", size: 32, delay: 1.2 },
];

export function DessertPageHeader() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-pink-400 via-rose-400 to-purple-500 px-4 pb-12 pt-8 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,217,61,0.2)_0%,_transparent_55%)]" />

      {floatingDesserts.map((item, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute select-none drop-shadow-lg"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            bottom: item.bottom,
            fontSize: item.size,
          }}
          animate={{
            y: [0, -16, -6, -20, 0],
            rotate: [0, 8, -5, 10, 0],
          }}
          transition={{
            duration: 5 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: item.delay,
          }}
        >
          {item.emoji}
        </motion.span>
      ))}

      <div className="relative mx-auto max-w-7xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm font-medium text-cream/80 transition-colors hover:text-cream"
        >
          ← Back to Home
        </Link>

        <motion.div
          className="mt-6 text-center sm:text-left"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium text-cream backdrop-blur-sm">
            🍰 15 Sweet Treats
          </span>
          <h1 className="mt-4 text-4xl font-bold text-cream sm:text-5xl md:text-6xl">
            Our{" "}
            <span className="bg-gradient-to-r from-cheese via-white to-cheese bg-clip-text text-transparent">
              Desserts Menu
            </span>
          </h1>
          <p className="mt-3 max-w-xl text-lg text-cream/90">
            Cheesecakes, brownies, cookies, ice cream, and molten lava cakes — the sweetest way to end your meal.
          </p>
        </motion.div>
      </div>
    </header>
  );
}
