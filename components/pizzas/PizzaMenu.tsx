"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { pizzas } from "@/data/pizzas";
import { useCartActions } from "@/hooks/useCartActions";
import type { Pizza, PizzaCategory, VegFilter } from "@/types/pizza";
import { PRICE_MAX, PRICE_MIN } from "@/types/pizza";
import { PizzaCard } from "./PizzaCard";
import { PizzaFilters } from "./PizzaFilters";
import { PizzaQuickViewModal } from "./PizzaQuickViewModal";

export function PizzaMenu() {
  const { addPizza } = useCartActions();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<PizzaCategory | "all">("all");
  const [vegFilter, setVegFilter] = useState<VegFilter>("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([PRICE_MIN, PRICE_MAX]);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [quickViewPizza, setQuickViewPizza] = useState<Pizza | null>(null);

  const filteredPizzas = useMemo(() => {
    return pizzas.filter((pizza) => {
      const matchesSearch =
        search === "" ||
        pizza.name.toLowerCase().includes(search.toLowerCase()) ||
        pizza.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory = category === "all" || pizza.category === category;

      const matchesVeg =
        vegFilter === "all" ||
        (vegFilter === "veg" && pizza.isVeg) ||
        (vegFilter === "non-veg" && !pizza.isVeg);

      const matchesPrice =
        pizza.price >= priceRange[0] && pizza.price <= priceRange[1];

      return matchesSearch && matchesCategory && matchesVeg && matchesPrice;
    });
  }, [search, category, vegFilter, priceRange]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <>
      <section className="bg-background px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[280px_1fr]">
          <PizzaFilters
            search={search}
            onSearchChange={setSearch}
            category={category}
            onCategoryChange={setCategory}
            vegFilter={vegFilter}
            onVegFilterChange={setVegFilter}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            resultCount={filteredPizzas.length}
          />

          <div>
            {filteredPizzas.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-foreground/15 bg-white py-20 text-center"
              >
                <span className="text-6xl">🍕</span>
                <p className="mt-4 text-xl font-bold text-foreground">No pizzas found</p>
                <p className="mt-2 text-sm text-foreground/50">
                  Try adjusting your filters or search term.
                </p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredPizzas.map((pizza) => (
                  <PizzaCard
                    key={pizza.id}
                    pizza={pizza}
                    isFavorite={favorites.has(pizza.id)}
                    onToggleFavorite={toggleFavorite}
                    onQuickView={setQuickViewPizza}
                    onAddToCart={addPizza}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <PizzaQuickViewModal
        pizza={quickViewPizza}
        isFavorite={quickViewPizza ? favorites.has(quickViewPizza.id) : false}
        onClose={() => setQuickViewPizza(null)}
        onToggleFavorite={toggleFavorite}
        onAddToCart={addPizza}
      />
    </>
  );
}
