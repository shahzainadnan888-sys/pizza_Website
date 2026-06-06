export type DessertCategory =
  | "cheesecakes"
  | "brownies"
  | "cookies"
  | "ice-cream"
  | "lava-cake";

export type DessertVisual =
  | "cheesecake"
  | "brownie"
  | "cookie"
  | "icecream"
  | "lava";

export type DessertFilter = "all" | DessertCategory;

export type SortOption = "rating" | "price-asc" | "price-desc" | "name";

export interface Dessert {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  category: DessertCategory;
  isFeatured: boolean;
  isNew: boolean;
  visual: DessertVisual;
}

export const DESSERT_CATEGORIES: { id: DessertFilter; label: string; emoji: string }[] = [
  { id: "all", label: "All Desserts", emoji: "🍰" },
  { id: "cheesecakes", label: "Cheesecakes", emoji: "🧁" },
  { id: "brownies", label: "Brownies", emoji: "🍫" },
  { id: "cookies", label: "Cookies", emoji: "🍪" },
  { id: "ice-cream", label: "Ice Cream", emoji: "🍨" },
  { id: "lava-cake", label: "Lava Cake", emoji: "🌋" },
];

export const DESSERT_SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: "rating", label: "Top Rated" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "name", label: "Name A–Z" },
];
