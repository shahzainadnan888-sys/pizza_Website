"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { scaleIn, staggerContainer, viewportOnce } from "@/lib/motion";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Pizza Enthusiast",
    avatar: "👩",
    rating: 5,
    quote:
      "The Triple Cheese Explosion literally changed my life. I've never seen so much cheese on one pizza — and I've seen a LOT of pizza.",
  },
  {
    name: "Mike & Jen T.",
    role: "Family of Four",
    avatar: "👨‍👩‍👧",
    rating: 5,
    quote:
      "Our kids beg for Cheesy & Tasty every Friday night. Fast delivery, always hot, and the family bundle is an absolute steal!",
  },
  {
    name: "Carlos R.",
    role: "Regular Customer",
    avatar: "👨",
    rating: 5,
    quote:
      "The BBQ Chicken Blaze has the perfect kick. Been ordering for 2 years and they've never disappointed. 10/10 would cheese again.",
  },
  {
    name: "Emily K.",
    role: "Food Blogger",
    avatar: "👩‍🦰",
    rating: 5,
    quote:
      "As someone who reviews restaurants for a living, this place stands out. Fresh ingredients, creative menu, and that cheese pull? *Chef's kiss*",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 text-cheese">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-surface-muted px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-pizza-orange/30 to-transparent" />

      <div className="mx-auto max-w-7xl">
        <SectionHeader
          badge="⭐ Real Reviews"
          title="Customer"
          highlight="Testimonials"
          description="Don't just take our word for it — hear from the happy faces behind every cheesy bite."
        />

        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          {testimonials.map((t) => (
            <motion.blockquote
              key={t.name}
              variants={scaleIn}
              whileHover={{ y: -4 }}
              className="relative rounded-3xl border border-border bg-surface p-6 shadow-md dark:shadow-black/20"
            >
              <span className="absolute -top-3 left-6 text-5xl text-pizza-orange/20">
                &ldquo;
              </span>
              <Stars count={t.rating} />
              <p className="mt-4 text-base leading-relaxed text-foreground/80">
                {t.quote}
              </p>
              <footer className="mt-5 flex items-center gap-3 border-t border-foreground/10 pt-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pizza-orange to-cheese text-2xl">
                  {t.avatar}
                </div>
                <div>
                  <cite className="not-italic font-bold text-foreground">{t.name}</cite>
                  <p className="text-sm text-foreground/50">{t.role}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
