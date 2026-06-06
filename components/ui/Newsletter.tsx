"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useToast } from "@/components/providers/ToastProvider";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { Button } from "./Button";

interface NewsletterProps {
  className?: string;
  title?: string;
  description?: string;
}

export function Newsletter({
  className,
  title = "Get Cheesy Deals in Your Inbox",
  description = "Subscribe for exclusive discounts, new menu alerts, and a free garlic bread on your birthday. No spam — just cheese!",
}: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      toast("Welcome to the Cheese Club! 🧀", "success");
    }
  };

  return (
    <section className={cn("px-4 py-20 sm:px-6 lg:px-8", className)}>
      <motion.div
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-pizza-orange via-amber-500 to-cheese p-8 sm:p-12"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
      >
        <div className="absolute -right-10 -top-10 text-[120px] opacity-20">🍕</div>
        <div className="absolute -bottom-8 -left-8 text-[100px] opacity-20">🧀</div>

        <div className="relative text-center">
          <span className="inline-block rounded-full bg-cream/25 px-4 py-1 text-sm font-semibold text-cream backdrop-blur-sm">
            🎉 Join the Cheese Club
          </span>
          <h2 className="mt-4 text-3xl font-bold text-cream sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-md text-cream/85">{description}</p>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-8 rounded-2xl bg-cream/20 px-6 py-4 backdrop-blur-sm"
            >
              <p className="text-xl font-bold text-cream">
                🎊 You&apos;re in! Welcome to the Cheese Club!
              </p>
              <p className="mt-1 text-sm text-cream/80">
                Check your inbox for a welcome surprise.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 rounded-full border-2 border-cream/30 bg-cream/90 px-5 py-3 text-foreground placeholder:text-foreground/40 focus:border-cream focus:outline-none focus:ring-2 focus:ring-cream/50 dark:bg-surface dark:text-foreground"
              />
              <Button type="submit" variant="primary" size="default" className="shrink-0">
                Subscribe
              </Button>
            </form>
          )}

          <p className="mt-4 text-xs text-cream/60">
            Unsubscribe anytime. We respect your inbox as much as your appetite.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
