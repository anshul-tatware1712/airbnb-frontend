"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface BookingGuestsProps {
  value: number;
  max: number;
  onChange: (guests: number) => void;
}

export function BookingGuests({ value, max, onChange }: BookingGuestsProps) {
  const options = Array.from({ length: max }, (_, index) => index + 1);
  return (
    <Select value={String(value)} onValueChange={(next) => onChange(Number(next))}>
      <SelectTrigger className="h-12 w-full rounded-xl" aria-label="Guests">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((count) => (
          <SelectItem key={count} value={String(count)}>
            {count === 1 ? "1 guest" : `${count} guests`}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
