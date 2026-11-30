"use client";

import { useRef } from "react";
import type { PointerEvent } from "react";
import { flickDistance, wrapIndex } from "./position-math";
import type { CoverflowMotion } from "./use-coverflow-motion";
import type { CoverflowPainter } from "./use-coverflow-painter";

interface DragState {
  pointerId: number;
  startX: number;
  startPosition: number;
  velocity: number;
  lastTime: number;
}

interface DragOptions {
  count: number;
  gap: number;
  painter: CoverflowPainter;
  motion: CoverflowMotion;
}

const MS_PER_SECOND = 1000;

export function useCoverflowDrag({ count, gap, painter, motion }: DragOptions) {
  const dragRef = useRef<DragState | null>(null);
  const { positionRef, widthRef, paint } = painter;
  const { selected, setSelected, settle, clamp, holdAt } = motion;

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    holdAt(positionRef.current);
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPosition: positionRef.current,
      velocity: 0,
      lastTime: performance.now(),
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const pitch = widthRef.current * (1 + gap);
    if (!drag || drag.pointerId !== event.pointerId || !pitch) return;

    const now = performance.now();
    const previous = positionRef.current;
    positionRef.current = clamp(drag.startPosition - (event.clientX - drag.startX) / pitch);
    drag.velocity = ((positionRef.current - previous) / Math.max(now - drag.lastTime, 1)) * MS_PER_SECOND;
    drag.lastTime = now;

    const index = wrapIndex(positionRef.current, count);
    if (index !== selected) setSelected(index);
    paint();
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    settle(clamp(Math.round(positionRef.current + flickDistance(drag.velocity))));
  };

  return { onPointerDown, onPointerMove, onPointerUp: endDrag, onPointerCancel: endDrag };
}
