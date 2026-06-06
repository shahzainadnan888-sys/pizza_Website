export type PizzaCategory =
  | "classic"
  | "cheese"
  | "meat"
  | "veggie"
  | "spicy"
  | "signature";

export type PizzaVisual =
  | "margherita"
  | "cheese"
  | "pepperoni"
  | "veggie"
  | "bbq"
  | "hawaiian"
  | "white"
  | "meat"
  | "spicy";

export type VegFilter = "all" | "veg" | "non-veg";

export interface Pizza {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  category: PizzaCategory;
  isVeg: boolean;
  isBestseller: boolean;
  visual: PizzaVisual;
}

export const PIZZA_CATEGORIES: { id: PizzaCategory | "all"; label: string }[] = [
  { id: "all", label: "All Pizzas" },
  { id: "classic", label: "Classic" },
  { id: "cheese", label: "Cheese" },
  { id: "meat", label: "Meat" },
  { id: "veggie", label: "Veggie" },
  { id: "spicy", label: "Spicy" },
  { id: "signature", label: "Signature" },
];

export const PRICE_MIN = 10;
export const PRICE_MAX = 19;
