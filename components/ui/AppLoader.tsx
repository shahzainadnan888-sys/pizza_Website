"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Z_INDEX } from "@/lib/z-index";
import { CheeseLoader } from "./CheeseLoader";

const SESSION_KEY = "cheesy-splash-seen";
const DURATION_MS = 900;

interface AppLoaderProps {
  duration?: number;
}

export function AppLoader({ duration = DURATION_MS }: AppLoaderProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem(SESSION_KEY);
    if (seen) return;

    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem(SESSION_KEY, "1");
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-pizza-orange via-amber-500 to-orange-600"
          style={{ zIndex: Z_INDEX.loader }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,217,61,0.25)_0%,_transparent_65%)]" />
          <CheeseLoader />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
