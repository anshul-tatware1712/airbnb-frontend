"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { datesLabel } from "@/lib/search/search-labels";
import type { SearchFieldProps } from "@/types/search";
import { DateRangeCalendar } from "./date-range-calendar";
import { SearchFieldTrigger } from "./search-field-trigger";

interface WhenFieldProps extends SearchFieldProps {
  className?: string;
}

export function WhenField({ draft, onChange, className }: WhenFieldProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <SearchFieldTrigger label="When" value={datesLabel(draft)} className={className} />
      </PopoverTrigger>
      <PopoverContent align="center" className="w-auto p-0">
        <DateRangeCalendar value={draft} onChange={onChange} />
      </PopoverContent>
    </Popover>
  );
}
