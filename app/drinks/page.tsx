import { Footer } from "@/components/layout/Footer";
import { DrinkMenu } from "@/components/drinks/DrinkMenu";
import { DrinkPageHeader } from "@/components/drinks/DrinkPageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Drinks Menu | Cheesy & Tasty Pizzas",
  description:
    "Sip on soft drinks, fresh juices, milkshakes, and mocktails. Browse our refreshing drinks menu with search, filters, and quick view.",
};

export default function DrinksPage() {
  return (
    <main className="flex-1">
      <DrinkPageHeader />
      <DrinkMenu />
      <Footer />
    </main>
  );
}
