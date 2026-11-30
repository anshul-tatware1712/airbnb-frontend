"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface CoverflowNavProps {
  onPrevious: () => void;
  onNext: () => void;
}

const BUTTON_CLASS =
  "absolute top-1/2 z-[200] -translate-y-1/2 rounded-full bg-background/70 p-2 text-foreground backdrop-blur transition hover:bg-background";

export function CoverflowNav({ onPrevious, onNext }: CoverflowNavProps) {
  return (
    <>
      <button type="button" aria-label="Previous slide" onClick={onPrevious} className={`${BUTTON_CLASS} left-3`}>
        <ChevronLeft className="size-5" />
      </button>
      <button type="button" aria-label="Next slide" onClick={onNext} className={`${BUTTON_CLASS} right-3`}>
        <ChevronRight className="size-5" />
      </button>
    </>
  );
}
