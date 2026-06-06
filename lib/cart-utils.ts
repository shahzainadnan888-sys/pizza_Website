import {
  DESSERT_IMAGES,
  DRINK_IMAGES,
  PASTA_IMAGES,
  PIZZA_IMAGES,
} from "@/lib/images";
import type { CartCategory, CartItem } from "@/types/cart";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "@/types/cart";
import type { Dessert } from "@/types/dessert";
import type { Drink } from "@/types/drink";
import type { Pasta } from "@/types/pasta";
import type { Pizza } from "@/types/pizza";

export function cartKey(category: CartCategory, id: string) {
  return `${category}:${id}`;
}

function baseItem(
  category: CartCategory,
  id: string,
  name: string,
  description: string,
  price: number,
  image: string,
  meta?: string,
): CartItem {
  return {
    cartKey: cartKey(category, id),
    id,
    category,
    name,
    description,
    price,
    quantity: 1,
    image,
    meta,
  };
}

export function pizzaToCartItem(pizza: Pizza): CartItem {
  return baseItem(
    "pizza",
    pizza.id,
    pizza.name,
    pizza.description,
    pizza.price,
    PIZZA_IMAGES[pizza.visual],
  );
}

export function pastaToCartItem(pasta: Pasta): CartItem {
  return baseItem(
    "pasta",
    pasta.id,
    pasta.name,
    pasta.description,
    pasta.price,
    PASTA_IMAGES[pasta.visual],
  );
}

export function drinkToCartItem(drink: Drink): CartItem {
  return baseItem(
    "drink",
    drink.id,
    drink.name,
    drink.description,
    drink.price,
    DRINK_IMAGES[drink.visual],
    drink.size,
  );
}

export function dessertToCartItem(dessert: Dessert): CartItem {
  return baseItem(
    "dessert",
    dessert.id,
    dessert.name,
    dessert.description,
    dessert.price,
    DESSERT_IMAGES[dessert.visual],
  );
}

export function dealToCartItem(
  id: string,
  name: string,
  description: string,
  price: number,
  image: string,
): CartItem {
  return baseItem("deal", id, name, description, price, image);
}

export function getItemCount(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getSubtotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function getDeliveryFee(subtotal: number) {
  return subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
}

export function getTotal(items: CartItem[]) {
  const subtotal = getSubtotal(items);
  return subtotal + getDeliveryFee(subtotal);
}

export const CATEGORY_LABELS: Record<CartCategory, string> = {
  pizza: "Pizza",
  pasta: "Pasta",
  drink: "Drink",
  dessert: "Dessert",
  deal: "Deal",
};
