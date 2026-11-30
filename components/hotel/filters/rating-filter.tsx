"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RATING_OPTIONS } from "@/constants/hotel-filters";

interface RatingFilterProps {
  value: number;
  onChange: (stars: number) => void;
}

export function RatingFilter({ value, onChange }: RatingFilterProps) {
  return (
    <Select value={String(value)} onValueChange={(next) => onChange(Number(next))}>
      <SelectTrigger className="w-40 rounded-full" aria-label="Minimum rating">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {RATING_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={String(option.value)}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
