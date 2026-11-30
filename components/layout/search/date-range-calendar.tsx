"use client";

import { parseISO, startOfToday } from "date-fns";
import type { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { toIsoDate } from "@/lib/format/dates";
import type { StayDates } from "@/types/search";

interface DateRangeCalendarProps {
  value: StayDates;
  onChange: (dates: StayDates) => void;
  months?: number;
}

function toRange(value: StayDates): DateRange | undefined {
  if (!value.checkIn) return undefined;
  return { from: parseISO(value.checkIn), to: value.checkOut ? parseISO(value.checkOut) : undefined };
}

export function DateRangeCalendar({ value, onChange, months = 2 }: DateRangeCalendarProps) {
  const handleSelect = (range: DateRange | undefined) => {
    onChange({
      checkIn: range?.from ? toIsoDate(range.from) : null,
      checkOut: range?.to ? toIsoDate(range.to) : null,
    });
  };

  return (
    <Calendar
      mode="range"
      numberOfMonths={months}
      selected={toRange(value)}
      onSelect={handleSelect}
      disabled={{ before: startOfToday() }}
      defaultMonth={value.checkIn ? parseISO(value.checkIn) : undefined}
    />
  );
}
