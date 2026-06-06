"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { cn } from "@/lib/cn";
import { Z_INDEX } from "@/lib/z-index";

type ToastVariant = "default" | "success" | "error" | "info" | "promo";

interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  toast: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TOAST_DURATION_MS = 4500;
const MAX_TOASTS = 2;

const variantStyles: Record<ToastVariant, string> = {
  default:
    "border-cream/40 bg-gradient-to-br from-pizza-orange/95 via-orange-500/90 to-cheese/90 text-cream shadow-pizza-orange/30",
  promo:
    "border-cream/40 bg-gradient-to-br from-pizza-orange/95 via-orange-500/90 to-cheese/90 text-cream shadow-pizza-orange/30",
  success:
    "border-green-200/40 bg-gradient-to-br from-green-600 to-emerald-500 text-cream shadow-green-600/25",
  error:
    "border-red-200/40 bg-gradient-to-br from-tomato to-red-600 text-cream shadow-tomato/30",
  info:
    "border-sky-200/40 bg-gradient-to-br from-sky-500 to-blue-500 text-cream shadow-sky-500/25",
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((message: string, variant: ToastVariant = "default") => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, variant }].slice(-MAX_TOASTS));
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, TOAST_DURATION_MS);
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        className="pointer-events-none fixed right-4 top-20 flex w-[min(100vw-2rem,22rem)] flex-col gap-2 sm:right-6"
        style={{ zIndex: Z_INDEX.toast }}
        aria-live="polite"
        aria-label="Notifications"
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: -16, x: 24, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className={cn(
                "pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-xl backdrop-blur-md",
                variantStyles[t.variant],
              )}
            >
              <span className="min-w-0 flex-1 text-sm font-semibold leading-snug">
                {t.message}
              </span>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                className="shrink-0 rounded-full p-0.5 text-cream/80 transition-colors hover:bg-cream/15 hover:text-cream"
                aria-label="Dismiss notification"
              >
                ✕
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
