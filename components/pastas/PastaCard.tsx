"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { scaleIn } from "@/lib/motion";
import type { Pasta } from "@/types/pasta";
import { PastaVisual } from "./PastaVisual";

interface PastaCardProps {
  pasta: Pasta;
  onAddToCart: (pasta: Pasta) => void;
}

export function PastaCard({ pasta, onAddToCart }: PastaCardProps) {
  return (
    <motion.article
      variants={scaleIn}
      whileHover={{ y: -8 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-foreground/5 bg-white shadow-md transition-shadow duration-300 hover:shadow-xl hover:shadow-tomato/10"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-cream to-red-50/50 px-4 pt-4">
        <div className="absolute inset-0 bg-gradient-to-t from-tomato/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <motion.div
          className="relative mx-auto h-40 w-full max-w-[200px]"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <PastaVisual
            visual={pasta.visual}
            alt={pasta.name}
            className="h-full w-full drop-shadow-md"
          />
        </motion.div>

        <div className="absolute left-4 top-4 flex flex-col gap-1.5">
          {pasta.isPopular && <Badge variant="tomato">★ Popular</Badge>}
          {pasta.isSpicy && <Badge variant="orange">🌶️ Spicy</Badge>}
        </div>

        <span
          className={`absolute right-4 top-4 rounded-full px-2 py-0.5 text-xs font-bold ${
            pasta.isVeg ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {pasta.isVeg ? "🌱 Veg" : "🍖 Non-Veg"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold leading-tight text-foreground">
            {pasta.name}
          </h3>
          <span className="flex shrink-0 items-center gap-0.5 rounded-full bg-cheese/20 px-2 py-0.5 text-sm font-bold">
            ★ {pasta.rating}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/60 line-clamp-2">
          {pasta.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-2xl font-bold text-tomato">
            ${pasta.price.toFixed(2)}
          </span>
          <Button
            size="default"
            variant="primary"
            className="text-sm"
            onClick={() => onAddToCart(pasta)}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
