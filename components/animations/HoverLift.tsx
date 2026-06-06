"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hoverLift, hoverLiftReduced } from "@/lib/animations";
import { cn } from "@/lib/cn";
import { type ReactNode } from "react";

interface HoverLiftProps {
  children: ReactNode;
  className?: string;
  lift?: number;
  glow?: boolean;
}

export function HoverLift({
  children,
  className,
  lift = -8,
  glow = false,
}: HoverLiftProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      whileHover={reduced ? hoverLiftReduced : { y: lift, transition: hoverLift.transition }}
      className={cn(
        "transition-shadow duration-300",
        glow && "hover:shadow-xl hover:shadow-pizza-orange/15 dark:hover:shadow-cheese/10",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
