"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { scaleIn } from "@/lib/motion";
import type { Dessert } from "@/types/dessert";
import { DessertVisual } from "./DessertVisual";

interface DessertCardProps {
  dessert: Dessert;
  onAddToCart: (dessert: Dessert) => void;
}

export function DessertCard({ dessert, onAddToCart }: DessertCardProps) {
  return (
    <motion.article
      variants={scaleIn}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="dessert-card-glow group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-md dark:shadow-black/20"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 px-4 pb-2 pt-6 dark:from-pink-950/50 dark:via-rose-950/40 dark:to-purple-950/50">
        <div className="absolute -left-4 top-4 h-20 w-20 rounded-full bg-pink-200/50 blur-2xl dark:bg-pink-500/20" />

        <div className="relative mx-auto h-36 w-36 shrink-0">
          <DessertVisual
            visual={dessert.visual}
            alt={dessert.name}
            className="h-full w-full shadow-md ring-1 ring-black/10 dark:ring-white/10"
          />
        </div>

        <div className="absolute left-4 top-4 flex flex-col gap-1.5">
          {dessert.isFeatured && <Badge variant="tomato">🌟 Featured</Badge>}
          {dessert.isNew && <Badge variant="cheese">✨ New</Badge>}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold leading-tight text-foreground">
            {dessert.name}
          </h3>
          <span className="shrink-0 rounded-full bg-cheese/20 px-2 py-0.5 text-sm font-bold">
            ★ {dessert.rating}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/60 line-clamp-2">
          {dessert.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-2xl font-bold text-rose-500">
            ${dessert.price.toFixed(2)}
          </span>
          <Button
            size="default"
            variant="primary"
            className="bg-rose-500 text-sm shadow-rose-300/30 hover:bg-rose-600"
            onClick={() => onAddToCart(dessert)}
          >
            Add +
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
