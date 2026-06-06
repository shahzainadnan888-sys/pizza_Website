export type PastaCategory =
  | "alfredo"
  | "red-sauce"
  | "white-sauce"
  | "mac-cheese"
  | "baked";

export type PastaVisual = "alfredo" | "red" | "white" | "mac" | "baked";

export type VegFilter = "all" | "veg" | "non-veg";

export type SortOption = "price-asc" | "price-desc" | "rating" | "name";

export interface Pasta {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  category: PastaCategory;
  isVeg: boolean;
  isSpicy: boolean;
  isPopular: boolean;
  visual: PastaVisual;
}

export const PASTA_TABS: { id: PastaCategory | "all"; label: string; emoji: string }[] = [
  { id: "all", label: "All Pastas", emoji: "🍝" },
  { id: "alfredo", label: "Alfredo", emoji: "🧈" },
  { id: "red-sauce", label: "Red Sauce", emoji: "🍅" },
  { id: "white-sauce", label: "White Sauce", emoji: "🥛" },
  { id: "mac-cheese", label: "Mac & Cheese", emoji: "🧀" },
  { id: "baked", label: "Baked Pasta", emoji: "🔥" },
];

export const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: "rating", label: "Top Rated" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "name", label: "Name A–Z" },
];

export const PASTA_PRICE_MIN = 8;
export const PASTA_PRICE_MAX = 16;
