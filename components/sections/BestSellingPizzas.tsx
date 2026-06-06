"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { pizzas as allPizzas } from "@/data/pizzas";
import { useCartActions } from "@/hooks/useCartActions";
import { getPizzaImage } from "@/lib/images";
import { scaleIn, staggerContainer, viewportOnce } from "@/lib/motion";

const BEST_SELLER_IDS = [
  "triple-cheese-explosion",
  "pepperoni-party",
  "bbq-chicken-blaze",
  "garden-veggie-delight",
] as const;

const TAGS: Record<string, string> = {
  "triple-cheese-explosion": "Best Seller",
  "pepperoni-party": "Fan Favorite",
  "bbq-chicken-blaze": "Spicy Pick",
  "garden-veggie-delight": "Healthy-ish",
};

export function BestSellingPizzas() {
  const { addPizza } = useCartActions();

  const pizzas = BEST_SELLER_IDS.map((id) => allPizzas.find((p) => p.id === id)!);

  return (
    <section className="relative overflow-hidden bg-surface-muted px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute -right-32 top-20 h-64 w-64 rounded-full bg-cheese/20 blur-3xl" />
      <div className="absolute -left-32 bottom-10 h-64 w-64 rounded-full bg-pizza-orange/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          badge="🔥 Hot Right Now"
          title="Best Selling"
          highlight="Pizzas"
          description="These cheesy legends fly out of our oven faster than you can say 'extra cheese, please!'"
        />

        <motion.div
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          {pizzas.map((pizza) => (
            <motion.article
              key={pizza.id}
              variants={scaleIn}
              whileHover={{ y: -6 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-md transition-shadow hover:shadow-xl dark:shadow-black/20"
            >
              <div className="relative h-44 overflow-hidden">
                <ProductImage
                  src={getPizzaImage(pizza.visual)}
                  alt={pizza.name}
                  className="h-full transition-transform duration-300 group-hover:scale-110"
                  rounded="none"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
                <div className="absolute left-4 top-4">
                  <Badge variant="cream">{TAGS[pizza.id]}</Badge>
                </div>
                <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-sm font-bold text-foreground shadow-sm">
                  ★ {pizza.rating}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-foreground">{pizza.name}</h3>
                <p className="mt-1 flex-1 text-sm text-foreground/60">{pizza.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-2xl font-bold text-pizza-orange">
                    ${pizza.price.toFixed(2)}
                  </span>
                  <Button
                    size="default"
                    variant="secondary"
                    className="text-sm"
                    onClick={() => addPizza(pizza)}
                  >
                    Add +
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
