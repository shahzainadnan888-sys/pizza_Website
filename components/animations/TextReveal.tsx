"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { textRevealContainer, textRevealItem } from "@/lib/animations";
import { cn } from "@/lib/cn";
import { type ReactNode } from "react";

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
  trigger?: "mount" | "scroll";
}

export function TextReveal({
  children,
  className,
  as = "div",
  trigger = "scroll",
}: TextRevealProps) {
  const reduced = useReducedMotion();
  const Component = motion[as];

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const animProps =
    trigger === "mount"
      ? { initial: "hidden" as const, animate: "visible" as const }
      : { initial: "hidden" as const, whileInView: "visible" as const, viewport: { once: true, amount: 0.3 } };

  return (
    <Component
      className={cn(className)}
      variants={textRevealContainer}
      {...animProps}
    >
      {children}
    </Component>
  );
}

export function TextRevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={textRevealItem} className={className}>
      {children}
    </motion.div>
  );
}
