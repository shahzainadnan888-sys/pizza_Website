import type { DessertVisual } from "@/types/dessert";
import type { DrinkVisual } from "@/types/drink";
import type { PastaVisual } from "@/types/pasta";
import type { PizzaVisual } from "@/types/pizza";

function cdn(id: string, width = 640) {
  return `https://images.unsplash.com/${id}?w=${width}&q=75&fm=jpg&auto=format&fit=crop`;
}

/** Local assets load instantly; CDN used where local files are unavailable. */
export const PIZZA_IMAGES: Record<PizzaVisual, string> = {
  margherita: cdn("photo-1574071318508-1cdbab80d002"),
  cheese: cdn("photo-1513104890138-7c749659a591"),
  pepperoni: cdn("photo-1719115144585-d4cf6b606563"),
  veggie: cdn("photo-1565299624946-b28f40a0ae38"),
  bbq: cdn("photo-1719115144585-d4cf6b606563"),
  hawaiian: cdn("photo-1574071318508-1cdbab80d002"),
  white: cdn("photo-1513104890138-7c749659a591"),
  meat: cdn("photo-1719115144585-d4cf6b606563"),
  spicy: cdn("photo-1719115144585-d4cf6b606563"),
};

export const PASTA_IMAGES: Record<PastaVisual, string> = {
  alfredo: cdn("photo-1771350724065-d59ac76aeffc"),
  red: cdn("photo-1749169337822-d875fd6f4c9d"),
  white: cdn("photo-1727355819370-5646696bf71d"),
  mac: cdn("photo-1771350724065-d59ac76aeffc"),
  baked: cdn("photo-1749169337822-d875fd6f4c9d"),
};

export const DRINK_IMAGES: Record<DrinkVisual, string> = {
  soda: cdn("photo-1775670360513-6a29d380a28f"),
  juice: cdn("photo-1619640911626-4a108282e45a"),
  shake: cdn("photo-1761637592257-3c5911ae5a3a"),
  mocktail: cdn("photo-1551024709-8f23befc6f87"),
};

export const DESSERT_IMAGES: Record<DessertVisual, string> = {
  cheesecake: cdn("photo-1745427908327-bb4b100d6809"),
  brownie: cdn("photo-1766413580427-88906bbd722d"),
  cookie: cdn("photo-1776343801549-c1e012f9ba79"),
  icecream: cdn("photo-1563805042-7684c019e1cb"),
  lava: cdn("photo-1762631176801-76ceba0814ab"),
};

export const CATEGORY_IMAGES = {
  pizzas: cdn("photo-1513104890138-7c749659a591"),
  pastas: cdn("photo-1749169337822-d875fd6f4c9d"),
  drinks: DRINK_IMAGES.shake,
  desserts: DESSERT_IMAGES.cheesecake,
} as const;

export const HERO_IMAGE = cdn("photo-1565299624946-b28f40a0ae38", 900);

export const DEAL_IMAGES = {
  family: cdn("photo-1719115144585-d4cf6b606563"),
  cheese: cdn("photo-1513104890138-7c749659a591"),
  lunch: cdn("photo-1574071318508-1cdbab80d002"),
} as const;

export const BEST_SELLER_IMAGES = {
  "Triple Cheese Explosion": PIZZA_IMAGES.cheese,
  "Pepperoni Party": PIZZA_IMAGES.pepperoni,
  "BBQ Chicken Blaze": PIZZA_IMAGES.bbq,
  "Garden Veggie Delight": PIZZA_IMAGES.veggie,
} as const;

export function getPizzaImage(visual: PizzaVisual) {
  return PIZZA_IMAGES[visual];
}

export function getPastaImage(visual: PastaVisual) {
  return PASTA_IMAGES[visual];
}

export function getDrinkImage(visual: DrinkVisual) {
  return DRINK_IMAGES[visual];
}

export function getDessertImage(visual: DessertVisual) {
  return DESSERT_IMAGES[visual];
}
