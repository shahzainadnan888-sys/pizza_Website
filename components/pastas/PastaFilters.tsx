"use client";

import type { SortOption, VegFilter } from "@/types/pasta";
import { SORT_OPTIONS } from "@/types/pasta";

interface PastaFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  vegFilter: VegFilter;
  onVegFilterChange: (value: VegFilter) => void;
  spicyOnly: boolean;
  onSpicyOnlyChange: (value: boolean) => void;
  sort: SortOption;
  onSortChange: (value: SortOption) => void;
  resultCount: number;
}

export function PastaFilters({
  search,
  onSearchChange,
  vegFilter,
  onVegFilterChange,
  spicyOnly,
  onSpicyOnlyChange,
  sort,
  onSortChange,
  resultCount,
}: PastaFiltersProps) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-foreground/8 bg-white p-5 shadow-sm sm:flex-row sm:flex-wrap sm:items-center">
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
          placeholder="Search pastas..."
          className="w-full rounded-2xl border border-foreground/10 bg-cream/50 py-3 pl-12 pr-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-tomato focus:outline-none focus:ring-2 focus:ring-tomato/20"
        />
      </div>

      <div className="flex rounded-2xl bg-cream p-1">
        {(["all", "veg", "non-veg"] as VegFilter[]).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onVegFilterChange(option)}
            className={`rounded-xl px-3 py-2 text-xs font-semibold capitalize transition-all duration-300 sm:px-4 ${
              vegFilter === option
                ? "bg-tomato text-cream shadow-sm"
                : "text-foreground/60 hover:text-foreground"
            }`}
          >
            {option === "non-veg" ? "Non-Veg" : option === "all" ? "All" : "Veg"}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onSpicyOnlyChange(!spicyOnly)}
        className={`rounded-2xl px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${
          spicyOnly
            ? "bg-pizza-orange text-cream shadow-sm"
            : "border border-foreground/10 text-foreground/60 hover:border-pizza-orange hover:text-pizza-orange"
        }`}
      >
        🌶️ Spicy Only
      </button>

      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
        className="rounded-2xl border border-foreground/10 bg-cream/50 px-4 py-3 text-sm font-semibold text-foreground focus:border-tomato focus:outline-none focus:ring-2 focus:ring-tomato/20"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.label}
          </option>
        ))}
      </select>

      <span className="text-sm font-medium text-foreground/50 sm:ml-auto">
        {resultCount} result{resultCount !== 1 ? "s" : ""}
      </span>
    </div>
  );
}
