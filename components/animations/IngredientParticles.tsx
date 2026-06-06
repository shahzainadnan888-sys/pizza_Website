"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MAX_PARTICLES } from "@/lib/animations";
import { cn } from "@/lib/cn";

const ingredients = [
  { id: "basil", emoji: "🌿", top: "18%", left: "6%", size: 32, duration: 5, delay: 0, rotate: -15 },
  { id: "tomato", emoji: "🍅", top: "28%", left: "88%", size: 28, duration: 4.5, delay: 0.3, rotate: 12 },
  { id: "mushroom", emoji: "🍄", top: "62%", left: "4%", size: 30, duration: 5.5, delay: 0.6, rotate: -8 },
  { id: "olive", emoji: "🫒", top: "72%", left: "92%", size: 26, duration: 4.8, delay: 0.2, rotate: 20 },
  { id: "pepper", emoji: "🌶️", top: "12%", left: "78%", size: 28, duration: 5.2, delay: 0.8, rotate: -18 },
  { id: "cheese", emoji: "🧀", top: "48%", left: "2%", size: 34, duration: 4.2, delay: 0.4, rotate: 10 },
].slice(0, MAX_PARTICLES);

interface IngredientParticlesProps {
  className?: string;
  density?: "low" | "normal";
}

export function IngredientParticles({ className, density = "normal" }: IngredientParticlesProps) {
  const reduced = useReducedMotion();
  if (reduced) return null;

  const items = density === "low" ? ingredients.slice(0, 4) : ingredients;

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 z-10 overflow-hidden", className)}
      aria-hidden
      style={{ contain: "layout style" }}
    >
      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute select-none drop-shadow-md will-change-transform"
          style={{ top: item.top, left: item.left, fontSize: item.size }}
          animate={{
            y: [0, -16, -6, -20, 0],
            x: [0, 6, -3, 5, 0],
            rotate: [item.rotate, item.rotate + 10, item.rotate - 5, item.rotate + 7, item.rotate],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: item.delay,
          }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
}
