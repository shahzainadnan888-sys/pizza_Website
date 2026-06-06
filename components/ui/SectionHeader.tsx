"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { Badge } from "./Badge";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
  dark?: boolean;
}

export function SectionHeader({
  badge,
  title,
  highlight,
  description,
  align = "center",
  dark = false,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <motion.div
      className={`mx-auto mb-12 flex max-w-2xl flex-col gap-4 ${alignClass}`}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
    >
      {badge && (
        <Badge variant={dark ? "cream" : "orange"}>
          {badge}
        </Badge>
      )}
      <h2
        className={`text-3xl font-bold leading-tight sm:text-4xl md:text-5xl ${dark ? "text-cream" : "text-foreground"}`}
      >
        {title}
        {highlight && (
          <>
            {" "}
            <span className="bg-gradient-to-r from-pizza-orange via-cheese to-tomato bg-clip-text text-transparent">
              {highlight}
            </span>
          </>
        )}
      </h2>
      {description && (
        <p className={`text-lg leading-relaxed ${dark ? "text-cream/80" : "text-foreground/70"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
