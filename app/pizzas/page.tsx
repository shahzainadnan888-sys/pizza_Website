import { Footer } from "@/components/layout/Footer";
import { PizzaMenu } from "@/components/pizzas/PizzaMenu";
import { PizzaPageHeader } from "@/components/pizzas/PizzaPageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pizza Menu | Cheesy & Tasty Pizzas",
  description:
    "Browse 24 handcrafted pizzas. Filter by category, dietary preference, and price. Order your favorite cheesy slice today!",
};

export default function PizzasPage() {
  return (
    <main className="flex-1">
      <PizzaPageHeader />
      <PizzaMenu />
      <Footer />
    </main>
  );
}
