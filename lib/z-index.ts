/**
 * Layered z-index scale for overlays.
 * Order: content < cursor < tooltip < modal < toast < loader
 */
export const Z_INDEX = {
  sticky: 50,
  dropdown: 60,
  cursor: 8000,
  tooltip: 8500,
  modal: 9000,
  toast: 9500,
  loader: 10000,
} as const;

export type ZIndexLayer = keyof typeof Z_INDEX;
