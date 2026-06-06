export type DrinkCategory =
  | "soft-drinks"
  | "fresh-juices"
  | "milkshakes"
  | "mocktails";

export type DrinkVisual = "soda" | "juice" | "shake" | "mocktail";

export type DrinkFilter = "all" | DrinkCategory;

export type SortOption = "rating" | "price-asc" | "price-desc" | "name";

export interface Drink {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  category: DrinkCategory;
  isFeatured: boolean;
  isNew: boolean;
  visual: DrinkVisual;
  size: string;
}

export const DRINK_CATEGORIES: { id: DrinkFilter; label: string; emoji: string }[] = [
  { id: "all", label: "All Drinks", emoji: "🥤" },
  { id: "soft-drinks", label: "Soft Drinks", emoji: "🫧" },
  { id: "fresh-juices", label: "Fresh Juices", emoji: "🍊" },
  { id: "milkshakes", label: "Milkshakes", emoji: "🥛" },
  { id: "mocktails", label: "Mocktails", emoji: "🍹" },
];

export const DRINK_SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: "rating", label: "Top Rated" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "name", label: "Name A–Z" },
];
