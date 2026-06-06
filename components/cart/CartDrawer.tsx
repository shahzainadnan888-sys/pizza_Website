"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { Button } from "@/components/ui/Button";
import { CATEGORY_LABELS } from "@/lib/cart-utils";
import { cn } from "@/lib/cn";
import { Z_INDEX } from "@/lib/z-index";
import { FREE_DELIVERY_THRESHOLD } from "@/types/cart";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    itemCount,
    subtotal,
    deliveryFee,
    total,
    increment,
    decrement,
    removeItem,
    clearCart,
  } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  const handleCheckout = () => {
    if (items.length === 0) return;
    toast("Order placed! Your cheesy feast is on the way 🍕", "success");
    clearCart();
    closeCart();
  };

  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-foreground/40 backdrop-blur-sm dark:bg-black/50"
            style={{ zIndex: Z_INDEX.modal }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            aria-hidden
          />

          <motion.aside
            role="dialog"
            aria-modal
            aria-label="Shopping cart"
            className="fixed bottom-0 right-0 top-0 flex w-full max-w-md flex-col border-l border-border bg-surface shadow-2xl"
            style={{ zIndex: Z_INDEX.modal + 1 }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <h2 className="text-xl font-bold text-foreground">Your Cart</h2>
                <p className="text-sm text-foreground/50">
                  {itemCount} {itemCount === 1 ? "item" : "items"}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-muted text-foreground transition-colors hover:border-pizza-orange hover:text-pizza-orange"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="text-6xl">🛒</span>
                  <p className="mt-4 text-lg font-bold text-foreground">Cart is empty</p>
                  <p className="mt-2 max-w-xs text-sm text-foreground/50">
                    Browse our menu and add some cheesy goodness!
                  </p>
                  <Button
                    variant="primary"
                    size="default"
                    className="mt-6"
                    onClick={closeCart}
                  >
                    Explore Menu
                  </Button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.cartKey}
                      className="flex gap-3 rounded-2xl border border-border bg-surface-muted/50 p-3"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          unoptimized
                          loading="lazy"
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-foreground">
                              {item.name}
                            </p>
                            <p className="text-xs text-foreground/45">
                              {CATEGORY_LABELS[item.category]}
                              {item.meta ? ` · ${item.meta}` : ""}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.cartKey)}
                            aria-label={`Remove ${item.name}`}
                            className="shrink-0 text-foreground/40 transition-colors hover:text-tomato"
                          >
                            ✕
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-1 rounded-full border border-border bg-surface">
                            <button
                              type="button"
                              onClick={() => decrement(item.cartKey)}
                              aria-label="Decrease quantity"
                              className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors hover:bg-pizza-orange/10 hover:text-pizza-orange"
                            >
                              −
                            </button>
                            <span className="w-6 text-center text-sm font-bold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => increment(item.cartKey)}
                              aria-label="Increase quantity"
                              className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors hover:bg-pizza-orange/10 hover:text-pizza-orange"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-sm font-bold text-pizza-orange">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-border px-5 py-4">
                {amountToFreeDelivery > 0 && (
                  <p className="mb-3 rounded-xl bg-cheese/20 px-3 py-2 text-center text-xs font-semibold text-foreground">
                    Add ${amountToFreeDelivery.toFixed(2)} more for free delivery!
                  </p>
                )}

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-foreground/70">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-foreground/70">
                    <span>Delivery</span>
                    <span className={cn(deliveryFee === 0 && "text-green-600 font-semibold")}>
                      {deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2 text-base font-bold text-foreground">
                    <span>Total</span>
                    <span className="text-pizza-orange">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={handleCheckout}
                  >
                    Place Order · ${total.toFixed(2)}
                  </Button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-center text-xs font-semibold text-foreground/45 transition-colors hover:text-tomato"
                  >
                    Clear cart
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
