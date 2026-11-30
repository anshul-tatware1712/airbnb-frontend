"use client";

import { useCallback, useRef } from "react";
import { useIsoLayoutEffect } from "@/hooks/use-iso-layout-effect";
import { placeCard } from "./place-card";
import type { CoverflowTuning } from "./types";

export function useCoverflowPainter(count: number, tuning: CoverflowTuning) {
  const frameRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const positionRef = useRef(0);
  const widthRef = useRef(0);

  const paint = useCallback(() => {
    const width = widthRef.current;
    if (!width) return;
    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const placement = placeCard({ index, position: positionRef.current, count, width }, tuning);
      card.style.transform = placement.transform;
      card.style.opacity = String(placement.opacity);
      card.style.zIndex = String(placement.zIndex);
    });
  }, [count, tuning]);

  useIsoLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const measure = () => {
      const card = cardRefs.current[0];
      if (!card) return;
      widthRef.current = card.offsetWidth;
      paint();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [paint]);

  const registerCard = useCallback(
    (index: number) => (node: HTMLDivElement | null) => {
      cardRefs.current[index] = node;
    },
    [],
  );

  return { frameRef, registerCard, positionRef, widthRef, paint };
}

export type CoverflowPainter = ReturnType<typeof useCoverflowPainter>;
