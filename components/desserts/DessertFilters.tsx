"use client";

import type { DessertFilter, SortOption } from "@/types/dessert";
import { DESSERT_CATEGORIES, DESSERT_SORT_OPTIONS } from "@/types/dessert";

interface DessertFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: DessertFilter;
  onCategoryChange: (value: DessertFilter) => void;
  sort: SortOption;
  onSortChange: (value: SortOption) => void;
  featuredOnly: boolean;
  onFeaturedOnlyChange: (value: boolean) => void;
  resultCount: number;
}

export function DessertFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  featuredOnly,
  onFeaturedOnlyChange,
  resultCount,
}: DessertFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:flex-row sm:flex-wrap sm:items-center dark:shadow-black/10">
        <div className="relative min-w-[200px] flex-1">
          <svg
            className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground/40"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8" strokeWidth="2" />
            <path d="M21 21l-4.35-4.35" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search desserts..."
            className="w-full rounded-2xl border border-border bg-[var(--input-bg)] py-3 pl-12 pr-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-400/30"
          />
        </div>

        <button
          type="button"
          onClick={() => onFeaturedOnlyChange(!featuredOnly)}
          className={`rounded-2xl px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${
            featuredOnly
              ? "bg-rose-500 text-cream shadow-sm"
              : "border border-foreground/10 text-foreground/60 hover:border-rose-400 hover:text-rose-500"
          }`}
        >
          🌟 Featured Only
        </button>

        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="rounded-2xl border border-border bg-[var(--input-bg)] px-4 py-3 text-sm font-semibold text-foreground focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-400/30"
        >
          {DESSERT_SORT_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>

        <span className="text-sm font-medium text-foreground/50 sm:ml-auto">
          {resultCount} dessert{resultCount !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {DESSERT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onCategoryChange(cat.id)}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
              category === cat.id
                ? "bg-gradient-to-r from-pink-400 to-rose-500 text-cream shadow-md shadow-rose-200"
                : "border border-border bg-surface-muted text-foreground/60 shadow-sm hover:border-rose-400/40 hover:text-rose-400"
            }`}
          >
            <span>{cat.emoji}</span>
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}
