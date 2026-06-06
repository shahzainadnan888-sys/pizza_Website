import { cn } from "@/lib/cn";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "cheese" | "tomato" | "orange" | "cream";
  className?: string;
}

const variants = {
  cheese:
    "bg-cheese/20 text-foreground border-cheese/40 dark:bg-cheese/15 dark:text-cheese",
  tomato:
    "bg-tomato/15 text-tomato border-tomato/30 dark:bg-tomato/20 dark:text-tomato",
  orange:
    "bg-pizza-orange/15 text-pizza-orange border-pizza-orange/30 dark:bg-pizza-orange/20",
  cream:
    "bg-surface text-foreground border-border dark:bg-surface-muted dark:border-border",
};

export function Badge({
  children,
  variant = "cheese",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
