"use client";

import { useMemo } from "react";
import { DEFAULT_TUNING } from "./constants";
import type { CoverflowTuning } from "./types";

export function useTuning(overrides: Partial<CoverflowTuning>): CoverflowTuning {
  const {
    rotate = DEFAULT_TUNING.rotate,
    depth = DEFAULT_TUNING.depth,
    perspective = DEFAULT_TUNING.perspective,
    falloff = DEFAULT_TUNING.falloff,
    fade = DEFAULT_TUNING.fade,
    gap = DEFAULT_TUNING.gap,
    loop = DEFAULT_TUNING.loop,
  } = overrides;

  return useMemo(
    () => ({ rotate, depth, perspective, falloff, fade, gap, loop }),
    [rotate, depth, perspective, falloff, fade, gap, loop],
  );
}
