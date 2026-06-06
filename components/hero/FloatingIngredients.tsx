"use client";

import { motion } from "framer-motion";

type Ingredient = {
  id: string;
  emoji: string;
  top: string;
  left: string;
  size: number;
  duration: number;
  delay: number;
  rotate: number;
};

const ingredients: Ingredient[] = [
  { id: "basil-1", emoji: "🌿", top: "18%", left: "6%", size: 36, duration: 5, delay: 0, rotate: -15 },
  { id: "pepperoni-1", emoji: "🍅", top: "28%", left: "88%", size: 32, duration: 4.5, delay: 0.3, rotate: 12 },
  { id: "mushroom-1", emoji: "🍄", top: "62%", left: "4%", size: 34, duration: 5.5, delay: 0.6, rotate: -8 },
  { id: "olive-1", emoji: "🫒", top: "72%", left: "92%", size: 28, duration: 4.8, delay: 0.2, rotate: 20 },
  { id: "pepper-1", emoji: "🌶️", top: "12%", left: "78%", size: 30, duration: 5.2, delay: 0.8, rotate: -18 },
  { id: "cheese-1", emoji: "🧀", top: "48%", left: "2%", size: 38, duration: 4.2, delay: 0.4, rotate: 10 },
  { id: "herb-1", emoji: "🌱", top: "80%", left: "14%", size: 30, duration: 5.8, delay: 1, rotate: -12 },
  { id: "tomato-1", emoji: "🍅", top: "38%", left: "94%", size: 34, duration: 4.6, delay: 0.5, rotate: 15 },
];

export function FloatingIngredients() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden>
      {ingredients.map((item) => (
        <motion.div
          key={item.id}
          className="absolute select-none drop-shadow-lg"
          style={{
            top: item.top,
            left: item.left,
            fontSize: item.size,
          }}
          animate={{
            y: [0, -20, -8, -24, 0],
            x: [0, 8, -4, 6, 0],
            rotate: [item.rotate, item.rotate + 12, item.rotate - 6, item.rotate + 8, item.rotate],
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
