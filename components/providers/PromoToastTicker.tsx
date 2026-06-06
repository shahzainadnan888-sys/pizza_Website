"use client";

import { useEffect, useRef } from "react";
import { useToast } from "./ToastProvider";

const PROMO_MESSAGES = [
  "🔥 Pizzas fresh from the oven — order now!",
  "🧀 Use code CHEESY20 for 20% off your first order!",
  "🍕 Free delivery on orders over $25 today!",
  "⭐ Try our Triple Cheese Explosion — fan favorite!",
  "🥤 Pair any pizza with a milkshake for just $4.99!",
  "🍝 New pasta specials — creamy, saucy, delicious!",
  "🍰 Sweet tooth? Desserts are 15% off until midnight!",
  "⏰ Lunch Rush Deal: personal pizza + drink from $10.39!",
];

const INTERVAL_MS = 10_000;
const INITIAL_DELAY_MS = 10_000;

export function PromoToastTicker() {
  const { toast } = useToast();
  const indexRef = useRef(0);

  useEffect(() => {
    const tick = () => {
      if (document.hidden) return;
      toast(PROMO_MESSAGES[indexRef.current % PROMO_MESSAGES.length], "promo");
      indexRef.current += 1;
    };

    const initial = window.setTimeout(tick, INITIAL_DELAY_MS);
    const id = window.setInterval(tick, INTERVAL_MS);

    return () => {
      window.clearTimeout(initial);
      window.clearInterval(id);
    };
  }, [toast]);

  return null;
}
