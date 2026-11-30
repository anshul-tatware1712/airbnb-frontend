"use client";

import { parseISO, startOfToday } from "date-fns";
import type { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { toIsoDate } from "@/lib/format/dates";
import type { SearchDraft, SearchFieldProps } from "@/types/search";

function toRange(draft: SearchDraft): DateRange | undefined {
  if (!draft.checkIn) return undefined;
  return { from: parseISO(draft.checkIn), to: draft.checkOut ? parseISO(draft.checkOut) : undefined };
}

export function DateRangeCalendar({ draft, onChange }: SearchFieldProps) {
  const handleSelect = (range: DateRange | undefined) => {
    onChange({
      checkIn: range?.from ? toIsoDate(range.from) : null,
      checkOut: range?.to ? toIsoDate(range.to) : null,
    });
  };

  return (
    <Calendar
      mode="range"
      numberOfMonths={2}
      selected={toRange(draft)}
      onSelect={handleSelect}
      disabled={{ before: startOfToday() }}
      defaultMonth={draft.checkIn ? parseISO(draft.checkIn) : undefined}
    />
  );
}
