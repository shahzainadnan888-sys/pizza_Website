import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { AppLoader } from "@/components/ui/AppLoader";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Cheesy & Tasty Pizzas | Extra Cheese, Extra Happiness",
  description:
    "Freshly baked pizzas loaded with flavor and overflowing with cheese. Order now from Cheesy & Tasty Pizzas!",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fredoka.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme"),d="dark"===t||!t&&matchMedia("(prefers-color-scheme:dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        <AppLoader duration={2500} />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
