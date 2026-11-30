"use client";

import { cn } from "@/lib/utils";
import type { CoverflowSlide } from "./types";

interface CoverflowPaginationProps {
  slides: CoverflowSlide[];
  selected: number;
  onSelect: (index: number) => void;
}

export function CoverflowPagination({ slides, selected, onSelect }: CoverflowPaginationProps) {
  return (
    <div className="mt-6 flex items-center justify-center gap-2">
      {slides.map((slide, index) => (
        <button
          key={slide.id}
          type="button"
          aria-label={`Go to slide ${index + 1}`}
          aria-current={index === selected}
          onClick={() => onSelect(index)}
          className={cn(
            "size-2 rounded-full bg-foreground transition-opacity",
            index === selected ? "opacity-100" : "opacity-30",
          )}
        />
      ))}
    </div>
  );
}
