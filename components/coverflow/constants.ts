import type { CoverflowTuning } from "./types";

export const DEFAULT_TUNING: CoverflowTuning = {
  rotate: 44,
  depth: 0.6,
  perspective: 3,
  falloff: 0.56,
  fade: 0.1,
  gap: 0.05,
  loop: true,
};

export const DEFAULT_CARD_WIDTH = "clamp(148px, 22vw, 260px)";
export const MAX_TILT_DEGREES = 82;
export const SETTLE_EASE = 0.16;
export const SETTLE_EPSILON = 0.0004;
export const FLICK_GAIN = 0.18;
export const MAX_FLICK_CARDS = 2;
export const BASE_Z_INDEX = 100;
