"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/animations";
import { staggerContainer, viewportOnce } from "@/lib/motion";

const stats = [
  { end: 50000, suffix: "+", label: "Happy Customers", emoji: "😊" },
  { end: 120, suffix: "+", label: "Menu Items", emoji: "🍽️" },
  { end: 15, suffix: "", label: "Years Serving", emoji: "🏆" },
  { end: 98, suffix: "%", label: "Satisfaction Rate", emoji: "💯" },
];

export function StatsCounter() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-tomato via-pizza-orange to-amber-500 px-4 py-16 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,248,231,0.15)_0%,_transparent_60%)]" />

      <motion.div
        className="relative mx-auto grid max-w-5xl grid-cols-2 gap-10 lg:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
      >
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
            <span className="text-3xl">{stat.emoji}</span>
            <AnimatedCounter
              end={stat.end}
              suffix={stat.suffix}
              className="text-cream"
              label={stat.label}
            />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
