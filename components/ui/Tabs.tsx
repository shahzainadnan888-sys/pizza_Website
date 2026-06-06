"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export interface TabItem {
  id: string;
  label: string;
  emoji?: string;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
  variant?: "pills" | "underline";
  className?: string;
}

export function Tabs({
  tabs,
  activeTab,
  onTabChange,
  variant = "pills",
  className,
}: TabsProps) {
  if (variant === "underline") {
    return (
      <div className={cn("overflow-x-auto border-b border-border", className)}>
        <div className="flex min-w-max gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "relative pb-3 text-sm font-semibold transition-colors",
                activeTab === tab.id
                  ? "text-pizza-orange"
                  : "text-foreground/50 hover:text-foreground",
              )}
            >
              {tab.emoji && <span className="mr-1.5">{tab.emoji}</span>}
              {tab.label}
              {activeTab === tab.id && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-pizza-orange"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("overflow-x-auto pb-1", className)}>
      <div className="flex min-w-max gap-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "relative flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5 sm:py-3",
                isActive
                  ? "text-cream"
                  : "bg-surface text-foreground/60 shadow-sm hover:bg-surface-muted hover:text-foreground dark:shadow-none",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="tab-pill-bg"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pizza-orange to-tomato shadow-md shadow-pizza-orange/25"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              {tab.emoji && <span className="relative z-10">{tab.emoji}</span>}
              <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
