"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { scaleIn } from "@/lib/motion";
import type { Drink } from "@/types/drink";
import { DrinkVisual } from "./DrinkVisual";

interface DrinkCardProps {
  drink: Drink;
  onQuickView: (drink: Drink) => void;
  onAddToCart: (drink: Drink) => void;
}

export function DrinkCard({ drink, onQuickView, onAddToCart }: DrinkCardProps) {
  return (
    <motion.article
      variants={scaleIn}
      whileHover={{ y: -10, rotate: 1 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-foreground/5 bg-white shadow-md transition-shadow duration-300 hover:shadow-xl hover:shadow-sky-200/50"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-50 px-4 pt-6">
        <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-sky-200/40 blur-2xl" />

        <motion.div
          className="relative mx-auto h-44 w-32"
          whileHover={{ scale: 1.1, y: -4 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <DrinkVisual
            visual={drink.visual}
            alt={drink.name}
            className="h-full w-full"
          />
        </motion.div>

        <div className="absolute left-4 top-4 flex flex-col gap-1.5">
          {drink.isFeatured && <Badge variant="orange">⭐ Featured</Badge>}
          {drink.isNew && <Badge variant="cheese">✨ New</Badge>}
        </div>

        <button
          type="button"
          onClick={() => onQuickView(drink)}
          className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-foreground/75 px-4 py-1.5 text-xs font-semibold text-cream opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 hover:bg-foreground"
        >
          Quick View
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold leading-tight text-foreground">
            {drink.name}
          </h3>
          <span className="shrink-0 rounded-full bg-cheese/20 px-2 py-0.5 text-sm font-bold">
            ★ {drink.rating}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/60 line-clamp-2">
          {drink.description}
        </p>

        <div className="mt-3 text-xs font-medium text-foreground/40">
          {drink.size}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-2xl font-bold text-sky-600">
            ${drink.price.toFixed(2)}
          </span>
          <Button
            size="default"
            variant="primary"
            className="bg-sky-500 text-sm shadow-sky-300/30 hover:bg-sky-600"
            onClick={() => onAddToCart(drink)}
          >
            Add +
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
