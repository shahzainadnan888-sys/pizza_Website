"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { scaleIn, staggerContainer, viewportOnce } from "@/lib/motion";

const reasons = [
  {
    icon: "🔥",
    title: "Fresh from the Oven",
    description: "Every pizza is hand-tossed and baked to golden perfection within minutes of your order.",
    color: "from-orange-400 to-pizza-orange",
  },
  {
    icon: "🧀",
    title: "Extra Cheese Guarantee",
    description: "We don't skimp on cheese — expect generous layers that stretch with every slice.",
    color: "from-cheese to-amber-400",
  },
  {
    icon: "🚀",
    title: "Lightning Fast Delivery",
    description: "Hot pizza at your door in 30 minutes or less. We race the cheese melt clock!",
    color: "from-blue-400 to-indigo-500",
  },
  {
    icon: "🌿",
    title: "Quality Ingredients",
    description: "Farm-fresh veggies, premium meats, and authentic Italian recipes in every bite.",
    color: "from-green-400 to-emerald-500",
  },
  {
    icon: "💛",
    title: "Family Friendly",
    description: "A warm, welcoming vibe perfect for date nights, family dinners, and pizza parties.",
    color: "from-pink-400 to-rose-400",
  },
  {
    icon: "💰",
    title: "Great Value Deals",
    description: "Generous portions, combo bundles, and daily specials that keep your wallet happy.",
    color: "from-violet-400 to-purple-500",
  },
];

export function WhyLoveUs() {
  return (
    <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          badge="💛 The Cheesy Difference"
          title="Why Customers"
          highlight="Love Us"
          description="We're not just a pizza place — we're your neighborhood cheesy happiness headquarters."
        />

        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          {reasons.map((reason) => (
            <motion.div
              key={reason.title}
              variants={scaleIn}
              whileHover={{ y: -6 }}
              className="group rounded-3xl bg-white p-6 shadow-md transition-shadow hover:shadow-xl"
            >
              <div
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${reason.color} text-2xl shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
              >
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
