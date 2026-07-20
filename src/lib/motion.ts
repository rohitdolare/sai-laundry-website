export const easings = {
  luxury: [0.22, 1, 0.36, 1] as [number, number, number, number],
  soft: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
};

export const durations = {
  fast: 0.28,
  medium: 0.5,
  slow: 0.8,
  loader: 1.8,
  loaderMobile: 1.5,
};

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isTouchDevice() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: none), (pointer: coarse)").matches;
}
