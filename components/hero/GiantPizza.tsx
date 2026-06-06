"use client";

import { motion } from "framer-motion";
import { ProductImage } from "@/components/ui/ProductImage";
import { HERO_IMAGE } from "@/lib/images";

export function GiantPizza() {
  return (
    <motion.div
      className="relative mx-auto w-[min(92vw,560px)]"
      initial={{ opacity: 0, scale: 0.8, y: 60 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="relative aspect-square"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <ProductImage
          src={HERO_IMAGE}
          alt="Fresh cheesy pizza"
          className="aspect-square drop-shadow-2xl"
          rounded="full"
          priority
          sizes="(max-width: 1024px) 92vw, 560px"
        />
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 via-transparent to-black/10" />

        <motion.div
          className="absolute -right-4 top-1/4 h-16 w-20 rounded-full bg-cheese/80 blur-sm"
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
        <motion.div
          className="absolute -left-2 bottom-1/3 h-12 w-16 rounded-full bg-amber-300/70 blur-sm"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
        />
      </motion.div>

      <div className="absolute -inset-8 -z-10 rounded-full bg-cheese/20 blur-3xl" />
      <div className="absolute -inset-4 -z-10 rounded-full bg-pizza-orange/15 blur-2xl" />
    </motion.div>
  );
}
