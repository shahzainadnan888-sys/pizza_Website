"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { fadeUp } from "@/lib/motion";

export function PastaPageHeader() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-tomato via-red-500 to-pizza-orange px-4 pb-12 pt-8 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,217,61,0.25)_0%,_transparent_55%)]" />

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
          <span className="inline-flex items-center gap-2 rounded-full bg-cream/20 px-4 py-1.5 text-sm font-medium text-cream backdrop-blur-sm">
            🍝 15 Saucy Creations
          </span>
          <h1 className="mt-4 text-4xl font-bold text-cream sm:text-5xl md:text-6xl">
            Our{" "}
            <span className="bg-gradient-to-r from-cheese via-amber-200 to-cheese bg-clip-text text-transparent">
              Pasta Menu
            </span>
          </h1>
          <p className="mt-3 max-w-xl text-lg text-cream/85">
            Creamy alfredo, bold red sauce, cheesy mac, and oven-baked perfection — al dente every time.
          </p>
        </motion.div>
      </div>
    </header>
  );
}
