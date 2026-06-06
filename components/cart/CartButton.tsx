"use client";

import { motion } from "framer-motion";
import { useCart } from "@/components/providers/CartProvider";
import { cn } from "@/lib/cn";
import { Tooltip } from "@/components/ui/Tooltip";

interface CartButtonProps {
  className?: string;
}

export function CartButton({ className }: CartButtonProps) {
  const { itemCount, toggleCart } = useCart();

  return (
    <Tooltip
      content={itemCount > 0 ? `View cart (${itemCount} items)` : "Your cart is empty"}
      side="bottom"
    >
      <button
        type="button"
        onClick={toggleCart}
        aria-label={`Shopping cart, ${itemCount} items`}
        className={cn(
          "relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-muted text-lg transition-all hover:scale-110 hover:border-pizza-orange",
          className,
        )}
      >
        🛒
        {itemCount > 0 && (
          <motion.span
            key={itemCount}
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-pizza-orange px-1 text-[10px] font-bold text-cream shadow-md"
          >
            {itemCount > 99 ? "99+" : itemCount}
          </motion.span>
        )}
      </button>
    </Tooltip>
  );
}
