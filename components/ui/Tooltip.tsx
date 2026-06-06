"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  useTooltipPosition,
  type TooltipSide,
} from "@/hooks/useTooltipPosition";
import { easeOut } from "@/lib/animations";
import { cn } from "@/lib/cn";
import { Z_INDEX } from "@/lib/z-index";

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: TooltipSide;
  delay?: number;
  /** Styles for the tooltip bubble */
  className?: string;
  /** Styles for the trigger wrapper (e.g. absolute positioning) */
  wrapperClassName?: string;
  disabled?: boolean;
}

const ARROW_OFFSET: Record<TooltipSide, string> = {
  top: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45",
  bottom: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45",
  left: "right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rotate-45",
  right: "left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 rotate-45",
};

export function Tooltip({
  content,
  children,
  side = "top",
  delay = 120,
  className,
  wrapperClassName,
  disabled = false,
}: TooltipProps) {
  const id = useId();
  const tooltipId = `tooltip-${id.replace(/:/g, "")}`;
  const triggerRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout>>(null);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [mounted, setMounted] = useState(false);

  const visible = !disabled && (hovering || focused);
  const { top, left, side: resolvedSide } = useTooltipPosition(
    visible,
    triggerRef,
    tooltipRef,
    side,
  );

  useEffect(() => setMounted(true), []);

  const showHover = useCallback(() => {
    if (disabled) return;
    hoverTimeout.current = setTimeout(() => setHovering(true), delay);
  }, [disabled, delay]);

  const hideHover = useCallback(() => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setHovering(false);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        setFocused(false);
        setHovering(false);
        triggerRef.current?.blur();
      }
    },
    [],
  );

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;

    const onFocusIn = () => setFocused(true);
    const onFocusOut = (e: FocusEvent) => {
      if (!el.contains(e.relatedTarget as Node)) setFocused(false);
    };

    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    return () => {
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    };
  }, []);

  const tooltipNode = (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={tooltipRef}
          id={tooltipId}
          role="tooltip"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.88 }}
          transition={{ duration: 0.18, ease: easeOut }}
          data-cursor-ignore
          style={{ position: "fixed", top, left, zIndex: Z_INDEX.tooltip }}
          className={cn(
            "tooltip-layer pointer-events-none max-w-xs rounded-xl border border-cream/40 px-3 py-2 text-xs font-semibold text-cream shadow-lg shadow-pizza-orange/25 backdrop-blur-md",
            "bg-gradient-to-br from-pizza-orange/95 via-orange-500/90 to-cheese/90",
            className,
          )}
        >
          {content}
          <span
            className={cn(
              "absolute h-2 w-2 border border-cream/30 bg-pizza-orange/95",
              ARROW_OFFSET[resolvedSide],
            )}
            aria-hidden
          />
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <span
        ref={triggerRef}
        className={cn("inline-flex", wrapperClassName)}
        onMouseEnter={showHover}
        onMouseLeave={hideHover}
        onKeyDown={handleKeyDown}
        aria-describedby={visible ? tooltipId : undefined}
      >
        {children}
      </span>
      {mounted && createPortal(tooltipNode, document.body)}
    </>
  );
}
