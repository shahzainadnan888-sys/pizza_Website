"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  CheeseDrip,
  FloatingPizzaSlices,
  IngredientParticles,
  TextReveal,
  TextRevealItem,
} from "@/components/animations";
import { useCart } from "@/components/providers/CartProvider";
import { Button } from "@/components/ui/Button";
import { CheeseDrips } from "./CheeseDrips";
import { GiantPizza } from "./GiantPizza";

export function Hero() {
  const { openCart } = useCart();

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-pizza-orange via-amber-500 to-orange-600">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,217,61,0.35)_0%,_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(230,57,70,0.2)_0%,_transparent_50%)]" />

      <CheeseDrip />
      <IngredientParticles />
      <FloatingPizzaSlices />

      <div className="relative z-20 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-10 px-4 pb-16 pt-36 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:px-8 lg:pt-32">
        <TextReveal
          trigger="mount"
          className="flex max-w-xl flex-col items-center text-center lg:items-start lg:text-left"
        >
          <TextRevealItem>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-cream/20 px-4 py-1.5 text-sm font-medium text-cream backdrop-blur-sm">
              <span className="text-lg">🍕</span>
              Cheesy &amp; Tasty Pizzas
            </span>
          </TextRevealItem>

          <TextRevealItem>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-7xl">
              Extra Cheese,{" "}
              <span className="bg-gradient-to-r from-cheese via-amber-200 to-cheese bg-clip-text text-transparent">
                Extra Happiness
              </span>
            </h1>
          </TextRevealItem>

          <TextRevealItem>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-cream/90 sm:text-xl">
              Freshly baked pizzas loaded with flavor and overflowing with cheese.
            </p>
          </TextRevealItem>

          <TextRevealItem>
            <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
              <Button variant="primary" onClick={openCart}>
                Order Now
              </Button>
              <Link
                href="/pizzas"
                className="inline-flex h-12 items-center justify-center rounded-full border-2 border-cream/80 bg-cream/10 px-8 text-lg font-semibold text-cream backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream/25 active:scale-95"
              >
                Explore Menu
              </Link>
            </div>
          </TextRevealItem>

          <TextRevealItem>
            <div className="mt-10 flex items-center gap-6 text-cream/80">
              <div className="text-center">
                <p className="text-2xl font-bold text-cheese">50+</p>
                <p className="text-xs uppercase tracking-wider">Toppings</p>
              </div>
              <div className="h-8 w-px bg-cream/30" />
              <div className="text-center">
                <p className="text-2xl font-bold text-cheese">30min</p>
                <p className="text-xs uppercase tracking-wider">Delivery</p>
              </div>
              <div className="h-8 w-px bg-cream/30" />
              <div className="text-center">
                <p className="text-2xl font-bold text-cheese">4.9★</p>
                <p className="text-xs uppercase tracking-wider">Rating</p>
              </div>
            </div>
          </TextRevealItem>
        </TextReveal>

        <motion.div
          className="relative w-full max-w-xl lg:max-w-none lg:flex-1"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <GiantPizza />
          <CheeseDrips />
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="flex flex-col items-center gap-1 text-cream/60"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 14L4 8h12L10 14z" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
