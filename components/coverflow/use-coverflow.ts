"use client";

import type { KeyboardEvent } from "react";
import type { CoverflowTuning } from "./types";
import { useCoverflowDrag } from "./use-coverflow-drag";
import { useCoverflowMotion } from "./use-coverflow-motion";
import { useCoverflowPainter } from "./use-coverflow-painter";

const ARROW_STEPS: Readonly<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1 };

export function useCoverflow(count: number, tuning: CoverflowTuning) {
  const painter = useCoverflowPainter(count, tuning);
  const motion = useCoverflowMotion(count, tuning, painter);
  const drag = useCoverflowDrag({ count, gap: tuning.gap, painter, motion });

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = ARROW_STEPS[event.key];
    if (step === undefined) return;
    event.preventDefault();
    motion.nudge(step);
  };

  return {
    frameRef: painter.frameRef,
    registerCard: painter.registerCard,
    selected: motion.selected,
    goTo: motion.goTo,
    nudge: motion.nudge,
    frameHandlers: { ...drag, onKeyDown },
  };
}
