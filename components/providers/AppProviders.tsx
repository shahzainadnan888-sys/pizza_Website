"use client";

import dynamic from "next/dynamic";
import { PageTransition } from "@/components/animations/PageTransition";
import { Navbar } from "@/components/ui/Navbar";
import { CartProvider } from "./CartProvider";
import { CursorProvider } from "./CursorProvider";
import { ThemeProvider } from "./ThemeProvider";
import { PromoToastTicker } from "./PromoToastTicker";
import { ToastProvider } from "./ToastProvider";

const CartDrawer = dynamic(
  () => import("@/components/cart/CartDrawer").then((m) => m.CartDrawer),
  { ssr: false },
);

const CustomCursor = dynamic(
  () => import("@/components/cursor/CustomCursor").then((m) => m.CustomCursor),
  { ssr: false },
);

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <CursorProvider>
        <CartProvider>
          <ToastProvider>
            <PromoToastTicker />
            <CartDrawer />
            <CustomCursor />
            <Navbar />
            <PageTransition>{children}</PageTransition>
          </ToastProvider>
        </CartProvider>
      </CursorProvider>
    </ThemeProvider>
  );
}
