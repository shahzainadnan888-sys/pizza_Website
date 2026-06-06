"use client";

import { motion } from "framer-motion";
import {
  forwardRef,
  useCallback,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
} from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "outline-dark";

interface RippleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "default" | "lg";
  ripple?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-tomato text-cream shadow-lg shadow-tomato/30 hover:bg-tomato/90 dark:shadow-tomato/20",
  secondary:
    "bg-cheese text-foreground shadow-lg shadow-cheese/40 hover:bg-cheese/90 dark:shadow-cheese/20",
  outline:
    "border-2 border-cream/80 bg-cream/10 text-cream backdrop-blur-sm hover:bg-cream/25 dark:border-foreground/20 dark:bg-surface/50 dark:text-foreground",
  "outline-dark":
    "border-2 border-pizza-orange/40 bg-surface text-foreground shadow-sm hover:border-pizza-orange hover:bg-pizza-orange/5 dark:border-pizza-orange/30",
};

const sizeStyles = {
  default: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export const RippleButton = forwardRef<HTMLButtonElement, RippleButtonProps>(
  (
    {
      variant = "primary",
      size = "lg",
      ripple = true,
      className = "",
      children,
      onClick,
      ...props
    },
    ref,
  ) => {
    const reduced = useReducedMotion();
    const [ripples, setRipples] = useState<Ripple[]>([]);

    const handleClick = useCallback(
      (e: MouseEvent<HTMLButtonElement>) => {
        if (ripple && !reduced) {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const id = Date.now();
          setRipples((prev) => [...prev, { id, x, y }]);
          setTimeout(() => {
            setRipples((prev) => prev.filter((r) => r.id !== id));
          }, 600);
        }
        onClick?.(e);
      },
      [ripple, reduced, onClick],
    );

    return (
      <button
        ref={ref}
        onClick={handleClick}
        className={cn(
          "relative inline-flex items-center justify-center overflow-hidden rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97]",
          variantStyles[variant],
          sizeStyles[size],
          reduced && "hover:translate-y-0 active:scale-100",
          className,
        )}
        {...props}
      >
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            className="pointer-events-none absolute rounded-full bg-white/35"
            style={{ left: r.x, top: r.y, transform: "translate(-50%, -50%)" }}
            initial={{ width: 0, height: 0, opacity: 0.6 }}
            animate={{ width: 280, height: 280, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
        <span className="relative z-10">{children}</span>
      </button>
    );
  },
);

RippleButton.displayName = "RippleButton";
