"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { guestsLabel } from "@/lib/search/search-labels";
import type { SearchFieldProps } from "@/types/search";
import { GuestsStepper } from "./guests-stepper";
import { SearchFieldTrigger } from "./search-field-trigger";

interface GuestsFieldProps extends SearchFieldProps {
  className?: string;
}

export function GuestsField({ draft, onChange, className }: GuestsFieldProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <SearchFieldTrigger label="Who" value={guestsLabel(draft)} className={className} />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-72">
        <GuestsStepper value={draft.guests} onChange={(guests) => onChange({ guests })} />
      </PopoverContent>
    </Popover>
  );
}
