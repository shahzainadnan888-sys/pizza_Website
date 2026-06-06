"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ProductImage } from "@/components/ui/ProductImage";
import { CATEGORY_IMAGES } from "@/lib/images";
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const categories = [
  {
    name: "Pizzas",
    href: "/pizzas",
    count: "24 varieties",
    image: CATEGORY_IMAGES.pizzas,
    description: "Wood-fired classics & cheesy creations",
  },
  {
    name: "Pastas",
    href: "/pastas",
    count: "15 dishes",
    image: CATEGORY_IMAGES.pastas,
    description: "Creamy, saucy, and al dente perfection",
  },
  {
    name: "Drinks",
    href: "/drinks",
    count: "16 options",
    image: CATEGORY_IMAGES.drinks,
    description: "Refreshing sodas, shakes & fresh juices",
  },
  {
    name: "Desserts",
    href: "/desserts",
    count: "15 treats",
    image: CATEGORY_IMAGES.desserts,
    description: "Sweet endings to every cheesy meal",
  },
];

export function FeaturedCategories() {
  return (
    <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          badge="Our Menu"
          title="Featured"
          highlight="Categories"
          description="From sizzling pizzas to sweet desserts — explore everything that makes us deliciously unforgettable."
        />

        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.name}
              variants={scaleIn}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href={cat.href}
                className="group relative block overflow-hidden rounded-3xl bg-surface text-left shadow-lg shadow-pizza-orange/10 transition-shadow hover:shadow-xl hover:shadow-pizza-orange/20 dark:shadow-black/20"
              >
                <div className="relative h-36 overflow-hidden">
                  <ProductImage
                    src={cat.image}
                    alt={cat.name}
                    className="h-full transition-transform duration-300 group-hover:scale-105"
                    rounded="none"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute bottom-3 left-4 text-xl font-bold text-cream">
                    {cat.name}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-sm font-medium text-pizza-orange">{cat.count}</p>
                  <p className="mt-2 text-sm text-foreground/60">{cat.description}</p>
                  <motion.span
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pizza-orange"
                    variants={fadeUp}
                  >
                    Browse
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </motion.span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
