import { Footer } from "@/components/layout/Footer";
import { PastaMenu } from "@/components/pastas/PastaMenu";
import { PastaPageHeader } from "@/components/pastas/PastaPageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pasta Menu | Cheesy & Tasty Pizzas",
  description:
    "Explore alfredo, red sauce, white sauce, mac & cheese, and baked pasta dishes. Search, filter, and sort your perfect plate.",
};

export default function PastasPage() {
  return (
    <main className="flex-1">
      <PastaPageHeader />
      <PastaMenu />
      <Footer />
    </main>
  );
}
