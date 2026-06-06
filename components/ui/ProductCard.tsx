"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { scaleIn } from "@/lib/motion";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Tooltip } from "./Tooltip";

export interface ProductCardProps {
  name: string;
  description: string;
  price: number;
  rating?: number;
  image?: React.ReactNode;
  badge?: string;
  badgeVariant?: "cheese" | "tomato" | "orange" | "cream";
  tag?: string;
  onAddToCart?: () => void;
  onQuickView?: () => void;
  onToggleFavorite?: () => void;
  isFavorite?: boolean;
  className?: string;
  accentColor?: "orange" | "tomato" | "sky" | "rose";
}

const accentPrice: Record<string, string> = {
  orange: "text-pizza-orange",
  tomato: "text-tomato",
  sky: "text-sky-600 dark:text-sky-400",
  rose: "text-rose-500 dark:text-rose-400",
};

export function ProductCard({
  name,
  description,
  price,
  rating,
  image,
  badge,
  badgeVariant = "tomato",
  tag,
  onAddToCart,
  onQuickView,
  onToggleFavorite,
  isFavorite = false,
  className,
  accentColor = "orange",
}: ProductCardProps) {
  return (
    <motion.article
      layout
      variants={scaleIn}
      whileHover={{ y: -8 }}
      className={cn(
        "group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-md transition-shadow hover:shadow-xl dark:shadow-none dark:hover:shadow-lg dark:hover:shadow-pizza-orange/10",
        className,
      )}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-surface-muted to-cream/50 p-4 dark:from-surface-muted dark:to-foreground/5">
        {image && (
          <motion.div
            className="relative mx-auto"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {image}
          </motion.div>
        )}

        {badge && (
          <div className="absolute left-4 top-4 z-10">
            <Badge variant={badgeVariant}>{badge}</Badge>
          </div>
        )}

        {onToggleFavorite && (
          <Tooltip
            content={isFavorite ? "Remove from favorites" : "Save to favorites"}
            side="left"
            wrapperClassName="absolute right-4 top-4 z-10"
          >
            <button
              type="button"
              onClick={onToggleFavorite}
              aria-label={isFavorite ? "Remove favorite" : "Add favorite"}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full shadow-md transition-all hover:scale-110",
                isFavorite
                  ? "bg-tomato text-cream"
                  : "bg-surface/90 text-foreground/50 hover:text-tomato",
              )}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </Tooltip>
        )}

        {onQuickView && (
          <button
            type="button"
            onClick={onQuickView}
            className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-foreground/80 px-4 py-1.5 text-xs font-semibold text-cream opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 hover:bg-foreground dark:bg-cream/90 dark:text-foreground"
          >
            Quick View
          </button>
        )}

        {tag && (
          <span className="absolute bottom-4 right-4 rounded-full bg-surface/90 px-2 py-0.5 text-xs font-bold dark:bg-surface">
            {tag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold leading-tight text-foreground">{name}</h3>
          {rating !== undefined && (
            <span className="shrink-0 rounded-full bg-cheese/20 px-2 py-0.5 text-sm font-bold dark:bg-cheese/10">
              ★ {rating}
            </span>
          )}
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/60 line-clamp-2">
          {description}
        </p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className={cn("text-2xl font-bold", accentPrice[accentColor])}>
            ${price.toFixed(2)}
          </span>
          {onAddToCart && (
            <Tooltip content="Add this item to your cart" side="top">
              <Button size="default" variant="secondary" className="text-sm" onClick={onAddToCart}>
                Add to Cart
              </Button>
            </Tooltip>
          )}
        </div>
      </div>
    </motion.article>
  );
}
