"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SETTLE_EASE, SETTLE_EPSILON } from "./constants";
import { clampPosition, shortestTarget, wrapIndex } from "./position-math";
import type { CoverflowPainter } from "./use-coverflow-painter";
import type { CoverflowTuning } from "./types";

export function useCoverflowMotion(count: number, tuning: CoverflowTuning, painter: CoverflowPainter) {
  const { positionRef, paint } = painter;
  const targetRef = useRef(0);
  const animationRef = useRef<number | null>(null);
  const [selected, setSelected] = useState(0);

  const cancelSettle = useCallback(() => {
    if (animationRef.current === null) return;
    cancelAnimationFrame(animationRef.current);
    animationRef.current = null;
  }, []);

  const settle = useCallback(
    (target: number) => {
      cancelSettle();
      targetRef.current = target;
      setSelected(wrapIndex(target, count));

      const step = () => {
        const remaining = target - positionRef.current;
        if (Math.abs(remaining) < SETTLE_EPSILON) {
          positionRef.current = target;
          paint();
          animationRef.current = null;
          return;
        }
        positionRef.current += remaining * SETTLE_EASE;
        paint();
        animationRef.current = requestAnimationFrame(step);
      };
      animationRef.current = requestAnimationFrame(step);
    },
    [cancelSettle, count, paint, positionRef],
  );

  const clamp = useCallback((position: number) => clampPosition(position, count, tuning.loop), [count, tuning.loop]);

  const goTo = useCallback(
    (index: number) => settle(clamp(tuning.loop ? shortestTarget(index, targetRef.current, count) : index)),
    [clamp, count, settle, tuning.loop],
  );

  const nudge = useCallback((by: number) => settle(clamp(Math.round(targetRef.current) + by)), [clamp, settle]);

  const holdAt = useCallback(
    (position: number) => {
      cancelSettle();
      targetRef.current = position;
    },
    [cancelSettle],
  );

  useEffect(() => cancelSettle, [cancelSettle]);

  return { selected, setSelected, settle, clamp, goTo, nudge, holdAt };
}

export type CoverflowMotion = ReturnType<typeof useCoverflowMotion>;
