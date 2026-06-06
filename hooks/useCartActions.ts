"use client";

import { useCallback } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { useToast } from "@/components/providers/ToastProvider";
import {
  dealToCartItem,
  dessertToCartItem,
  drinkToCartItem,
  pastaToCartItem,
  pizzaToCartItem,
} from "@/lib/cart-utils";
import type { Dessert } from "@/types/dessert";
import type { Drink } from "@/types/drink";
import type { Pasta } from "@/types/pasta";
import type { Pizza } from "@/types/pizza";

export function useCartActions() {
  const { addItem } = useCart();
  const { toast } = useToast();

  const addPizza = useCallback(
    (pizza: Pizza, options?: { silent?: boolean }) => {
      addItem(pizzaToCartItem(pizza));
      if (!options?.silent) {
        toast(`${pizza.name} added to cart! 🛒`, "success");
      }
    },
    [addItem, toast],
  );

  const addPasta = useCallback(
    (pasta: Pasta, options?: { silent?: boolean }) => {
      addItem(pastaToCartItem(pasta));
      if (!options?.silent) {
        toast(`${pasta.name} added to cart! 🛒`, "success");
      }
    },
    [addItem, toast],
  );

  const addDrink = useCallback(
    (drink: Drink, options?: { silent?: boolean }) => {
      addItem(drinkToCartItem(drink));
      if (!options?.silent) {
        toast(`${drink.name} added to cart! 🛒`, "success");
      }
    },
    [addItem, toast],
  );

  const addDessert = useCallback(
    (dessert: Dessert, options?: { silent?: boolean }) => {
      addItem(dessertToCartItem(dessert));
      if (!options?.silent) {
        toast(`${dessert.name} added to cart! 🛒`, "success");
      }
    },
    [addItem, toast],
  );

  const addDeal = useCallback(
    (
      id: string,
      name: string,
      description: string,
      price: number,
      image: string,
      options?: { silent?: boolean },
    ) => {
      addItem(dealToCartItem(id, name, description, price, image));
      if (!options?.silent) {
        toast(`${name} added to cart! 🎉`, "success");
      }
    },
    [addItem, toast],
  );

  return { addPizza, addPasta, addDrink, addDessert, addDeal };
}
