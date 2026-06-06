"use client";

import { motion } from "framer-motion";
import type { PastaCategory } from "@/types/pasta";
import { PASTA_TABS } from "@/types/pasta";

interface PastaTabsProps {
  activeTab: PastaCategory | "all";
  onTabChange: (tab: PastaCategory | "all") => void;
}

export function PastaTabs({ activeTab, onTabChange }: PastaTabsProps) {
  return (
    <div className="overflow-x-auto pb-1">
      <div className="flex min-w-max gap-2 sm:gap-3">
        {PASTA_TABS.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`relative flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors duration-300 sm:px-5 sm:py-3 ${
                isActive
                  ? "text-cream"
                  : "bg-white text-foreground/60 hover:bg-tomato/5 hover:text-tomato"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="pasta-tab-bg"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-tomato to-pizza-orange shadow-md shadow-tomato/25"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.emoji}</span>
              <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
