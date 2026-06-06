import Link from "next/link";
import { cn } from "@/lib/cn";

const footerLinks = {
  menu: [
    { label: "Pizzas", href: "/pizzas" },
    { label: "Pastas", href: "/pastas" },
    { label: "Drinks", href: "/drinks" },
    { label: "Desserts", href: "/desserts" },
    { label: "Today's Deals", href: "#" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Our Story", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
  support: [
    { label: "FAQ", href: "#" },
    { label: "Delivery Info", href: "#" },
    { label: "Track Order", href: "#" },
    { label: "Refund Policy", href: "#" },
  ],
};

const socials = [
  { label: "Instagram", icon: "📸", href: "#" },
  { label: "Facebook", icon: "👍", href: "#" },
  { label: "Twitter", icon: "🐦", href: "#" },
  { label: "TikTok", icon: "🎵", href: "#" },
];

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn(
        "bg-foreground text-cream dark:bg-surface dark:text-foreground dark:border-t dark:border-border",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🍕</span>
              <span className="text-xl font-bold">Cheesy &amp; Tasty Pizzas</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed opacity-60">
              Serving up extra cheese and extra happiness since 2011. Fresh
              ingredients, bold flavors, and a whole lot of love in every slice.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 text-lg transition-all hover:scale-110 hover:bg-pizza-orange dark:bg-foreground/10"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-cheese">
                {title}
              </h3>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm opacity-60 transition-colors hover:opacity-100"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 dark:border-border sm:flex-row">
          <p className="text-sm opacity-50">
            © {new Date().getFullYear()} Cheesy &amp; Tasty Pizzas. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm opacity-50">
            <a href="#" className="transition-opacity hover:opacity-100">Privacy Policy</a>
            <a href="#" className="transition-opacity hover:opacity-100">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
