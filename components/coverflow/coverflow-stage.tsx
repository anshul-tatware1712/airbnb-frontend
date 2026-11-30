"use client";

import Image from "next/image";
import type { RefObject } from "react";
import { cn } from "@/lib/utils";
import type { CoverflowSlide } from "./types";
import type { useCoverflow } from "./use-coverflow";

type FrameHandlers = ReturnType<typeof useCoverflow>["frameHandlers"];

interface CoverflowStageProps {
  slides: CoverflowSlide[];
  perspective: number;
  cardClassName?: string;
  frameRef: RefObject<HTMLDivElement | null>;
  registerCard: (index: number) => (node: HTMLDivElement | null) => void;
  handlers: FrameHandlers;
}

export function CoverflowStage({
  slides,
  perspective,
  cardClassName,
  frameRef,
  registerCard,
  handlers,
}: CoverflowStageProps) {
  return (
    <div
      ref={frameRef}
      tabIndex={0}
      {...handlers}
      className="cursor-grab overflow-hidden py-10 outline-none ring-ring focus-visible:ring-2 active:cursor-grabbing"
      style={{ perspective: `calc(var(--cf-card) * ${perspective})`, touchAction: "pan-y" }}
    >
      <div className="relative select-none" style={{ height: "var(--cf-card)", transformStyle: "preserve-3d" }}>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            ref={registerCard(index)}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            className={cn(
              "absolute left-1/2 top-0 aspect-square overflow-hidden rounded-2xl bg-muted shadow-xl will-change-transform",
              cardClassName,
            )}
            style={{ width: "var(--cf-card)" }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(min-width: 640px) 260px, 22vw"
              draggable={false}
              className="select-none object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
