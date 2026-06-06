export const easeOut = [0.22, 1, 0.36, 1] as const;
export const easeSpring = { type: "spring" as const, stiffness: 400, damping: 30 };

export const DURATION = {
  fast: 0.2,
  normal: 0.4,
  slow: 0.6,
  page: 0.35,
} as const;

export const viewportOnce = { once: true, amount: 0.2 } as const;
export const viewportLight = { once: true, amount: 0.15, margin: "0px 0px -40px 0px" } as const;

export const MAX_PARTICLES = 24;
export const MAX_CONFETTI = 36;
export const MAX_FLOATING_SLICES = 4;

export const hoverLift = {
  y: -8,
  transition: { duration: DURATION.fast, ease: easeOut },
};

export const hoverLiftReduced = {
  y: 0,
};
