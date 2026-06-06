"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Tooltip } from "@/components/ui/Tooltip";
import type { Pizza } from "@/types/pizza";
import { PizzaVisual } from "./PizzaVisual";

interface PizzaCardProps {
  pizza: Pizza;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onQuickView: (pizza: Pizza) => void;
  onAddToCart: (pizza: Pizza) => void;
}

export function PizzaCard({
  pizza,
  isFavorite,
  onToggleFavorite,
  onQuickView,
  onAddToCart,
}: PizzaCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="pizza-card-glow group flex flex-col overflow-hidden rounded-3xl border border-foreground/5 bg-white shadow-md"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-cream to-amber-50 p-4">
        <motion.button
          type="button"
          onClick={() => onQuickView(pizza)}
          className="relative mx-auto block h-44 w-full max-w-[220px] cursor-pointer"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.25 }}
          aria-label={`Quick view ${pizza.name}`}
        >
          <PizzaVisual
            visual={pizza.visual}
            alt={pizza.name}
            className="h-full w-full drop-shadow-lg"
          />
        </motion.button>

        <div className="absolute left-4 top-4 flex flex-col gap-1.5">
          {pizza.isBestseller && <Badge variant="tomato">★ Bestseller</Badge>}
        </div>

        <Tooltip
          content={isFavorite ? "Remove from favorites" : "Save to favorites"}
          side="left"
          wrapperClassName="absolute right-4 top-4 z-10"
        >
          <button
            type="button"
            onClick={() => onToggleFavorite(pizza.id)}
            aria-label={isFavorite ? "Remove favorite" : "Add favorite"}
            className={`flex h-10 w-10 items-center justify-center rounded-full shadow-md transition-all hover:scale-110 ${
              isFavorite
                ? "bg-tomato text-cream"
                : "bg-white/90 text-foreground/50 hover:text-tomato"
            }`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill={isFavorite ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </Tooltip>

        <span
          className={`absolute bottom-4 right-4 rounded-full px-2 py-0.5 text-xs font-bold ${
            pizza.isVeg ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {pizza.isVeg ? "🌱 Veg" : "🍖 Non-Veg"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold leading-tight text-foreground">
            {pizza.name}
          </h3>
          <span className="flex shrink-0 items-center gap-0.5 rounded-full bg-cheese/20 px-2 py-0.5 text-sm font-bold">
            ★ {pizza.rating}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/60 line-clamp-2">
          {pizza.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-2xl font-bold text-pizza-orange">
            ${pizza.price.toFixed(2)}
          </span>
          <Tooltip content="Add this pizza to your cart" side="top">
            <Button
              size="default"
              variant="secondary"
              className="text-sm"
              onClick={() => onAddToCart(pizza)}
            >
              Add to Cart
            </Button>
          </Tooltip>
        </div>
      </div>
    </motion.article>
  );
}
