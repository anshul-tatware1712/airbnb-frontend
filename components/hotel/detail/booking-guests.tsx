"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const GUEST_OPTIONS = Array.from({ length: 8 }, (_, index) => index + 1);

interface BookingGuestsProps {
  value: number;
  onChange: (guests: number) => void;
}

export function BookingGuests({ value, onChange }: BookingGuestsProps) {
  return (
    <Select value={String(value)} onValueChange={(next) => onChange(Number(next))}>
      <SelectTrigger className="h-12 w-full rounded-xl" aria-label="Guests">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {GUEST_OPTIONS.map((count) => (
          <SelectItem key={count} value={String(count)}>
            {count === 1 ? "1 guest" : `${count} guests`}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
