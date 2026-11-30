"use client";

import { format, parseISO } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { DateRangeCalendar } from "@/components/layout/search/date-range-calendar";
import type { StayDates } from "@/types/search";

interface BookingDatesProps {
  value: StayDates;
  onChange: (dates: StayDates) => void;
}

const LABEL_FORMAT = "d MMM yyyy";

function label(date: string | null, fallback: string): string {
  return date ? format(parseISO(date), LABEL_FORMAT) : fallback;
}

export function BookingDates({ value, onChange }: BookingDatesProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button type="button" className="grid w-full grid-cols-2 overflow-hidden rounded-xl border text-left text-sm">
          <span className="border-r p-3">
            <span className="block text-xs font-semibold">CHECK-IN</span>
            {label(value.checkIn, "Add date")}
          </span>
          <span className="p-3">
            <span className="block text-xs font-semibold">CHECKOUT</span>
            {label(value.checkOut, "Add date")}
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto p-0">
        <DateRangeCalendar value={value} onChange={onChange} months={1} />
      </PopoverContent>
    </Popover>
  );
}
