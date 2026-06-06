const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input:not([type="hidden"]), select, textarea, label[for], [data-cursor-hover]';

const CURSOR_IGNORE_SELECTOR =
  "[data-cursor-ignore], [role='tooltip'], .custom-cursor-layer, .custom-cursor-layer *";

function pointInRect(x: number, y: number, rect: DOMRect) {
  return (
    x >= rect.left &&
    x <= rect.right &&
    y >= rect.top &&
    y <= rect.bottom
  );
}

function resolveTriggerInteractive(trigger: Element): Element | null {
  return (
    trigger.querySelector(INTERACTIVE_SELECTOR) ??
    trigger.closest(INTERACTIVE_SELECTOR)
  );
}

/** Resolve the interactive element under the pointer, tooltip-aware. */
export function getInteractiveTarget(x: number, y: number): Element | null {
  const tooltips = document.querySelectorAll('[role="tooltip"]');
  for (const tip of tooltips) {
    const rect = tip.getBoundingClientRect();
    if (!rect.width || !rect.height || !pointInRect(x, y, rect)) continue;

    const id = tip.id;
    if (!id) continue;

    const trigger = document.querySelector(`[aria-describedby="${CSS.escape(id)}"]`);
    if (!trigger) continue;

    const interactive = resolveTriggerInteractive(trigger);
    if (interactive) return interactive;
  }

  const activeTriggers = document.querySelectorAll("[aria-describedby]");
  for (const trigger of activeTriggers) {
    const describedBy = trigger.getAttribute("aria-describedby");
    if (!describedBy || !document.getElementById(describedBy)) continue;

    const rect = trigger.getBoundingClientRect();
    if (!pointInRect(x, y, rect)) continue;

    const interactive = resolveTriggerInteractive(trigger);
    if (interactive) return interactive;
  }

  const el = document.elementFromPoint(x, y);
  if (!el || !(el instanceof Element)) return null;
  if (el.closest(CURSOR_IGNORE_SELECTOR)) return null;

  return el.closest(INTERACTIVE_SELECTOR);
}
