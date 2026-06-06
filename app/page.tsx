import dynamic from "next/dynamic";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";

const FeaturedCategories = dynamic(
  () =>
    import("@/components/sections/FeaturedCategories").then(
      (m) => m.FeaturedCategories,
    ),
  { loading: () => <section className="min-h-[320px]" /> },
);

const BestSellingPizzas = dynamic(
  () =>
    import("@/components/sections/BestSellingPizzas").then(
      (m) => m.BestSellingPizzas,
    ),
  { loading: () => <section className="min-h-[400px]" /> },
);

const TodaysDeals = dynamic(
  () => import("@/components/sections/TodaysDeals").then((m) => m.TodaysDeals),
  { loading: () => <section className="min-h-[360px]" /> },
);

const WhyLoveUs = dynamic(
  () => import("@/components/sections/WhyLoveUs").then((m) => m.WhyLoveUs),
  { loading: () => <section className="min-h-[280px]" /> },
);

const Testimonials = dynamic(
  () =>
    import("@/components/sections/Testimonials").then((m) => m.Testimonials),
  { loading: () => <section className="min-h-[280px]" /> },
);

const StatsCounter = dynamic(
  () =>
    import("@/components/sections/StatsCounter").then((m) => m.StatsCounter),
  { loading: () => <section className="min-h-[200px]" /> },
);

const FAQ = dynamic(
  () => import("@/components/sections/FAQ").then((m) => m.FAQ),
  { loading: () => <section className="min-h-[240px]" /> },
);

const Newsletter = dynamic(
  () =>
    import("@/components/sections/Newsletter").then((m) => m.Newsletter),
  { loading: () => <section className="min-h-[200px]" /> },
);

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <FeaturedCategories />
      <BestSellingPizzas />
      <TodaysDeals />
      <WhyLoveUs />
      <Testimonials />
      <StatsCounter />
      <FAQ />
      <Newsletter />
      <Footer />
    </main>
  );
}
