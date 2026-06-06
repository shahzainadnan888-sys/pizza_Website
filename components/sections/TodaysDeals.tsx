"use client";

import { motion } from "framer-motion";
import { Confetti, HoverLift, useConfetti } from "@/components/animations";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useCart } from "@/components/providers/CartProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { useCartActions } from "@/hooks/useCartActions";
import { DEAL_IMAGES } from "@/lib/images";
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from "@/lib/motion";

const deals = [
  {
    id: "family-feast-bundle",
    title: "Family Feast Bundle",
    discount: "30% OFF",
    original: 49.99,
    price: 34.99,
    image: DEAL_IMAGES.family,
    items: "2 Large Pizzas + Garlic Bread + 2L Drink",
    expires: "Ends tonight!",
  },
  {
    id: "cheese-lovers-combo",
    title: "Cheese Lovers Combo",
    discount: "25% OFF",
    original: 28.99,
    price: 21.74,
    image: DEAL_IMAGES.cheese,
    items: "Medium 4-Cheese Pizza + Cheesy Fries",
    expires: "Today only",
  },
  {
    id: "lunch-rush-deal",
    title: "Lunch Rush Deal",
    discount: "20% OFF",
    original: 12.99,
    price: 10.39,
    image: DEAL_IMAGES.lunch,
    items: "Personal Pizza + Drink (11am–2pm)",
    expires: "Limited hours",
  },
];

export function TodaysDeals() {
  const { active, fire } = useConfetti();
  const { toast } = useToast();
  const { addDeal } = useCartActions();
  const { openCart } = useCart();

  const handleGrabDeal = (deal: (typeof deals)[number]) => {
    fire();
    addDeal(deal.id, deal.title, deal.items, deal.price, deal.image, { silent: true });
    toast(`${deal.title} added to cart! 🎉`, "success");
    openCart();
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pizza-orange via-orange-500 to-amber-600 px-4 py-20 sm:px-6 lg:px-8">
      <Confetti active={active} />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,217,61,0.2)_0%,_transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          badge="⚡ Limited Time"
          title="Today's Special"
          highlight="Deals"
          description="Grab these sizzling offers before the cheese gets cold — they won't last long!"
          dark
        />

        <motion.div
          className="grid grid-cols-1 gap-8 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          {deals.map((deal) => (
            <motion.div key={deal.title} variants={scaleIn}>
              <HoverLift
                glow
                lift={-10}
                className="relative h-full overflow-hidden rounded-3xl border border-cream/20 bg-cream/95 p-6 shadow-2xl backdrop-blur-sm dark:bg-surface/90"
              >
                <div className="absolute -right-6 -top-6 flex h-24 w-24 items-center justify-center rounded-full bg-tomato text-lg font-bold text-cream shadow-lg">
                  {deal.discount}
                </div>

                <div className="relative mb-4 h-28 w-full overflow-hidden rounded-2xl">
                  <ProductImage
                    src={deal.image}
                    alt={deal.title}
                    className="h-full"
                    rounded="2xl"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <Badge variant="tomato">{deal.expires}</Badge>
                <h3 className="mt-3 text-2xl font-bold text-foreground">{deal.title}</h3>
                <p className="mt-2 text-sm text-foreground/60">{deal.items}</p>

                <div className="mt-5 flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-pizza-orange">
                    ${deal.price.toFixed(2)}
                  </span>
                  <span className="text-lg text-foreground/40 line-through">
                    ${deal.original.toFixed(2)}
                  </span>
                </div>

                <Button
                  variant="primary"
                  className="mt-6 w-full"
                  size="default"
                  onClick={() => handleGrabDeal(deal)}
                >
                  Grab This Deal
                </Button>
              </HoverLift>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className="mt-10 text-center text-sm text-cream/70"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          🍕 Use code <span className="font-bold text-cheese">CHEESY20</span> for an extra 20% off your first order!
        </motion.p>
      </div>
    </section>
  );
}
