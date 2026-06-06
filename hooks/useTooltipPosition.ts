"use client";

import { useLayoutEffect, useState } from "react";

export type TooltipSide = "top" | "bottom" | "left" | "right";

const GAP = 10;
const VIEWPORT_PADDING = 8;

const OPPOSITE: Record<TooltipSide, TooltipSide> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
};

interface Coords {
  top: number;
  left: number;
  side: TooltipSide;
}

function computeCoords(
  trigger: DOMRect,
  tooltip: DOMRect,
  side: TooltipSide,
): Coords {
  switch (side) {
    case "top":
      return {
        top: trigger.top - tooltip.height - GAP,
        left: trigger.left + trigger.width / 2 - tooltip.width / 2,
        side,
      };
    case "bottom":
      return {
        top: trigger.bottom + GAP,
        left: trigger.left + trigger.width / 2 - tooltip.width / 2,
        side,
      };
    case "left":
      return {
        top: trigger.top + trigger.height / 2 - tooltip.height / 2,
        left: trigger.left - tooltip.width - GAP,
        side,
      };
    case "right":
      return {
        top: trigger.top + trigger.height / 2 - tooltip.height / 2,
        left: trigger.right + GAP,
        side,
      };
  }
}

function fitsViewport(coords: Coords, tooltip: DOMRect): boolean {
  return (
    coords.top >= VIEWPORT_PADDING &&
    coords.left >= VIEWPORT_PADDING &&
    coords.top + tooltip.height <= window.innerHeight - VIEWPORT_PADDING &&
    coords.left + tooltip.width <= window.innerWidth - VIEWPORT_PADDING
  );
}

function clampCoords(coords: Coords, tooltip: DOMRect): Coords {
  const maxTop = window.innerHeight - tooltip.height - VIEWPORT_PADDING;
  const maxLeft = window.innerWidth - tooltip.width - VIEWPORT_PADDING;

  return {
    ...coords,
    top: Math.min(Math.max(coords.top, VIEWPORT_PADDING), maxTop),
    left: Math.min(Math.max(coords.left, VIEWPORT_PADDING), maxLeft),
  };
}

export function resolveTooltipPosition(
  triggerEl: HTMLElement,
  tooltipEl: HTMLElement,
  preferred: TooltipSide,
): Coords {
  const trigger = triggerEl.getBoundingClientRect();
  const tooltip = tooltipEl.getBoundingClientRect();

  let coords = computeCoords(trigger, tooltip, preferred);

  if (!fitsViewport(coords, tooltip)) {
    const flipped = computeCoords(trigger, tooltip, OPPOSITE[preferred]);
    if (fitsViewport(flipped, tooltip)) {
      coords = flipped;
    } else {
      coords = clampCoords(coords, tooltip);
    }
  }

  return coords;
}

export function useTooltipPosition(
  visible: boolean,
  triggerRef: React.RefObject<HTMLElement | null>,
  tooltipRef: React.RefObject<HTMLElement | null>,
  preferred: TooltipSide,
) {
  const [coords, setCoords] = useState<Coords>({ top: 0, left: 0, side: preferred });

  useLayoutEffect(() => {
    if (!visible || !triggerRef.current || !tooltipRef.current) return;

    const update = () => {
      if (!triggerRef.current || !tooltipRef.current) return;
      setCoords(
        resolveTooltipPosition(
          triggerRef.current,
          tooltipRef.current,
          preferred,
        ),
      );
    };

    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [visible, preferred, triggerRef, tooltipRef]);

  return coords;
}
