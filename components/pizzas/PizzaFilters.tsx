"use client";

import { motion } from "framer-motion";
import type { PizzaCategory, VegFilter } from "@/types/pizza";
import { PIZZA_CATEGORIES, PRICE_MAX, PRICE_MIN } from "@/types/pizza";

interface PizzaFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: PizzaCategory | "all";
  onCategoryChange: (value: PizzaCategory | "all") => void;
  vegFilter: VegFilter;
  onVegFilterChange: (value: VegFilter) => void;
  priceRange: [number, number];
  onPriceRangeChange: (value: [number, number]) => void;
  resultCount: number;
}

export function PizzaFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  vegFilter,
  onVegFilterChange,
  priceRange,
  onPriceRangeChange,
  resultCount,
}: PizzaFiltersProps) {
  const handleMinChange = (val: number) => {
    onPriceRangeChange([Math.min(val, priceRange[1] - 1), priceRange[1]]);
  };

  const handleMaxChange = (val: number) => {
    onPriceRangeChange([priceRange[0], Math.max(val, priceRange[0] + 1)]);
  };

  return (
    <aside className="space-y-6">
      <div className="rounded-3xl border border-foreground/8 bg-white p-5 shadow-sm lg:sticky lg:top-6">
        <h2 className="text-lg font-bold text-foreground">Find Your Pizza</h2>
        <p className="mt-1 text-sm text-foreground/50">
          {resultCount} pizza{resultCount !== 1 ? "s" : ""} found
        </p>

        <div className="relative mt-5">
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
            placeholder="Search pizzas..."
            className="w-full rounded-2xl border border-foreground/10 bg-cream/50 py-3 pl-12 pr-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-pizza-orange focus:outline-none focus:ring-2 focus:ring-pizza-orange/20"
          />
        </div>

        <div className="mt-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-foreground/50">
            Dietary
          </p>
          <div className="flex rounded-2xl bg-cream p-1">
            {(["all", "veg", "non-veg"] as VegFilter[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => onVegFilterChange(option)}
                className={`flex-1 rounded-xl py-2 text-xs font-semibold capitalize transition-all duration-300 ${
                  vegFilter === option
                    ? "bg-pizza-orange text-cream shadow-md"
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                {option === "non-veg" ? "Non-Veg" : option === "all" ? "All" : "Veg"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-foreground/50">
            Category
          </p>
          <div className="flex flex-wrap gap-2">
            {PIZZA_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
                  category === cat.id
                    ? "bg-cheese text-foreground shadow-sm"
                    : "bg-cream text-foreground/60 hover:bg-cheese/30 hover:text-foreground"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-foreground/50">
              Price Range
            </p>
            <span className="text-sm font-bold text-pizza-orange">
              ${priceRange[0]} – ${priceRange[1]}
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs text-foreground/50">Min</label>
              <input
                type="range"
                min={PRICE_MIN}
                max={PRICE_MAX}
                step={0.5}
                value={priceRange[0]}
                onChange={(e) => handleMinChange(Number(e.target.value))}
                className="price-slider w-full"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-foreground/50">Max</label>
              <input
                type="range"
                min={PRICE_MIN}
                max={PRICE_MAX}
                step={0.5}
                value={priceRange[1]}
                onChange={(e) => handleMaxChange(Number(e.target.value))}
                className="price-slider w-full"
              />
            </div>
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            onSearchChange("");
            onCategoryChange("all");
            onVegFilterChange("all");
            onPriceRangeChange([PRICE_MIN, PRICE_MAX]);
          }}
          className="mt-6 w-full rounded-2xl border border-foreground/10 py-2.5 text-sm font-semibold text-foreground/60 transition-colors hover:border-pizza-orange hover:text-pizza-orange"
        >
          Clear All Filters
        </motion.button>
      </div>
    </aside>
  );
}
