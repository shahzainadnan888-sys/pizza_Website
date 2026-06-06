import { Footer } from "@/components/layout/Footer";
import { DessertMenu } from "@/components/desserts/DessertMenu";
import { DessertPageHeader } from "@/components/desserts/DessertPageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Desserts Menu | Cheesy & Tasty Pizzas",
  description:
    "Indulge in cheesecakes, brownies, cookies, ice cream, and chocolate lava cakes. Browse our sweet menu with search and filters.",
};

export default function DessertsPage() {
  return (
    <main className="flex-1">
      <DessertPageHeader />
      <DessertMenu />
      <Footer />
    </main>
  );
}
