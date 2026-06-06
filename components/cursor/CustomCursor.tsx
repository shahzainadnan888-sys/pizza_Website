"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useCursorFx } from "@/components/providers/CursorProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";
import { getInteractiveTarget } from "@/lib/cursor-hit";

const INNER_LERP = 0.22;
const OUTER_LERP = 0.1;

function lerp(current: number, target: number, factor: number) {
  return current + (target - current) * factor;
}

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const { cursorFx, isSupported } = useCursorFx();
  const [mounted, setMounted] = useState(false);

  const innerRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(true);
  const hoveringRef = useRef(false);

  const mouse = useRef({ x: -100, y: -100 });
  const inner = useRef({ x: -100, y: -100 });
  const outer = useRef({ x: -100, y: -100 });
  const rafId = useRef<number>(0);

  const isActive = isSupported && !reducedMotion && cursorFx;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!isActive) {
      document.documentElement.classList.remove("custom-cursor");
      if (layerRef.current) {
        layerRef.current.classList.remove("custom-cursor-layer--visible");
      }
      return;
    }

    document.documentElement.classList.add("custom-cursor");
    if (layerRef.current) {
      layerRef.current.classList.add("custom-cursor-layer--visible");
    }

    const innerEl = innerRef.current;
    const outerEl = outerRef.current;
    if (!innerEl || !outerEl) return;

    const setTransform = (el: HTMLElement, x: number, y: number) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const tick = () => {
      inner.current.x = lerp(inner.current.x, mouse.current.x, INNER_LERP);
      inner.current.y = lerp(inner.current.y, mouse.current.y, INNER_LERP);
      outer.current.x = lerp(outer.current.x, mouse.current.x, OUTER_LERP);
      outer.current.y = lerp(outer.current.y, mouse.current.y, OUTER_LERP);

      setTransform(innerEl, inner.current.x, inner.current.y);
      setTransform(outerEl, outer.current.x, outer.current.y);

      const opacity = visibleRef.current ? "1" : "0";
      innerEl.style.opacity = opacity;
      outerEl.style.opacity = opacity;

      rafId.current = requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      visibleRef.current = true;

      const isHover = Boolean(getInteractiveTarget(e.clientX, e.clientY));
      if (isHover === hoveringRef.current) return;
      hoveringRef.current = isHover;
      innerEl.classList.toggle("cursor-inner--hover", isHover);
      outerEl.classList.toggle("cursor-outer--hover", isHover);
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
    };

    const onMouseEnter = () => {
      visibleRef.current = true;
    };

    rafId.current = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener("mousemove", onMouseMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
      document.documentElement.classList.remove("custom-cursor");
      innerEl.classList.remove("cursor-inner--hover");
      outerEl.classList.remove("cursor-outer--hover");
    };
  }, [isActive]);

  if (!mounted || !isSupported) return null;

  return createPortal(
    <div
      ref={layerRef}
      className={cn(
        "custom-cursor-layer",
        isActive && "custom-cursor-layer--visible",
      )}
      aria-hidden
    >
      <div ref={outerRef} className="cursor-outer" />
      <div ref={innerRef} className="cursor-inner" />
    </div>,
    document.body,
  );
}
