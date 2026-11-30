"use client";

import { MinusIcon, PlusIcon } from "@animateicons/react/lucide";
import { Button } from "@/components/ui/button";
import { MAX_GUESTS } from "@/constants/destinations";

interface GuestsStepperProps {
  value: number;
  onChange: (value: number) => void;
}

export function GuestsStepper({ value, onChange }: GuestsStepperProps) {
  return (
    <div className="flex items-center justify-between gap-6">
      <div>
        <p className="text-sm font-medium">Guests</p>
        <p className="text-xs text-muted-foreground">Up to {MAX_GUESTS}</p>
      </div>
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="rounded-full"
          aria-label="Remove a guest"
          disabled={value <= 0}
          onClick={() => onChange(value - 1)}
        >
          <MinusIcon size={16} />
        </Button>
        <span className="w-6 text-center text-sm tabular-nums" aria-live="polite">
          {value}
        </span>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="rounded-full"
          aria-label="Add a guest"
          disabled={value >= MAX_GUESTS}
          onClick={() => onChange(value + 1)}
        >
          <PlusIcon size={16} />
        </Button>
      </div>
    </div>
  );
}
