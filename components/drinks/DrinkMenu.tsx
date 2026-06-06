"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { drinks } from "@/data/drinks";
import { useCartActions } from "@/hooks/useCartActions";
import type { Drink, DrinkFilter, SortOption } from "@/types/drink";
import { DrinkCard } from "./DrinkCard";
import { DrinkFilters } from "./DrinkFilters";
import { DrinkQuickViewModal } from "./DrinkQuickViewModal";
import { DrinkSlider } from "./DrinkSlider";

function sortDrinks(items: Drink[], sort: SortOption): Drink[] {
  const sorted = [...items];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "name":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return sorted;
  }
}

export function DrinkMenu() {
  const { addDrink } = useCartActions();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<DrinkFilter>("all");
  const [sort, setSort] = useState<SortOption>("rating");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [quickViewDrink, setQuickViewDrink] = useState<Drink | null>(null);

  const featuredDrinks = useMemo(
    () => drinks.filter((d) => d.isFeatured),
    [],
  );

  const filteredDrinks = useMemo(() => {
    const filtered = drinks.filter((drink) => {
      const matchesSearch =
        search === "" ||
        drink.name.toLowerCase().includes(search.toLowerCase()) ||
        drink.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "all" || drink.category === category;

      const matchesFeatured = !featuredOnly || drink.isFeatured;

      return matchesSearch && matchesCategory && matchesFeatured;
    });

    return sortDrinks(filtered, sort);
  }, [search, category, sort, featuredOnly]);

  return (
    <>
      <section className="bg-background px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <DrinkSlider
              drinks={featuredDrinks}
              onQuickView={setQuickViewDrink}
              onAddToCart={addDrink}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <DrinkFilters
              search={search}
              onSearchChange={setSearch}
              category={category}
              onCategoryChange={setCategory}
              sort={sort}
              onSortChange={setSort}
              featuredOnly={featuredOnly}
              onFeaturedOnlyChange={setFeaturedOnly}
              resultCount={filteredDrinks.length}
            />
          </motion.div>

          {filteredDrinks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-foreground/15 bg-white py-20 text-center"
            >
              <span className="text-6xl">🥤</span>
              <p className="mt-4 text-xl font-bold text-foreground">No drinks found</p>
              <p className="mt-2 text-sm text-foreground/50">
                Try a different category or adjust your search.
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredDrinks.map((drink) => (
                <DrinkCard
                  key={drink.id}
                  drink={drink}
                  onQuickView={setQuickViewDrink}
                  onAddToCart={addDrink}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <DrinkQuickViewModal
        drink={quickViewDrink}
        onClose={() => setQuickViewDrink(null)}
        onAddToCart={addDrink}
      />
    </>
  );
}
