"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState } from "react";
import { MAX_CONFETTI } from "@/lib/animations";
import { Z_INDEX } from "@/lib/z-index";

const COLORS = ["#FFD93D", "#FF6B35", "#E63946", "#FFE566", "#F5C518", "#FF8C42"];
const SHAPES = ["●", "■", "▲", "★"];

interface Particle {
  id: number;
  x: number;
  color: string;
  shape: string;
  rotation: number;
  size: number;
}

function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: COLORS[i % COLORS.length],
    shape: SHAPES[i % SHAPES.length],
    rotation: Math.random() * 360,
    size: 8 + Math.random() * 8,
  }));
}

interface ConfettiProps {
  active: boolean;
  onComplete?: () => void;
}

export function Confetti({ active, onComplete }: ConfettiProps) {
  const [particles] = useState(() => createParticles(MAX_CONFETTI));

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {active && (
        <motion.div
          className="pointer-events-none fixed inset-0 overflow-hidden"
          style={{ zIndex: Z_INDEX.toast }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-hidden
        >
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="absolute top-0 will-change-transform"
              style={{
                left: `${p.x}%`,
                color: p.color,
                fontSize: p.size,
              }}
              initial={{ y: -20, opacity: 1, rotate: 0 }}
              animate={{
                y: "110vh",
                opacity: [1, 1, 0],
                rotate: p.rotation + 720,
                x: [0, (p.id % 2 === 0 ? 1 : -1) * (30 + Math.random() * 40)],
              }}
              transition={{
                duration: 2.5 + Math.random() * 1,
                ease: "easeIn",
                delay: Math.random() * 0.3,
              }}
            >
              {p.shape}
            </motion.span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function useConfetti() {
  const [active, setActive] = useState(false);

  const fire = useCallback(() => {
    setActive(true);
    setTimeout(() => setActive(false), 3500);
  }, []);

  return { active, fire };
}
