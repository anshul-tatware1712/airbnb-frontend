"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { CoverflowCaption } from "./coverflow-caption";
import { CoverflowNav } from "./coverflow-nav";
import { CoverflowPagination } from "./coverflow-pagination";
import { CoverflowStage } from "./coverflow-stage";
import { DEFAULT_CARD_WIDTH } from "./constants";
import type { CoverflowSlide, CoverflowTuning } from "./types";
import { useCoverflow } from "./use-coverflow";
import { useTuning } from "./use-tuning";

export interface CoverflowCarouselProps extends Partial<CoverflowTuning> {
  slides: CoverflowSlide[];
  cardWidth?: string;
  showCaption?: boolean;
  showPagination?: boolean;
  showNavigation?: boolean;
  label?: string;
  className?: string;
  cardClassName?: string;
}

export function CoverflowCarousel(props: CoverflowCarouselProps) {
  const {
    slides,
    cardWidth = DEFAULT_CARD_WIDTH,
    showCaption = false,
    showPagination = false,
    showNavigation = false,
    label = "Cover carousel",
    className,
    cardClassName,
    ...tuningOverrides
  } = props;
  const tuning = useTuning(tuningOverrides);
  const coverflow = useCoverflow(slides.length, tuning);
  const style = { "--cf-card": cardWidth } as CSSProperties;

  return (
    <div
      className={cn("w-full", className)}
      style={style}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="relative">
        <CoverflowStage
          slides={slides}
          perspective={tuning.perspective}
          cardClassName={cardClassName}
          frameRef={coverflow.frameRef}
          registerCard={coverflow.registerCard}
          handlers={coverflow.frameHandlers}
        />
        {showNavigation && <CoverflowNav onPrevious={() => coverflow.nudge(-1)} onNext={() => coverflow.nudge(1)} />}
      </div>
      {showCaption && <CoverflowCaption key={coverflow.selected} slide={slides[coverflow.selected]} />}
      {showPagination && (
        <CoverflowPagination slides={slides} selected={coverflow.selected} onSelect={coverflow.goTo} />
      )}
    </div>
  );
}
