"use client";

import { motion } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { counterPop } from "@/lib/animations";
import { cn } from "@/lib/cn";

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  label?: string;
}

export function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  duration = 2000,
  className,
  label,
}: AnimatedCounterProps) {
  const reduced = useReducedMotion();
  const { count, ref } = useCountUp(end, duration);
  const display = reduced ? end : count;

  return (
    <motion.div
      ref={ref}
      variants={reduced ? undefined : counterPop}
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.3 }}
      className={cn("text-center", className)}
    >
      <p className="text-4xl font-bold sm:text-5xl">
        {prefix}
        {display.toLocaleString()}
        {suffix}
      </p>
      {label && (
        <p className="mt-1 text-sm font-medium uppercase tracking-wider opacity-70">
          {label}
        </p>
      )}
    </motion.div>
  );
}
