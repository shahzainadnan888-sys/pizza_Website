"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { pastas } from "@/data/pastas";
import { useCartActions } from "@/hooks/useCartActions";
import type { Pasta, PastaCategory, SortOption, VegFilter } from "@/types/pasta";
import { PastaCard } from "./PastaCard";
import { PastaFilters } from "./PastaFilters";
import { PastaTabs } from "./PastaTabs";

function sortPastas(items: Pasta[], sort: SortOption): Pasta[] {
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

export function PastaMenu() {
  const { addPasta } = useCartActions();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<PastaCategory | "all">("all");
  const [vegFilter, setVegFilter] = useState<VegFilter>("all");
  const [spicyOnly, setSpicyOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>("rating");

  const filteredPastas = useMemo(() => {
    const filtered = pastas.filter((pasta) => {
      const matchesSearch =
        search === "" ||
        pasta.name.toLowerCase().includes(search.toLowerCase()) ||
        pasta.description.toLowerCase().includes(search.toLowerCase());

      const matchesTab = activeTab === "all" || pasta.category === activeTab;

      const matchesVeg =
        vegFilter === "all" ||
        (vegFilter === "veg" && pasta.isVeg) ||
        (vegFilter === "non-veg" && !pasta.isVeg);

      const matchesSpicy = !spicyOnly || pasta.isSpicy;

      return matchesSearch && matchesTab && matchesVeg && matchesSpicy;
    });

    return sortPastas(filtered, sort);
  }, [search, activeTab, vegFilter, spicyOnly, sort]);

  return (
    <section className="bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <PastaTabs activeTab={activeTab} onTabChange={setActiveTab} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <PastaFilters
            search={search}
            onSearchChange={setSearch}
            vegFilter={vegFilter}
            onVegFilterChange={setVegFilter}
            spicyOnly={spicyOnly}
            onSpicyOnlyChange={setSpicyOnly}
            sort={sort}
            onSortChange={setSort}
            resultCount={filteredPastas.length}
          />
        </motion.div>

        {filteredPastas.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-foreground/15 bg-white py-20 text-center"
          >
            <span className="text-6xl">🍝</span>
            <p className="mt-4 text-xl font-bold text-foreground">No pastas found</p>
            <p className="mt-2 text-sm text-foreground/50">
              Try a different tab or adjust your filters.
            </p>
          </motion.div>
        ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPastas.map((pasta) => (
                <PastaCard
                  key={pasta.id}
                  pasta={pasta}
                  onAddToCart={addPasta}
                />
              ))}
            </div>
        )}
      </div>
    </section>
  );
}
