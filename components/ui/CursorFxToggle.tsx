"use client";

import { useCursorFx } from "@/components/providers/CursorProvider";
import { cn } from "@/lib/cn";
import { Switch } from "./Switch";
import { Tooltip } from "./Tooltip";

export function CursorFxToggle({ className }: { className?: string }) {
  const { cursorFx, isSupported, setCursorFx } = useCursorFx();

  if (!isSupported) return null;

  return (
    <Tooltip
      content={cursorFx ? "Disable custom cursor" : "Enable custom cursor"}
      side="bottom"
    >
      <div
        className={cn(
          "flex items-center gap-2 rounded-full border border-border bg-surface-muted px-2.5 py-1.5 transition-colors duration-300",
          cursorFx && "border-pizza-orange/30 bg-pizza-orange/5",
          className,
        )}
      >
        <span className="text-base leading-none" aria-hidden>
          🖱️
        </span>
        <span className="hidden text-xs font-semibold text-foreground sm:inline">
          Cursor FX
        </span>
        <Switch
          checked={cursorFx}
          onCheckedChange={setCursorFx}
          aria-label="Toggle Cursor FX"
        />
      </div>
    </Tooltip>
  );
}
