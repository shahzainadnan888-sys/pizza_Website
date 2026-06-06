"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const visiblePages = pages.filter((p) => {
    if (totalPages <= 7) return true;
    if (p === 1 || p === totalPages) return true;
    return Math.abs(p - currentPage) <= 1;
  });

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center justify-center gap-1", className)}
    >
      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-sm font-semibold transition-colors hover:border-pizza-orange disabled:opacity-40 disabled:hover:border-border"
        aria-label="Previous page"
      >
        ←
      </motion.button>

      {visiblePages.map((page, i) => {
        const prev = visiblePages[i - 1];
        const showEllipsis = prev !== undefined && page - prev > 1;

        return (
          <span key={page} className="flex items-center gap-1">
            {showEllipsis && (
              <span className="px-2 text-foreground/40">…</span>
            )}
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => onPageChange(page)}
              className={cn(
                "flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-sm font-semibold transition-all",
                currentPage === page
                  ? "bg-pizza-orange text-cream shadow-md shadow-pizza-orange/25"
                  : "border border-border bg-surface text-foreground/70 hover:border-pizza-orange hover:text-pizza-orange",
              )}
              aria-label={`Page ${page}`}
              aria-current={currentPage === page ? "page" : undefined}
            >
              {page}
            </motion.button>
          </span>
        );
      })}

      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-sm font-semibold transition-colors hover:border-pizza-orange disabled:opacity-40 disabled:hover:border-border"
        aria-label="Next page"
      >
        →
      </motion.button>
    </nav>
  );
}
