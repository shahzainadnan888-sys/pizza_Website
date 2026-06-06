"use client";

import { motion } from "framer-motion";

const cheeseParticles = [
  { x: -60, y: -40, delay: 0, size: 10 },
  { x: 70, y: -50, delay: 0.3, size: 8 },
  { x: -50, y: 50, delay: 0.6, size: 12 },
  { x: 65, y: 45, delay: 0.2, size: 9 },
  { x: 0, y: -70, delay: 0.5, size: 11 },
  { x: -75, y: 10, delay: 0.8, size: 7 },
  { x: 80, y: -10, delay: 0.4, size: 10 },
  { x: 30, y: 65, delay: 0.7, size: 8 },
];

const cheeseDrips = [
  { x: -18, height: 28, delay: 0 },
  { x: -6, height: 36, delay: 0.2 },
  { x: 6, height: 32, delay: 0.1 },
  { x: 18, height: 26, delay: 0.3 },
];

interface CheeseLoaderProps {
  text?: string;
}

export function CheeseLoader({ text = "Adding Extra Cheese..." }: CheeseLoaderProps) {
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
        {cheeseParticles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-cheese shadow-sm"
            style={{ width: p.size, height: p.size }}
            animate={{
              x: [p.x, p.x + 12, p.x - 8, p.x],
              y: [p.y, p.y - 20, p.y - 10, p.y],
              opacity: [0.4, 1, 0.6, 0.4],
              scale: [0.8, 1.1, 0.9, 0.8],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
            }}
          />
        ))}

        <motion.div
          className="relative"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        >
          <svg
            viewBox="0 0 200 200"
            className="h-36 w-36 drop-shadow-2xl sm:h-44 sm:w-44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="100" cy="100" r="92" fill="#D4A03A" />
            <circle cx="100" cy="100" r="85" fill="#E8B84B" stroke="#C47F17" strokeWidth="3" />
            <circle cx="100" cy="100" r="75" fill="url(#loaderCheese)" />
            <circle cx="75" cy="85" r="11" fill="#C0392B" />
            <circle cx="115" cy="75" r="10" fill="#C0392B" />
            <circle cx="130" cy="105" r="11" fill="#C0392B" />
            <circle cx="95" cy="120" r="10" fill="#C0392B" />
            <circle cx="70" cy="110" r="9" fill="#C0392B" />
            <defs>
              <radialGradient id="loaderCheese" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#FFE566" />
                <stop offset="60%" stopColor="#FFD93D" />
                <stop offset="100%" stopColor="#F5C518" />
              </radialGradient>
            </defs>
          </svg>
        </motion.div>

        <div className="pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-1">
          {cheeseDrips.map((drip, i) => (
            <motion.div
              key={i}
              className="w-2 origin-top rounded-b-full bg-gradient-to-b from-amber-200 via-cheese to-amber-400"
              style={{ height: drip.height, marginLeft: drip.x }}
              animate={{
                scaleY: [1, 1.5, 0.9, 1.35, 1],
                opacity: [0.7, 1, 0.8, 1, 0.7],
              }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: drip.delay,
              }}
            />
          ))}
        </div>

        <motion.div
          className="pointer-events-none absolute -top-2 left-1/2 h-3 w-16 -translate-x-1/2 rounded-full bg-cheese/80"
          animate={{
            scaleX: [1, 1.4, 0.9, 1.3, 1],
            scaleY: [1, 0.7, 1.1, 0.8, 1],
          }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <p className="text-xl font-bold text-cream sm:text-2xl">{text}</p>
        <motion.div
          className="mt-2 flex justify-center gap-1"
          initial="hidden"
          animate="visible"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-2 w-2 rounded-full bg-cheese"
              animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
