"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { desserts } from "@/data/desserts";
import { useCartActions } from "@/hooks/useCartActions";
import type { Dessert, DessertFilter, SortOption } from "@/types/dessert";
import { DessertCard } from "./DessertCard";
import { DessertCarousel } from "./DessertCarousel";
import { DessertFilters } from "./DessertFilters";

function sortDesserts(items: Dessert[], sort: SortOption): Dessert[] {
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

export function DessertMenu() {
  const { addDessert } = useCartActions();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<DessertFilter>("all");
  const [sort, setSort] = useState<SortOption>("rating");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const featuredDesserts = useMemo(
    () => desserts.filter((d) => d.isFeatured),
    [],
  );

  const filteredDesserts = useMemo(() => {
    const filtered = desserts.filter((dessert) => {
      const matchesSearch =
        search === "" ||
        dessert.name.toLowerCase().includes(search.toLowerCase()) ||
        dessert.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "all" || dessert.category === category;

      const matchesFeatured = !featuredOnly || dessert.isFeatured;

      return matchesSearch && matchesCategory && matchesFeatured;
    });

    return sortDesserts(filtered, sort);
  }, [search, category, sort, featuredOnly]);

  return (
    <section className="bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <DessertCarousel
            desserts={featuredDesserts}
            onAddToCart={addDessert}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <DessertFilters
            search={search}
            onSearchChange={setSearch}
            category={category}
            onCategoryChange={setCategory}
            sort={sort}
            onSortChange={setSort}
            featuredOnly={featuredOnly}
            onFeaturedOnlyChange={setFeaturedOnly}
            resultCount={filteredDesserts.length}
          />
        </motion.div>

        {filteredDesserts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-surface py-20 text-center"
          >
            <span className="text-6xl">🍰</span>
            <p className="mt-4 text-xl font-bold text-foreground">No desserts found</p>
            <p className="mt-2 text-sm text-foreground/50">
              Try a different category or adjust your search.
            </p>
          </motion.div>
        ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredDesserts.map((dessert) => (
                <DessertCard
                  key={dessert.id}
                  dessert={dessert}
                  onAddToCart={addDessert}
                />
              ))}
            </div>
        )}
      </div>
    </section>
  );
}
