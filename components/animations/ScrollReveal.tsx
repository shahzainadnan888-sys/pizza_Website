"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { fadeUp, scaleIn, slideInLeft, slideInRight, viewportLight } from "@/lib/animations";
import { cn } from "@/lib/cn";
import { type ReactNode } from "react";

type RevealVariant = "fadeUp" | "scaleIn" | "slideLeft" | "slideRight";

const variants = {
  fadeUp,
  scaleIn,
  slideLeft: slideInLeft,
  slideRight: slideInRight,
};

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
}

export function ScrollReveal({
  children,
  className,
  variant = "fadeUp",
  delay = 0,
}: ScrollRevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportLight}
      variants={variants[variant]}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
