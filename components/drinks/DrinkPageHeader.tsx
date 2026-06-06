"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { fadeUp } from "@/lib/motion";

export function DrinkPageHeader() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-sky-400 via-cyan-400 to-blue-500 px-4 pb-12 pt-8 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(255,255,255,0.25)_0%,_transparent_55%)]" />

      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/20"
          style={{
            width: 8 + i * 4,
            height: 8 + i * 4,
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 20}%`,
          }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
        />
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
            🥤 16 Refreshing Sips
          </span>
          <h1 className="mt-4 text-4xl font-bold text-cream sm:text-5xl md:text-6xl">
            Our{" "}
            <span className="bg-gradient-to-r from-white via-cheese to-white bg-clip-text text-transparent">
              Drinks Menu
            </span>
          </h1>
          <p className="mt-3 max-w-xl text-lg text-cream/90">
            Cool sodas, fresh juices, creamy shakes, and tropical mocktails — sip something awesome.
          </p>
        </motion.div>
      </div>
    </header>
  );
}
